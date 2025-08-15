import { IsEmail, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { AuditDto } from "@DTOs/audit.dto";

export class JoinTableUserResponseDto extends AuditDto {

    @ApiProperty({ example: 'string' })
    @IsString()
    _id: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    identification: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    fullName: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    fullNameCliente: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    codeMobile: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    mobile: string;

    @IsEmail()
    email: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    logoURL: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    avatarURL: string;

    @ApiProperty({ example: 'string' })
    @IsString()
    status: string;
}