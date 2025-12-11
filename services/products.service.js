// services/products.service.js
import productModel from '../models/product.model.js';

class ProductsService {
  
  // Obtener todos los productos
  async getAllProducts() {
    try {
      const result = await productModel.getAll();
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Obtener producto por ID
  async getProductById(id) {
    try {
      const result = await productModel.getById(id);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Crear nuevo producto
  async createProduct(productData) {
    try {
      // Validaciones
      if (!productData.nombre || !productData.precio) {
        return {
          success: false,
          error: 'Los campos nombre y precio son obligatorios'
        };
      }
      
      if (typeof productData.precio !== 'number' || productData.precio <= 0) {
        return {
          success: false,
          error: 'El precio debe ser un número mayor a 0'
        };
      }
      
      const result = await productModel.create(productData);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Eliminar producto
  async deleteProduct(id) {
    try {
      const result = await productModel.delete(id);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Actualizar producto
  async updateProduct(id, productData) {
    try {
      const result = await productModel.update(id, productData);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Buscar productos por nombre
  async searchProducts(searchTerm) {
    try {
      const result = await productModel.searchByName(searchTerm);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Obtener productos activos
  async getActiveProducts() {
    try {
      const result = await productModel.getActive();
      
      if (!result.success) {
        return {
          success: false,
          error: result.error
        };
      }
      
      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new ProductsService();