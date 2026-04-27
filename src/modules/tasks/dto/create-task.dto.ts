import { IsString, IsDate, IsOptional, IsBoolean, IsMongoId, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose'

export class CreateTaskDto {
    @IsNotEmpty()
    @IsMongoId()
    readonly ownerId: string;

    @IsNotEmpty()
    @IsString()
    readonly title: string;

    @IsOptional()
    readonly description?: string;

    @IsNotEmpty()
    @IsString()
    readonly status: string;

    @IsNotEmpty()
    @IsString()
    readonly statusType: string;

    @IsNotEmpty()
    @IsDate()
    @Type(() => Date)
    readonly dueDate: Date;

    @IsOptional()
    @IsBoolean()
    readonly isDeleted?: boolean;

    @IsOptional()
    @IsBoolean()
    readonly isEdited?: boolean;
}
