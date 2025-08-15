import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsArray, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { PermissionResponseDto } from "src/security-access/permissions/dto/permission-response.dto";

export class MenuResponseDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    @Expose()
    _id: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El nombre de la ruta es requerido' })
    @IsString()
    label: string;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    icon: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'La url es requerida' })
    @IsString()
    routerLink: string;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsArray()
    items: MenuResponseDto[] = [];

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsArray()
    permissions: PermissionResponseDto[] = [];

}
