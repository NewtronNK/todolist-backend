import { IsString, IsOptional, IsBoolean, IsNotEmpty, IsEmail } from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    readonly username: string;

    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @IsString()
    readonly password: string;

    @IsOptional()
    @IsBoolean()
    readonly isAdmin?: boolean = false; 

    @IsOptional()
    @IsBoolean()
    readonly isDeleted?: boolean = false;

    @IsOptional()
    @IsString()
    readonly email?: string;
}
