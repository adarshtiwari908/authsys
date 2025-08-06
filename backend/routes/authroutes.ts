import { signup, login, logout } from '../controllers/authcontroller.js';
import express from 'express';

const router = express.Router();


router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);

export default router;