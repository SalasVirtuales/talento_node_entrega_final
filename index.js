import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

// Cargar variables de entorno PRIMERO
dotenv.config();

// Importar configuración de Firebase (esto conectará automáticamente)
import './config/firebase.config.js';

// Importar rutas
import productsRoutes from './routes/products.routes.js';
import authRoutes from './routes/auth.routes.js';

// Crear instancia de Express
const app = express();

// Obtener puerto desde variables de entorno o usar 3000 por defecto
const PORT = process.env.PORT || 3000;

// ========================================
// MIDDLEWARES GLOBALES
// ========================================

// Configurar CORS para permitir peticiones de origen cruzado
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Configurar body-parser para interpretar JSON
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ========================================
// RUTAS
// ========================================

// Ruta de prueba (health check)
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🚀 Servidor funcionando correctamente',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/',
      products: '/api/products',
      auth: '/auth/login'
    }
  });
});

// Rutas de productos
app.use('/api/products', productsRoutes);

// Rutas de autenticación
app.use('/auth', authRoutes);

// ========================================
// MIDDLEWARE PARA RUTAS NO ENCONTRADAS (404)
// ========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `❌ Ruta no encontrada: ${req.method} ${req.originalUrl}`,
    error: 'La ruta solicitada no existe en este servidor'
  });
});

// ========================================
// INICIAR SERVIDOR
// ========================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 SERVIDOR EXPRESS INICIADO');
  console.log('='.repeat(50));
  console.log(`👉 Puerto: ${PORT}`);
  console.log(`👉 URL: http://localhost:${PORT}`);
  console.log(`👉 Entorno: ${process.env.NODE_ENV}`);
  console.log(`👉 Hora de inicio: ${new Date().toLocaleString()}`);
  console.log('='.repeat(50));
  console.log('👉 RUTAS DISPONIBLES:');
  console.log('   GET    http://localhost:' + PORT + '/');
  console.log('   GET    http://localhost:' + PORT + '/api/products');
  console.log('   GET    http://localhost:' + PORT + '/api/products/:id');
  console.log('   POST   http://localhost:' + PORT + '/api/products/create');
  console.log('   DELETE http://localhost:' + PORT + '/api/products/:id');
  console.log('   POST   http://localhost:' + PORT + '/auth/login');
  console.log('='.repeat(50));
});