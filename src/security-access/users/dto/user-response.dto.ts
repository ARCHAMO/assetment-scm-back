import { AuditDto } from "@DTOs/audit.dto";
import { ERoles } from "@ENUM/roles.enum";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsOptional, IsEmail, IsArray, Matches } from "class-validator";

export class UserResponseDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsString()
    typeIdentification_id: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    identification: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    fullName: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    secondName: string;

    @ApiProperty({ example: 'string' })
    surname: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    secondSurname: string;

    // getFullName?() {
    //     return [this.firstName, this.secondName, this.surname, this.secondSurname].join(' ');
    // }

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    address: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    indicativoMobile_id: string

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    mobile: string;

    @IsNotEmpty({ message: 'El email es requerido' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    avatarURL: string;

    @ApiProperty({ example: 'string' })
    @IsArray()
    roles: ERoles[] = [];

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El id del perfil es requerido' })
    @IsString()
    profile_id: string;
}
