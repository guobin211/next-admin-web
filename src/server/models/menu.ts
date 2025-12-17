import { mysqlTable, varchar, timestamp, text, int, boolean, mysqlEnum } from 'drizzle-orm/mysql-core';
import { z } from 'zod';

export const menus = mysqlTable('sys_menu', {
    id: varchar('id', { length: 24 })
        .$defaultFn(() => crypto.randomUUID())
        .primaryKey(),
    parentId: int('parent_id').notNull().default(0),
    ancestors: varchar('ancestors', { length: 255 }),
    menuName: varchar('menu_name', { length: 50 }).notNull(),
    menuType: mysqlEnum('menu_type', ['directory', 'menu', 'button']).notNull(),
    path: varchar('path', { length: 200 }),
    component: varchar('component', { length: 255 }),
    perms: varchar('perms', { length: 100 }),
    icon: varchar('icon', { length: 100 }),
    orderNum: int('order_num').notNull().default(0),
    query: varchar('query', { length: 255 }),
    isFrame: boolean('is_frame').notNull().default(false),
    isCache: boolean('is_cache').notNull().default(false),
    status: mysqlEnum('status', ['normal', 'disabled']).default('normal').notNull(),
    delFlag: mysqlEnum('del_flag', ['normal', 'deleted']).default('normal').notNull(),
    createBy: varchar('create_by', { length: 50 }),
    createTime: timestamp('create_time').defaultNow(),
    updateBy: varchar('update_by', { length: 50 }),
    updateTime: timestamp('update_time'),
    remark: text('remark')
});

export const menuSchema = z.object({
    id: z.string().optional(),
    parentId: z.number().int().default(0),
    ancestors: z.string().optional(),
    menuName: z.string().min(1).max(50),
    menuType: z.enum(['directory', 'menu', 'button']),
    path: z.string().max(200).optional(),
    component: z.string().max(255).optional(),
    perms: z.string().max(100).optional(),
    icon: z.string().max(100).optional(),
    orderNum: z.number().int().default(0),
    query: z.string().max(255).optional(),
    isFrame: z.boolean().default(false),
    isCache: z.boolean().default(false),
    status: z.enum(['normal', 'disabled']).default('normal'),
    delFlag: z.enum(['normal', 'deleted']).default('normal'),
    createBy: z.string().max(50).optional(),
    createTime: z.date().optional(),
    updateBy: z.string().max(50).optional(),
    updateTime: z.date().optional(),
    remark: z.string().optional()
});

export const createMenuSchema = menuSchema.omit({
    id: true,
    createTime: true,
    updateTime: true
});

export const updateMenuSchema = menuSchema.partial().required({ id: true });

export type Menu = z.infer<typeof menuSchema>;
export type CreateMenu = z.infer<typeof createMenuSchema>;
export type UpdateMenu = z.infer<typeof updateMenuSchema>;
