import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional } from "class-validator";

export class RequestQueryDto {

    @ApiProperty({ example: 'number' })
    @IsNumber()
    @IsOptional()
    limit: number;

    @ApiProperty({ example: 'number' })
    @IsNumber()
    @IsOptional()
    page: number;
}
