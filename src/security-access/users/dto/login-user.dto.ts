import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsOptional, IsEmail, IsBoolean, MinLength } from "class-validator";

export class LoginUserDto {

    @IsNotEmpty({ message: 'El email es requerido' })
    @IsEmail()
    email: string;

    @IsNotEmpty({ message: 'La contraseña es requerida' })
    @IsString()
    @MinLength(6, { message: 'Contraseña mínima 6 caracteres' })
    password: string;

    @ApiProperty({ example: 'boolean' })
    @IsBoolean()
    @IsOptional()
    rememberMe: boolean;

}
