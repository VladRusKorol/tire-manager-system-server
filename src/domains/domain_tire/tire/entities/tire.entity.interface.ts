export interface ITire {
  idTire: number;
  serialNumber: string;
  idTireModel: number;
  entrySystemData: string;
  entrySystemMiliage: number;
  currentMiliage: number;
  isActive: boolean;
  disposalDate?: string | null;
}