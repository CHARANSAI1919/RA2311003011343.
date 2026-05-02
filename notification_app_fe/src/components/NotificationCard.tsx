import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import type { CampusNotification } from '../state/types';
import { Log } from '../utils/logger';

interface Props {
    notification: CampusNotification;
}

const getPriorityColor = (type: string) => {
    switch (type) {
        case 'Placement': return 'error';
        case 'Result': return 'warning';
        case 'Event': return 'info';
        default: return 'default';
    }
};

const NotificationCard: React.FC<Props> = ({ notification }) => {
    const handleHover = () => {
        // Just an example of logging UI action
        // Log('debug', 'component', `User hovered over notification: ${notification.id}`);
    };

    return (
        <Card 
            sx={{ 
                mb: 2, 
                borderLeft: 6, 
                borderColor: `${getPriorityColor(notification.type)}.main`,
                animation: 'fadeIn 0.5s ease-in-out',
                '@keyframes fadeIn': {
                    from: { opacity: 0, transform: 'translateY(10px)' },
                    to: { opacity: 1, transform: 'translateY(0)' }
                },
                transition: 'transform 0.2s ease',
                '&:hover': {
                    transform: 'scale(1.01)',
                    boxShadow: 4
                }
            }}
            onMouseEnter={handleHover}
        >
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Chip 
                        label={notification.type} 
                        color={getPriorityColor(notification.type) as any} 
                        size="small" 
                    />
                    <Typography variant="caption" color="textSecondary">
                        {new Date(notification.timestamp).toLocaleString()}
                    </Typography>
                </Box>
                <Typography variant="body1">
                    {notification.message}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default NotificationCard;
