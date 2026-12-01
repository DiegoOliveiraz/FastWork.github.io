import vagaRepository from '../repositories/vagaRepository.js';

const TIPOS_CONTRATO = ['CLT', 'PJ', 'freelance', 'estagio'];
const TIPOS_MODALIDADE = ['presencial', 'remoto', 'hibrido'];
const STATUS_VAGA = ['aberta', 'pausada', 'fechada'];
const STATUS_CANDIDATURA = ['em_analise', 'aprovada', 'rejeitada'];

function lerId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function campoOpcional(valor) {
  if (valor === undefined || valor === null || valor === '') return null;
  return String(valor).trim();
}

export async function listarCategorias(req, res) {
  try {
    const categorias = await vagaRepository.listCategories();
    res.json({ ok: true, categorias });
  } catch (erro) {
    console.error('Erro ao listar categorias:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar categorias' });
  }
}

export async function listarVagasAbertas(req, res) {
  try {
    const vagas = await vagaRepository.listOpen();
    res.json({ ok: true, vagas });
  } catch (erro) {
    console.error('Erro ao listar vagas abertas:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar vagas' });
  }
}

export async function listarVagasDaEmpresa(req, res) {
  try {
    const vagas = await vagaRepository.listForCompany(req.usuarioLogado.id_usuario);
    res.json({ ok: true, vagas });
  } catch (erro) {
    console.error('Erro ao listar vagas da empresa:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar vagas' });
  }
}

export async function criarVaga(req, res) {
  const nm_cargo = String(req.body.nm_cargo ?? '').trim();
  const tp_contrato = campoOpcional(req.body.tp_contrato);
  const tp_modalidade = campoOpcional(req.body.tp_modalidade);
  const id_categoria = req.body.id_categoria ? lerId(req.body.id_categoria) : null;
  const vl_salario = req.body.vl_salario === '' || req.body.vl_salario == null
    ? null
    : Number(req.body.vl_salario);

  if (!nm_cargo || nm_cargo.length > 150) {
    return res.status(400).json({ ok: false, erro: 'Informe um cargo com até 150 caracteres' });
  }
  if (req.body.id_categoria && !id_categoria) {
    return res.status(400).json({ ok: false, erro: 'Categoria inválida' });
  }
  if (tp_contrato && !TIPOS_CONTRATO.includes(tp_contrato)) {
    return res.status(400).json({ ok: false, erro: 'Tipo de contrato inválido' });
  }
  if (tp_modalidade && !TIPOS_MODALIDADE.includes(tp_modalidade)) {
    return res.status(400).json({ ok: false, erro: 'Modalidade inválida' });
  }
  if (vl_salario !== null && (!Number.isFinite(vl_salario) || vl_salario < 0)) {
    return res.status(400).json({ ok: false, erro: 'Informe um salário válido' });
  }

  try {
    const vaga = await vagaRepository.create(req.usuarioLogado.id_usuario, {
      id_categoria,
      nm_cargo,
      ds_descricao: campoOpcional(req.body.ds_descricao),
      ds_requisitos: campoOpcional(req.body.ds_requisitos),
      tp_contrato,
      tp_modalidade,
      vl_salario,
      ds_cidade: campoOpcional(req.body.ds_cidade),
      ds_estado: campoOpcional(req.body.ds_estado),
    });

    if (!vaga) {
      return res.status(404).json({ ok: false, erro: 'Perfil da empresa não encontrado' });
    }
    return res.status(201).json({ ok: true, vaga });
  } catch (erro) {
    console.error('Erro ao criar vaga:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao criar vaga' });
  }
}

export async function listarCandidaturasDaVaga(req, res) {
  const id_vaga = lerId(req.params.id);
  if (!id_vaga) {
    return res.status(400).json({ ok: false, erro: 'Identificador de vaga inválido' });
  }

  try {
    const vaga = await vagaRepository.getCompanyJob(
      id_vaga,
      req.usuarioLogado.id_usuario,
    );
    if (!vaga) {
      return res.status(404).json({ ok: false, erro: 'Vaga não encontrada' });
    }

    const candidaturas = await vagaRepository.listApplicationsForCompany(
      id_vaga,
      req.usuarioLogado.id_usuario,
    );
    return res.json({ ok: true, candidaturas });
  } catch (erro) {
    console.error('Erro ao listar candidaturas da vaga:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao listar candidaturas' });
  }
}

export async function atualizarStatusDaVaga(req, res) {
  const id_vaga = lerId(req.params.id);
  const { st_vaga } = req.body;

  if (!id_vaga || !STATUS_VAGA.includes(st_vaga)) {
    return res.status(400).json({ ok: false, erro: 'Vaga ou status inválido' });
  }

  try {
    const vaga = await vagaRepository.updateStatusForCompany(
      id_vaga,
      req.usuarioLogado.id_usuario,
      st_vaga,
    );
    if (!vaga) {
      return res.status(404).json({ ok: false, erro: 'Vaga não encontrada' });
    }
    return res.json({ ok: true, vaga });
  } catch (erro) {
    console.error('Erro ao atualizar status da vaga:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao atualizar vaga' });
  }
}

export async function candidatarSe(req, res) {
  const id_vaga = lerId(req.params.id);
  if (!id_vaga) {
    return res.status(400).json({ ok: false, erro: 'Identificador de vaga inválido' });
  }

  const ds_carta_apresentacao = campoOpcional(req.body.ds_carta_apresentacao);
  if (ds_carta_apresentacao && ds_carta_apresentacao.length > 5000) {
    return res.status(400).json({ ok: false, erro: 'A apresentação deve ter até 5.000 caracteres' });
  }

  try {
    const candidatura = await vagaRepository.apply(
      id_vaga,
      req.usuarioLogado.id_usuario,
      ds_carta_apresentacao,
    );
    if (!candidatura) {
      return res.status(409).json({
        ok: false,
        erro: 'Não foi possível candidatar-se: a vaga pode estar fechada ou você já se candidatou',
      });
    }
    return res.status(201).json({ ok: true, candidatura });
  } catch (erro) {
    console.error('Erro ao registrar candidatura:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao registrar candidatura' });
  }
}

export async function listarMinhasCandidaturas(req, res) {
  try {
    const candidaturas = await vagaRepository.listForProfessional(
      req.usuarioLogado.id_usuario,
    );
    res.json({ ok: true, candidaturas });
  } catch (erro) {
    console.error('Erro ao listar candidaturas do profissional:', erro);
    res.status(500).json({ ok: false, erro: 'Erro interno ao listar candidaturas' });
  }
}

export async function atualizarStatusCandidaturaDaEmpresa(req, res) {
  const id_candidatura = lerId(req.params.id);
  const { st_candidatura } = req.body;
  if (!id_candidatura || !STATUS_CANDIDATURA.includes(st_candidatura)) {
    return res.status(400).json({ ok: false, erro: 'Candidatura ou status inválido' });
  }

  try {
    const candidatura = await vagaRepository.updateApplicationStatusForCompany(
      id_candidatura,
      req.usuarioLogado.id_usuario,
      st_candidatura,
    );
    if (!candidatura) {
      return res.status(404).json({ ok: false, erro: 'Candidatura não encontrada' });
    }
    return res.json({ ok: true, candidatura });
  } catch (erro) {
    console.error('Erro ao atualizar candidatura:', erro);
    return res.status(500).json({ ok: false, erro: 'Erro interno ao atualizar candidatura' });
  }
}
