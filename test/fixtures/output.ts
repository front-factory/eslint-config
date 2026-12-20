// ============================================================================================= //
//                                          TYPESCRIPT                                           //
// ============================================================================================= //

import type { Readable } from 'node:stream';

import {
    readFile,
    writeFile,
    mkdir
} from 'node:fs/promises';

/* ------------------------------------------ Types ------------------------------------------ */

export type Id = string | number;
export type Status = 'draft' | 'published' | 'archived';

type Nullable<T> = T | null;

type Handler<T = unknown> = (event: T, context: {
    id: Id;
}) => void | Promise<void>;

type ReadonlyRecord<K extends string, V> = {readonly [P in K]: V};
type Point = [x: number, y: number];

export interface User {
    id: Id;
    readonly name: string;
    email?: string;
    roles: Array<'admin' | 'editor'>;
    meta: Record<string, unknown>;
}

interface Repository<T extends {
    id: Id;
}> {
    find(id: Id): Promise<Nullable<T>>;
    save(item: T): Promise<void>;
}

export enum Level {
    Debug,
    Info = 10,
    Warn = 20,
    Error = 30
}

const enum Direction {
    Up = 'UP',
    Down = 'DOWN'
}

/* --------------------------------------- Functions ----------------------------------------- */

export function isUser(value: unknown): value is User {
    return typeof value === 'object' && value !== null && 'id' in value;
}

export function first<T>(items: readonly T[], fallback?: T): T | undefined {
    return items.length > 0 ? items[0] : fallback;
}

export function parse(input: string): number;
export function parse(input: number): string;

export function parse(input: string | number): string | number {
    return typeof input === 'string' ? Number(input) : String(input);
}

export async function load<T>(path: string, { encoding = 'utf8' }: {
    encoding?: BufferEncoding;
} = {}): Promise<T> {
    const content = await readFile(path, {
        encoding
    });

    return JSON.parse(content) as T;
}

export const toPoint = (x: number, y = 0): Point => [
    x,
    y
];

/* ----------------------------------------- Classes ----------------------------------------- */

export abstract class Store<T extends {
    id: Id;
}> implements Repository<T> {
    protected readonly items = new Map<Id, T>();
    private static count: number = 0;

    constructor(private readonly path: string, public level: Level = Level.Info) {
        Store.count++;
    }

    abstract validate(item: T): boolean;

    async find(id: Id): Promise<Nullable<T>> {
        return this.items.get(id) ?? null;
    }

    async save(item: T): Promise<void> {
        if (!this.validate(item)) {
            throw new TypeError(`Invalid item ${item.id}`);
        }

        this.items.set(item.id, item);

        await mkdir(this.path, {
            recursive: true
        });

        await writeFile(`${this.path}/${item.id}.json`, JSON.stringify(item, null, 4));
    }
}

export class UserStore extends Store<User> {
    validate(user: User): boolean {
        return user.roles.length > 0 && user.name !== '';
    }
}

/* ----------------------------------------- Exports ----------------------------------------- */

export const settings = {
    level: Level.Warn,
    direction: Direction.Up,
    handlers: [] as Handler[],
    labels: {
        draft: 'Draft',
        published: 'Published',
        archived: 'Archived'
    } satisfies ReadonlyRecord<Status, string>
};

export async function read(stream: Readable): Promise<string> {
    const chunks: Buffer[] = [];

    for await (const chunk of stream) {
        chunks.push(Buffer.from(chunk));
    }

    return Buffer.concat(chunks).toString();
}
