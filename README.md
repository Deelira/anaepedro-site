# Casamento & Presentes — protótipo

Site do casal com presentes virtuais pagos via Pix direto na chave dos noivos
(sem taxa de plataforma) e confirmação de presença atrelada à compra.

## Arquivos
- `index.html` — página pública do casal (demo Ana e Pedro): capa, contagem
  regressiva, história, detalhes, presentes com cotas, carrinho, Pix
  copia-e-cola + QR Code, confirmação de presença.
- `admin.html` — painel dos noivos (endereço separado, sem link público):
  presentes recebidos, presenças, notificações automáticas de pagamento confirmado (sem confirmação manual dos noivos), **lista de convidados**
  (convidado principal + acompanhantes nomeados definidos pelos noivos),
  editar presentes, chave Pix e dados do casamento.
- Confirmação: o convidado se identifica pelo nome, acha o convite dele
  e só marca, entre os nomes já definidos pelos noivos, quem vai. Ele
  não escolhe quantos acompanhantes leva.
- `assets/dados.js` — dados demo + persistência local + gerador Pix BR Code.
- `assets/estilo.css` — visual premium (marfim, verde-sálvia, dourado).

## Login demo (só interno, nunca publicar)
- Login demo guardado no registro interno (nunca público)

## Como publicar (GitHub Pages)
1. Criar repo (ex.: `ana-e-pedro-site`) e subir estes arquivos na `main`.
2. Settings → Pages → Deploy from branch `main` / root.
3. Subdomínio: CNAME `anaepedro` → `deelira.github.io` na Hostinger +
   arquivo `CNAME` no repo com o domínio; forçar HTTPS.
4. Para cada casal: trocar nomes/fotos/data/local, chave Pix e presentes
   pelo painel (ou direto em `assets/dados.js`).

## Limite honesto do protótipo
Dados ficam no navegador (localStorage): presente comprado num celular
aparece no painel aberto no mesmo aparelho. Para vender de verdade, ligar
num banco (Supabase, como no Jobs Fotografias): tabelas de presentes e
pedidos, login real dos noivos e confirmação de Pix pelo painel.
Pagamento continua direto na chave dos noivos — sem taxa sobre presentes.

## Modelo comercial (definido por Alisson, 15/12/2026)
- R$ 550 lançamento (depois R$ 700), sem taxa sobre presentes.
- Domínio próprio ~R$ 40/ano no nome do casal.
- Identidade visual do casamento: +R$ 300.
- Venda via fotógrafos/cerimonialistas/noivas, comissão de indicação.
