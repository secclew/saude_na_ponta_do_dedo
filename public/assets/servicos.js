// ============================
// RF01: Agendar consultas
// ============================
document.getElementById("form-agendamentos")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const cpf = document.getElementById("cpf").value.trim();
  const especialidade = document.getElementById("especialidade").value;
  const data = document.getElementById("data").value;
  const horario = document.getElementById("hora").value;
  const observacoes = document.getElementById("observacoes")?.value.trim() || '';

  const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

  if (cpf.length !== 11 || !/^\d+$/.test(cpf)) {
    alert("CPF deve conter 11 números.");
    return;
  }

  agendamentos.push({ nome, cpf, especialidade, data, horario, observacoes });
  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
  listarAgendamentos();
  e.target.reset();
});

function listarAgendamentos() {
  const lista = document.getElementById("lista-agendamentos");
  if (!lista) return;

  const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
  lista.innerHTML = "";

  agendamentos.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.nome} (${item.cpf}) - ${item.especialidade} em ${item.data} às ${item.horario}`;
    if (item.observacoes) {
      li.textContent += ` — Obs: ${item.observacoes}`;
    }
    const btn = document.createElement("button");
    btn.textContent = "Remover";
    btn.onclick = () => {
      agendamentos.splice(index, 1);
      localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
      listarAgendamentos();
    };
    li.appendChild(btn);
    lista.appendChild(li);
  });
}
listarAgendamentos();

// ✅ Dados organizados por hábito e por dia
const dadosHabitos = {
  agua: [0, 0, 0, 0, 0, 0, 0],
  sono: [0, 0, 0, 0, 0, 0, 0],
  exercicio: [0, 0, 0, 0, 0, 0, 0],
  alimentacao: [0, 0, 0, 0, 0, 0, 0]
};

// ============================
// RF03: Registrar hábitos
// ============================
document.getElementById("form-habitos")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const hoje = new Date().toISOString().split("T")[0];
  const habitos = JSON.parse(localStorage.getItem("habitos")) || {};

  habitos[hoje] = {
    agua: parseFloat(document.getElementById("agua").value) || 0,
    sono: parseFloat(document.getElementById("sono").value) || 0,
    exercicio: parseInt(document.getElementById("exercicio").value) || 0,
    alimentacao: parseInt(document.getElementById("alimentacao").value) || 0
  };

  localStorage.setItem("habitos", JSON.stringify(habitos));
  e.target.reset();
  const tipo = document.getElementById("tipo-habito").value;
  gerarGraficoHabito(tipo, "graficoHabito");
  document.getElementById("avaliacao-habito").textContent = avaliarHabito(tipo);
});

// ============================
// RF04: Gráfico com estilo e avaliação
// ============================
document.getElementById("tipo-habito")?.addEventListener("change", function () {
  gerarGraficoHabito(this.value, "graficoHabito");
  document.getElementById("avaliacao-habito").textContent = avaliarHabito(this.value);
});

function gerarGraficoHabito(tipo, canvasId) {
  const habitos = JSON.parse(localStorage.getItem("habitos")) || {};
  const dias = Object.keys(habitos).slice(-7);
  const valores = dias.map(dia => habitos[dia]?.[tipo] || 0);

  const ctx = document.getElementById(canvasId)?.getContext("2d");
  if (!ctx) return;

  if (window.graficoInstancia) window.graficoInstancia.destroy();

  let corLinha, corFundo;
  switch (tipo) {
    case "agua":
      corLinha = "#3498db";
      corFundo = "rgba(52, 152, 219, 0.2)";
      break;
    case "sono":
      corLinha = "#9b59b6";
      corFundo = "rgba(155, 89, 182, 0.2)";
      break;
    case "exercicio":
      corLinha = "#27ae60";
      corFundo = "rgba(39, 174, 96, 0.2)";
      break;
    case "alimentacao":
      corLinha = "#e67e22";
      corFundo = "rgba(230, 126, 34, 0.2)";
      break;
    default:
      corLinha = "#7f8c8d";
      corFundo = "rgba(127, 140, 141, 0.2)";
  }

  window.graficoInstancia = new Chart(ctx, {
    type: "line",
    data: {
      labels: dias,
      datasets: [{
        label: `Evolução de ${tipo}`,
        data: valores,
        borderColor: corLinha,
        backgroundColor: corFundo,
        pointBackgroundColor: corLinha,
        pointRadius: 5,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

function avaliarHabito(tipo) {
  const habitos = JSON.parse(localStorage.getItem("habitos")) || {};
  const dias = Object.keys(habitos).slice(-7);
  const valores = dias.map(dia => habitos[dia]?.[tipo] || 0);
  if (valores.length === 0) return "Sem dados suficientes";

  const media = valores.reduce((a, b) => a + b, 0) / valores.length;
  let resultado = "";

  switch (tipo) {
    case "agua":
      resultado = media >= 2.5 ? "Ótimo" : media >= 2.0 ? "Bom" : media >= 1.5 ? "Regular" : "Ruim";
      break;
    case "sono":
      resultado = media >= 8 ? "Ótimo" : media >= 7 ? "Bom" : media >= 6 ? "Regular" : "Ruim";
      break;
    case "exercicio":
      resultado = media >= 30 ? "Ótimo" : media >= 20 ? "Bom" : media >= 10 ? "Regular" : "Ruim";
      break;
    case "alimentacao":
      resultado = media >= 9 ? "Ótimo" : media >= 7 ? "Bom" : media >= 5 ? "Regular" : "Ruim";
      break;
    default:
      resultado = "Tipo desconhecido";
  }

  return `Média semanal: ${media.toFixed(1)} — Resultado: ${resultado}`;
}

// ============================
// RF05: Filtro de artigos com destaque
// ============================
document.getElementById("busca-artigo")?.addEventListener("input", filtrarArtigos);
document.getElementById("filtro-categoria")?.addEventListener("change", filtrarArtigos);

function filtrarArtigos() {
  const busca = document.getElementById("busca-artigo").value.toLowerCase();
  const categoria = document.getElementById("filtro-categoria").value;
  const artigos = document.querySelectorAll("#lista-artigos .artigo");

  artigos.forEach(artigo => {
    const texto = artigo.dataset.conteudo?.toLowerCase() || "";
    const cat = artigo.dataset.categoria;
    const match = texto.includes(busca) && (categoria === "todos" || cat === categoria);

    artigo.style.display = match ? "block" : "none";

    const resumo = artigo.querySelector(".resumo");
    if (match && busca && resumo) {
      resumo.innerHTML = gerarResumoComDestaque(texto, busca);
    } else if (resumo) {
      resumo.innerHTML = "";
    }
  });
}

function gerarResumoComDestaque(texto, palavra) {
  const index = texto.indexOf(palavra.toLowerCase());
  if (index === -1) return "";

  const inicio = Math.max(0, index - 30);
  const fim = Math.min(texto.length, index + palavra.length + 30);
  const trecho = texto.substring(inicio, fim);

  const regex = new RegExp(`(${palavra})`, "gi");
  return `...${trecho.replace(regex, "<strong>$1</strong>")}...`;
}

// ============================
// RF06: Formulário de contato
// ============================
document.getElementById("form-contato")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  const contatos = JSON.parse(localStorage.getItem("contatos")) || [];
  contatos.push({ nome, email, mensagem, data: new Date().toISOString() });
  localStorage.setItem("contatos", JSON.stringify(contatos));

  alert("Mensagem enviada com sucesso!");
  this.reset();
});

// ============================
// RF07: Abrir explicação de artigo
// ============================
// ============================
// RF07: Abrir explicação de artigo via guia.html
// ============================
const params = new URLSearchParams(window.location.search);
const topico = params.get("topico");

const artigos = {
  alongamento: {
    titulo: "Benefícios dos Alongamentos",
    conteudo: "Alongamentos ajudam a melhorar a flexibilidade, prevenir lesões e preparar o corpo para atividades físicas."
  },
  exercicios: {
    titulo: "Exercícios para Terceira Idade",
    conteudo: "Exercícios leves e regulares ajudam a manter o equilíbrio, a força muscular e a saúde cardiovascular."
  },
  alimentacao: {
    titulo: "Como manter uma alimentação saudável",
    conteudo: "Uma alimentação equilibrada inclui frutas, vegetais, proteínas magras e controle de açúcares e gorduras."
  },
  micronutrientes: {
    titulo: "Importância dos Micronutrientes",
    conteudo: "Micronutrientes como ferro, zinco e vitaminas são essenciais para o funcionamento do organismo."
  }
};

if (topico && window.location.pathname.includes("guia.html")) {
  const artigo = artigos[topico];
  const container = document.getElementById("lista-artigos");
  const filtros = document.querySelector(".card");

  if (artigo && container) {
    container.innerHTML = `
      <article class="card destaque">
        <h2>${artigo.titulo}</h2>
        <p>${artigo.conteudo}</p>
        <a href="servicos.html">← Voltar para os artigos</a>
      </article>
    `;
    if (filtros) filtros.style.display = "none";
  }
}
