// routes/products.routes.js
import express from 'express';
import productsController from '../controllers/products.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

// Rutas públicas (sin autenticación)
// GET /api/products - Obtener todos los productos (público)
router.get('/', productsController.getAllProducts.bind(productsController));

// GET /api/products/:id - Obtener un producto por ID (público)
router.get('/:id', productsController.getProductById.bind(productsController));

// Rutas protegidas (requieren autenticación)
// POST /api/products/create - Crear un nuevo producto (requiere autenticación)
router.post(
  '/create',
  authMiddleware.verifyToken.bind(authMiddleware),
  productsController.createProduct.bind(productsController)
);

// DELETE /api/products/:id - Eliminar un producto (requiere autenticación y rol admin)
router.delete(
  '/:id',
  authMiddleware.verifyToken.bind(authMiddleware),
  authMiddleware.verifyAdmin.bind(authMiddleware),
  productsController.deleteProduct.bind(productsController)
);

// PUT /api/products/:id - Actualizar un producto (requiere autenticación)
router.put(
  '/:id',
  authMiddleware.verifyToken.bind(authMiddleware),
  productsController.updateProduct.bind(productsController)
);

export default router;