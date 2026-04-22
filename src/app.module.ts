import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TestController } from './test.controller';
import { AdminController } from './adminTest.controller';
import { TasksModule } from './tasks/tasks.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [ConfigModule.forRoot(), MongooseModule.forRoot(`mongodb://${process.env.DB_HOST}:${process.env.DB_PORT}`, {
    user: process.env.DB_USER,
    pass: process.env.DB_PASS,
    dbName: process.env.DB_NAME
  }), TasksModule],
  controllers: [AppController, AdminController, TestController],
  providers: [AppService],
})
export class AppModule {}
