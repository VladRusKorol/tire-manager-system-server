import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as pc from 'picocolors';
require('dotenv').config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors()


  const port = process.env.SERVER_PORT ?? 3000;
  const pid = process.pid;
  await app.listen(port);
  console.log(`
${pc.green('✔')} ${pc.bold('SERVER STARTED SUCCESSFULLY')}
${pc.cyan('---------------------------------------')}
${pc.magenta('🆔 PID:')}     ${pc.bold(pid)}
${pc.blue('📡 URL:')}    ${pc.underline(`http://localhost:${port}`)}
${pc.blue('🧪 GRAPHQL:')} ${pc.underline(`http://localhost:${port}/graphql`)}
${pc.blue('🕒 TIME:')}    ${new Date().toLocaleTimeString()}
${pc.cyan('---------------------------------------')}
${pc.yellow('Ready to accept requests!')}
  `);
}
bootstrap();

