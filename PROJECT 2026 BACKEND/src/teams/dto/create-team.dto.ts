import {IsNotEmpty, IsNumber, IsOptional, IsString} from "class-validator"

export class CreateTeamDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    tag: string

    @IsOptional()
    @IsString()
    logoUrl?: string

    @IsOptional()
    @IsNumber()
    rating: number

    @IsOptional()
    @IsNumber()
    ancientWinRate?: number

    @IsOptional()
    @IsNumber()
    anubisWinRate?: number

    @IsOptional()
    @IsNumber()
    cacheWinRate?: number

    @IsOptional()
    @IsNumber()
    dust2WinRate?: number

    @IsOptional()
    @IsNumber()
    infernoWinRate?: number

    @IsOptional()
    @IsNumber()
    mirageWinRate?: number

    @IsNumber()
    @IsOptional()
    nukeWinRate?: number

}
