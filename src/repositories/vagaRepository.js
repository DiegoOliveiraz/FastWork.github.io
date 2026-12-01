import sql from '../database/db.js';

async function aprovarCandidatura(id_candidatura, id_usuario) {
  const resultados = await sql.transaction([
    sql`
      WITH vaga_fechada AS (
        UPDATE vagas v
        SET st_vaga = 'fechada',
            dt_encerramento = COALESCE(v.dt_encerramento, now())
        WHERE v.id_vaga = (
          SELECT v_alvo.id_vaga
          FROM candidaturas c_alvo
          JOIN vagas v_alvo ON v_alvo.id_vaga = c_alvo.id_vaga
          JOIN empresas e ON e.id_empresa = v_alvo.id_empresa
          WHERE c_alvo.id_candidatura = ${id_candidatura}
            AND (${id_usuario}::integer IS NULL OR e.id_usuario = ${id_usuario})
            AND c_alvo.st_candidatura IN ('pendente', 'em_analise')
            AND v_alvo.st_vaga = 'aberta'
        )
          AND v.st_vaga = 'aberta'
          AND NOT EXISTS (
            SELECT 1
            FROM candidaturas aprovada
            WHERE aprovada.id_vaga = v.id_vaga
              AND aprovada.st_candidatura = 'aprovada'
          )
        RETURNING v.id_vaga
      ),
      candidatura_aprovada AS (
        UPDATE candidaturas c
        SET st_candidatura = 'aprovada',
            dt_atualizacao = now()
        FROM vaga_fechada vf
        WHERE c.id_candidatura = ${id_candidatura}
          AND c.id_vaga = vf.id_vaga
          AND c.st_candidatura IN ('pendente', 'em_analise')
        RETURNING c.id_candidatura, c.id_vaga, c.st_candidatura, c.dt_atualizacao
      ),
      demais_rejeitadas AS (
        UPDATE candidaturas c
        SET st_candidatura = 'rejeitada',
            dt_atualizacao = now()
        FROM candidatura_aprovada ca
        WHERE c.id_vaga = ca.id_vaga
          AND c.id_candidatura <> ca.id_candidatura
          AND c.st_candidatura IN ('pendente', 'em_analise')
        RETURNING c.id_candidatura
      )
      SELECT id_candidatura, id_vaga, st_candidatura, dt_atualizacao
      FROM candidatura_aprovada
    `,
  ]);
  return resultados[0][0];
}

