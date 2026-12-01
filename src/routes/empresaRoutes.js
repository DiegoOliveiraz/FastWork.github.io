import { Router } from 'express';
import { 
  cadastrarEmpresa,
  loginEmpresa,
  listarEmpresas,
  obterEmpresa,
  atualizarEmpresa,
  deletarEmpresa
} from '../controllers/empresaController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const empresaRoutes = Router();

// Rotas públicas
empresaRoutes.post('/empresas', cadastrarEmpresa);
empresaRoutes.post('/login/empresa', loginEmpresa);

// Rotas protegidas
empresaRoutes.get(
  '/empresas',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('admin'),
  listarEmpresas,
);
empresaRoutes.get(
  '/empresas/:id',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('empresa', 'admin'),
  obterEmpresa,
);
empresaRoutes.put(
  '/empresas/:id',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('empresa', 'admin'),
  atualizarEmpresa,
);
empresaRoutes.delete(
  '/empresas/:id',
  authMiddleware.validarToken,
  authMiddleware.exigirPerfil('empresa', 'admin'),
  deletarEmpresa,
);

export default empresaRoutes;