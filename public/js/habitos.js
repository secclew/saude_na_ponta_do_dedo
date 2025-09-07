const key = 'snm_habitos';

function getAll(){
  try{ return JSON.parse(localStorage.getItem(key)) || [] }catch(e){ return [] }
}
function saveAll(list){ localStorage.setItem(key, JSON.stringify(list)) }

function renderTable(){
  const tbody = document.querySelector('#tabela-habitos tbody');
  tbody.innerHTML = '';
  const list = getAll().sort((a,b)=> b.data.localeCompare(a.data)).slice(0,20);
  for(const item of list){
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${br(item.data)}</td>
      <td>${item.agua}</td>
      <td>${item.sono}</td>
      <td>${item.exercicio}</td>
      <td>${(item.alimentacao||'').slice(0,60)}</td>
      <td><button class="btn" data-id="${item.id}" data-act="remover">Remover</button></td>`;
    tbody.appendChild(tr);
  }
}

function br(iso){
  const [y,m,d] = iso.split('-'); return `${d}/${m}/${y}`;
}

function drawChart(){
  const canvas = document.getElementById('grafico');
  const ctx = canvas.getContext('2d');
  const W = canvas.width = canvas.clientWidth * (window.devicePixelRatio||1);
  const H = canvas.height = 320 * (window.devicePixelRatio||1);

  ctx.clearRect(0,0,W,H);
  ctx.font = `${12*(window.devicePixelRatio||1)}px system-ui`;
  ctx.fillStyle = '#9ca3af';

  const list = getAll().sort((a,b)=> a.data.localeCompare(b.data)).slice(-7);
  const labels = list.map(i => i.data.slice(5).replace('-','/'));
  const agua = list.map(i => Number(i.agua)||0);
  const sono = list.map(i => Number(i.sono)||0);
  const exer = list.map(i => Number(i.exercicio)||0);

  const series = [
    {name:'Água (copos)', data: agua},
    {name:'Sono (h)', data: sono},
    {name:'Exercício (min)', data: exer},
  ];

  const pad = 40;
  const w = W - pad*2;
  const h = H - pad*2;
  const max = Math.max(10, ...agua, ...sono, ...exer);

  // Axis
  ctx.strokeStyle = '#1f2937';
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(pad, H-pad);
  ctx.lineTo(W-pad, H-pad);
  ctx.stroke();

  // Y ticks
  const steps = 5;
  for(let i=0;i<=steps;i++){
    const y = H-pad - (h/steps)*i;
    ctx.fillText(String(Math.round(max/steps*i)), 8, y+4);
    ctx.strokeStyle = i===0 ? '#1f2937' : '#111827';
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W-pad, y);
    ctx.stroke();
  }

  // Bars grouped
  const n = labels.length || 1;
  const groupW = w / n * 0.9;
  const barW = groupW / series.length * 0.8;
  const gapGroup = w / n * 0.1;
  const gapBar = groupW / series.length * 0.2;

  function yScale(v){ return H-pad - (v/max)*h }

  // Colors (no specific palette defined; using context defaults for simplicity)
  const colors = ['#22c55e','#60a5fa','#f59e0b'];

  labels.forEach((lab, i)=>{
    const gx = pad + i*(groupW+gapGroup);
    // label
    ctx.fillStyle = '#9ca3af';
    ctx.fillText(lab, gx+groupW/2-10, H-pad+16);

    series.forEach((s, j)=>{
      const x = gx + j*(barW+gapBar);
      const y = yScale(s.data[i]||0);
      const val = s.data[i]||0;
      ctx.fillStyle = colors[j%colors.length];
      ctx.fillRect(x, y, barW, H-pad-y);
      // value
      ctx.fillStyle = '#e5e7eb';
      ctx.fillText(String(val), x, y-6);
    });
  });

  // Legend
  const legendY = pad - 10;
  series.forEach((s, idx)=>{
    const lx = pad + idx*180;
    ctx.fillStyle = colors[idx%colors.length];
    ctx.fillRect(lx, legendY-10, 12, 12);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillText(s.name, lx+18, legendY);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTable();
  drawChart();

  document.getElementById('form-habitos').addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = document.getElementById('data-habitos').value;
    const agua = Number(document.getElementById('agua').value||0);
    const sono = Number(document.getElementById('sono').value||0);
    const exercicio = Number(document.getElementById('exercicio').value||0);
    const alimentacao = document.getElementById('alimentacao').value.trim();

    if(!data){ return; }
    const list = getAll();
    // prevent duplicate date
    if(list.some(x => x.data === data)){
      // update
      const idx = list.findIndex(x => x.data === data);
      list[idx] = {...list[idx], agua, sono, exercicio, alimentacao};
    }else{
      list.push({id: Date.now(), data, agua, sono, exercicio, alimentacao});
    }
    saveAll(list);
    (e.target).reset();
    document.getElementById('msg').innerHTML = '<div class="success">Registro salvo!</div>';
    renderTable();
    drawChart();
  });

  document.getElementById('limpar').addEventListener('click', ()=>{
    document.getElementById('form-habitos').reset();
    document.getElementById('msg').innerHTML = '';
  });

  document.querySelector('#tabela-habitos').addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-act="remover"]');
    if(!btn) return;
    const id = Number(btn.dataset.id);
    const list = getAll().filter(x => x.id !== id);
    saveAll(list);
    renderTable();
    drawChart();
  });

  window.addEventListener('resize', drawChart);
});