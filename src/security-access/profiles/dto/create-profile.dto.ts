import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsOptional, IsBoolean, IsArray } from "class-validator";
import { MenuResponseDto } from "src/security-access/menu/dto/menu-response.dto";

export class CreateProfileDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El código es requerido' })
    @IsString()
    code: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El nombre es requerido' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    description: string;

    @ApiProperty({ example: 'boolean' })
    @IsOptional()
    @IsBoolean()
    isBase: boolean = false;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsArray()
    menu: MenuResponseDto[] = [];

}
