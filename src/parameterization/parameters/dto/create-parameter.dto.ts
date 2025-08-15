import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateParameterDto extends AuditDto {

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
