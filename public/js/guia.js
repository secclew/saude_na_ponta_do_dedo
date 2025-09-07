const artigos = [
  {
    titulo: "Como montar um prato saudável no dia a dia",
    categoria: "nutricao",
    conteudo: "Priorize alimentos in natura ou minimamente processados, metade do prato de verduras/legumes, 1/4 de proteínas e 1/4 de carboidratos integrais."
  },
  {
    titulo: "Exercícios em 15 minutos: dá pra começar hoje",
    categoria: "exercicio",
    conteudo: "Caminhada acelerada, polichinelos, agachamentos e alongamentos. O importante é a constância."
  },
  {
    titulo: "Sinais de alerta em saúde mental",
    categoria: "saude-mental",
    conteudo: "Mudanças persistentes de sono, apetite e humor merecem atenção. Procure ajuda profissional."
  },
  {
    titulo: "Prevenção: check-up e vacinas em dia",
    categoria: "prevencao",
    conteudo: "Mantenha calendário vacinal em dia e realize exames periódicos conforme orientação profissional."
  },
  {
    titulo: "Hidratação: quanto de água por dia?",
    categoria: "nutricao",
    conteudo: "Uma referência comum é 35 ml por kg de peso corporal, ajustando conforme clima e atividade."
  }
];

function render(lista) {
  const el = document.getElementById('lista-artigos');
  el.innerHTML = '';
  lista.forEach(a => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h3>${a.titulo}</h3>
      <p><span class="badge">${a.categoria}</span></p>
      <p>${a.conteudo}</p>
    `;
    el.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const topico = params.get("topico");

  const filtro = document.getElementById('filtro');
  const busca = document.getElementById('busca');
  const filtrosContainer = document.querySelector('filtros');
  const container = document.getElementById("lista-artigos");

  if (topico) {
    // Oculta os filtros mesmo que o artigo não seja encontrado
    if (filtrosContainer) filtrosContainer.style.display = "none";

    const artigo = artigos.find(a => a.titulo.toLowerCase().includes(topico.toLowerCase()));

    if (artigo && container) {
      container.innerHTML = `
        <article class="card destaque">
          <h2>${artigo.titulo}</h2>
          <p>${artigo.conteudo}</p>
          <a href="guia.html">← Ver todos os artigos</a>
        </article>
      `;
    } else if (container) {
      container.innerHTML = `
        <article class="card destaque">
          <h2>Artigo não encontrado</h2>
          <p>O tópico solicitado não está disponível.</p>
          <a href="guia.html">← Ver todos os artigos</a>
        </article>
      `;
    }

    return; // Impede que o modo padrão continue
  }

  // Modo padrão: exibe todos os artigos com filtros
  render(artigos);

  function apply() {
    const f = filtro.value;
    const q = (busca.value || '').toLowerCase();
    const out = artigos.filter(a =>
      (f === 'todas' || a.categoria === f) &&
      (a.titulo.toLowerCase().includes(q) || a.conteudo.toLowerCase().includes(q))
    );
    render(out);
  }

  filtro.addEventListener('change', apply);
  busca.addEventListener('input', apply);
});
