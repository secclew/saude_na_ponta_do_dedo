const key = 'snm_agendamentos';

function getAll() {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    return [];
  }
}

function saveAll(list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function formatDateIsoToBr(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function renderTable() {
  const tbody = document.querySelector('#tabela-agendamentos tbody');
  tbody.innerHTML = '';
  const list = getAll();
  for (const item of list) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.cpf}</td>
      <td><span class="badge">${item.especialidade}</span></td>
      <td>${formatDateIsoToBr(item.data)}</td>
      <td>${item.hora}</td>
      <td>${item.observacoes || ''}</td>
      <td>
        <button class="btn btn-danger btn-sm" data-id="${item.id}" data-act="remover">Remover</button>
      </td>`;
    tbody.appendChild(tr);
  }
}

function showMsg(type, text) {
  const box = document.getElementById('msg');
  box.innerHTML = `<div class="${type}">${text}</div>`;
  setTimeout(() => box.innerHTML = '', 4000);
}

document.addEventListener('DOMContentLoaded', () => {
  const dataEl = document.getElementById('data');
  const today = new Date().toISOString().slice(0, 10);
  dataEl.min = today;

  renderTable();

  const form = document.getElementById('form-agendamento');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const cpfRaw = document.getElementById('cpf').value.trim();
    const cpf = cpfRaw.replace(/\D/g, '');
    const especialidade = document.getElementById('especialidade').value;
    const data = document.getElementById('data').value;
    const hora = document.getElementById('hora').value;
    const observacoesEl = document.getElementById('observacoes');
    const observacoes = observacoesEl ? observacoesEl.value.trim() : '';

    if (cpf.length !== 11) {
      showMsg('error', 'CPF deve conter 11 dígitos numéricos.');
      return;
    }

    if (!especialidade) {
      showMsg('error', 'Selecione a especialidade.');
      return;
    }

    const list = getAll();

    // ✅ Proteção contra duplicidade de CPF
    if (list.some(item => item.cpf === cpfRaw)) {
      showMsg('error', 'Este CPF já possui um agendamento.');
      return;
    }

    const id = Date.now();
    const consulta = { id, nome, cpf: cpfRaw, especialidade, data, hora, observacoes };
    list.push(consulta);
    saveAll(list);
    showMsg('success', 'Agendamento confirmado!');
    form.reset();
    renderTable();
  });

  document.getElementById('limpar').addEventListener('click', () => {
    form.reset();
    document.getElementById('msg').innerHTML = '';
  });

  document.querySelector('#tabela-agendamentos').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act="remover"]');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const list = getAll().filter(x => x.id !== id);
    saveAll(list);
    renderTable();
    showMsg('success', 'Agendamento removido.');
  });

  // ✅ Máscara de CPF aplicada corretamente
  const cpfInput = document.getElementById('cpf');
  if (cpfInput) {
    cpfInput.addEventListener('input', function (e) {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);

      let masked = value;
      if (value.length > 9) {
        masked = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
      } else if (value.length > 6) {
        masked = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
      } else if (value.length > 3) {
        masked = value.replace(/(\d{3})(\d{1,3})/, '$1.$2');
      }

      e.target.value = masked;
    });
  }
});
