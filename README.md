# CloudCoffeeStudy — Portal de estudos Azure x AWS

Site estático (HTML + CSS + JavaScript puro, sem dependências) para apoiar a preparação
das certificações de nuvem da Microsoft (Azure) e da Amazon (AWS).

O tema visual usa as cores das duas plataformas: azul Azure (`#0078D4`) e laranja
AWS (`#FF9900`) sobre o azul-escuro Squid Ink (`#232F3E`).

## Como abrir

1. Dê duplo clique em `index.html`, ou
2. Sirva a pasta com qualquer servidor estático, por exemplo:

```powershell
python -m http.server 8080
# ou
npx serve .
```

Depois acesse `http://localhost:8080`.

## Login e contas

O CloudCoffeeStudy tem um fluxo de login local: o botão "Entrar" no cabeçalho (ou o
botão "Entrar / criar conta" da página inicial) abre um modal com as opções de entrar
ou criar conta (nome, e-mail e senha). As contas ficam salvas apenas neste navegador,
em `localStorage`, e a senha é guardada como hash SHA-256 com sal aleatório, nunca em
texto puro. Quando você está logado:

- o cabeçalho mostra seu nome e um botão "Sair";
- o progresso de domínios estudados passa a ser salvo **por conta** (cada usuário tem
  seu próprio histórico);
- o quiz reinicia para a sessão do usuário atual.

Ao abrir a primeira vez nesta versão, contas, sessão e progresso salvos pela versão
anterior (CloudCafe) são migrados automaticamente para as novas chaves.

Importante: sem backend, esse login é uma camada de organização/privacidade local, não
segurança real contra quem tiver acesso ao navegador. Para autenticação de verdade em
um site publicado, seria necessário um servidor (por exemplo com Supabase, Firebase
Auth ou um backend próprio).

O site continua totalmente utilizável sem entrar: nesse modo o progresso é salvo na
chave de convidado.

## Seções

- **Início** — visão geral do portal e acesso rápido ao login.
- **Azure x AWS** — tabela comparativa das duas plataformas e dicas de escolha.
- **Certificações** — cards de AZ-900, AZ-104, AZ-204, AZ-305, CLF-C02 (Cloud
  Practitioner) e SAA-C03, com os domínios oficiais de cada exame, link para a página
  oficial e caixas de progresso salvas por usuário.
- **Serviços equivalentes** — tabela pesquisável com 49 pares Azure ↔ AWS por
  categoria (computação, rede, banco de dados, segurança, análise etc.).
- **Trilha de estudo** — rota sugerida do zero ao nível avançado nas duas nuvens.
- **Quiz** — 12 questões no estilo dos exames, com correção e explicação.

## Estrutura

```
index.html        markup, seções e modal de login
css/styles.css    layout, tema Azure/AWS e estilos de autenticação
js/data.js        dados: certificações, mapeamento de serviços e questões
js/auth.js        contas locais, sessão, migração de dados e interface de login
js/app.js         renderização, filtros, progresso por conta e quiz
```

Para atualizar o conteúdo, edite `js/data.js`: as listas `CERTIFICATIONS`,
`SERVICES` e `QUIZ_BANK` alimentam as seções correspondentes.

## Fontes dos dados

- Microsoft Learn — páginas oficiais de credenciais (AZ-900, AZ-104, AZ-204, AZ-305).
- AWS Certification — páginas oficiais dos exames (Cloud Practitioner CLF-C02,
  Solutions Architect Associate SAA-C03).
- Percentuais de peso dos domínios são faixas publicadas pelos fornecedores e podem
  mudar entre versões do exame; sempre confirme na página oficial antes de agendar.