const vagaRepository = {
  async listCategories() {
    return await sql`
      SELECT id_categorias, nm_categoria
      FROM categorias
      WHERE st_ativo = true
      ORDER BY nm_categoria
    `;
  },

  async listOpen() {
    return await sql`
      SELECT
        v.id_vaga,
        v.nm_cargo,
        v.ds_descricao,
        v.ds_requisitos,
        v.tp_contrato,
        v.tp_modalidade,
        v.vl_salario,
        v.ds_cidade,
        v.ds_estado,
        v.dt_publicacao,
        cat.nm_categoria,
        COALESCE(e.nm_fantasia, e.nm_razao_social, u.nm_usuario) AS nm_empresa,
        COUNT(c.id_candidatura)::integer AS total_candidaturas
      FROM vagas v
      JOIN empresas e ON e.id_empresa = v.id_empresa
      JOIN usuarios u ON u.id_usuario = e.id_usuario
      LEFT JOIN categorias cat ON cat.id_categorias = v.id_categoria
      LEFT JOIN candidaturas c ON c.id_vaga = v.id_vaga
      WHERE v.st_vaga = 'aberta' AND u.st_ativo = true
      GROUP BY v.id_vaga, e.id_empresa, e.nm_fantasia, e.nm_razao_social,
        u.nm_usuario, cat.id_categorias, cat.nm_categoria
      ORDER BY v.dt_publicacao DESC NULLS LAST, v.dt_criacao DESC
    `;
  },

  async listForCompany(id_usuario) {
    return await sql`
      SELECT
        v.id_vaga,
        v.nm_cargo,
        v.ds_descricao,
        v.ds_requisitos,
        v.tp_contrato,
        v.tp_modalidade,
        v.vl_salario,
        v.ds_cidade,
        v.ds_estado,
        v.st_vaga,
        v.dt_criacao,
        v.dt_publicacao,
        cat.nm_categoria,
        COUNT(c.id_candidatura)::integer AS total_candidaturas
      FROM vagas v
      JOIN empresas e ON e.id_empresa = v.id_empresa
      LEFT JOIN categorias cat ON cat.id_categorias = v.id_categoria
      LEFT JOIN candidaturas c ON c.id_vaga = v.id_vaga
      WHERE e.id_usuario = ${id_usuario}
      GROUP BY v.id_vaga, cat.id_categorias, cat.nm_categoria
      ORDER BY v.dt_criacao DESC
    `;
  },

  async create(id_usuario, dados) {
    const [vaga] = await sql`
      INSERT INTO vagas (
        id_empresa, id_categoria, nm_cargo, ds_descricao, ds_requisitos,
        tp_contrato, tp_modalidade, vl_salario, ds_cidade, ds_estado,
        st_vaga, dt_publicacao
      )
      SELECT
        e.id_empresa, ${dados.id_categoria}, ${dados.nm_cargo}, ${dados.ds_descricao},
        ${dados.ds_requisitos}, ${dados.tp_contrato}, ${dados.tp_modalidade},
        ${dados.vl_salario}, ${dados.ds_cidade}, ${dados.ds_estado},
        'aberta', now()
      FROM empresas e
      WHERE e.id_usuario = ${id_usuario}
      RETURNING *
    `;
    return vaga;
  },

  async getCompanyJob(id_vaga, id_usuario) {
    const [vaga] = await sql`
      SELECT v.id_vaga
      FROM vagas v
      JOIN empresas e ON e.id_empresa = v.id_empresa
      WHERE v.id_vaga = ${id_vaga} AND e.id_usuario = ${id_usuario}
    `;
    return vaga;
  },

  async listApplicationsForCompany(id_vaga, id_usuario) {
    return await sql`
      SELECT
        c.id_candidatura,
        c.st_candidatura,
        c.ds_carta_apresentacao,
        c.dt_candidatura,
        v.st_vaga,
        p.id_profissional,
        p.ds_profissao,
        p.ds_cidade,
        p.ds_estado,
        p.nr_experiencia,
        p.ds_habilidades,
        p.ds_resumo,
        u.id_usuario,
        u.nm_usuario,
        u.ds_email,
        u.ds_telefone
      FROM candidaturas c
      JOIN vagas v ON v.id_vaga = c.id_vaga
      JOIN empresas e ON e.id_empresa = v.id_empresa
      JOIN profissionais p ON p.id_profissional = c.id_profissional
      JOIN usuarios u ON u.id_usuario = p.id_usuario
      WHERE v.id_vaga = ${id_vaga}
        AND e.id_usuario = ${id_usuario}
        AND u.st_ativo = true
      ORDER BY c.dt_candidatura DESC
    `;
  },

  async updateStatusForCompany(id_vaga, id_usuario, st_vaga) {
    const [vaga] = await sql`
      UPDATE vagas v
      SET st_vaga = ${st_vaga},
          dt_encerramento = CASE
            WHEN ${st_vaga} = 'fechada' THEN COALESCE(v.dt_encerramento, now())
            ELSE NULL
          END
      WHERE v.id_vaga = ${id_vaga}
        AND EXISTS (
          SELECT 1
          FROM empresas e
          WHERE e.id_empresa = v.id_empresa
            AND e.id_usuario = ${id_usuario}
        )
      RETURNING v.id_vaga, v.st_vaga, v.dt_encerramento
    `;
    return vaga;
  },

  async apply(id_vaga, id_usuario, ds_carta_apresentacao) {
    const [candidatura] = await sql`
      INSERT INTO candidaturas (id_profissional, id_vaga, ds_carta_apresentacao)
      SELECT p.id_profissional, v.id_vaga, ${ds_carta_apresentacao}
      FROM profissionais p
      JOIN vagas v ON v.id_vaga = ${id_vaga}
      WHERE p.id_usuario = ${id_usuario}
        AND v.st_vaga = 'aberta'
      ON CONFLICT (id_profissional, id_vaga) DO NOTHING
      RETURNING id_candidatura, id_vaga, st_candidatura, dt_candidatura
    `;
    return candidatura;
  },

  async listForProfessional(id_usuario) {
    return await sql`
      SELECT
        c.id_candidatura,
        c.st_candidatura,
        c.ds_carta_apresentacao,
        c.dt_candidatura,
        c.dt_atualizacao,
        v.id_vaga,
        v.nm_cargo,
        v.st_vaga,
        v.ds_cidade,
        v.ds_estado,
        v.tp_modalidade,
        v.tp_contrato,
        COALESCE(e.nm_fantasia, e.nm_razao_social, u.nm_usuario) AS nm_empresa
      FROM candidaturas c
      JOIN profissionais p ON p.id_profissional = c.id_profissional
      JOIN vagas v ON v.id_vaga = c.id_vaga
      JOIN empresas e ON e.id_empresa = v.id_empresa
      JOIN usuarios u ON u.id_usuario = e.id_usuario
      WHERE p.id_usuario = ${id_usuario}
      ORDER BY c.dt_candidatura DESC
    `;
  },

  async updateApplicationStatusForCompany(id_candidatura, id_usuario, st_candidatura) {
    if (st_candidatura === 'aprovada') {
      return aprovarCandidatura(id_candidatura, id_usuario);
    }

    const [candidatura] = await sql`
      UPDATE candidaturas c
      SET st_candidatura = ${st_candidatura},
          dt_atualizacao = now()
      FROM vagas v
      JOIN empresas e ON e.id_empresa = v.id_empresa
      WHERE c.id_candidatura = ${id_candidatura}
        AND v.id_vaga = c.id_vaga
        AND e.id_usuario = ${id_usuario}
        AND v.st_vaga = 'aberta'
        AND c.st_candidatura IN ('pendente', 'em_analise')
      RETURNING c.id_candidatura, c.st_candidatura, c.dt_atualizacao
    `;
    return candidatura;
  },

  async listAll() {
    return await sql`
      SELECT
        v.id_vaga,
        v.nm_cargo,
        v.st_vaga,
        v.tp_modalidade,
        v.tp_contrato,
        v.ds_cidade,
        v.ds_estado,
        v.dt_criacao,
        cat.nm_categoria,
        COUNT(c.id_candidatura)::integer AS total_candidaturas,
        e.id_empresa,
        COALESCE(e.nm_fantasia, e.nm_razao_social, u.nm_usuario) AS nm_empresa
      FROM vagas v
      JOIN empresas e ON e.id_empresa = v.id_empresa
      JOIN usuarios u ON u.id_usuario = e.id_usuario
      LEFT JOIN categorias cat ON cat.id_categorias = v.id_categoria
      LEFT JOIN candidaturas c ON c.id_vaga = v.id_vaga
      GROUP BY v.id_vaga, cat.id_categorias, cat.nm_categoria,
        e.id_empresa, e.nm_fantasia, e.nm_razao_social, u.nm_usuario
      ORDER BY v.dt_criacao DESC
    `;
  },

  async updateStatusByAdmin(id_vaga, st_vaga) {
    const [vaga] = await sql`
      UPDATE vagas
      SET st_vaga = ${st_vaga},
          dt_encerramento = CASE
            WHEN ${st_vaga} = 'fechada' THEN COALESCE(dt_encerramento, now())
            ELSE NULL
          END
      WHERE id_vaga = ${id_vaga}
      RETURNING id_vaga, st_vaga, dt_encerramento
    `;
    return vaga;
  },

  async listAllApplications() {
    return await sql`
      SELECT
        c.id_candidatura,
        c.st_candidatura,
        c.dt_candidatura,
        v.id_vaga,
        v.nm_cargo,
        p.id_profissional,
        p.ds_profissao,
        p.ds_cidade AS cidade_profissional,
        u.id_usuario,
        u.nm_usuario AS nm_profissional,
        u.ds_email AS email_profissional,
        COALESCE(e.nm_fantasia, e.nm_razao_social, empresa_usuario.nm_usuario) AS nm_empresa
      FROM candidaturas c
      JOIN vagas v ON v.id_vaga = c.id_vaga
      JOIN profissionais p ON p.id_profissional = c.id_profissional
      JOIN usuarios u ON u.id_usuario = p.id_usuario
      JOIN empresas e ON e.id_empresa = v.id_empresa
      JOIN usuarios empresa_usuario ON empresa_usuario.id_usuario = e.id_usuario
      ORDER BY c.dt_candidatura DESC
    `;
  },

  async updateApplicationStatusByAdmin(id_candidatura, st_candidatura) {
    if (st_candidatura === 'aprovada') {
      return aprovarCandidatura(id_candidatura, null);
    }

    const [candidatura] = await sql`
      UPDATE candidaturas
      SET st_candidatura = ${st_candidatura},
          dt_atualizacao = now()
      WHERE id_candidatura = ${id_candidatura}
      RETURNING id_candidatura, st_candidatura, dt_atualizacao
    `;
    return candidatura;
  },
};

export default vagaRepository;
