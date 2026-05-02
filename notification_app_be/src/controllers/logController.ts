import { Request, Response } from 'express';
import { Log } from '../middleware/logger';

export const proxyLog = async (req: Request, res: Response) => {
    const { level, package: pkg, message } = req.body;

    try {
        // Proxy the frontend log to the evaluation server using the existing backend Log function
        await Log('frontend', level, pkg, message);
        res.status(200).json({ success: true });
    } catch (error) {
        // Don't fail the request if logging fails, but acknowledge the attempt
        res.status(200).json({ success: false, error: 'Logging failed but request received' });
    }
};
