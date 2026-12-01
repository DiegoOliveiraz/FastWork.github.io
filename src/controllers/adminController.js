import bcrypt from 'bcryptjs';
import authMiddleware from '../middlewares/authMiddleware.js';
import usuarioRepository from '../repositories/usuarioRepository.js';
import adminRepository from '../repositories/adminRepository.js';
import vagaRepository from '../repositories/vagaRepository.js';

const STATUS_VAGA = ['aberta', 'pausada', 'fechada'];
const STATUS_CANDIDATURA = ['em_analise', 'aprovada', 'rejeitada'];

function lerId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function loginAdmin(req, res) {
  try {
    const { ds_email, ds_senha } = req.body;
    if (!ds_email || !ds_senha) {
      return res.status(400).json({ ok: false, erro: 'Email e senha são obrigatórios' });
    }

    const usuario = await usuarioRepository.buscaPorEmail(ds_email);
    if (
      !usuario
      || usuario.tp_usuario !== 'admin'
      || !usuario.st_ativo
      || !bcrypt.compareSync(ds_senha, usuario.ds_senha)
    ) {
      return res.status(401).json({ ok: false, erro: 'Credenciais inválidas' });
    }

    const token = authMiddleware.gerarToken({
      id_usuario: usuario.id_usuario,
      ds_email: usuario.ds_email,
      tp_usuario: 'admin',
    });

    return res.json({
      ok: true,
      msg: 'Login administrativo realizado com sucesso',
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nm_usuario: usuario.nm_usuario,
        ds_email: usuario.ds_email,
        tp_usuario: 'admin',
      },
    });
  } catch (erro) {
    console.error('Erro ao fazer login administrativo:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao fazer login' });
  }
}

export async function listarUsuarios(req, res) {
  try {
    const usuarios = await adminRepository.listUsers();
    res.json({ ok: true, usuarios });
  } catch (erro) {
    console.error('Erro ao listar usuários para administração:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar usuários' });
  }
}

export async function atualizarStatusUsuario(req, res) {
  const id_usuario = lerId(req.params.id);
  const { st_ativo } = req.body;
  if (!id_usuario || typeof st_ativo !== 'boolean') {
    return res.status(400).json({ ok: false, erro: 'Usuário ou status inválido' });
  }
  if (id_usuario === req.usuarioLogado.id_usuario && !st_ativo) {
    return res.status(400).json({ ok: false, erro: 'Você não pode desativar sua própria conta' });
  }

  try {
    const usuario = await adminRepository.updateUserStatus(id_usuario, st_ativo);
    if (!usuario) {
      return res.status(404).json({ ok: false, erro: 'Usuário não encontrado' });
    }
    return res.json({ ok: true, usuario });
  } catch (erro) {
    console.error('Erro ao atualizar usuário pela administração:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao atualizar usuário' });
  }
}

export async function listarVagas(req, res) {
  try {
    const vagas = await vagaRepository.listAll();
    res.json({ ok: true, vagas });
  } catch (erro) {
    console.error('Erro ao listar vagas para administração:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar vagas' });
  }
}

export async function atualizarStatusVaga(req, res) {
  const id_vaga = lerId(req.params.id);
  const { st_vaga } = req.body;
  if (!id_vaga || !STATUS_VAGA.includes(st_vaga)) {
    return res.status(400).json({ ok: false, erro: 'Vaga ou status inválido' });
  }

  try {
    const vaga = await vagaRepository.updateStatusByAdmin(id_vaga, st_vaga);
    if (!vaga) {
      return res.status(404).json({ ok: false, erro: 'Vaga não encontrada' });
    }
    return res.json({ ok: true, vaga });
  } catch (erro) {
    console.error('Erro ao atualizar vaga pela administração:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao atualizar vaga' });
  }
}

export async function listarCandidaturas(req, res) {
  try {
    const candidaturas = await vagaRepository.listAllApplications();
    res.json({ ok: true, candidaturas });
  } catch (erro) {
    console.error('Erro ao listar candidaturas para administração:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar candidaturas' });
  }
}

export async function atualizarStatusCandidatura(req, res) {
  const id_candidatura = lerId(req.params.id);
  const { st_candidatura } = req.body;
  if (!id_candidatura || !STATUS_CANDIDATURA.includes(st_candidatura)) {
    return res.status(400).json({ ok: false, erro: 'Candidatura ou status inválido' });
  }

  try {
    const candidatura = await vagaRepository.updateApplicationStatusByAdmin(
      id_candidatura,
      st_candidatura,
    );
    if (!candidatura) {
      return res.status(404).json({ ok: false, erro: 'Candidatura não encontrada' });
    }
    return res.json({ ok: true, candidatura });
  } catch (erro) {
    console.error('Erro ao atualizar candidatura pela administração:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao atualizar candidatura' });
  }
}
