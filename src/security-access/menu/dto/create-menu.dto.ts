import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateMenuDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El nombre de la ruta es requerido' })
    @IsString()
    label: string;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    icon: string;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    routerLink: string;

    @ApiProperty({ example: 'Object' })
    @IsOptional()
    @IsArray()
    items: CreateMenuDto[] = [];

    @ApiProperty({ example: 'Object' })
    @IsOptional()
    @IsArray()
    permissions: string[] = [];
}
