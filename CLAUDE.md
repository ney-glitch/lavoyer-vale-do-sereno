@AGENTS.md

# Site Lavoyer Calistenia Vale do Sereno (padrão UC Site Kit, protocolo v5)

- Página de uma unidade da rede Lavoyer (`ney-glitch/lavoyer-site`), com a mesma identidade: preto, gelo e laranja, Saira e Raleway.
- Abertura em painéis (A unidade, Como é a aula, Horários, Como chegar), depois galeria, graduação, mapa, Kids, dúvidas e rodapé.
- Conteúdo, contatos, fotos e IDs públicos: só em `site.config.ts`. Componentes não têm texto fixo de cliente.
- Rastreamento: `lib/tracking.ts`. Toda conversão chama `registrarConversao(evento)`, que empurra no dataLayer
  e grava em `public.site_leads` via RPC `registrar_lead_site`. Eventos: whatsapp_click, form_submit, call_click.
  Nunca disparar fbq/gtag direto no código: tudo passa pelo GTM.
- Mesmo GTM da rede (GTM-5X4VP3LQ). Todo clique envia `unidade: vale-do-sereno`, e o GTM dispara o pixel da unidade.
  Site em `public.sites` com slug `lavoyer-vale-do-sereno`.
- O site da rede não linka para esta página; esta página linka para a rede e para o Kids.
- Segredos (token CAPI etc.) nunca entram no código: só variáveis da Vercel.
- Antes de publicar: `npm run build` e `npm run lint` sem erro, Lighthouse mobile 90+, testar o clique no WhatsApp.
- Copy em português do Brasil, sem travessão, sem rótulos em caixa alta.
