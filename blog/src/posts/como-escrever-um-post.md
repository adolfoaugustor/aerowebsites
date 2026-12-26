---
title: Como escrever um post neste blog
description: Modelo de post com todos os campos disponíveis. Copie este arquivo, troque o conteúdo e apague a linha draft para publicar.
date: 2026-12-26
draft: true
# updated: 2027-01-10          # opcional: data da última revisão
# image: /downloads/capa.webp  # opcional: imagem de capa e de compartilhamento
# downloads:                   # opcional: PDFs em src/downloads/
#   - file: checklist-atendimento-whatsapp.pdf
#     label: Checklist de atendimento no WhatsApp (PDF)
---

Este arquivo é um **rascunho**: com `draft: true` ele aparece no `npm run serve`, mas fica fora do `npm run build` e do deploy.

## Passo a passo

1. Crie um arquivo em `src/posts/` com o endereço desejado no nome, em minúsculas e com hífens. Por exemplo, `agendamento-online-para-barbearia.md` vira `/blog/agendamento-online-para-barbearia/`.
2. Preencha `title` e `description`. O build falha se faltar um dos dois, porque são o título e o resumo que aparecem no Google.
3. Escreva o texto em Markdown, com subtítulos `##` para cada parte.
4. Para oferecer um PDF, coloque o arquivo em `src/downloads/` e liste em `downloads`. O build falha se o arquivo não existir.
5. Rode `npm run deploy`.

## Dicas de SEO

- Use no título a frase que a pessoa digitaria no Google.
- Mantenha a descrição entre 120 e 160 caracteres.
- Ao revisar um PDF, publique com outro nome de arquivo, porque o servidor guarda arquivos em cache por 7 dias.
