// Dados do studio: preencha aqui e a página se atualiza.
const STUDIO = {
  // WhatsApp do studio, com a mensagem que a cliente já encontra escrita
  agendar: 'https://wa.me/5584988764230?text=' + encodeURIComponent('Olá, Cris! Gostaria de agendar um horário.'),
  endereco: 'Av. Maria Amélia Machado, 62, Emaús, Parnamirim/RN, 59149-260',
  horario: 'Segunda a sábado, das 8h às 18h, com horário agendado',
  telefone: '(84) 98876-4230',
};

const SERVICOS = [
  { nome: 'Botox de boca', area: 'rosto', texto: 'Aplicação de toxina botulínica na região da boca, para suavizar a contração muscular.' },
  { nome: 'Drenagem', area: 'corpo', texto: 'Massagem com movimentos leves e ritmados, que ajuda a aliviar a sensação de inchaço.' },
  { nome: 'Harmonização facial', area: 'rosto', texto: 'Plano que combina procedimentos para equilibrar as proporções do rosto.' },
  { nome: 'Harmonização glútea', area: 'corpo', texto: 'Procedimento voltado ao contorno e à projeção dos glúteos.' },
  { nome: 'Microagulhamento', area: 'rosto', texto: 'Microperfurações controladas que estimulam a renovação da pele e suavizam marcas.' },
  { nome: 'PEIM', area: 'corpo', texto: 'Procedimento estético injetável para microvasos, os vasinhos aparentes nas pernas.' },
  { nome: 'Preenchimento labial', area: 'rosto', texto: 'Preenchimento para definir o contorno e dar volume aos lábios.' },
  { nome: 'Bioestimulador de colágeno', area: 'rosto', texto: 'Aplicação que estimula a pele a produzir o próprio colágeno.' },
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Cria um elemento só com texto
function el(tag, texto, classe) {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

// Serviços e filtro
function mostrarServicos(area) {
  $('#lista-servicos').replaceChildren(...SERVICOS
    .filter((s) => area === 'todos' || s.area === area)
    .map((s) => {
      const li = document.createElement('li');
      li.append(el('h3', s.nome), el('span', s.area === 'rosto' ? 'Rosto' : 'Corpo'), el('p', s.texto));
      return li;
    }));
  $$('.filtro button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.area === area));
}
$$('.filtro button').forEach((b) => b.addEventListener('click', () => mostrarServicos(b.dataset.area)));
mostrarServicos('todos');

// Local
[['Endereço', STUDIO.endereco], ['Horário', STUDIO.horario], ['WhatsApp', STUDIO.telefone]]
  .forEach(([rotulo, valor]) => {
    const linha = document.createElement('div');
    linha.append(el('dt', rotulo), el('dd', valor || 'A confirmar com o studio', valor ? '' : 'falta'));
    $('#dados-local').append(linha);
  });
if (STUDIO.endereco) {
  $('#abrir-mapa').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(STUDIO.endereco);
  $('#abrir-mapa').hidden = false;
}
$$('[data-agendar]').forEach((a) => { a.href = STUDIO.agendar; });

// Menu no celular
const botaoMenu = $('#abrir-menu');
const menu = $('#menu');
function alternarMenu(aberto) {
  menu.classList.toggle('aberto', aberto);
  botaoMenu.setAttribute('aria-expanded', aberto);
  botaoMenu.textContent = aberto ? 'Fechar' : 'Menu';
}
botaoMenu.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) alternarMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) { alternarMenu(false); botaoMenu.focus(); }
});
