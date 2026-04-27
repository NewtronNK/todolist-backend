import { IsString, IsOptional, IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateUserDto {
    @IsNotEmpty()
    @IsString()
    readonly username?: string;

    @IsNotEmpty()
    @IsString()
    readonly name?: string;

    @IsNotEmpty()
    @IsString()
    readonly password?: string;

    @IsOptional()
    @IsBoolean()
    readonly isAdmin?: boolean;

    @IsOptional()
    @IsBoolean()
    readonly isDeleted?: boolean;
}
