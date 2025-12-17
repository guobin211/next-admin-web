import { mysqlTable, varchar, primaryKey } from 'drizzle-orm/mysql-core';
import { z } from 'zod';

export const userRoles = mysqlTable(
    'sys_user_role',
    {
        userId: varchar('user_id', { length: 24 }).notNull(),
        roleId: varchar('role_id', { length: 24 }).notNull()
    },
    (table) => [primaryKey({ columns: [table.userId, table.roleId] })]
);

export const roleMenus = mysqlTable(
    'sys_role_menu',
    {
        roleId: varchar('role_id', { length: 24 }).notNull(),
        menuId: varchar('menu_id', { length: 24 }).notNull()
    },
    (table) => [primaryKey({ columns: [table.roleId, table.menuId] })]
);

export const userRoleSchema = z.object({
    userId: z.string(),
    roleId: z.string()
});

export const roleMenuSchema = z.object({
    roleId: z.string(),
    menuId: z.string()
});

export type UserRole = z.infer<typeof userRoleSchema>;
export type RoleMenu = z.infer<typeof roleMenuSchema>;
