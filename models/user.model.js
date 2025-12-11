// models/user.model.js
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  query,
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase.config.js';

class UserModel {
  constructor() {
    this.collectionName = 'users';
    this.collectionRef = collection(db, this.collectionName);
  }
  
  // Obtener usuario por email
  async getByEmail(email) {
    try {
      const q = query(this.collectionRef, where('email', '==', email));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        return {
          success: false,
          error: 'Usuario no encontrado'
        };
      }
      
      let userData = null;
      querySnapshot.forEach((doc) => {
        userData = {
          id: doc.id,
          ...doc.data()
        };
      });
      
      return {
        success: true,
        data: userData
      };
    } catch (error) {
      console.error('Error en UserModel.getByEmail:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Obtener usuario por ID
  async getById(id) {
    try {
      const docRef = doc(db, this.collectionName, id);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        return {
          success: false,
          error: 'Usuario no encontrado'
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
      console.error('Error en UserModel.getById:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Crear nuevo usuario
  async create(userData) {
    try {
      const nuevoUsuario = {
        email: userData.email,
        password: userData.password, // En producción, hashear la contraseña
        nombre: userData.nombre,
        role: userData.role || 'user',
        activo: true,
        fechaCreacion: serverTimestamp(),
        fechaActualizacion: serverTimestamp()
      };
      
      const docRef = await addDoc(this.collectionRef, nuevoUsuario);
      const docSnap = await getDoc(docRef);
      
      return {
        success: true,
        data: {
          id: docRef.id,
          ...docSnap.data()
        }
      };
    } catch (error) {
      console.error('Error en UserModel.create:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new UserModel();