/* Catálogo de obras do autor.
 * Kindle verificado: ASIN B09NKJ5P87, ficha atual de 'Os Elos das Sombras'.
 * Quando a nova publicação física estiver pronta, defina impressoUrl com a ficha correta.
 * Mantenha impressoUrl vazio até confirmar, para evitar ligar à edição anterior.
 * Não alterar os CTAs e a newsletter de Ruínas dos Céus. */
(() => {
  'use strict';
  const diario = {
    kindleUrl: 'https://www.amazon.com.br/dp/B09NKJ5P87',
    impressoUrl: '',
    buscaKindleUrl: 'https://www.amazon.com.br/s?k=Di%C3%A1rio+Sobrenatural+Os+Elos+das+Sombras+Guilherme+Anjos&i=digital-text'
  };
  document.querySelectorAll('[data-diario-kindle]').forEach(a => {
    const direct = /^https:\/\/www\.amazon\.com\.br\//.test(diario.kindleUrl);
    a.href = direct ? diario.kindleUrl : diario.buscaKindleUrl;
    a.textContent = direct ? 'Comprar eBook Kindle na Amazon ↗' : 'Procurar eBook Kindle na Amazon ↗';
    a.rel = 'noopener noreferrer';
    a.target = '_blank';
  });
  document.querySelectorAll('[data-diario-kindle-note]').forEach(n => {
    n.textContent = diario.kindleUrl
      ? 'Abre a página oficial da edição Kindle.'
      : 'Abre uma busca na Amazon. Confira se o resultado é Os Elos das Sombras antes de comprar.';
  });
  document.querySelectorAll('[data-diario-impresso]').forEach(slot => {
    const direct = /^https:\/\//.test(diario.impressoUrl);
    if (!direct) return;
    const a = document.createElement('a');
    a.className = 'btn diary-button-print';
    a.href = diario.impressoUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'Comprar edição impressa ↗';
    slot.replaceChildren(a);
    const note = document.querySelector('[data-diario-impresso-note]');
    if (note) note.textContent = 'Confira a edição, o preço e a entrega na página da loja.';
  });
})();
