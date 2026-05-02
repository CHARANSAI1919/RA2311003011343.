import { Router } from 'express';
import { getNotifications } from '../controllers/notificationController';
import { proxyLog } from '../controllers/logController';

const router = Router();

router.get('/notifications', getNotifications);
router.post('/logs', proxyLog);

export default router;
