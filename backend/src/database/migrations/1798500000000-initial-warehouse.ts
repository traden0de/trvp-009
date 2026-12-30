import type { MigrationInterface, QueryRunner } from 'typeorm'

export class InitialWarehouse1798500000000 implements MigrationInterface {
    async up(queryRunner: QueryRunner) {
        // Первая миграция также подхватывает существующую базу ранней версии.
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS calendar (
                id SMALLINT PRIMARY KEY CHECK (id = 1),
                day DATE NOT NULL
            );

            CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL UNIQUE,
                stock INTEGER NOT NULL CHECK (stock >= 0)
            );

            CREATE SEQUENCE IF NOT EXISTS order_number START 1001;
            CREATE SEQUENCE IF NOT EXISTS item_number START 1001;

            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY DEFAULT ('ЗК-' || nextval('order_number')),
                customer VARCHAR(120) NOT NULL CHECK (length(trim(customer)) > 0),
                date DATE NOT NULL
            );

            CREATE TABLE IF NOT EXISTS items (
                id TEXT PRIMARY KEY DEFAULT ('П-' || nextval('item_number')),
                order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
                product_id TEXT NOT NULL REFERENCES products(id),
                quantity INTEGER NOT NULL CHECK (quantity > 0)
            );

            CREATE INDEX IF NOT EXISTS items_by_order ON items(order_id);
            CREATE INDEX IF NOT EXISTS items_by_product ON items(product_id);
            CREATE INDEX IF NOT EXISTS orders_by_date ON orders(date);

            -- Резерв всегда вычисляется по активным позициям.
            CREATE OR REPLACE VIEW inventory AS
                SELECT p.id, p.name, p.stock, COALESCE(SUM(i.quantity), 0)::int AS reserved,
                    (p.stock - COALESCE(SUM(i.quantity), 0))::int AS available
                FROM products p LEFT JOIN items i ON p.id = i.product_id
                GROUP BY p.id;
        `)
    }

    async down(): Promise<void> {
        throw new Error(
            'Базовая миграция может включать ранее созданные таблицы. Для отката используйте резервную копию.',
        )
    }
}
