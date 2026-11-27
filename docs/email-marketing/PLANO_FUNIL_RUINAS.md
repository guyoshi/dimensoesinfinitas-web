# Funil de e-mail · Ruínas dos Céus · planejamento aprovado editorialmente (rascunhos para revisão do autor)

**Preparado em:** 27/11/2026 · **Lançamento anunciado:** 23/02/2027 · **Plataforma:** beehiiv (primeiro avaliar plano Free) · **Situação:** conteúdo salvo no GitHub, NENHUM envio/agendamento confirmado na beehiiv.

## Estratégia e base na pesquisa

Objetivo: **descoberta social → primeiro capítulo sem cadastro obrigatório → pedido opcional de inscrição com consentimento → double opt-in → boas-vindas automáticas → newsletters editoriais manuais → pré-venda Kindle quando aprovada → lançamento real**. A captura não deve interromper a leitura. A landing de anúncios é a de Ruínas, não a homepage. O livro Diário Sobrenatural não deve ser promovido nesta sequência centrada em Ruínas só porque o leitor veio por um anúncio dela.

**Limitação real:** a beehiiv Free suporta *um Welcome Email* automático. A sequência abaixo é **calendário de broadcasts programados**, NÃO um fluxo de 8 automações condicionais por comportamento. Automação multietapas requer plano pago. Fontes: https://www.beehiiv.com/support/article/38813477234071-welcome-email-vs-welcome-automation-which-should-you-use ; https://www.beehiiv.com/support/article/26311866535575-how-to-create-and-publish-a-post ; https://www.beehiiv.com/pricing

**Base para as mensagens:** sinopse oficial e regra de spoiler do documento `guyoshi/dimensoesinfinitas/Ciclo de Jesed/1 - Ruínas dos Céus/Publicacao/AUDITORIA_CAPA_SINOPSE.md`, estado beta pendente e divulgação de 23/02/2027. Evitar inventar resultados de leituras beta, popularidade, número de pré-vendas, descontos, edições impressas ou links KDP.

### Envio previsto

- DOI: somente ao solicitar cadastro, com botão nativo de confirmação da beehiiv; não inserir link manual.
- Welcome: uma vez após confirmação. Implementar como **Preset Welcome Email**, verificar que não dispara em loop. **O texto de boas-vindas é propositalmente atemporal**, para continuar válido após o lançamento; ao mudar de fase, rever o assunto e a promessa da newsletter no site.
- Campanhas: **02 a 09**, enviar apenas a inscritos *ativos/confirmados* e com possibilidade de descadastro. Começar com 1 e-mail a cada 2–3 semanas, aproximar as mensagens ao lançamento. Horário inicial sugerido: **10h de Brasília / 13h de Lisboa**; após 2–3 envios, avaliar cliques e respostas reais e ajustar, sem supor horário universal.
- Reavaliar a lista antes de cada envio. Não enviar se não houver assinantes ativos, se a confirmação double opt-in falhar ou se a mensagem não tiver sido conferida em dispositivos.
- Personalizações com nome somente se a beehiiv tiver dado de nome confiável: o formulário atual coleta **apenas e-mail**, portanto usar “Olá!” em todos os envios, sem `{{first_name}}` inventado.

| Data BR | ID | Assunto principal | Status inicial |
|---|---|---|---|
| Automático | `01-boas-vindas` | Bem-vindo a Etérea 🌬️ | Rascunho pronto |
| 10/12 | `02-2026-12-10-eterea` | Você pisaria numa ponte acima das nuvens? | Rascunho pronto |
| 22/12 | `03-2026-12-22-jokara` | O mais difícil para Jokara não é o medo | Rascunho pronto |
| 07/01 | `04-2027-01-07-sopro` | Sopro, Leveza e Peso: três ideias, um mundo | Rascunho pronto |
| 21/01 | `05-2027-01-21-bastidores` | Por que continuo voltando a Etérea | Rascunho pronto |
| 27/01 | `06-2027-01-27-pre-venda-ou-amostra` | Falta menos de um mês para conhecer Ruínas dos Céus | Condicional |
| 10/02 | `07-2027-02-10-escolha` | E se a pessoa que tem razão for a menos ouvida? | Rascunho pronto |
| 18/02 | `08-2027-02-18-reta-final` | O céu está prestes a cair | Condicional |
| 23/02 | `09-2027-02-23-lancamento` | Ruínas dos Céus já está disponível 📖 | Bloqueado |

### Portões obrigatórios de aprovação**Portão obrigatório para cada peça:** antes de criar, agendar ou enviar, aplicar [Checklist de qualidade pré-publicação](CHECKLIST_PRE_PUBLICACAO.md), rever literatura, conversão, visual, links e confirmação do autor. A revisão do assistente não substitui a decisão do Gui nem o teste real na plataforma.



