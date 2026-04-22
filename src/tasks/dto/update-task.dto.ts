import { IsString, IsDate, IsOptional, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateTaskDto {
    @IsOptional() // check it is string when not null (null type acceptable)
    @IsString()
    readonly title?: string;

    @IsOptional()
    @IsString()
    readonly description?: string;

    @IsOptional()
    @IsString()
    readonly status?: string;

    @IsOptional()
    @IsString()
    readonly statusType?: string;

    @IsOptional()
    @IsDate()
    @Type(() => Date) //  for date โดยเฉพาะ nestjs / vue ใช้ไม่เหมือนกัน
    readonly dueDate?: Date;

    @IsOptional()
    @IsBoolean()
    readonly isDeleted?: boolean;
    
    @IsOptional()
    @IsBoolean()
    readonly isEdited?: boolean;
}
