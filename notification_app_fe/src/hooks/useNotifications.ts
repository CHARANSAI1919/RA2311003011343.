import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import type { CampusNotification, NotificationType } from '../state/types';
import { Log } from '../utils/logger';

const API_BASE_URL = 'http://localhost:5000/api';

export const useNotifications = (limit: number = 10, page: number = 1, type: NotificationType = 'All') => {
    const [notifications, setNotifications] = useState<CampusNotification[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNotifications = useCallback(async () => {
        setLoading(true);
        await Log('info', 'hook', `Fetching notifications: limit=${limit}, page=${page}, type=${type}`);
        
        try {
            const params: any = { limit, page };
            if (type !== 'All') {
                params.notification_type = type;
            }

            const response = await axios.get(`${API_BASE_URL}/notifications`, { params });
            setNotifications(response.data);
            setError(null);
            await Log('info', 'hook', `Successfully fetched ${response.data.length} notifications`);
        } catch (err) {
            const msg = err instanceof Error ? err.message : 'Failed to fetch';
            setError(msg);
            await Log('error', 'hook', `Error fetching notifications: ${msg}`);
        } finally {
            setLoading(false);
        }
    }, [limit, page, type]);

    useEffect(() => {
        fetchNotifications();
    }, [fetchNotifications]);

    return { notifications, loading, error, refetch: fetchNotifications };
};
