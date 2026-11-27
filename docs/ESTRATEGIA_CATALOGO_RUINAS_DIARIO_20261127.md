# Catálogo de livros no site e estratégia de conversão (27/11/2026)

## Prioridades e trajetórias

- **Campanhas e anúncios de Ruínas dos Céus:** SEMPRE levar para `https://dimensoesinfinitas.com/ciclo-de-jesed/ruinas-dos-ceus/` com UTMs configurados no anúncio. Esta landing mantém foco exclusivo na leitura gratuita (capítulos 1 e 2 opcionais) e na newsletter do lançamento de **23/02/2027**. Não inserir na landing botões concorrentes para Diário Sobrenatural.
- **Página inicial:** Ruínas dos Céus permanece no primeiro bloco, primeiro CTA e formulário de inscrição. *Diário Sobrenatural: Os Elos das Sombras* aparece apenas **depois** da newsletter e da biografia, com chamada secundária para sua própria página. Assim, público que veio espontaneamente também encontra obras do autor sem dispersar o funil principal.
- **Página própria de Diário Sobrenatural:** `/diario-sobrenatural/os-elos-das-sombras/`, com sinopse de apresentação sem spoilers, links de compra Kindle e situação do impresso. Não reutilizar newsletter de Ruínas para vender Diário, nem criar falsa pré-venda.
- **Capa oficial (27/11):** arquivo exato localizado no acervo privado `guyoshi/dimensoesinfinitas/Diário Sobrenatural/1 - Os Elos das Sombras/02 - Assets/Capas/Diário Sobrenatural - Os Elos das Sombras - Capa.png` (PNG de ~2,3 MB). O servidor de leitura do GitHub não retornou o conteúdo binário; uma tentativa isolada de transferência temporária pelo Actions falhou antes dos passos e foi revertida no acervo. Para concluir, copiar essa imagem oficial para `public/assets/diario-sobrenatural-os-elos-das-sombras-capa.png` no repositório comercial, preservando a capa sem recriação. As duas páginas foram atualizadas para carregar esse caminho automaticamente e ocultar a arte tipográfica quando o PNG estiver publicado. Enquanto não houver o arquivo público, a arte provisória continua visível para não quebrar o layout. Verificar no domínio e otimizar para WebP após importar. **Não declarar capa publicada antes de validar 200 no endereço do PNG.**

## Links comerciais: atenção às versões

- O autor confirmou em 27/11 que o eBook *Diário Sobrenatural: Os Elos das Sombras* está à venda. Porém, **o link ASIN/dp exato não foi confirmado em pesquisa pública**.
- A Amazon ainda apresenta um resultado da versão antiga *A Entidade das Trevas*, e catálogos externos também exibem essa versão. **Não linkar a edição antiga como se fosse o novo livro.**
- Enquanto isso, a CTA Kindle abre uma **busca real na Amazon BR**, com explicação de que não é ficha direta e que se deve conferir título e edição. Se não houver resultado, não declarar que o eBook não existe: pedir ao autor o link de KDP e confirmar.
- O impresso da edição atualizada está em ajustes e **não tem CTA de compra ativo**. Não usar link de edição física antiga nem afirmar disponibilidade revisada.
- **Arquivo único de configuração** `public/livros.js`: editar `diario.kindleUrl` e `diario.impressoUrl` somente quando existirem URLs diretas e verificadas. Com link Kindle direto, o botão muda automaticamente de “Procurar” para “Comprar”. Com link físico direto, o campo em preparação vira botão de compra. A arquitetura já está pronta para isso, sem refazer a página.
- Revisar Amazon Brasil, Portugal e outros mercados conforme o idioma/preço antes de criar links internacionais; hoje a estratégia mira Brasil.
- Evitar valores, formatos, depoimentos e disponibilidade não verificáveis.

## Medição e conteúdo

- UTM `utm_source`, `utm_medium`, `utm_campaign=ruinas_2027`, `utm_content`: manter o link de entrada do anúncio na landing de Ruínas; reportar cadastros confirmados na beehiiv e conversões Amazon somente quando estiverem de fato disponíveis.
- Na homepage, rastrear cliques no bloco de outras obras separadamente, sem interpretar clique como compra.
- Revisar dados após os primeiros 7–14 dias de divulgação: se a homepage retirar atenções de Ruínas, reduzir ainda mais o destaque do catálogo, mas não mexer na landing de campanhas.
- Ao publicar mudanças: verificar GitHub, testar renderização desktop e mobile e confirmar deploy no domínio. Commit em GitHub não comprova deploy Cloudflare.

## Fontes editoriais

- `guyoshi/dimensoesinfinitas` → `Diário Sobrenatural/1 - Os Elos das Sombras/01 - Canon/01 - Visao Geral.md` confirma os seis protagonistas, Vila Velha em 2002, família Carnam e Agouro.
- Dados de disponibilidade Kindle/impresso informados pelo autor em 27/11/2026; ainda pendentes de validação de ASIN e página impressa atual.
