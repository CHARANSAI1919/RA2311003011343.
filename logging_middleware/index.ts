import axios from 'axios';

export type Stack = 'backend' | 'frontend';
export type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type BackendPackage = 'cache' | 'controller' | 'cron_job' | 'db' | 'domain' | 'handler' | 'repository' | 'route' | 'service';
export type FrontendPackage = 'api' | 'component' | 'hook' | 'page' | 'state' | 'style';
export type CommonPackage = 'auth' | 'config' | 'middleware' | 'utils';
export type Package = BackendPackage | FrontendPackage | CommonPackage;

const LOG_API_URL = 'http://20.207.122.201/evaluation-service/logs';

export async function Log(stack: Stack, level: Level, pkg: Package, message: string) {
    const logData = {
        stack,
        level,
        package: pkg,
        message,
        timestamp: new Date().toISOString()
    };

    console.log(`[${stack.toUpperCase()}] [${level.toUpperCase()}] [${pkg}] ${message}`);

    try {
        await axios.post(LOG_API_URL, logData);
    } catch (error) {
        console.error('Failed to send log to server:', error instanceof Error ? error.message : error);
    }
}
