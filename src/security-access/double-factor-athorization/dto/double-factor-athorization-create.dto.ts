import { AuditDto } from "@DTOs/audit.dto"
import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class DoubleFactorAthorizationCreateDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'Usuario es requerido' })
    @IsString()
    user_id: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    generatedCode: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    statusProcess: string;

    @ApiProperty({ example: 'boolean' })
    @IsBoolean()
    isValid: boolean;

}
