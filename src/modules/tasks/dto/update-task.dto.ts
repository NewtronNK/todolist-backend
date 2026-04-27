import { IsString, IsDate, IsOptional, IsBoolean, IsMongoId, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose'

export class UpdateTaskDto {
    @IsNotEmpty() 
    @IsMongoId()
    readonly ownerId: string;

    @IsNotEmpty()
    @IsString()
    readonly title: string;

    @IsOptional() // check it is string when not null (null type acceptable)
    readonly description?: string;

    @IsNotEmpty()
    @IsString()
    readonly status: string;

    @IsNotEmpty()
    @IsString()
    readonly statusType: string;

    @IsNotEmpty()
    @IsDate()
    @Type(() => Date) //  for date โดยเฉพาะ nestjs / vue ใช้ไม่เหมือนกัน
    readonly dueDate: Date;

    @IsOptional()
    @IsBoolean()
    readonly isDeleted?: boolean;
    
    @IsOptional()
    @IsBoolean()
    readonly isEdited?: boolean;
}
