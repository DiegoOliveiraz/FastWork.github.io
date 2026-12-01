import { Router } from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  atualizarStatusCandidatura,
  atualizarStatusUsuario,
  atualizarStatusVaga,
  listarCandidaturas,
  listarUsuarios,
  listarVagas,
  loginAdmin,
} from '../controllers/adminController.js';

const adminRoutes = Router();

adminRoutes.post('/login/admin', loginAdmin);
adminRoutes.get(
  '/admin/usuarios',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  listarUsuarios,
);
adminRoutes.patch(
  '/admin/usuarios/:id/ativo',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  atualizarStatusUsuario,
);
adminRoutes.get(
  '/admin/vagas',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  listarVagas,
);
adminRoutes.patch(
  '/admin/vagas/:id/status',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  atualizarStatusVaga,
);
adminRoutes.get(
  '/admin/candidaturas',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  listarCandidaturas,
);
adminRoutes.patch(
  '/admin/candidaturas/:id/status',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  atualizarStatusCandidatura,
);

export default adminRoutes;
