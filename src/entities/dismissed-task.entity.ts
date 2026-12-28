import {
    Entity,
    Column,
    ManyToOne,
    JoinColumn,
    Unique,
} from 'typeorm';
import { BaseEntity } from './base.entity';
import { Farm } from './farm.entity';

/**
 * Tracks auto-generated or reminder task IDs that have been marked as read / dismissed.
 */
@Entity('dismissed_tasks')
@Unique(['farmId', 'taskId'])
export class DismissedTask extends BaseEntity {
    @Column({ name: 'farm_id', type: 'uuid' })
    farmId: string;

    @Column({ name: 'task_id', type: 'varchar', length: 255 })
    taskId: string;

    @ManyToOne(() => Farm, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'farm_id' })
    farm: Farm;
}
