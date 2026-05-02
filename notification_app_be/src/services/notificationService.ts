import axios from 'axios';
import { Log } from '../middleware/logger';
import { authService } from './authService';

export interface Notification {
    id: string;
    type: 'Placement' | 'Result' | 'Event';
    message: string;
    timestamp: string;
}

// Mapping types to priority levels. Lower number = Higher priority.
// 1: Placement (Top Priority)
// 2: Result (Medium Priority)
// 3: Event (Low Priority)
const PRIORITY_MAP: Record<string, number> = {
    'Placement': 1,
    'Result': 2,
    'Event': 3
};

export class NotificationService {
    // We store fetched notifications in-memory as per requirements (No DB)
    private cachedNotifications: Notification[] = [];

    /**
     * Grabs the latest notifications from the external evaluation API.
     */
    async refreshData(): Promise<Notification[]> {
        await Log('backend', 'info', 'service', 'Syncing notifications with external provider');
        try {
            // First, ensure we have a valid token
            const token = await authService.getAuthToken();
            
            const apiResponse = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            this.cachedNotifications = apiResponse.data;
            await Log('backend', 'info', 'service', `Found ${this.cachedNotifications.length} items to process`);
            return this.cachedNotifications;
        } catch (err) {
            await Log('backend', 'error', 'service', `API Fetch Error: ${err instanceof Error ? err.message : 'Unknown'}`);
            throw err;
        }
    }

    /**
     * Handles the sorting and filtering logic.
     * This is where the priority system is enforced.
     */
    getSortedNotifications(maxItems: number = 10, category?: string): Notification[] {
        let list = [...this.cachedNotifications];

        // Filter by type if the user asked for it
        if (category && category !== 'All') {
            list = list.filter(item => item.type.toLowerCase() === category.toLowerCase());
        }

        /**
         * Core Sorting Algorithm:
         * 1. Sort by Priority Level (Placement first)
         * 2. Sort by Recency (Latest first)
         */
        list.sort((a, b) => {
            const rankA = PRIORITY_MAP[a.type] || 99;
            const rankB = PRIORITY_MAP[b.type] || 99;

            // If priorities differ, sort by rank
            if (rankA !== rankB) {
                return rankA - rankB;
            }

            // Same priority? Use the timestamp to find the latest one
            const timeA = new Date(a.timestamp).getTime();
            const timeB = new Date(b.timestamp).getTime();
            return timeB - timeA;
        });

        // Slice it to return only the requested number of items
        return list.slice(0, maxItems);
    }
}

export const notificationService = new NotificationService();
