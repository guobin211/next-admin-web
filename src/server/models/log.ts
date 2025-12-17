import { mysqlTable, varchar, timestamp, text } from 'drizzle-orm/mysql-core';
import { z } from 'zod';

export const loginLogs = mysqlTable('sys_login_log', {
    id: varchar('id', { length: 24 })
        .$defaultFn(() => crypto.randomUUID())
        .primaryKey(),
    userName: varchar('user_name', { length: 50 }),
    ipAddress: varchar('ip_address', { length: 50 }),
    loginLocation: varchar('login_location', { length: 255 }),
    browser: varchar('browser', { length: 100 }),
    os: varchar('os', { length: 100 }),
    status: varchar('status', { length: 1 }).notNull().default('0'),
    msg: text('msg'),
    loginTime: timestamp('login_time').defaultNow()
});

export const operLogs = mysqlTable('sys_oper_log', {
    id: varchar('id', { length: 24 })
        .$defaultFn(() => crypto.randomUUID())
        .primaryKey(),
    title: varchar('title', { length: 50 }),
    businessType: varchar('business_type', { length: 20 }),
    method: varchar('method', { length: 100 }),
    requestMethod: varchar('request_method', { length: 10 }),
    operatorType: varchar('operator_type', { length: 10 }),
    operName: varchar('oper_name', { length: 50 }),
    deptName: varchar('dept_name', { length: 50 }),
    operUrl: varchar('oper_url', { length: 255 }),
    operIp: varchar('oper_ip', { length: 50 }),
    operLocation: varchar('oper_location', { length: 255 }),
    operParam: text('oper_param'),
    jsonResult: text('json_result'),
    status: varchar('status', { length: 1 }).notNull().default('0'),
    errorMsg: text('error_msg'),
    operTime: timestamp('oper_time').defaultNow()
});

export const loginLogSchema = z.object({
    id: z.string().optional(),
    userName: z.string().max(50).optional(),
    ipAddress: z.string().max(50).optional(),
    loginLocation: z.string().max(255).optional(),
    browser: z.string().max(100).optional(),
    os: z.string().max(100).optional(),
    status: z.enum(['0', '1']).default('0'),
    msg: z.string().optional(),
    loginTime: z.date().optional()
});

export const operLogSchema = z.object({
    id: z.string().optional(),
    title: z.string().max(50).optional(),
    businessType: z.string().max(20).optional(),
    method: z.string().max(100).optional(),
    requestMethod: z.string().max(10).optional(),
    operatorType: z.string().max(10).optional(),
    operName: z.string().max(50).optional(),
    deptName: z.string().max(50).optional(),
    operUrl: z.string().max(255).optional(),
    operIp: z.string().max(50).optional(),
    operLocation: z.string().max(255).optional(),
    operParam: z.string().optional(),
    jsonResult: z.string().optional(),
    status: z.enum(['0', '1']).default('0'),
    errorMsg: z.string().optional(),
    operTime: z.date().optional()
});

export type LoginLog = z.infer<typeof loginLogSchema>;
export type OperLog = z.infer<typeof operLogSchema>;
