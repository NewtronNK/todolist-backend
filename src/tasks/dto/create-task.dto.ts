import { IsString, IsDate, IsOptional, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTaskDto {
    @IsString()
    readonly title: string;

    @IsOptional()
    @IsString()
    readonly description?: string;

    @IsOptional()
    @IsString()
    readonly status?: string;

    @IsOptional()
    @IsString()
    readonly statusType?: string;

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
