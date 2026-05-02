import axios from 'axios';
import { Log } from '../middleware/logger';
import dotenv from 'dotenv';

dotenv.config();

export class AuthService {
    private clientID: string = process.env.CLIENT_ID || '';
    private clientSecret: string = process.env.CLIENT_SECRET || '';
    private accessToken: string = '';

    /**
     * Attempts to get a fresh Bearer token from the evaluation service.
     * Uses credentials from the .env file.
     */
    async getAuthToken() {
        if (this.accessToken) return this.accessToken;

        await Log('backend', 'info', 'auth', 'Fetching auth token from evaluation service');
        
        try {
            const response = await axios.post('http://20.207.122.201/evaluation-service/auth', {
                companyName: process.env.COMPANY_NAME,
                clientID: this.clientID,
                clientSecret: this.clientSecret,
                name: process.env.NAME,
                rollNo: process.env.ROLL_NO,
                email: process.env.EMAIL,
                accessCode: process.env.ACCESS_CODE
            });

            this.accessToken = response.data.access_token;
            await Log('backend', 'info', 'auth', 'New session token established');
            return this.accessToken;
        } catch (error) {
            const errorMsg = axios.isAxiosError(error) ? 
                JSON.stringify(error.response?.data) : 
                (error instanceof Error ? error.message : 'Unknown Auth Error');
            
            await Log('backend', 'error', 'auth', `Auth failed for session: ${errorMsg}`);
            throw new Error(`Authentication failed: ${errorMsg}`);
        }
    }

    /**
     * One-time registration helper if needed
     */
    async register() {
        await Log('backend', 'info', 'auth', 'Executing registration flow');
        try {
            const response = await axios.post('http://20.207.122.201/evaluation-service/register', {
                companyName: process.env.COMPANY_NAME,
                ownerName: process.env.NAME,
                rollNo: process.env.ROLL_NO,
                ownerEmail: process.env.EMAIL,
                accessCode: process.env.ACCESS_CODE
            });
            return response.data;
        } catch (error) {
            await Log('backend', 'error', 'auth', 'Registration failed');
            throw error;
        }
    }
}

export const authService = new AuthService();
