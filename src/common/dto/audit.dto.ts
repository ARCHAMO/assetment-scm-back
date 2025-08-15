import { ApiProperty } from "@nestjs/swagger";
import { IsDate, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { EGeneralStatus } from "../enum/general-status.enum";
import { Transform } from "class-transformer";

export class AuditDto {

    @ApiProperty({ example: 'Date' })
    @IsDate()
    @Transform(({ value }) => new Date(value))
    createdAt?: Date = new Date();

    @ApiProperty({ example: 'Date' })
    @IsDate()
    @IsOptional()
    @Transform(({ value }) => new Date(value))
    updatedAt?: Date;

    @ApiProperty({ example: 'Date' })
    @IsDate()
    @IsOptional()
    deleteAt?: Date;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    createdUser_id?: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    updateUser_id?: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    deleteUser_id?: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    @IsOptional()
    observationDelete?: string;

    @ApiProperty({ example: 'string' })
    @IsNotEmpty({ message: 'El estado es requerido' })
    @IsEnum(EGeneralStatus)
    status: string = EGeneralStatus.ACTIVATE;

    @ApiProperty({ example: 'string' })
    @IsOptional()
    @IsString()
    customer_id: string;
}
