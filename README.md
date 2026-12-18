# ☕ CloudCoffeeStudy

> Portal de estudos para certificações de nuvem **Azure** e **AWS** — criado sem fins lucrativos, apenas para aprendizado e apoio à comunidade.

🔗 **Site online:** [alexandrekapete.github.io/CloudCoffeeStudy](https://alexandrekapete.github.io/CloudCoffeeStudy)

---

## 📋 Sobre o projeto

O **CloudCoffeeStudy** é um site estático (HTML + CSS + JavaScript puro, sem dependências externas) criado para ajudar quem está se preparando para as certificações de nuvem da Microsoft Azure e da Amazon AWS.

O tema visual usa as cores oficiais das duas plataformas:
- **Azure:** azul `#0078D4`
- **AWS:** laranja `#FF9900`
- **Fundo:** Squid Ink `#232F3E`

---

## 🚀 Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| ☁️ **Azure x AWS** | Tabela comparativa das duas plataformas com dicas de escolha |
| 🏆 **Certificações** | Cards de AZ-900, AZ-104, AZ-204, AZ-305, CLF-C02 e SAA-C03 com domínios oficiais |
| 🔍 **Serviços equivalentes** | 49 pares Azure ↔ AWS pesquisáveis por nome e categoria |
| 🗺️ **Trilha de estudo** | Rota sugerida do zero ao nível expert nas duas nuvens |
| 🧠 **Quiz** | 12 questões no estilo dos exames com correção e explicação |
| 👤 **Login** | Google OAuth + conta local com progresso salvo por usuário |
| 📊 **Progresso** | Marque domínios estudados por certificação, salvo por conta |

---

## 🗂️ Estrutura do projeto

```
CloudCoffeeStudy/
│
├── index.html          # Página principal com todas as seções
├── 404.html            # Página de erro personalizada
├── README.md           # Este arquivo
├── .gitignore          # Arquivos ignorados pelo Git
│
├── css/
│   └── styles.css      # Tema escuro com cores Azure + AWS
│
└── js/
    ├── data.js         # Certificações, serviços equivalentes e questões do quiz
    ├── auth.js         # Login: Google OAuth + conta local com hash SHA-256
    └── app.js          # Renderização, filtros, progresso por conta e quiz
```

---

## 🎓 Certificações cobertas

### Microsoft Azure
| Código | Nome | Nível |
|---|---|---|
| AZ-900 | Azure Fundamentals | Fundamental |
| AZ-104 | Azure Administrator Associate | Associate |
| AZ-204 | Azure Developer Associate | Associate |
| AZ-305 | Azure Solutions Architect Expert | Expert |

### Amazon AWS
| Código | Nome | Nível |
|---|---|---|
| CLF-C02 | Cloud Practitioner | Fundamental |
| SAA-C03 | Solutions Architect Associate | Associate |

---

## 🔐 Login e autenticação

O site suporta dois modos de login:

1. **Google OAuth** — usa o Google Identity Services (GSI). Para ativar com sua própria conta Google Cloud, troque a constante `GOOGLE_CLIENT_ID` em `js/auth.js` pelo Client ID do seu projeto no [Google Cloud Console](https://console.cloud.google.com/).

2. **Conta local** — e-mail e senha armazenados com hash SHA-256 + sal aleatório no `localStorage` do navegador.

> ⚠️ Sem backend, o login é uma camada de organização local. Para autenticação real em produção, use Supabase, Firebase Auth ou Auth0.

---

## 🖥️ Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/alexandrekapete/CloudCoffeeStudy.git
cd CloudCoffeeStudy

# Abra direto no navegador
start index.html

# Ou sirva com Python
python -m http.server 8080

# Ou com Node.js
npx serve .
```

---

## 🌐 GitHub Pages

O site está publicado via GitHub Pages. Para ativar no seu fork:

1. Vá em **Settings → Pages**
2. Em **Branch** selecione `main` e pasta `/root`
3. Clique **Save**
4. Em 1-2 minutos o site estará em `https://SEU_USUARIO.github.io/CloudCoffeeStudy`

---

## 📚 Fontes oficiais

- [Microsoft Learn — Credenciais](https://learn.microsoft.com/pt-br/credentials/)
- [AWS Certification](https://aws.amazon.com/certification/)
- [AZ-900 Study Guide](https://aka.ms/AZ900-StudyGuide)
- [AZ-104 Study Guide](https://aka.ms/AZ104-StudyGuide)
- [Cloud Practitioner CLF-C02](https://aws.amazon.com/certification/certified-cloud-practitioner/)
- [Solutions Architect SAA-C03](https://aws.amazon.com/certification/certified-solutions-architect-associate/)

> Os percentuais de peso dos domínios podem mudar entre versões dos exames. Confirme sempre nas páginas oficiais antes de agendar.

---

## ⚖️ Licença e aviso

Este projeto foi criado **sem fins lucrativos**, apenas para fins de **aprendizado** e apoio à comunidade de estudantes de certificações em nuvem.

Nenhum conteúdo deste site substitui a documentação oficial da Microsoft ou da Amazon. Azure e AWS são marcas registradas de seus respectivos proprietários.

---

<div align="center">
  <strong>☕ Feito com café e vontade de aprender</strong><br/>
  <a href="https://github.com/alexandrekapete">@alexandrekapete</a>
</div>
