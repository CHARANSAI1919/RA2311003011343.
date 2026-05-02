import { Request, Response } from 'express';
import { notificationService } from '../services/notificationService';
import { Log } from '../middleware/logger';

export const getNotifications = async (req: Request, res: Response) => {
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const type = req.query.notification_type as string;

    await Log('backend', 'info', 'controller', `Received request: limit=${limit}, page=${page}, type=${type}`);

    try {
        // First, refresh our local cache from the external API
        await notificationService.refreshData();
        
        // Then get the sorted data based on user requirements
        const results = notificationService.getSortedNotifications(limit, type);

        // Simple manual pagination since we don't have a DB to do it for us
        const offset = (page - 1) * limit;
        const pageData = results.slice(offset, offset + limit);

        await Log('backend', 'info', 'controller', `Returning page ${page} with ${pageData.length} items`);
        res.json(pageData);
    } catch (err) {
        await Log('backend', 'error', 'controller', `Critical error in controller: ${err}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
