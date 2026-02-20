import { BadRequestException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { TireStatusTransService } from "../domain_process/tire-status-trans/tire-status-trans.service";
import { MoveTireInput } from "./dto/move-tire.input";
import { ITireStatusTrans } from "../domain_process/tire-status-trans/entities/tire-status-tran.entity.interface";
import { LocationService } from "../domain_locations/location/location.service";
import { Location } from '../domain_locations/location/entities/location.entity';
import { format } from "date-fns";

@Injectable()
export class BusinessCoreService {
    constructor(
        private readonly tireStatusTransService: TireStatusTransService,
        private readonly locationService: LocationService
    ) {}

    public async moveTire(newMetaData: MoveTireInput): Promise<ITireStatusTrans> {
        try {
            // 1. Поиск текущего (открытого) статуса
            const oldStatus: ITireStatusTrans = await this.tireStatusTransService.findTireStatusTransByMatch(
                newMetaData.idTireStatusTrans, 
                newMetaData.idTire
            );

            if (!oldStatus) {
                throw new BadRequestException('Текущий статус не найден');
            }

            const locations: Location[] = await this.locationService.findAll();

            // --- ПРОВЕРКА ПРАВИЛ ---
            
            // 1) Пробег не может быть отрицательным
            const duration = newMetaData.endMiliageOldStatus - oldStatus.startMiliage;
            if (duration < 0) {
                throw new BadRequestException(`Пробег не может быть отрицательным (${duration})`);
            }

            // 2) Проверка на дублирование (локация + статус)
            if (oldStatus.idLocation === newMetaData.newIdLocation && oldStatus.idStatus === newMetaData.newIdStatus) {
                throw new BadRequestException(`Дублирование места и статуса. Новые данные должны отличаться.`);
            }

            // 3) Проверка перемещения между зданиями (без пробега)
            const detectedNewLocation = locations.find(v => v.idLocation === newMetaData.newIdLocation);
            const detectedOldLocation = locations.find(v => v.idLocation === oldStatus.idLocation);

            if (detectedOldLocation && detectedNewLocation) {
                if (
                    detectedOldLocation.locationType?.name === detectedNewLocation.locationType?.name &&
                    detectedOldLocation.idEquipment === null &&
                    detectedNewLocation.idEquipment === null &&
                    duration !== 0
                ) {
                    throw new BadRequestException(`При перемещении между зданиями пробег должен быть равен 0`);
                }
            }

            // --- ВНЕСЕНИЕ ИЗМЕНЕНИЙ В БД ---

            // 1. Обновляем (закрываем) старый статус
            // ВАЖНО: Предполагается, что в tireStatusTransService есть метод update(id, data)
            await this.tireStatusTransService.update(oldStatus.idTireStatusTrans, {
                endMiliage: newMetaData.endMiliageOldStatus,
                durationMiliage: duration,
                endTimestamp: new Date(newMetaData.endTimestamp),
                endDate: new Date(format(newMetaData.endTimestamp, 'yyyy-MM-dd'))
            }as any );

            // 2. Создаем новый статус
            const newStatus: ITireStatusTrans = await this.tireStatusTransService.create({
                idLocation: newMetaData.newIdLocation,
                idProcessEvent: newMetaData.newIdProcessEvent,
                idStatus: newMetaData.newIdStatus,
                idTire: newMetaData.idTire,
                startDate: new Date(),
                startMiliage: newMetaData.startMiliageNewStatus,
                startTimestamp: new Date(),
                comment: newMetaData.newComment ?? undefined,
                idTirePosition: newMetaData.idTirePosition,
                // Связываем новый статус с тем, который только что закрыли
                idTireStatusTransPrev: oldStatus.idTireStatusTrans 
            });

            return newStatus;

        } catch (error) {
            // Если это наша ошибка валидации (BadRequest), пробрасываем её дальше
            if (error instanceof BadRequestException) {
                throw error;
            }
            // Если это системная ошибка (БД и т.д.), логируем и кидаем 500
            console.error('Ошибка в moveTire:', error);
            throw new InternalServerErrorException(error || 'Ошибка при перемещении шины');
        }
    }
}