import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { AuditDto } from "../../../common/dto/audit.dto";
import { Expose } from "class-transformer";

export class ParameterTypeResponseDto extends AuditDto {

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
    @IsString()
    description: string;
}
