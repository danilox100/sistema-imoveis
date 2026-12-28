import { Router } from 'express';
import UserController from './controllers/UserController.js';
import SessionController from './controllers/SessionController.js';
import auth from './middlewares/auth.js';

const router = Router();

router.post('/createusers', UserController.createUser);
router.post('/session', SessionController.createSession);

router.get('/listusers', auth, UserController.findAllUsers);

export default router;
