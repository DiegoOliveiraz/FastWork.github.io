const SESSION_KEY = 'fastwork_session';
const session = lerSessao();
const perfilAtual = document.body.dataset.role;
const dashboards = {
  admin: '/dashboard/admin',
  empresa: '/dashboard/empresa',
  profissional: '/dashboard/profissional',
};
let vagaCandidaturasAberta = null;

function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function escapar(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, (caractere) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[caractere]);
}

function mostrarAviso(mensagem, tipo = 'danger') {
  const alerta = document.getElementById('dashboardAlert');
  if (!alerta) return;
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = mensagem;
  alerta.classList.remove('d-none');
}

function limparAviso() {
  const alerta = document.getElementById('dashboardAlert');
  if (alerta) alerta.classList.add('d-none');
}

async function requisitar(url, opcoes = {}) {
  const headers = {
    ...(opcoes.headers || {}),
    Authorization: `Bearer ${session.token}`,
  };
  if (opcoes.body !== undefined) headers['Content-Type'] = 'application/json';

  const resposta = await fetch(url, { ...opcoes, headers });
  let dados = {};
  try {
    dados = await resposta.json();
  } catch {
    dados = {};
  }

  if (resposta.status === 401) {
    localStorage.removeItem(SESSION_KEY);
    window.location.replace('/login');
    throw new Error('Sua sessão expirou. Entre novamente.');
  }
  if (!resposta.ok || dados.ok === false) {
    throw new Error(dados.erro || 'Não foi possível concluir a operação.');
  }
  return dados;
}

function etiquetaStatus(status) {
  const nomes = {
    profissional: 'Profissional',
    empresa: 'Empresa',
    admin: 'ADM',
    aberta: 'Aberta',
    pausada: 'Pausada',
    fechada: 'Fechada',
    pendente: 'Pendente',
    em_analise: 'Em análise',
    aprovada: 'Aprovada',
    rejeitada: 'Rejeitada',
    ativo: 'Ativa',
    inativo: 'Inativa',
  };
  return nomes[status] || status || '—';
}

function badge(status) {
  return `<span class="dashboard-badge" data-status="${escapar(status)}">${escapar(etiquetaStatus(status))}</span>`;
}

function formatarData(valor) {
  if (!valor) return '—';
  const data = new Date(valor);
  return Number.isNaN(data.getTime()) ? '—' : data.toLocaleDateString('pt-BR');
}

function formatarSalario(valor) {
  if (valor === null || valor === undefined || valor === '') return 'A combinar';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor));
}

function opcoesStatusCandidatura(statusAtual) {
  const pendente = statusAtual === 'pendente'
    ? '<option value="pendente" selected disabled>Pendente</option>'
    : '';
  return pendente + ['em_analise', 'aprovada', 'rejeitada'].map((status) => `
    <option value="${status}" ${status === statusAtual ? 'selected' : ''}>
      ${escapar(etiquetaStatus(status))}
    </option>
  `).join('');
}

function redirecionarParaPainel(perfil) {
  window.location.replace(dashboards[perfil] || '/login');
}

function sair() {
  localStorage.removeItem(SESSION_KEY);
  window.location.replace('/login');
}

async function carregarAdmin() {
  const [usuarios, vagas, candidaturas] = await Promise.all([
    requisitar('/api/admin/usuarios'),
    requisitar('/api/admin/vagas'),
    requisitar('/api/admin/candidaturas'),
  ]);
  document.getElementById('totalUsuarios').textContent = usuarios.usuarios.length;
  document.getElementById('totalVagas').textContent = vagas.vagas.length;
  document.getElementById('totalCandidaturas').textContent = candidaturas.candidaturas.length;
  renderizarUsuarios(usuarios.usuarios);
  renderizarVagasAdmin(vagas.vagas);
  renderizarCandidaturasAdmin(candidaturas.candidaturas);
}

