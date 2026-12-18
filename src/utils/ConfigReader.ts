import * as fs from 'fs';
import * as path from 'path';

export class ConfigReader {
    private static properties: Record<string, string> | null = null;

    private static load(): void {
        if (this.properties !== null) {
            return;
        }

        const configPath = path.resolve(process.cwd(), 'config.properties');
        if (!fs.existsSync(configPath)) {
            throw new Error('config.properties not found on classpath');
        }

        try {
            const content = fs.readFileSync(configPath, 'utf-8');
            const parsed: Record<string, string> = {};

            for (const rawLine of content.split(/\r?\n/)) {
                const line = rawLine.trim();
                if (!line || line.startsWith('#') || line.startsWith('!')) {
                    continue;
                }

                const separatorIndex = line.indexOf('=');
                const colonIndex = line.indexOf(':');
                let splitIndex = -1;

                if (separatorIndex >= 0 && colonIndex >= 0) {
                    splitIndex = Math.min(separatorIndex, colonIndex);
                } else {
                    splitIndex = Math.max(separatorIndex, colonIndex);
                }

                if (splitIndex < 0) {
                    parsed[line] = '';
                    continue;
                }

                const key = line.slice(0, splitIndex).trim();
                const value = line.slice(splitIndex + 1).trim();
                parsed[key] = value;
            }

            this.properties = parsed;
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            throw new Error(`Could not read config.properties: ${message}`);
        }
    }

    public static get(key: string): string {
        this.load();
        return this.properties?.[key] ?? '';
    }

    public static getInt(key: string): number {
        return Number.parseInt(this.get(key), 10);
    }

    public static getBoolean(key: string): boolean {
        return this.get(key) === 'true';
    }
}
