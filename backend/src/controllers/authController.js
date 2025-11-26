import Petugas from '../models/Petugas.js';
import jwt from 'jsonwebtoken';

class AuthController {
  static async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username dan password wajib diisi'
        });
      }

      const petugas = await Petugas.findByUsername(username);
      if (!petugas) {
        return res.status(401).json({
          success: false,
          message: 'Username atau password salah'
        });
      }

      const isValidPassword = await Petugas.verifyPassword(password, petugas.password);
      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          message: 'Username atau password salah'
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        {
          id: petugas.id_petugas,
          username: petugas.username,
          role: petugas.role
        },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '8h' }
      );

      res.json({
        success: true,
        message: 'Login berhasil',
        data: {
          token,
          user: {
            id: petugas.id_petugas,
            nama: petugas.nama,
            username: petugas.username,
            role: petugas.role
          }
        }
      });
    } catch (error) {
      console.error('Error login:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal melakukan login',
        error: error.message
      });
    }
  }

  static async me(req, res) {
    try {
      const petugas = await Petugas.findById(req.user.id);
      if (!petugas) {
        return res.status(404).json({
          success: false,
          message: 'Petugas tidak ditemukan'
        });
      }

      res.json({
        success: true,
        data: petugas
      });
    } catch (error) {
      console.error('Error get me:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data petugas',
        error: error.message
      });
    }
  }
}

export default AuthController;



