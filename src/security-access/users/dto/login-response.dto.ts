import { IsNotEmpty, IsString, IsOptional, IsEmail, MinLength } from "class-validator";

export class LoginResponseDto {

    @IsOptional()
    @IsString()
    _id: string;

    @IsEmail()
    email: string;

    @IsNotEmpty({ message: 'La contraseña es requerida' })
    @IsString()
    @MinLength(6, { message: 'Contraseña mínima 6 caracteres' })
    password: string;

    @IsOptional()
    @IsString()
    profile_id: string;

    @IsOptional()
    @IsString()
    profileName: string;

    @IsOptional()
    @IsString()
    profileCode: string;

    @IsOptional()
    @IsString()
    customer_id: string;

    @IsOptional()
    @IsString()
    fullName: string;

    @IsOptional()
    @IsString()
    avatarURL: string;

}
