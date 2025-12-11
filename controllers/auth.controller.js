// controllers/auth.controller.js
import authService from '../services/auth.service.js';
import userModel from '../models/user.model.js';

class AuthController {
  
  // POST /auth/login - Autenticar usuario
  async login(req, res) {
    try {
      const { email, password } = req.body;
      
      const result = await authService.login(email, password);
      
      if (!result.success) {
        return res.status(401).json({
          success: false,
          message: 'Autenticación fallida',
          error: result.error
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Autenticación exitosa',
        data: result.data
      });
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }
  
  // GET /auth/verify - Verificar token
  async verifyToken(req, res) {
    try {
      // El middleware ya verificó el token, solo devolver la info
      return res.status(200).json({
        success: true,
        message: 'Token válido',
        data: {
          user: req.user
        }
      });
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }
  
  // POST /auth/refresh - Refrescar token
  async refreshToken(req, res) {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Token no proporcionado',
          error: 'Se requiere un token para refrescar'
        });
      }
      
      const token = authHeader.substring(7);
      
      const result = await authService.refreshToken(token);
      
      if (!result.success) {
        return res.status(401).json({
          success: false,
          message: 'Error al refrescar token',
          error: result.error
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Token refrescado exitosamente',
        data: result.data
      });
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }
  
  // GET /auth/me - Obtener información del usuario autenticado
  async getCurrentUser(req, res) {
    try {
      const userId = req.user.userId;
      
      const result = await userModel.getById(userId);
      
      if (!result.success) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado',
          error: result.error
        });
      }
      
      // No devolver la contraseña
      const { password, ...userSinPassword } = result.data;
      
      return res.status(200).json({
        success: true,
        message: 'Usuario obtenido correctamente',
        data: userSinPassword
      });
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }
}

export default new AuthController();