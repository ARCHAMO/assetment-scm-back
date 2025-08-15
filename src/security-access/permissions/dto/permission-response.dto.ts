import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsString, IsOptional } from "class-validator";

export class PermissionResponseDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    @Expose()
    _id: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El código es requerido' })
    @IsString()
    @Expose()
    code: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El nombre es requerido' })
    @IsString()
    @Expose()
    name: string;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    @Expose()
    description: string;

}
