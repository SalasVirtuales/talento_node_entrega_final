// middlewares/auth.middleware.js
import jwt from 'jsonwebtoken';

class AuthMiddleware {
  
  // Verificar token JWT
  verifyToken(req, res, next) {
    try {
      // Obtener el header de autorización
      const authHeader = req.headers.authorization;
      
      // Verificar que existe el header
      if (!authHeader) {
        return res.status(401).json({
          success: false,
          message: 'Token no proporcionado',
          error: 'Se requiere autenticación para acceder a este recurso'
        });
      }
      
      // Verificar que el formato sea "Bearer <token>"
      if (!authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Formato de token inválido',
          error: 'El token debe tener el formato: Bearer <token>'
        });
      }
      
      // Extraer el token (remover "Bearer ")
      const token = authHeader.substring(7);
      
      // Verificar el token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Agregar la información del usuario al request
      req.user = decoded;
      
      // Continuar con el siguiente middleware o controlador
      next();
      
    } catch (error) {
      // Token inválido o expirado
      if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
          success: false,
          message: 'Token inválido',
          error: 'El token proporcionado no es válido'
        });
      }
      
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Token expirado',
          error: 'El token ha expirado. Por favor, inicia sesión nuevamente'
        });
      }
      
      return res.status(500).json({
        success: false,
        message: 'Error al verificar token',
        error: error.message
      });
    }
  }
  
  // Verificar rol de administrador
  verifyAdmin(req, res, next) {
    try {
      // Este middleware debe ejecutarse después de verifyToken
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Usuario no autenticado',
          error: 'Debe estar autenticado para acceder a este recurso'
        });
      }
      
      // Verificar que el usuario tenga rol de admin
      if (req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Acceso denegado',
          error: 'No tienes permisos suficientes para realizar esta acción'
        });
      }
      
      // El usuario es admin, continuar
      next();
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error al verificar permisos',
        error: error.message
      });
    }
  }
  
  // Verificar que el usuario sea propietario del recurso o admin
  verifyOwnerOrAdmin(req, res, next) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Usuario no autenticado',
          error: 'Debe estar autenticado para acceder a este recurso'
        });
      }
      
      // Si es admin, puede acceder a cualquier recurso
      if (req.user.role === 'admin') {
        return next();
      }
      
      // Si no es admin, verificar que sea el propietario
      const resourceUserId = req.params.userId || req.body.userId;
      
      if (req.user.userId !== resourceUserId) {
        return res.status(403).json({
          success: false,
          message: 'Acceso denegado',
          error: 'Solo puedes acceder a tus propios recursos'
        });
      }
      
      next();
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error al verificar permisos',
        error: error.message
      });
    }
  }
}

export default new AuthMiddleware();