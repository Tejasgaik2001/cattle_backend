import {
    Entity,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { BaseEntity } from './base.entity';
import { Farm } from './farm.entity';
import { Cow } from './cow.entity';

export type ReminderCategory = 'VACCINATION' | 'HEALTH_CHECK' | 'BREEDING' | 'GENERAL';
export type ReminderUrgency = 'high' | 'medium' | 'low';

/**
 * User-created scheduled reminder / upcoming task for a farm or specific cow.
 */
@Entity('farm_reminders')
export class FarmReminder extends BaseEntity {
    @Column({ name: 'farm_id', type: 'uuid' })
    farmId: string;

    @Column({ name: 'cow_id', type: 'uuid', nullable: true })
    cowId: string | null;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'varchar', length: 50, default: 'GENERAL' })
    category: ReminderCategory;

    @Column({ name: 'due_date', type: 'varchar', length: 10 })
    dueDate: string; // YYYY-MM-DD

    @Column({ name: 'due_time', type: 'varchar', length: 5, nullable: true })
    dueTime: string | null; // HH:mm

    @Column({ type: 'varchar', length: 20, default: 'medium' })
    urgency: ReminderUrgency;

    @Column({ type: 'text', nullable: true })
    notes: string | null;

    @Column({ name: 'is_completed', type: 'boolean', default: false })
    isCompleted: boolean;

    @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
    completedAt: Date | null;

    @ManyToOne(() => Farm, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'farm_id' })
    farm: Farm;

    @ManyToOne(() => Cow, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'cow_id' })
    cow: Cow | null;
}
