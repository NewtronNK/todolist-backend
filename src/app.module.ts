import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TestController } from './test.controller';
import { AdminController } from './adminTest.controller';
import { TasksModule } from './modules/tasks/tasks.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: '.env',
  }), MongooseModule.forRoot(`mongodb://${process.env.DB_HOST}:${process.env.DB_PORT}`, {
    user: process.env.DB_USER,
    pass: process.env.DB_PASS,
    dbName: process.env.DB_NAME
  }), TasksModule, UserModule, AuthModule],
  controllers: [AppController, AdminController, TestController],
  providers: [AppService],
})
export class AppModule {}
