import { Router } from 'express';
import multer from 'multer';
import uploadConfig from './middlewares/upload.js';

import UserController from './controllers/UserController.js';
import SessionController from './controllers/SessionController.js';
import auth from './middlewares/auth.js';
import ImobiController from './controllers/ImobiController.js';

const router = Router();
const upload = multer(uploadConfig);

router.post('/createusers', UserController.createUser);
router.post('/session', SessionController.createSession);
router.get('/listusers', auth, UserController.findAllUsers);
router.post(
  '/createimobi',
  upload.single('thumb'),
  auth,
  ImobiController.createImobi,
);
router.get('/listimobi', auth, ImobiController.findAllImobi);
router.get('/listimobi/:id', auth, ImobiController.findImobi);

export default router;
