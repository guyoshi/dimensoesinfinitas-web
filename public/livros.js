/* Catálogo de obras do autor.
 * Quando houver URLs verificadas do KDP:
 * 1. Substitua kindleUrl pelo link completo /dp/ASIN da edição 'Os Elos das Sombras'.
 * 2. Quando a impressão revisada estiver pronta e a página correta estiver ativa, substitua impressoUrl.
 * 3. Mantenha URLs vazias até confirmar, para evitar ligar a uma edição antiga.
 * Não alterar os CTAs e a newsletter de Ruínas dos Céus. */
(() => {
  'use strict';
  const diario = {
    kindleUrl: '',
    impressoUrl: '',
    buscaKindleUrl: 'https://www.amazon.com.br/s?k=Di%C3%A1rio+Sobrenatural+Os+Elos+das+Sombras+Guilherme+Anjos&i=digital-text'
  };
  document.querySelectorAll('[data-diario-kindle]').forEach(a => {
    const direct = /^https:\/\/www\.amazon\.com\.br\//.test(diario.kindleUrl);
    a.href = direct ? diario.kindleUrl : diario.buscaKindleUrl;
    a.textContent = direct ? 'Comprar eBook Kindle na Amazon ↗' : 'Procurar eBook Kindle na Amazon ↗';
    a.rel = 'noopener noreferrer sponsored';
    a.target = '_blank';
  });
  document.querySelectorAll('[data-diario-kindle-note]').forEach(n => {
    n.textContent = diario.kindleUrl
      ? 'Abre a página oficial da edição Kindle.'
      : 'Abre uma busca na Amazon. O link direto da edição atual ainda está em confirmação; confira o título antes de comprar.';
  });
  document.querySelectorAll('[data-diario-impresso]').forEach(slot => {
    const direct = /^https:\/\//.test(diario.impressoUrl);
    if (!direct) return;
    const a = document.createElement('a');
    a.className = 'btn diary-button-print';
    a.href = diario.impressoUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer sponsored';
    a.textContent = 'Comprar edição impressa ↗';
    slot.replaceChildren(a);
    const note = document.querySelector('[data-diario-impresso-note]');
    if (note) note.textContent = 'Confira a edição, o preço e a entrega na página da loja.';
  });
})();
