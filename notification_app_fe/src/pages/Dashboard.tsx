import React, { useState } from 'react';
import { 
    Container, Typography, Box, Paper, Grid, 
    Pagination, FormControl, InputLabel, Select, MenuItem,
    CircularProgress, Alert
} from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import NotificationCard from '../components/NotificationCard';
import type { NotificationType } from '../state/types';
import { Log } from '../utils/logger';

const Dashboard: React.FC = () => {
    // Local state for UI controls
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [type, setType] = useState<NotificationType>('All');

    // Fetching data using our custom hook
    const { notifications, loading, error } = useNotifications(limit, page, type);

    /**
     * Handlers for user interactions.
     * We log these to track user behavior as per requirements.
     */
    const onPageChange = (_: any, newPage: number) => {
        setPage(newPage);
        Log('info', 'page', `User navigated to page ${newPage}`);
    };

    const onFilterChange = (event: any) => {
        const selectedType = event.target.value;
        setType(selectedType);
        setPage(1); // Reset to first page when filter changes
        Log('info', 'page', `User applied filter: ${selectedType}`);
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                Campus Notification Dashboard
            </Typography>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                    <Grid item sx={{ width: { xs: '100%', sm: '50%' } }}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Filter by Type</InputLabel>
                            <Select value={type} label="Filter by Type" onChange={onFilterChange}>
                                <MenuItem value="All">All Notifications</MenuItem>
                                <MenuItem value="Placement">Placements (High Priority)</MenuItem>
                                <MenuItem value="Result">Results (Medium Priority)</MenuItem>
                                <MenuItem value="Event">Events (Low Priority)</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item sx={{ width: { xs: '100%', sm: '50%' } }}>
                         <FormControl fullWidth size="small">
                            <InputLabel>Items per Page</InputLabel>
                            <Select 
                                value={limit} 
                                label="Items per Page" 
                                onChange={(e) => {
                                    setLimit(e.target.value as number);
                                    setPage(1);
                                }}
                            >
                                <MenuItem value={5}>5</MenuItem>
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={20}>20</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    <CircularProgress />
                </Box>
            ) : error ? (
                <Alert severity="error">{error}</Alert>
            ) : (
                <>
                    <Box>
                        {notifications.map((n) => (
                            <NotificationCard key={n.id} notification={n} />
                        ))}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                        <Pagination 
                            count={5} // Assuming 5 pages for demo
                            page={page} 
                            onChange={onPageChange} 
                            color="primary" 
                        />
                    </Box>
                </>
            )}
        </Container>
    );
};

export default Dashboard;
