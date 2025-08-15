import { AuditDto } from "@DTOs/audit.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsOptional, MaxLength, IsBoolean } from "class-validator";

export class CreateTypeNotificationDto extends AuditDto {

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
    @MaxLength(250)
    description: string;

    @ApiProperty({ example: 'boolean' })
    @IsOptional()
    @IsBoolean()
    selected: boolean = false;
}
