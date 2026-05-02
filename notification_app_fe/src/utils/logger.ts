import axios from 'axios';

export type Stack = 'backend' | 'frontend';
export type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type FrontendPackage = 'api' | 'component' | 'hook' | 'page' | 'state' | 'style';
export type CommonPackage = 'auth' | 'config' | 'middleware' | 'utils';
export type Package = FrontendPackage | CommonPackage;

const LOG_API_URL = 'http://localhost:5000/api/logs';

export async function Log(level: Level, pkg: Package, message: string) {
    const logData = {
        stack: 'frontend',
        level,
        package: pkg,
        message,
        timestamp: new Date().toISOString()
    };

    console.log(`[FRONTEND] [${level.toUpperCase()}] [${pkg}] ${message}`);

    try {
        await axios.post(LOG_API_URL, logData);
    } catch (error) {
        console.error('Failed to send log to server:', error);
    }
}
