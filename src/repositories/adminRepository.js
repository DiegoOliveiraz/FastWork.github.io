import sql from '../database/db.js';

const adminRepository = {
  async listUsers() {
    return await sql`
      SELECT
        u.id_usuario,
        u.nm_usuario,
        u.ds_email,
        u.ds_telefone,
        u.tp_usuario,
        u.st_ativo,
        u.dt_criacao,
        p.id_profissional,
        p.ds_profissao,
        p.ds_cidade AS cidade_profissional,
        p.ds_estado AS estado_profissional,
        p.nr_experiencia,
        p.ds_habilidades,
        p.ds_resumo,
        e.id_empresa,
        e.nm_fantasia,
        e.nm_razao_social,
        e.ds_cnpj,
        e.ds_setor,
        e.ds_descricao,
        e.ds_site,
        e.ds_cidade AS cidade_empresa
      FROM usuarios u
      LEFT JOIN profissionais p ON p.id_usuario = u.id_usuario
      LEFT JOIN empresas e ON e.id_usuario = u.id_usuario
      ORDER BY u.dt_criacao DESC
    `;
  },

  async updateUserStatus(id_usuario, st_ativo) {
    const [usuario] = await sql`
      UPDATE usuarios
      SET st_ativo = ${st_ativo},
          dt_atualizacao = now()
      WHERE id_usuario = ${id_usuario}
      RETURNING id_usuario, st_ativo
    `;
    return usuario;
  },
};

export default adminRepository;
