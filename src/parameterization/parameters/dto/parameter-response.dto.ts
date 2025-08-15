import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ParameterResponseDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    @Expose()
    _id: string;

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

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El id del tipo de parámetro es requerido' })
    @IsString()
    parameterType_id: string;

}
