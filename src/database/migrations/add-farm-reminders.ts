import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFarmReminders1796200000000 implements MigrationInterface {
    name = 'AddFarmReminders1796200000000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "farm_reminders" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "created_by" uuid,
                "farm_id" uuid NOT NULL,
                "cow_id" uuid,
                "title" character varying(255) NOT NULL,
                "category" character varying(50) NOT NULL DEFAULT 'GENERAL',
                "due_date" character varying(10) NOT NULL,
                "due_time" character varying(5),
                "urgency" character varying(20) NOT NULL DEFAULT 'medium',
                "notes" text,
                "is_completed" boolean NOT NULL DEFAULT false,
                "completed_at" TIMESTAMP,
                CONSTRAINT "PK_farm_reminders" PRIMARY KEY ("id"),
                CONSTRAINT "FK_farm_reminders_farm" FOREIGN KEY ("farm_id") REFERENCES "farms"("id") ON DELETE CASCADE,
                CONSTRAINT "FK_farm_reminders_cow" FOREIGN KEY ("cow_id") REFERENCES "cows"("id") ON DELETE SET NULL
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "farm_reminders"`);
    }
}
