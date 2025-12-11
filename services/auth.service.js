// services/auth.service.js
import jwt from 'jsonwebtoken';
import userModel from '../models/user.model.js';

class AuthService {
  
  // Validar credenciales y generar token
  async login(email, password) {
    try {
      // Validar que se recibieron las credenciales
      if (!email || !password) {
        return {
          success: false,
          error: 'Email y contraseña son requeridos'
        };
      }
      
      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return {
          success: false,
          error: 'Formato de email inválido'
        };
      }
      
      // Buscar usuario en la base de datos
      const userResult = await userModel.getByEmail(email);
      
      if (!userResult.success) {
        return {
          success: false,
          error: 'Credenciales inválidas'
        };
      }
      
      const usuario = userResult.data;
      
      // Verificar que el usuario esté activo
      if (!usuario.activo) {
        return {
          success: false,
          error: 'Usuario inactivo. Contacte al administrador'
        };
      }
      
      // Verificar contraseña
      // NOTA: En producción, usar bcrypt para comparar hashes
      if (usuario.password !== password) {
        return {
          success: false,
          error: 'Credenciales inválidas'
        };
      }
      
      // Generar token JWT
      const token = this.generateToken({
        userId: usuario.id,
        email: usuario.email,
        role: usuario.role,
        nombre: usuario.nombre
      });
      
      return {
        success: true,
        data: {
          token,
          type: 'Bearer',
          expiresIn: '24h',
          user: {
            id: usuario.id,
            email: usuario.email,
            nombre: usuario.nombre,
            role: usuario.role
          }
        }
      };
      
    } catch (error) {
      console.error('Error en AuthService.login:', error);
      return {
        success: false,
        error: 'Error al autenticar usuario'
      };
    }
  }
  
  // Generar token JWT
  generateToken(payload) {
    return jwt.sign(
      payload,
      process.env.JWT_SECRET,
      {
        expiresIn: '24h',
        issuer: 'mi-proyecto-express',
        audience: 'mi-proyecto-express-users'
      }
    );
  }
  
  // Verificar token JWT
  verifyToken(token) {
    try {
      const decoded = jwt.verify(
        token, 
        process.env.JWT_SECRET,
        {
          issuer: 'mi-proyecto-express',
          audience: 'mi-proyecto-express-users'
        }
      );
      
      return {
        success: true,
        data: decoded
      };
    } catch (error) {
      return {
        success: false,
        error: 'Token inválido o expirado'
      };
    }
  }
  
  // Refrescar token (generar uno nuevo)
  async refreshToken(oldToken) {
    try {
      const verifyResult = this.verifyToken(oldToken);
      
      if (!verifyResult.success) {
        return {
          success: false,
          error: 'Token inválido'
        };
      }
      
      const { userId, email, role, nombre } = verifyResult.data;
      
      // Generar nuevo token
      const newToken = this.generateToken({
        userId,
        email,
        role,
        nombre
      });
      
      return {
        success: true,
        data: {
          token: newToken,
          type: 'Bearer',
          expiresIn: '24h'
        }
      };
      
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new AuthService();