import { Router } from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  atualizarStatusCandidaturaDaEmpresa,
  atualizarStatusDaVaga,
  candidatarSe,
  criarVaga,
  listarCategorias,
  listarCandidaturasDaVaga,
  listarMinhasCandidaturas,
  listarVagasAbertas,
  listarVagasDaEmpresa,
} from '../controllers/vagaController.js';

const vagaRoutes = Router();
const autenticado = authMiddleware.validarToken;

vagaRoutes.get(
  '/categorias',
  autenticado,
  authMiddleware.exigirPerfil('empresa'),
  listarCategorias,
);
vagaRoutes.get(
  '/vagas/abertas',
  autenticado,
  authMiddleware.exigirPerfil('profissional'),
  listarVagasAbertas,
);
vagaRoutes.get(
  '/vagas/empresa',
  autenticado,
  authMiddleware.exigirPerfil('empresa'),
  listarVagasDaEmpresa,
);
vagaRoutes.post(
  '/vagas',
  autenticado,
  authMiddleware.exigirPerfil('empresa'),
  criarVaga,
);
vagaRoutes.get(
  '/vagas/:id/candidaturas',
  autenticado,
  authMiddleware.exigirPerfil('empresa'),
  listarCandidaturasDaVaga,
);
vagaRoutes.patch(
  '/vagas/:id/status',
  autenticado,
  authMiddleware.exigirPerfil('empresa'),
  atualizarStatusDaVaga,
);
vagaRoutes.post(
  '/vagas/:id/candidaturas',
  autenticado,
  authMiddleware.exigirPerfil('profissional'),
  candidatarSe,
);
vagaRoutes.get(
  '/candidaturas/minhas',
  autenticado,
  authMiddleware.exigirPerfil('profissional'),
  listarMinhasCandidaturas,
);
vagaRoutes.patch(
  '/candidaturas/:id/status',
  autenticado,
  authMiddleware.exigirPerfil('empresa'),
  atualizarStatusCandidaturaDaEmpresa,
);

export default vagaRoutes;
