export interface CampusNotification {
    id: string;
    type: 'Placement' | 'Result' | 'Event';
    message: string;
    timestamp: string;
    isRead?: boolean;
}

export type NotificationType = 'Placement' | 'Result' | 'Event' | 'All';

export const DUMMY = 'force-module';

