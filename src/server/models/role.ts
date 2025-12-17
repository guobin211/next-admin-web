import { mysqlTable, varchar, timestamp, text, int, mysqlEnum } from 'drizzle-orm/mysql-core';
import { z } from 'zod';

export const roles = mysqlTable('sys_role', {
    id: varchar('id', { length: 24 })
        .$defaultFn(() => crypto.randomUUID())
        .primaryKey(),
    roleName: varchar('role_name', { length: 50 }).notNull().unique(),
    roleKey: varchar('role_key', { length: 100 }).notNull(),
    roleSort: int('role_sort').notNull().default(0),
    dataScope: mysqlEnum('data_scope', ['all', 'custom', 'dept', 'dept_and_child', 'self']),
    status: mysqlEnum('status', ['normal', 'disabled']).default('normal').notNull(),
    delFlag: mysqlEnum('del_flag', ['normal', 'deleted']).default('normal').notNull(),
    createBy: varchar('create_by', { length: 50 }),
    createTime: timestamp('create_time').defaultNow(),
    updateBy: varchar('update_by', { length: 50 }),
    updateTime: timestamp('update_time'),
    remark: text('remark')
});

export const roleSchema = z.object({
    id: z.string().optional(),
    roleName: z.string().min(1).max(50),
    roleKey: z.string().min(1).max(100),
    roleSort: z.number().int().default(0),
    dataScope: z.enum(['all', 'custom', 'dept', 'dept_and_child', 'self']).optional(),
    status: z.enum(['normal', 'disabled']).default('normal'),
    delFlag: z.enum(['normal', 'deleted']).default('normal'),
    createBy: z.string().max(50).optional(),
    createTime: z.date().optional(),
    updateBy: z.string().max(50).optional(),
    updateTime: z.date().optional(),
    remark: z.string().optional()
});

export const createRoleSchema = roleSchema.omit({
    id: true,
    createTime: true,
    updateTime: true
});

export const updateRoleSchema = roleSchema.partial().required({ id: true });

export type Role = z.infer<typeof roleSchema>;
export type CreateRole = z.infer<typeof createRoleSchema>;
export type UpdateRole = z.infer<typeof updateRoleSchema>;
