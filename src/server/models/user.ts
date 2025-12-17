import { mysqlTable, varchar, timestamp, text, mysqlEnum } from 'drizzle-orm/mysql-core';
import { z } from 'zod';

export const users = mysqlTable('sys_user', {
    id: varchar('id', { length: 24 })
        .$defaultFn(() => crypto.randomUUID())
        .primaryKey(),
    deptId: varchar('dept_id', { length: 24 }),
    userName: varchar('user_name', { length: 50 }).notNull().unique(),
    nickName: varchar('nick_name', { length: 50 }).notNull(),
    userType: mysqlEnum('user_type', ['00', '01']).default('01').notNull(),
    email: varchar('email', { length: 100 }),
    phoneNumber: varchar('phone_number', { length: 20 }),
    idCard: varchar('id_card', { length: 18 }),
    sex: mysqlEnum('sex', ['0', '1', '2']).default('2').notNull(),
    avatar: varchar('avatar', { length: 255 }),
    password: varchar('password', { length: 255 }).notNull(),
    status: mysqlEnum('status', ['0', '1']).default('0').notNull(),
    delFlag: mysqlEnum('del_flag', ['0', '2']).default('0').notNull(),
    loginIp: varchar('login_ip', { length: 50 }),
    loginDate: timestamp('login_date'),
    createBy: varchar('create_by', { length: 50 }),
    createTime: timestamp('create_time').defaultNow(),
    updateBy: varchar('update_by', { length: 50 }),
    updateTime: timestamp('update_time'),
    remark: text('remark')
});

export const userSchema = z.object({
    id: z.string().optional(),
    deptId: z.string().optional(),
    userName: z.string().min(1).max(50),
    nickName: z.string().min(1).max(50),
    userType: z.enum(['00', '01']).default('01'),
    email: z.email().optional(),
    phoneNumber: z.string().max(20).optional(),
    idCard: z.string().length(18).optional(),
    sex: z.enum(['0', '1', '2']).default('2'),
    avatar: z.string().max(255).optional(),
    password: z.string().min(6).max(255),
    status: z.enum(['0', '1']).default('0'),
    delFlag: z.enum(['0', '2']).default('0'),
    loginIp: z.string().max(50).optional(),
    loginDate: z.date().optional(),
    createBy: z.string().max(50).optional(),
    createTime: z.date().optional(),
    updateBy: z.string().max(50).optional(),
    updateTime: z.date().optional(),
    remark: z.string().optional()
});

export const createUserSchema = userSchema.omit({
    id: true,
    createTime: true,
    updateTime: true,
    loginDate: true
});

export const updateUserSchema = userSchema.partial().required({ id: true });

export type User = z.infer<typeof userSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
