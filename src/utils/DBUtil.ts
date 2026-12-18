import { Client } from 'pg';
import { ConfigReader } from './ConfigReader';

let connection: Client | null = null;

async function getConnection(): Promise<Client> {
    if (connection === null || connection._closing || connection._ended) {
        connection = new Client({
            host: ConfigReader.get('db.url'),
            user: ConfigReader.get('db.user'),
            password: ConfigReader.get('db.password'),
        });
        await connection.connect();
    }
    return connection;
}

async function runScript(resourcePath: string): Promise<void> {
    const response = await fetch(resourcePath);
    if (!response.ok) {
        throw new Error(`SQL script not found: ${resourcePath}`);
    }
    const sql = await response.text();
    const client = await getConnection();
    for (const statement of sql.split(';')) {
        if (!statement.trim()) continue;
        await client.query(statement.trim());
    }
}

/** Creates tables and inserts seed data (runs once per suite). */
export class DBUtil {
    static async initDatabase(): Promise<void> {
        await runScript('db/schema.sql');
        await runScript('db/data.sql');
    }

    /** Returns {username, password, expected_error} rows for a user type: VALID, LOCKED or INVALID. */
    static async getUsersByType(userType: string): Promise<string[][]> {
        const users: string[][] = [];
        const query = 'SELECT username, password, expected_error FROM test_users WHERE user_type = ?';
        try {
            const client = await getConnection();
            const { rows } = await client.query(query, [userType]);
            for (const rs of rows as Array<{ username: string; password: string; expected_error: string }>) {
                users.push([rs.username, rs.password, rs.expected_error]);
            }
        } catch (e) {
            throw new Error('Failed to read test users');
        }
        return users;
    }

    static async getProductPrice(productName: string): Promise<number> {
        const query = 'SELECT price FROM products WHERE name = ?';
        try {
            const client = await getConnection();
            const { rows } = await client.query(query, [productName]);
            if (rows.length > 0) {
                return (rows as Array<{ price: number }>)[0].price;
            }
            throw new Error(`Product not found in DB: ${productName}`);
        } catch (e) {
            throw new Error('Failed to read product price');
        }
    }

    static async getAllProductNames(): Promise<string[]> {
        const names: string[] = [];
        try {
            const client = await getConnection();
            const { rows } = await client.query('SELECT name FROM products ORDER BY id');
            for (const rs of rows as Array<{ name: string }>) {
                names.push(rs.name);
            }
        } catch (e) {
            throw new Error('Failed to read products');
        }
        return names;
    }

    static async saveOrder(
        username: string,
        firstName: string,
        lastName: string,
        postalCode: string,
        itemCount: number,
        status: string
    ): Promise<void> {
        const sql =
            'INSERT INTO orders (username, first_name, last_name, postal_code, item_count, status) ' +
            'VALUES (?, ?, ?, ?, ?, ?)';
        try {
            const client = await getConnection();
            await client.query(sql, [username, firstName, lastName, postalCode, itemCount, status]);
        } catch (e) {
            throw new Error('Failed to save order');
        }
    }

    static async getLatestOrderStatus(username: string): Promise<string | null> {
        const query = 'SELECT status FROM orders WHERE username = ? ORDER BY id DESC LIMIT 1';
        try {
            const client = await getConnection();
            const { rows } = await client.query(query, [username]);
            return rows.length > 0 ? (rows as Array<{ status: string }>)[0].status : null;
        } catch (e) {
            throw new Error('Failed to read order');
        }
    }

    static async closeConnection(): Promise<void> {
        try {
            if (connection !== null) {
                await connection.end();
            }
        } catch {
            // nothing to do
        } finally {
            connection = null;
        }
    }
}
