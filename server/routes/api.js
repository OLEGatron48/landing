import express from 'express';
import authController from '../controllers/UserController.js';
import authMiddleware from "../Midleware/authMiddlewire.js"; // исправлена опечатка
import multer from 'multer';


const upload = multer();

const router = express.Router();

router.post('/register', upload.none(), authController.register.bind(authController));
router.post('/login', upload.none(), authController.login.bind(authController));
router.post('/refresh-token', authController.refreshToken.bind(authController));
router.post('/logout', authController.logout.bind(authController));
router.get('/profile', authMiddleware, authController.getProfile.bind(authController));
router.get('/user/:id', authMiddleware, authController.getUserById.bind(authController));
router.get('/users/:id', authMiddleware, authController.getAllUsers.bind(authController));
router.get('/delete/:id', authMiddleware, authController.deleteUser.bind(authController))

router.get('/', (req, res) => {
    res.json({ message: 'удача' });
});

export default router;