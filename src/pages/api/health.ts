import type { NextApiRequest, NextApiResponse } from 'next';

export type ApiResponse<T = any, E = any> = {
    code: number;
    data: T;
    msg: string;
    errors?: E;
    trace?: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResponse>) {
    try {
        const query = req.query;
        const body = req.body;
        const headers = req.headers;
        const cookies = req.cookies;
        res.status(200).json({
            code: 0,
            data: {
                query,
                body,
                headers,
                cookies,
                url: req.url
            },
            msg: 'ok'
        });
    } catch (error) {
        console.error(error);
        res.status(200).json({
            code: -1,
            data: {},
            msg: 'error',
            errors: error
        });
    }
}
