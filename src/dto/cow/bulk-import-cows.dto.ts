import {
    IsString,
    IsOptional,
    IsIn,
    MinLength,
    IsNumber,
    IsBoolean,
    IsArray,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BulkImportCowRowDto {
    @ApiProperty({
        example: 'COW-001',
        description: 'Unique tag ID for the cow/bull within this farm',
    })
    @IsString()
    @MinLength(1, { message: 'Tag ID is required' })
    tagId: string;

    @ApiPropertyOptional({
        example: 'Lakshmi',
        description: 'Name of the cow/bull',
    })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiProperty({
        example: 'female',
        description: 'Gender of the cow/bull',
        enum: ['male', 'female'],
    })
    @IsString()
    @IsIn(['male', 'female', 'Male', 'Female', 'MALE', 'FEMALE', 'm', 'f', 'M', 'F'], {
        message: 'Gender must be male or female',
    })
    gender: string;

    @ApiPropertyOptional({
        example: 'Gir',
        description: 'Breed of the cattle',
    })
    @IsOptional()
    @IsString()
    breed?: string;

    @ApiProperty({
        example: '2022-01-15',
        description: 'Date of birth (YYYY-MM-DD)',
    })
    @IsString()
    dateOfBirth: string;

    @ApiPropertyOptional({
        example: '2022-01-15',
        description: 'Acquisition date (YYYY-MM-DD)',
    })
    @IsOptional()
    @IsString()
    acquisitionDate?: string;

    @ApiPropertyOptional({
        example: 'Born on farm',
        description: 'Source where cattle was acquired',
    })
    @IsOptional()
    @IsString()
    acquisitionSource?: string;

    @ApiPropertyOptional({
        example: 35000,
        description: 'Cost of acquisition if purchased',
    })
    @IsOptional()
    @IsNumber()
    acquisitionCost?: number;

    @ApiPropertyOptional({
        example: 'active',
        description: 'Lifecycle status',
        enum: ['active', 'sold', 'deceased'],
    })
    @IsOptional()
    @IsString()
    lifecycleStatus?: string;

    @ApiPropertyOptional({
        example: true,
        description: 'Whether born on the farm or purchased',
    })
    @IsOptional()
    @IsBoolean()
    bornOnFarm?: boolean;

    @ApiPropertyOptional({
        example: 'COW-000',
        description: 'Tag ID of the mother cow (Dam) for pedigree/family tree',
    })
    @IsOptional()
    @IsString()
    motherTagId?: string;

    @ApiPropertyOptional({
        example: 'BULL-001',
        description: 'Tag ID of on-farm sire bull (for natural mating)',
    })
    @IsOptional()
    @IsString()
    sireTagId?: string;

    @ApiPropertyOptional({
        example: 'AI-SEMEX-101',
        description: 'Semen straw registration/NAAB code (for AI breeding)',
    })
    @IsOptional()
    @IsString()
    aiSireRegNo?: string;

    @ApiPropertyOptional({
        example: 'Semex Commander',
        description: 'Name of external AI bull',
    })
    @IsOptional()
    @IsString()
    aiSireName?: string;

    @ApiPropertyOptional({
        example: 'Holstein Friesian',
        description: 'Breed of external AI bull',
    })
    @IsOptional()
    @IsString()
    aiSireBreed?: string;

    @ApiPropertyOptional({
        example: 'NATURAL',
        description: 'Breeding method used (NATURAL or AI)',
        enum: ['NATURAL', 'AI'],
    })
    @IsOptional()
    @IsString()
    breedingMethod?: string;
}

export class BulkImportCowsDto {
    @ApiProperty({ type: [BulkImportCowRowDto] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => BulkImportCowRowDto)
    cows: BulkImportCowRowDto[];
}
