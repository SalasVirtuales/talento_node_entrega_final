// routes/auth.routes.js
import express from 'express';
import authController from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

// POST /auth/login - Autenticar usuario y generar token
router.post('/login', authController.login.bind(authController));

// GET /auth/verify - Verificar token
router.get(
  '/verify',
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.verifyToken.bind(authController)
);

// POST /auth/refresh - Refrescar token
router.post('/refresh', authController.refreshToken.bind(authController));

// GET /auth/me - Obtener información del usuario autenticado
router.get(
  '/me',
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.getCurrentUser.bind(authController)
);

export default router;