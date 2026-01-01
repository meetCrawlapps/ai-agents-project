import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  console.log('Worker is running');
  
  // Here you would initialize your BullMQ workers
  // const jobService = app.get(JobService);
  // jobService.initWorkers();
}

bootstrap();
