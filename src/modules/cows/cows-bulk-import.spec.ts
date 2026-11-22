import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { CowsService } from './cows.service';
import { Cow } from '../../entities/cow.entity';
import { ExternalBull } from '../../entities/external-bull.entity';
import { FinancialTransaction } from '../../entities/financial-transaction.entity';
import { BulkImportCowRowDto } from '../../dto/cow';

describe('CowsService - Bulk Import QA Tests', () => {
    let service: CowsService;
    let mockCowRepo: any;
    let mockExtBullRepo: any;
    let mockTxRepo: any;

    const farmId = '11111111-1111-1111-1111-111111111111';
    const userId = '22222222-2222-2222-2222-222222222222';

    beforeEach(async () => {
        const cowsInDb: any[] = [];
        const bullsInDb: any[] = [];

        mockCowRepo = {
            find: jest.fn().mockImplementation(async ({ where }) => {
                return cowsInDb.filter(c => c.farmId === where.farmId);
            }),
            findOne: jest.fn().mockImplementation(async ({ where }) => {
                return cowsInDb.find(c => c.farmId === where.farmId && c.tagId === where.tagId) || null;
            }),
            create: jest.fn().mockImplementation((dto) => {
                return {
                    id: `cow-${Math.random().toString(36).substring(7)}`,
                    ...dto,
                };
            }),
            save: jest.fn().mockImplementation(async (entity) => {
                const existingIdx = cowsInDb.findIndex(c => c.id === entity.id);
                if (existingIdx >= 0) {
                    cowsInDb[existingIdx] = { ...cowsInDb[existingIdx], ...entity };
                    return cowsInDb[existingIdx];
                }
                cowsInDb.push(entity);
                return entity;
            }),
        };

        mockExtBullRepo = {
            find: jest.fn().mockImplementation(async ({ where }) => {
                return bullsInDb.filter(b => b.farmId === where.farmId);
            }),
            create: jest.fn().mockImplementation((dto) => {
                return {
                    id: `ext-${Math.random().toString(36).substring(7)}`,
                    ...dto,
                };
            }),
            save: jest.fn().mockImplementation(async (entity) => {
                bullsInDb.push(entity);
                return entity;
            }),
        };

        mockTxRepo = {};

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CowsService,
                { provide: getRepositoryToken(Cow), useValue: mockCowRepo },
                { provide: getRepositoryToken(ExternalBull), useValue: mockExtBullRepo },
                { provide: getRepositoryToken(FinancialTransaction), useValue: mockTxRepo },
            ],
        }).compile();

        service = module.get<CowsService>(CowsService);
    });

    it('should throw BadRequestException when rows array is empty', async () => {
        await expect(service.bulkImport(farmId, [], userId)).rejects.toThrow(BadRequestException);
    });

    it('should successfully create foundation cow and bull', async () => {
        const rows: BulkImportCowRowDto[] = [
            {
                tagId: 'COW-001',
                name: 'Gauri',
                gender: 'female',
                breed: 'Gir',
                dateOfBirth: '2020-01-15',
                lifecycleStatus: 'active',
                bornOnFarm: true,
            },
            {
                tagId: 'BULL-001',
                name: 'Nandi',
                gender: 'male',
                breed: 'Gir',
                dateOfBirth: '2019-05-10',
                lifecycleStatus: 'active',
                bornOnFarm: false,
            },
        ];

        const result = await service.bulkImport(farmId, rows, userId);

        expect(result.totalRows).toBe(2);
        expect(result.createdCount).toBe(2);
        expect(result.errorCount).toBe(0);
    });

    it('should link natural sire and dam pedigree regardless of row order', async () => {
        // Calf is listed BEFORE mother and sire in rows
        const rows: BulkImportCowRowDto[] = [
            {
                tagId: 'CALF-001',
                name: 'Kaveri',
                gender: 'female',
                breed: 'Gir',
                dateOfBirth: '2023-01-15',
                motherTagId: 'COW-001',
                sireTagId: 'BULL-001',
                breedingMethod: 'NATURAL',
            },
            {
                tagId: 'COW-001',
                name: 'Gauri',
                gender: 'female',
                breed: 'Gir',
                dateOfBirth: '2020-01-15',
            },
            {
                tagId: 'BULL-001',
                name: 'Nandi',
                gender: 'male',
                breed: 'Gir',
                dateOfBirth: '2019-05-10',
            },
        ];

        const result = await service.bulkImport(farmId, rows, userId);

        expect(result.createdCount).toBe(3);
        expect(result.pedigreeLinkedCount).toBeGreaterThanOrEqual(2); // Mother + Sire linked
    });

    it('should auto-create external bull and link AI pedigree', async () => {
        const rows: BulkImportCowRowDto[] = [
            {
                tagId: 'COW-AI-01',
                name: 'Ganga',
                gender: 'female',
                breed: 'Holstein',
                dateOfBirth: '2023-08-10',
                aiSireRegNo: 'AI-SEMEX-101',
                aiSireName: 'Semex Commander',
                aiSireBreed: 'Holstein Friesian',
                breedingMethod: 'AI',
            },
        ];

        const result = await service.bulkImport(farmId, rows, userId);

        expect(result.createdCount).toBe(1);
        expect(mockExtBullRepo.save).toHaveBeenCalled();
        expect(result.pedigreeLinkedCount).toBe(1);
    });

    it('should capture invalid date rows as errors without crashing the whole batch', async () => {
        const rows: BulkImportCowRowDto[] = [
            {
                tagId: 'BAD-DATE',
                gender: 'female',
                dateOfBirth: 'not-a-valid-date',
            },
            {
                tagId: 'GOOD-COW',
                gender: 'female',
                dateOfBirth: '2022-05-15',
            },
        ];

        const result = await service.bulkImport(farmId, rows, userId);

        expect(result.totalRows).toBe(2);
        expect(result.createdCount).toBe(1);
        expect(result.errorCount).toBe(1);
        expect(result.errors[0].tagId).toBe('BAD-DATE');
    });
});
