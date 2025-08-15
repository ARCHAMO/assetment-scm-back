import { AuditDto } from "@DTOs/audit.dto";
import { ERoles } from "@ENUM/roles.enum";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsOptional, IsEmail, IsArray, Matches, ValidateIf } from "class-validator";

export class CreateUserDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El tipo de identificación es requerido' })
    @IsString()
    typeIdentification_id: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El número de identificación es requerido' })
    @IsString()
    identification: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    fullName: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El primer nombre es requerido' })
    @ValidateIf(o => o.fullName === '' || o.fullName === undefined || o.fullName === null)
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    secondName: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El segundo apellido es requerido' })
    @ValidateIf(o => o.fullName === '' || o.fullName === undefined || o.fullName === null)
    surname: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    secondSurname: string;

    getFullName?() {
        return [this.firstName, this.secondName, this.surname, this.secondSurname].join(' ');
    }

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
    @Matches(/^\(\d{3}\) \d{3}-\d{4}$/, {
        message: 'El número de teléfono debe estar en el formato ###-###-####',
    })
    mobile: string;

    @IsNotEmpty({ message: 'El email es requerido' })
    @IsEmail()
    email: string;

    @IsString()
    @IsOptional()
    password: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    avatarURL: string;

    @ApiProperty({ example: 'string' })
    @IsArray()
    @IsNotEmpty({ message: 'El rol es requerido' })
    roles: ERoles[] = [];

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El id del perfil es requerido' })
    @IsString()
    profile_id: string;
}
