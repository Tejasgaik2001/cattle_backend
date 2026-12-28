import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsDateString, IsEnum, IsUUID, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

// ─── Existing DTOs kept ────────────────────────────────────────────────────

export class HealthBreedingOverview {
    @ApiProperty()
    cowsUnderTreatment: number;

    @ApiProperty()
    pregnantCows: number;

    @ApiProperty()
    healthIssuesLast7Days: number;

    @ApiProperty()
    vaccinationsDueOverdueCount: number;
}

export class HealthBreedingTask {
    @ApiProperty()
    id: string;

    @ApiPropertyOptional({ nullable: true })
    cowId: string | null;

    @ApiPropertyOptional({ nullable: true })
    cowTagId: string | null;

    @ApiProperty({ nullable: true })
    cowName: string | null;

    @ApiProperty({ enum: ['VACCINATION_DUE', 'HEALTH_FOLLOWUP', 'PREGNANCY_CHECK', 'CALVING_EXPECTED', 'BREEDING_RECOMMENDATION', 'CUSTOM_REMINDER'] })
    taskType: 'VACCINATION_DUE' | 'HEALTH_FOLLOWUP' | 'PREGNANCY_CHECK' | 'CALVING_EXPECTED' | 'BREEDING_RECOMMENDATION' | 'CUSTOM_REMINDER';

    @ApiProperty()
    dueDate: string;

    @ApiPropertyOptional({ nullable: true })
    dueTime?: string | null;

    @ApiProperty({ enum: ['high', 'medium', 'low'] })
    urgency: 'high' | 'medium' | 'low';

    @ApiProperty()
    message: string;

    @ApiPropertyOptional()
    isCustom?: boolean;

    @ApiPropertyOptional()
    isCompleted?: boolean;

    @ApiPropertyOptional()
    category?: string;

    @ApiPropertyOptional({ nullable: true })
    notes?: string | null;
}

export class CreateReminderDto {
    @ApiProperty({ example: 'FMD Booster Vaccination' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ description: 'Optional Cow UUID if specific to an animal' })
    @IsOptional()
    @IsUUID()
    cowId?: string;

    @ApiPropertyOptional({ enum: ['VACCINATION', 'HEALTH_CHECK', 'BREEDING', 'GENERAL'], default: 'GENERAL' })
    @IsOptional()
    @IsEnum(['VACCINATION', 'HEALTH_CHECK', 'BREEDING', 'GENERAL'])
    category?: 'VACCINATION' | 'HEALTH_CHECK' | 'BREEDING' | 'GENERAL';

    @ApiProperty({ example: '2026-12-20' })
    @IsDateString()
    dueDate: string;

    @ApiPropertyOptional({ example: '09:30' })
    @IsOptional()
    @IsString()
    dueTime?: string;

    @ApiPropertyOptional({ enum: ['high', 'medium', 'low'], default: 'medium' })
    @IsOptional()
    @IsEnum(['high', 'medium', 'low'])
    urgency?: 'high' | 'medium' | 'low';

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    notes?: string;
}

export class DismissTasksDto {
    @ApiProperty({ type: [String] })
    @IsArray()
    @IsString({ each: true })
    taskIds: string[];
}

// ─── Cow Health & Breeding List ────────────────────────────────────────────

export class CowHealthBreedingRow {
    @ApiProperty()
    id: string;

    @ApiProperty()
    tagId: string;

    @ApiPropertyOptional({ nullable: true })
    name: string | null;

    @ApiProperty({ enum: ['Healthy', 'Under Treatment', 'Pregnant', 'Dry'] })
    healthStatus: 'Healthy' | 'Under Treatment' | 'Pregnant' | 'Dry';

    @ApiPropertyOptional({ nullable: true })
    lastHealthEventDate: string | null;

    @ApiPropertyOptional({ nullable: true })
    lastHealthEventDescription: string | null;

    @ApiPropertyOptional({ nullable: true })
    lastBreedingEventDate: string | null;

    @ApiPropertyOptional({ nullable: true })
    lastBreedingEventType: string | null;

    @ApiPropertyOptional({ nullable: true })
    expectedCalvingDate: string | null;
}

// ─── Cow History ───────────────────────────────────────────────────────────

export class CowEventHistoryItem {
    @ApiProperty()
    id: string;

    @ApiProperty()
    type: string;

    @ApiProperty()
    date: string;

    @ApiProperty()
    description: string;

    @ApiPropertyOptional({ nullable: true })
    metadata: Record<string, any> | null;
}

export class CowHistory {
    @ApiProperty({ type: [CowEventHistoryItem] })
    health: CowEventHistoryItem[];

    @ApiProperty({ type: [CowEventHistoryItem] })
    breeding: CowEventHistoryItem[];

    @ApiProperty({ type: [CowEventHistoryItem] })
    vaccination: CowEventHistoryItem[];
}

// ─── Create DTOs ───────────────────────────────────────────────────────────

export class CreateHealthRecordDto {
    @ApiProperty()
    @IsUUID()
    cowId: string;

    @ApiProperty({ description: 'Health issue / diagnosis description' })
    @IsString()
    issue: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    treatmentType?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    medication?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    withdrawalDays?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    vetName?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    notes?: string;

    @ApiProperty({ description: 'YYYY-MM-DD' })
    @IsDateString()
    treatmentDate: string;
}

export class CreateBreedingEventDto {
    @ApiProperty()
    @IsUUID()
    cowId: string;

    @ApiProperty({ enum: ['heat', 'insemination', 'pregnancy_confirmed'] })
    @IsEnum(['heat', 'insemination', 'pregnancy_confirmed'])
    eventType: 'heat' | 'insemination' | 'pregnancy_confirmed';

    @ApiPropertyOptional({ description: 'YYYY-MM-DD' })
    @IsOptional()
    @IsDateString()
    inseminationDate?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    bullId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    technicianName?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    notes?: string;
}

export class CreateVaccinationRecordDto {
    @ApiProperty()
    @IsUUID()
    cowId: string;

    @ApiProperty()
    @IsString()
    vaccineName: string;

    @ApiProperty({ description: 'YYYY-MM-DD' })
    @IsDateString()
    vaccinationDate: string;

    @ApiPropertyOptional({ description: 'YYYY-MM-DD' })
    @IsOptional()
    @IsDateString()
    nextDueDate?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    notes?: string;
}
