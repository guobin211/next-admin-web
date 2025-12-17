import { mysqlTable, varchar, timestamp, text, int, mysqlEnum } from 'drizzle-orm/mysql-core';
import { z } from 'zod';

export const depts = mysqlTable('sys_dept', {
    id: varchar('id', { length: 24 })
        .$defaultFn(() => crypto.randomUUID())
        .primaryKey(),
    parentId: int('parent_id').notNull().default(0),
    ancestors: varchar('ancestors', { length: 255 }),
    deptName: varchar('dept_name', { length: 50 }).notNull(),
    orderNum: int('order_num').notNull().default(0),
    leader: varchar('leader', { length: 50 }),
    phone: varchar('phone', { length: 20 }),
    email: varchar('email', { length: 100 }),
    status: mysqlEnum('status', ['normal', 'disabled']).default('normal').notNull(),
    delFlag: mysqlEnum('del_flag', ['normal', 'deleted']).default('normal').notNull(),
    createBy: varchar('create_by', { length: 50 }),
    createTime: timestamp('create_time').defaultNow(),
    updateBy: varchar('update_by', { length: 50 }),
    updateTime: timestamp('update_time'),
    remark: text('remark')
});

export const deptSchema = z.object({
    id: z.string().optional(),
    parentId: z.number().int().default(0),
    ancestors: z.string().optional(),
    deptName: z.string().min(1).max(50),
    orderNum: z.number().int().default(0),
    leader: z.string().max(50).optional(),
    phone: z.string().max(20).optional(),
    email: z.email().max(100).optional(),
    status: z.enum(['normal', 'disabled']).default('normal'),
    delFlag: z.enum(['normal', 'deleted']).default('normal'),
    createBy: z.string().max(50).optional(),
    createTime: z.date().optional(),
    updateBy: z.string().max(50).optional(),
    updateTime: z.date().optional(),
    remark: z.string().optional()
});

export const createDeptSchema = deptSchema.omit({
    id: true,
    createTime: true,
    updateTime: true
});

export const updateDeptSchema = deptSchema.partial().required({ id: true });

export type Dept = z.infer<typeof deptSchema>;
export type CreateDept = z.infer<typeof createDeptSchema>;
export type UpdateDept = z.infer<typeof updateDeptSchema>;
