import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDismissedTasks1796200100000 implements MigrationInterface {
    name = 'AddDismissedTasks1796200100000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "dismissed_tasks" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "created_by" uuid,
                "farm_id" uuid NOT NULL,
                "task_id" character varying(255) NOT NULL,
                CONSTRAINT "PK_dismissed_tasks" PRIMARY KEY ("id"),
                CONSTRAINT "UQ_dismissed_tasks_farm_task" UNIQUE ("farm_id", "task_id"),
                CONSTRAINT "FK_dismissed_tasks_farm" FOREIGN KEY ("farm_id") REFERENCES "farms"("id") ON DELETE CASCADE
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "dismissed_tasks"`);
    }
}
