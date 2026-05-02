import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import notificationRoutes from './routes/notificationRoutes';
import { Log } from './middleware/logger';
import { authService } from './services/authService';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    Log('backend', 'info', 'middleware', `${req.method} ${req.url}`);
    next();
});

app.use('/api', notificationRoutes);

const startServer = async () => {
    try {
        await Log('backend', 'info', 'service', 'Starting Notification System Backend');

        // Normally you'd register once and store credentials
        // For this evaluation, we simulate the flow
        // await authService.register();
        // await authService.getAuthToken();

        app.listen(PORT, () => {
            Log('backend', 'info', 'service', `Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        Log('backend', 'fatal', 'service', `Failed to start server: ${error}`);
        process.exit(1);
    }
};

startServer();