function renderizarUsuarios(usuarios) {
  const corpo = document.getElementById('usuariosBody');
  if (!usuarios.length) {
    corpo.innerHTML = '<tr><td colspan="6"><div class="dashboard-empty">Nenhum usuário cadastrado.</div></td></tr>';
    return;
  }
  corpo.innerHTML = usuarios.map((usuario) => {
    const perfil = usuario.tp_usuario === 'profissional'
      ? `${usuario.ds_profissao || 'Profissional'}`
      : usuario.tp_usuario === 'empresa'
        ? `${usuario.nm_fantasia || usuario.nm_razao_social || 'Empresa'}`
        : 'Administrador';
    const detalhesPerfil = usuario.tp_usuario === 'profissional'
      ? `<div><strong>Profissão:</strong> ${escapar(usuario.ds_profissao || 'Não informada')}</div>
         <div><strong>Experiência:</strong> ${escapar(usuario.nr_experiencia ?? 'Não informada')} ano(s)</div>
         <div><strong>Habilidades:</strong> ${escapar(usuario.ds_habilidades || 'Não informadas')}</div>
         <div><strong>Resumo:</strong> ${escapar(usuario.ds_resumo || 'Não informado')}</div>`
      : usuario.tp_usuario === 'empresa'
        ? `<div><strong>CNPJ:</strong> ${escapar(usuario.ds_cnpj || 'Não informado')}</div>
           <div><strong>Setor:</strong> ${escapar(usuario.ds_setor || 'Não informado')}</div>
           <div><strong>Site:</strong> ${escapar(usuario.ds_site || 'Não informado')}</div>
           <div><strong>Descrição:</strong> ${escapar(usuario.ds_descricao || 'Não informada')}</div>`
        : '<div>Conta administrativa.</div>';
    const local = usuario.cidade_profissional || usuario.cidade_empresa || '—';
    const estado = usuario.estado_profissional ? `, ${usuario.estado_profissional}` : '';
    const status = usuario.st_ativo ? 'ativo' : 'inativo';
    const naoPodeDesativar = Number(usuario.id_usuario) === Number(session.usuario?.id_usuario);
    return `
      <tr>
        <td>
          <strong>${escapar(usuario.nm_usuario)}</strong>
          <div class="small dashboard-muted">${escapar(perfil)}</div>
          <details class="small mt-1">
            <summary class="text-info">Analisar perfil</summary>
            <div class="dashboard-muted mt-2">${detalhesPerfil}</div>
          </details>
        </td>
        <td>${escapar(etiquetaStatus(usuario.tp_usuario))}</td>
        <td><span>${escapar(usuario.ds_email)}</span><div class="small dashboard-muted">${escapar(usuario.ds_telefone || '')}</div></td>
        <td>${escapar(local + estado)}</td>
        <td>${badge(status)}</td>
        <td>
          <button class="btn btn-sm ${usuario.st_ativo ? 'btn-outline-danger' : 'btn-outline-success'}"
            data-action="alternar-usuario" data-id="${usuario.id_usuario}" data-ativo="${!usuario.st_ativo}"
            ${naoPodeDesativar ? 'disabled title="Não é possível desativar sua própria conta"' : ''}>
            ${usuario.st_ativo ? 'Desativar' : 'Ativar'}
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderizarVagasAdmin(vagas) {
  const corpo = document.getElementById('vagasBody');
  if (!vagas.length) {
    corpo.innerHTML = '<tr><td colspan="7"><div class="dashboard-empty">Nenhuma vaga cadastrada.</div></td></tr>';
    return;
  }
  corpo.innerHTML = vagas.map((vaga) => {
    const proximo = vaga.st_vaga === 'fechada' ? 'aberta' : 'fechada';
    return `
      <tr>
        <td><strong>${escapar(vaga.nm_cargo)}</strong><div class="small dashboard-muted">${escapar(vaga.tp_modalidade || 'Modalidade não informada')}</div></td>
        <td>${escapar(vaga.nm_categoria || 'Sem categoria')}</td>
        <td>${escapar(vaga.nm_empresa)}</td>
        <td>${escapar([vaga.ds_cidade, vaga.ds_estado].filter(Boolean).join(' / ') || '—')}</td>
        <td>${Number(vaga.total_candidaturas) || 0}</td>
        <td>${badge(vaga.st_vaga)}</td>
        <td><button class="btn btn-sm btn-outline-light" data-action="status-vaga-admin" data-id="${vaga.id_vaga}" data-status="${proximo}">
          ${proximo === 'fechada' ? 'Fechar' : 'Reabrir'}
        </button></td>
      </tr>
    `;
  }).join('');
}

function renderizarCandidaturasAdmin(candidaturas) {
  const corpo = document.getElementById('candidaturasBody');
  if (!candidaturas.length) {
    corpo.innerHTML = '<tr><td colspan="6"><div class="dashboard-empty">Nenhuma candidatura recebida.</div></td></tr>';
    return;
  }
  corpo.innerHTML = candidaturas.map((candidatura) => `
    <tr>
      <td><strong>${escapar(candidatura.nm_profissional)}</strong><div class="small dashboard-muted">${escapar(candidatura.ds_profissao || candidatura.email_profissional)}</div></td>
      <td>${escapar(candidatura.nm_cargo)}</td>
      <td>${escapar(candidatura.nm_empresa)}</td>
      <td>${formatarData(candidatura.dt_candidatura)}</td>
      <td>${badge(candidatura.st_candidatura)}</td>
      <td class="d-flex gap-2">
        <select class="form-select form-select-sm" aria-label="Status da candidatura ${candidatura.id_candidatura}" data-status-candidatura="${candidatura.id_candidatura}">
          ${opcoesStatusCandidatura(candidatura.st_candidatura)}
        </select>
        <button class="btn btn-sm btn-primary" data-action="status-candidatura-admin" data-id="${candidatura.id_candidatura}">Salvar</button>
      </td>
    </tr>
  `).join('');
}

async function carregarEmpresa() {
  const [categorias, resultado] = await Promise.all([
    requisitar('/api/categorias'),
    requisitar('/api/vagas/empresa'),
  ]);
  const seletor = document.getElementById('id_categoria');
  seletor.innerHTML = '<option value="">Sem categoria</option>' + categorias.categorias.map((categoria) => `
    <option value="${categoria.id_categorias}">${escapar(categoria.nm_categoria)}</option>
  `).join('');
  renderizarVagasEmpresa(resultado.vagas);
}

function renderizarVagasEmpresa(vagas) {
  document.getElementById('totalVagasEmpresa').textContent =
    `${vagas.length} ${vagas.length === 1 ? 'vaga' : 'vagas'}`;
  const container = document.getElementById('vagasEmpresa');
  if (!vagas.length) {
    container.innerHTML = '<div class="dashboard-empty">Você ainda não publicou vagas.</div>';
    return;
  }
  container.innerHTML = vagas.map((vaga) => {
    const proximo = vaga.st_vaga === 'fechada' ? 'aberta' : 'fechada';
    const local = [vaga.ds_cidade, vaga.ds_estado].filter(Boolean).join(' / ') || 'Local não informado';
    return `
      <article class="dashboard-item company-vacancy-card">
        <div class="company-vacancy-top">
          <div class="company-vacancy-title-group">
            <div class="d-flex flex-wrap align-items-center gap-2">
              <h3 class="h5 mb-0">${escapar(vaga.nm_cargo)}</h3>
              ${badge(vaga.st_vaga)}
            </div>
            <span class="dashboard-category"><i class="bi bi-tag-fill" aria-hidden="true"></i>${escapar(vaga.nm_categoria || 'Sem categoria')}</span>
          </div>
          <span class="company-vacancy-count">${Number(vaga.total_candidaturas) || 0} candidatura(s)</span>
        </div>
        <p class="company-vacancy-description">${escapar(vaga.ds_descricao || 'Sem descrição.')}</p>
        <div class="company-vacancy-details">
          <span><i class="bi bi-geo-alt" aria-hidden="true"></i>${escapar(local)}</span>
          <span><i class="bi bi-cash-coin" aria-hidden="true"></i>${formatarSalario(vaga.vl_salario)}</span>
          ${vaga.tp_modalidade ? `<span><i class="bi bi-laptop" aria-hidden="true"></i>${escapar(vaga.tp_modalidade)}</span>` : ''}
          ${vaga.tp_contrato ? `<span><i class="bi bi-file-earmark-text" aria-hidden="true"></i>${escapar(vaga.tp_contrato)}</span>` : ''}
        </div>
        <div class="company-vacancy-footer">
          <span class="dashboard-muted small">Publicada em ${formatarData(vaga.dt_publicacao || vaga.dt_criacao)}</span>
          <div class="company-vacancy-actions">
            <button class="btn btn-sm btn-primary" data-action="ver-candidatos" data-id="${vaga.id_vaga}" data-cargo="${escapar(vaga.nm_cargo)}">
              <i class="bi bi-people me-1" aria-hidden="true"></i>Candidatos
            </button>
            <button class="btn btn-sm btn-outline-light" data-action="status-vaga-empresa" data-id="${vaga.id_vaga}" data-status="${proximo}">
              ${proximo === 'fechada' ? 'Fechar vaga' : 'Reabrir vaga'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

async function carregarCandidatosEmpresa(idVaga, cargo) {
  vagaCandidaturasAberta = idVaga;
  document.getElementById('painelCandidaturas').classList.remove('d-none');
  document.getElementById('tituloCandidaturas').textContent = `Candidatos · ${cargo}`;
  const container = document.getElementById('candidaturasVaga');
  container.innerHTML = '<div class="dashboard-empty">Carregando candidatos...</div>';
  document.getElementById('painelCandidaturas').scrollIntoView({ behavior: 'smooth' });

  const dados = await requisitar(`/api/vagas/${idVaga}/candidaturas`);
  if (!dados.candidaturas.length) {
    container.innerHTML = '<div class="dashboard-empty">Esta vaga ainda não recebeu candidaturas.</div>';
    return;
  }
  const vagaFechada = dados.candidaturas[0].st_vaga === 'fechada';
  const avisoSelecao = vagaFechada
    ? '<div class="dashboard-selection-note mb-3">Esta vaga está fechada. As decisões sobre candidaturas não podem mais ser alteradas.</div>'
    : '<div class="dashboard-selection-note mb-3">Ao aprovar um candidato, a vaga será fechada e as demais candidaturas pendentes ou em análise serão rejeitadas em conjunto.</div>';
  container.innerHTML = avisoSelecao + dados.candidaturas.map((candidato) => {
    const decisaoFinal = ['aprovada', 'rejeitada'].includes(candidato.st_candidatura);
    const controlesDesativados = vagaFechada || decisaoFinal;
    return `
    <article class="dashboard-item">
      <div class="d-flex flex-column flex-md-row justify-content-between gap-3">
        <div>
          <h3 class="h5 mb-1">${escapar(candidato.nm_usuario)}</h3>
          <p class="dashboard-muted mb-2">${escapar(candidato.ds_profissao || 'Profissão não informada')} · ${escapar([candidato.ds_cidade, candidato.ds_estado].filter(Boolean).join(' / ') || 'Local não informado')}</p>
          <p class="small mb-1"><strong>Contato:</strong> ${escapar(candidato.ds_email)} · ${escapar(candidato.ds_telefone || 'Telefone não informado')}</p>
          <p class="small mb-1"><strong>Experiência:</strong> ${escapar(candidato.nr_experiencia ?? 'Não informada')} ano(s)</p>
          <p class="small mb-1"><strong>Habilidades:</strong> ${escapar(candidato.ds_habilidades || 'Não informadas')}</p>
          <p class="small mb-1"><strong>Perfil:</strong> ${escapar(candidato.ds_resumo || 'Sem resumo cadastrado')}</p>
          <p class="small mb-0"><strong>Apresentação:</strong> ${escapar(candidato.ds_carta_apresentacao || 'Não enviada')}</p>
        </div>
        <div class="d-flex flex-column gap-2 flex-shrink-0">
          ${badge(candidato.st_candidatura)}
          <select class="form-select form-select-sm" aria-label="Status da candidatura ${candidato.id_candidatura}" data-status-candidatura="${candidato.id_candidatura}" ${controlesDesativados ? 'disabled' : ''}>
            ${opcoesStatusCandidatura(candidato.st_candidatura)}
          </select>
          <button class="btn btn-sm btn-primary" data-action="status-candidatura-empresa" data-id="${candidato.id_candidatura}" ${controlesDesativados ? 'disabled' : ''}>Atualizar status</button>
        </div>
      </div>
    </article>
  `;
  }).join('');
}

async function carregarProfissional() {
  const [vagas, candidaturas] = await Promise.all([
    requisitar('/api/vagas/abertas'),
    requisitar('/api/candidaturas/minhas'),
  ]);
  renderizarVagasAbertas(vagas.vagas);
  renderizarMinhasCandidaturas(candidaturas.candidaturas);
}

function renderizarVagasAbertas(vagas) {
  const container = document.getElementById('vagasAbertas');
  if (!vagas.length) {
    container.innerHTML = '<div class="dashboard-empty">Não há vagas abertas no momento. Volte mais tarde.</div>';
    return;
  }
  container.innerHTML = vagas.map((vaga) => `
    <article class="dashboard-item">
      <div class="row g-3 align-items-start">
        <div class="col-12 col-lg">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
            <h3 class="h5 mb-0">${escapar(vaga.nm_cargo)}</h3>
            ${vaga.nm_categoria ? `<span class="dashboard-badge">${escapar(vaga.nm_categoria)}</span>` : ''}
          </div>
          <p class="dashboard-muted small mb-2">${escapar(vaga.nm_empresa)} · ${escapar([vaga.ds_cidade, vaga.ds_estado].filter(Boolean).join(' / ') || 'Local não informado')}</p>
          <p class="mb-2">${escapar(vaga.ds_descricao || 'Sem descrição.')}</p>
          <p class="dashboard-muted small mb-0">${escapar(vaga.tp_modalidade || 'Modalidade não informada')} · ${escapar(vaga.tp_contrato || 'Contrato não informado')} · ${formatarSalario(vaga.vl_salario)}</p>
          ${vaga.ds_requisitos ? `<p class="small mt-2 mb-0"><strong>Requisitos:</strong> ${escapar(vaga.ds_requisitos)}</p>` : ''}
        </div>
        <div class="col-12 col-lg-4">
          <label class="form-label small" for="carta-${vaga.id_vaga}">Apresentação (opcional)</label>
          <textarea class="form-control form-control-sm mb-2" rows="2" maxlength="5000" id="carta-${vaga.id_vaga}" data-carta-vaga="${vaga.id_vaga}" placeholder="Conte brevemente por que você se encaixa."></textarea>
          <button class="btn btn-primary btn-sm w-100" data-action="candidatar" data-id="${vaga.id_vaga}"><i class="bi bi-send me-1"></i>Candidatar-se</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderizarMinhasCandidaturas(candidaturas) {
  const container = document.getElementById('minhasCandidaturas');
  if (!candidaturas.length) {
    container.innerHTML = '<div class="dashboard-empty">Você ainda não se candidatou a nenhuma vaga.</div>';
    return;
  }
  container.innerHTML = candidaturas.map((candidatura) => `
    <article class="dashboard-item d-flex flex-column flex-md-row justify-content-between gap-2">
      <div>
        <h3 class="h6 mb-1">${escapar(candidatura.nm_cargo)}</h3>
        <p class="dashboard-muted small mb-0">${escapar(candidatura.nm_empresa)} · ${escapar([candidatura.ds_cidade, candidatura.ds_estado].filter(Boolean).join(' / ') || 'Local não informado')}</p>
        <span class="dashboard-muted small">Enviada em ${formatarData(candidatura.dt_candidatura)}</span>
      </div>
      <div class="d-flex align-items-center gap-2">
        <span class="small dashboard-muted">Candidatura</span>${badge(candidatura.st_candidatura)}
        ${candidatura.st_vaga === 'fechada' ? badge('fechada') : ''}
      </div>
    </article>
  `).join('');
}

async function carregarPainel() {
  limparAviso();
  if (perfilAtual === 'admin') return carregarAdmin();
  if (perfilAtual === 'empresa') return carregarEmpresa();
  return carregarProfissional();
}

async function processarAcao(botao) {
  const { action, id } = botao.dataset;
  if (action === 'logout') return sair();
  if (action === 'reload') return carregarPainel();
  if (action === 'fechar-candidaturas') {
    document.getElementById('painelCandidaturas').classList.add('d-none');
    vagaCandidaturasAberta = null;
    return;
  }
  if (action === 'alternar-usuario') {
    await requisitar(`/api/admin/usuarios/${id}/ativo`, {
      method: 'PATCH',
      body: JSON.stringify({ st_ativo: botao.dataset.ativo === 'true' }),
    });
    await carregarAdmin();
    mostrarAviso('Situação da conta atualizada.', 'success');
    return;
  }
  if (action === 'status-vaga-admin') {
    await requisitar(`/api/admin/vagas/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ st_vaga: botao.dataset.status }),
    });
    await carregarAdmin();
    mostrarAviso('Status da vaga atualizado.', 'success');
    return;
  }
  if (action === 'status-vaga-empresa') {
    await requisitar(`/api/vagas/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ st_vaga: botao.dataset.status }),
    });
    await carregarEmpresa();
    mostrarAviso('Status da vaga atualizado.', 'success');
    return;
  }
  if (action === 'ver-candidatos') {
    return carregarCandidatosEmpresa(id, botao.dataset.cargo);
  }
  if (action === 'candidatar') {
    const carta = document.querySelector(`[data-carta-vaga="${id}"]`);
    await requisitar(`/api/vagas/${id}/candidaturas`, {
      method: 'POST',
      body: JSON.stringify({ ds_carta_apresentacao: carta?.value || null }),
    });
    mostrarAviso('Candidatura enviada com sucesso.', 'success');
    return carregarProfissional();
  }
  if (action === 'status-candidatura-empresa' || action === 'status-candidatura-admin') {
    const seletor = document.querySelector(`[data-status-candidatura="${id}"]`);
    const statusSelecionado = seletor.value;
    if (
      statusSelecionado === 'aprovada'
      && !window.confirm(
        'Aprovar este candidato fechará a vaga e rejeitará as outras candidaturas pendentes ou em análise. Deseja continuar?',
      )
    ) {
      return;
    }
    const endpoint = action === 'status-candidatura-admin'
      ? `/api/admin/candidaturas/${id}/status`
      : `/api/candidaturas/${id}/status`;
    await requisitar(endpoint, {
      method: 'PATCH',
      body: JSON.stringify({ st_candidatura: statusSelecionado }),
    });
    mostrarAviso('Status da candidatura atualizado.', 'success');
    if (action === 'status-candidatura-admin') return carregarAdmin();
    const idVaga = vagaCandidaturasAberta;
    const cargo = document.getElementById('tituloCandidaturas').textContent.replace('Candidatos · ', '');
    if (statusSelecionado === 'aprovada') await carregarEmpresa();
    return carregarCandidatosEmpresa(idVaga, cargo);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const perfilSessao = session?.tipo || session?.usuario?.tp_usuario;
  if (!session?.token || perfilSessao !== perfilAtual) {
    if (session?.token && dashboards[perfilSessao]) {
      return redirecionarParaPainel(perfilSessao);
    }
    return window.location.replace('/login');
  }

  const nome = document.getElementById('nomeSessao');
  if (nome) nome.textContent = session.usuario?.nm_usuario || '';

  document.addEventListener('click', async (evento) => {
    const botao = evento.target.closest('[data-action]');
    if (!botao) return;
    botao.disabled = true;
    try {
      await processarAcao(botao);
    } catch (erro) {
      mostrarAviso(erro.message);
    } finally {
      botao.disabled = false;
    }
  });

  document.getElementById('formVaga')?.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const form = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(form));
    dados.id_categoria = dados.id_categoria ? Number(dados.id_categoria) : null;
    dados.vl_salario = dados.vl_salario ? Number(dados.vl_salario) : null;
    try {
      await requisitar('/api/vagas', {
        method: 'POST',
        body: JSON.stringify(dados),
      });
      form.reset();
      mostrarAviso('Vaga publicada com sucesso.', 'success');
      await carregarEmpresa();
    } catch (erro) {
      mostrarAviso(erro.message);
    }
  });

  carregarPainel().catch((erro) => mostrarAviso(erro.message));
});
