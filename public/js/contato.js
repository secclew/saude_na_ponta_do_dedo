const key = 'snm_contatos';
function getAll(){ try{ return JSON.parse(localStorage.getItem(key)) || [] }catch(e){ return [] } }
function saveAll(list){ localStorage.setItem(key, JSON.stringify(list)) }
function showMsg(type, text){
  const box = document.getElementById('msg');
  box.innerHTML = `<div class="${type}">${text}</div>`;
  setTimeout(()=> box.innerHTML = '', 4000);
}
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('form-contato').addEventListener('submit', (e)=>{
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    if(!nome || !email || !mensagem){ showMsg('error','Preencha todos os campos.'); return; }
    const list = getAll();
    list.push({id: Date.now(), nome, email, mensagem});
    saveAll(list);
    (e.target).reset();
    showMsg('success','Mensagem enviada! (armazenada localmente)');
  });
});