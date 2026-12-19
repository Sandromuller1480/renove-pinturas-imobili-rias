# Renove Pinturas Imobiliárias e Drywall

Site institucional responsivo da Renove, desenvolvido com Next.js, TypeScript e CSS. O projeto inclui abertura em vídeo, portfólio com filtros e lightbox acessível, páginas estáticas para cada obra, inspirações, serviços e links contextuais para orçamento no WhatsApp.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação e execução

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Preparação das mídias

Os arquivos de origem não fazem parte do repositório. Para recriar as cópias públicas otimizadas, execute no Windows:

```powershell
npm run media:prepare -- "C:\caminho\para\imagens"
```

O script aceita a raiz que contém `marca` e `imagens para o site`, preserva os originais e gera:

- logos e ícones PNG otimizados;
- fotos WebP sem metadados de localização;
- vídeos MP4 H.264 sem áudio e com carregamento progressivo;
- capas JPG extraídas dos próprios vídeos;
- nomes públicos minúsculos, estáveis e sem acentos em `public/media/`.

## Conteúdo editável

- `src/content/site.ts`: contatos, redes e serviços;
- `src/content/hero.ts`: ordem dos vídeos;
- `src/content/obras.ts`: projetos, fotos, descrições e paletas;
- `src/content/inspiracoes.ts`: ideias e composições de cores.

Para acrescentar uma obra, prepare as fotos, inclua o novo objeto em `obras.ts` e confira os textos alternativos. Não publique imagens sem revisar rostos, placas, endereços e autorização de uso.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

## Variáveis de ambiente

Defina a URL pública real para links canônicos, sitemap e mensagens de obras:

```env
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br
```

Sem essa variável, a aplicação usa a URL de produção fornecida pela Vercel ou `http://localhost:3000` durante o desenvolvimento.

## GitHub e Vercel

1. Envie a branch revisada ao GitHub.
2. Na Vercel, importe `Sandromuller1480/renove-pinturas-imobili-rias`.
3. Mantenha o diretório raiz do projeto e os comandos padrão do Next.js.
4. Cadastre `NEXT_PUBLIC_SITE_URL` com o domínio definitivo.
5. Gere um Preview e revise todas as mídias antes de promover para produção.

Para reverter, abra **Deployments** na Vercel, escolha uma implantação anterior validada e use **Promote to Production**.

## Pendências antes da publicação

- confirmar o domínio definitivo e a área geográfica atendida;
- confirmar autorização de uso das imagens e revisar dados identificáveis;
- revisar anualmente o tempo de experiência com drywall;
- conectar uma ferramenta de análise somente se desejado; sem ela, os links de WhatsApp continuam funcionando normalmente.
