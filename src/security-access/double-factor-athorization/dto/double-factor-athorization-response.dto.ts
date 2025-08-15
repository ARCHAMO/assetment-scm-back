import { AuditDto } from "@DTOs/audit.dto"
import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class DoubleFactorAthorizationResponseDto {

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    @Expose()
    _id: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'Usuario es requerido' })
    @IsString()
    user_id: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @Expose()
    statusProcess: string;

    @ApiProperty({ example: 'boolean' })
    @IsBoolean()
    @IsOptional()
    isValid?: boolean;

    @ApiProperty({ example: 'string' })
    @IsString()
    message: string;
}
