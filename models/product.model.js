// models/product.model.js
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase.config.js';

class ProductModel {
  constructor() {
    this.collectionName = 'products';
    this.collectionRef = collection(db, this.collectionName);
  }
  
  // Obtener todos los productos
  async getAll() {
    try {
      const q = query(this.collectionRef, orderBy('fechaCreacion', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const productos = [];
      querySnapshot.forEach((doc) => {
        productos.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return {
        success: true,
        data: productos
      };
    } catch (error) {
      console.error('Error en ProductModel.getAll:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Obtener producto por ID
  async getById(id) {
    try {
      const docRef = doc(db, this.collectionName, id);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        return {
          success: false,
          error: 'Producto no encontrado'
        };
      }
      
      return {
        success: true,
        data: {
          id: docSnap.id,
          ...docSnap.data()
        }
      };
    } catch (error) {
      console.error('Error en ProductModel.getById:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Crear nuevo producto
  async create(productData) {
    try {
      const nuevoProducto = {
        nombre: productData.nombre,
        precio: Number(productData.precio),
        stock: productData.stock ? Number(productData.stock) : 0,
        descripcion: productData.descripcion || '',
        activo: productData.activo !== undefined ? productData.activo : true,
        fechaCreacion: serverTimestamp(),
        fechaActualizacion: serverTimestamp()
      };
      
      const docRef = await addDoc(this.collectionRef, nuevoProducto);
      
      // Obtener el documento recién creado
      const docSnap = await getDoc(docRef);
      
      return {
        success: true,
        data: {
          id: docRef.id,
          ...docSnap.data()
        }
      };
    } catch (error) {
      console.error('Error en ProductModel.create:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Actualizar producto
  async update(id, productData) {
    try {
      const docRef = doc(db, this.collectionName, id);
      
      // Verificar que el documento existe
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        return {
          success: false,
          error: 'Producto no encontrado'
        };
      }
      
      const datosActualizados = {
        ...productData,
        fechaActualizacion: serverTimestamp()
      };
      
      await updateDoc(docRef, datosActualizados);
      
      // Obtener el documento actualizado
      const updatedDoc = await getDoc(docRef);
      
      return {
        success: true,
        data: {
          id: updatedDoc.id,
          ...updatedDoc.data()
        }
      };
    } catch (error) {
      console.error('Error en ProductModel.update:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Eliminar producto
  async delete(id) {
    try {
      const docRef = doc(db, this.collectionName, id);
      
      // Verificar que el documento existe antes de eliminar
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        return {
          success: false,
          error: 'Producto no encontrado'
        };
      }
      
      const productoEliminado = {
        id: docSnap.id,
        ...docSnap.data()
      };
      
      await deleteDoc(docRef);
      
      return {
        success: true,
        data: productoEliminado
      };
    } catch (error) {
      console.error('Error en ProductModel.delete:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Buscar productos por nombre (método adicional útil)
  async searchByName(searchTerm) {
    try {
      const q = query(
        this.collectionRef,
        where('nombre', '>=', searchTerm),
        where('nombre', '<=', searchTerm + '\uf8ff')
      );
      
      const querySnapshot = await getDocs(q);
      
      const productos = [];
      querySnapshot.forEach((doc) => {
        productos.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return {
        success: true,
        data: productos
      };
    } catch (error) {
      console.error('Error en ProductModel.searchByName:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Obtener productos activos
  async getActive() {
    try {
      const q = query(
        this.collectionRef,
        where('activo', '==', true),
        orderBy('fechaCreacion', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      
      const productos = [];
      querySnapshot.forEach((doc) => {
        productos.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return {
        success: true,
        data: productos
      };
    } catch (error) {
      console.error('Error en ProductModel.getActive:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new ProductModel();