1. **Conferir no painel:** estado real de assinantes, volume de ativos, remetente, reply-to, DOI, welcome, endereço/contacto e descadastro nativo. O endpoint público `/api/newsletter/status` ter `ready:true` confirma apenas configuração de variáveis, não o recebimento de e-mails.
2. **Teste ponta a ponta com dois endereços controlados pelo autor:** enviar formulário com consentimento, receber DOI, clicar, receber welcome, verificar cadastro ativo, testar email de campanha por função de teste, depois descadastro e reenvio bloqueado para cancelados. Não inventar resultados; não cadastrar terceiros.
3. **Testar corpo visual:** mobile e desktop, Gmail/Outlook quando possível. Arte em HTML de uma coluna e 600px com CSS inline. As prévias HTML de algumas campanhas incluem a **arte/capa oficial hospedada no site em WebP para referência**; para envio real, importar a imagem oficial no editor beehiiv em **JPEG/PNG otimizado**, porque suporte a WebP varia entre clientes de e-mail. Conferir se ela é apresentada no teste e se o texto permanece claro com imagens bloqueadas. Previews em `html/` não possuem rodapé legal nativo: usar a composição **no editor visual da beehiiv**, nunca enviar os arquivos `.html` sozinhos, pois o gestor precisa acrescentar descadastro e outros elementos oficiais. Os arquivos são referências de design de rascunho, não templates importados automaticamente.
4. **Assunto e prévia:** verificar comprimento no telemóvel e coerência com o conteúdo; usar assunto alternativo manualmente, sem presumir teste A/B gratuito. A/B da beehiiv pode exigir plano pago.
5. **Verificar CTAs:** links HTTPS com UTMs de e-mail e destino acessível. Para anúncios de Ruínas, não introduzir links da outra série. Não contar cliques como compras. Investigar ROI apenas após KDP disponibilizar resultados reais.
6. **Janeiro/fevereiro:** não enviar “pré-venda aberta” sem uma página de produto Amazon confirmada. Não enviar “já disponível” sem verificar a venda real em 23/02; preparar substituto caso a data precise mudar.

### Métricas que realmente importam

- **Intenção:** cliques únicos / e-mails entregues, respostas espontâneas e visitas identificadas pelas UTMs.
- **Qualidade da base:** assinantes **ativos confirmados**, reclamações, descadastros e bounce.
- **Resultado:** pré-vendas reais e vendas no KDP, reconciliadas com datas, quando houver. Não inferir venda a partir de clique; não confiar apenas em abertura por causa do Apple Mail Privacy Protection.
- **Revisão por campanha:** guardar status (rascunho, testado, agendado, enviado), data, segmento, assuntos, destinatários ativos, cliques únicos e observações; nenhuma dessas métricas foi apurada nesta preparação.

### Links e materiais

- Página específica de Ruínas: https://dimensoesinfinitas.com/ciclo-de-jesed/ruinas-dos-ceus/
- Leitura do capítulo 1: https://dimensoesinfinitas.com/ciclo-de-jesed/ruinas-dos-ceus/ler/
- Leitura opcional do capítulo 2: https://dimensoesinfinitas.com/ciclo-de-jesed/ruinas-dos-ceus/ler/capitulo-2/
- Amostras HTML (rascunhos não públicos): `docs/email-marketing/html/`, uma por mensagem.
- Textos completos, alternativas e CTA em: `docs/email-marketing/EMAILS_PRONTOS.md`.

### Fluxo editorial semanal

No bloco das **segundas 12h30–14h** já existente na Nova Agenda, revisar se haverá newsletter nesta semana: assunto, prévia, CTA, prova de status editorial, link de destino e aprovação. O texto foi escrito previamente, portanto revisar, colar no editor, mandar **teste para si**, inspecionar no celular e só então programar. Na data de envio, verificar se o envio ocorreu e recolher resultados após pelo menos 48–72 h, sem atribuir causalidade sem evidência. Não criar outro bloco que conflite com as três publicações sociais.

### Alertas específicos

- Variação da data de 23/02/2027: atualizar copy antes do envio; nunca publicar gatilho de urgência com data desatualizada.
- Newsletter para público de Ruínas **não** vira automaticamente lista de compradores de Diário Sobrenatural. O consentimento atual cobre novidades literárias ocasionais do autor, mas a promessa principal do opt-in é Ruínas; evitar mudar o propósito da sequência sem informar.
- **Remetente e endereço legal:** não inventar dados. Usar configuração verificada da beehiiv e rodapé nativo de descadastro.

