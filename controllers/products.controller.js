// controllers/products.controller.js
import productsService from '../services/products.service.js';

class ProductsController {
  
  // GET /api/products - Obtener todos los productos
  async getAllProducts(req, res) {
    try {
      const result = await productsService.getAllProducts();
      
      if (!result.success) {
        return res.status(500).json({
          success: false,
          message: 'Error al obtener los productos',
          error: result.error
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Productos obtenidos correctamente',
        data: result.data,
        total: result.data.length
      });
      
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }
  
  // GET /api/products/:id - Obtener producto por ID
  async getProductById(req, res) {
    try {
      const { id } = req.params;
      
      const result = await productsService.getProductById(id);
      
      if (!result.success) {
        return res.status(404).json({
          success: false,
          message: 'Producto no encontrado',
          error: result.error
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Producto obtenido correctamente',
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
  
  // POST /api/products/create - Crear nuevo producto
  async createProduct(req, res) {
    try {
      const productData = req.body;
      
      // Agregar información del usuario que creó el producto
      productData.creadoPor = req.user.email;
      productData.creadoPorId = req.user.userId;
      
      const result = await productsService.createProduct(productData);
      
      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: 'Error al crear el producto',
          error: result.error
        });
      }
      
      return res.status(201).json({
        success: true,
        message: 'Producto creado exitosamente',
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
  
  // PUT /api/products/:id - Actualizar producto
  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const productData = req.body;
      
      // Agregar información del usuario que actualizó el producto
      productData.actualizadoPor = req.user.email;
      productData.actualizadoPorId = req.user.userId;
      
      const result = await productsService.updateProduct(id, productData);
      
      if (!result.success) {
        return res.status(404).json({
          success: false,
          message: 'Error al actualizar el producto',
          error: result.error
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Producto actualizado correctamente',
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
  
  // DELETE /api/products/:id - Eliminar producto
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      
      const result = await productsService.deleteProduct(id);
      
      if (!result.success) {
        return res.status(404).json({
          success: false,
          message: 'Error al eliminar el producto',
          error: result.error
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Producto eliminado correctamente',
        data: result.data,
        deletedBy: req.user.email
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

export default new ProductsController();