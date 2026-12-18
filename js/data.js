/* =====================================================================
   Dados do portal: certificações, mapeamento de serviços Azure <-> AWS
   e banco de questões do quiz.
   Fontes: páginas oficiais de Microsoft Learn (credentials) e AWS Certification.
   ===================================================================== */

const CERTIFICATIONS = [
  {
    id: "az900",
    provider: "azure",
    level: "fundamental",
    code: "AZ-900",
    name: "Microsoft Certified: Azure Fundamentals",
    duration: "45 minutos",
    prereq: "Nenhum",
    description:
      "Ponto de partida da carreira no Azure. Cobre conceitos gerais de nuvem, principais serviços e governança.",
    link: "https://learn.microsoft.com/pt-br/credentials/certifications/azure-fundamentals/",
    domains: [
      { name: "Descrever conceitos de nuvem", weight: "25–30%" },
      { name: "Descrever a arquitetura e os serviços do Azure", weight: "35–40%" },
      { name: "Descrever o gerenciamento e a governança do Azure", weight: "30–35%" }
    ]
  },
  {
    id: "az104",
    provider: "azure",
    level: "associate",
    code: "AZ-104",
    name: "Microsoft Certified: Azure Administrator Associate",
    duration: "100 minutos",
    prereq: "Recomendado AZ-900",
    description:
      "Administração prática do Azure: identidade, armazenamento, computação, redes virtuais e monitoramento.",
    link: "https://learn.microsoft.com/pt-br/credentials/certifications/azure-administrator/",
    domains: [
      { name: "Gerenciar identidades e governança do Azure", weight: "20–25%" },
      { name: "Implementar e gerenciar o armazenamento", weight: "15–20%" },
      { name: "Implantar e gerenciar recursos de computação do Azure", weight: "20–25%" },
      { name: "Implementar e gerenciar redes virtuais", weight: "15–20%" },
      { name: "Monitorar e manter recursos do Azure", weight: "10–15%" }
    ]
  },
  {
    id: "az204",
    provider: "azure",
    level: "associate",
    code: "AZ-204",
    name: "Microsoft Certified: Azure Developer Associate",
    duration: "100 minutos",
    prereq: "Experiência recomendada com programação",
    description:
      "Voltada a desenvolvedores que criam aplicações usando serviços do Azure (código, storage, segurança e integrações).",
    link: "https://learn.microsoft.com/pt-br/credentials/certifications/azure-developer/",
    domains: [
      { name: "Desenvolver soluções de computação do Azure", weight: "25–30%" },
      { name: "Desenvolver para o armazenamento do Azure", weight: "15–20%" },
      { name: "Implementar segurança do Azure", weight: "15–20%" },
      { name: "Monitorar, otimizar e solucionar problemas de soluções", weight: "10–15%" },
      { name: "Conectar-se a serviços do Azure e de terceiros", weight: "20–25%" }
    ]
  },
  {
    id: "az305",
    provider: "azure",
    level: "expert",
    code: "AZ-305",
    name: "Microsoft Certified: Azure Solutions Architect Expert",
    duration: "100 minutos",
    prereq: "AZ-104 (obrigatório)",
    description:
      "Desenho de soluções completas no Azure: identidade, governança, continuidade, dados e infraestrutura.",
    link: "https://learn.microsoft.com/pt-br/credentials/certifications/azure-solutions-architect/",
    domains: [
      { name: "Projetar soluções de identidade, acesso e governança", weight: "25–30%" },
      { name: "Projetar soluções de continuidade de negócios (HA/DR)", weight: "10–15%" },
      { name: "Projetar soluções de armazenamento de dados", weight: "25–30%" },
      { name: "Projetar soluções de infraestrutura", weight: "25–30%" }
    ]
  },
  {
    id: "aif",
    provider: "aws",
    level: "fundamental",
    code: "AIF-C01",
    name: "AWS Certified AI Practitioner",
    duration: "90 minutos",
    prereq: "Recomendado Cloud Practitioner",
    description:
      "Fundamentos de Inteligência Artificial, Machine Learning e IA Generativa na AWS. Ideal para quem quer entender IA antes de partir para certificações especializadas.",
    link: "https://aws.amazon.com/certification/certified-ai-practitioner/",
    domains: [
      { name: "Fundamentos de IA e ML", weight: "20%" },
      { name: "Fundamentos de IA generativa", weight: "24%" },
      { name: "Aplicações de modelos de fundação", weight: "28%" },
      { name: "Diretrizes de IA responsável", weight: "14%" },
      { name: "Segurança, conformidade e governança de IA", weight: "14%" }
    ]
  },
  {
    id: "clf",
    provider: "aws",
    level: "fundamental",
    code: "CLF-C02",
    name: "AWS Certified Cloud Practitioner",
    duration: "90 minutos",
    prereq: "Nenhum",
    description:
      "Porta de entrada na AWS: visão geral da nuvem, segurança, tecnologia e modelo de cobrança. Ideal para perfis não técnicos também.",
    link: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
    domains: [
      { name: "Conceitos de nuvem", weight: "24%" },
      { name: "Segurança e conformidade", weight: "30%" },
      { name: "Tecnologia", weight: "34%" },
      { name: "Cobrança e preços", weight: "12%" }
    ]
  },
  {
    id: "saa",
    provider: "aws",
    level: "associate",
    code: "SAA-C03",
    name: "AWS Certified Solutions Architect – Associate",
    duration: "130 minutos",
    prereq: "Recomendado Cloud Practitioner",
    description:
      "A certificação AWS mais procurada do mercado: projetar arquiteturas seguras, resilientes, performáticas e com custo otimizado.",
    link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
    domains: [
      { name: "Projetar arquiteturas seguras", weight: "30%" },
      { name: "Projetar arquiteturas resilientes", weight: "26%" },
      { name: "Projetar arquiteturas de alta performance", weight: "24%" },
      { name: "Projetar arquiteturas otimizadas para custo", weight: "20%" }
    ]
  },
  {
    id: "dva",
    provider: "aws",
    level: "associate",
    code: "DVA-C03",
    name: "AWS Certified Developer – Associate",
    duration: "130 minutos",
    prereq: "Recomendado Cloud Practitioner",
    description:
      "Voltada a desenvolvedores que criam, implantam e depuram aplicações na AWS: Lambda, DynamoDB, API Gateway, CodePipeline e muito mais.",
    link: "https://aws.amazon.com/certification/certified-developer-associate/",
    domains: [
      { name: "Desenvolvimento com serviços AWS", weight: "32%" },
      { name: "Segurança", weight: "26%" },
      { name: "Implantação (deployment)", weight: "24%" },
      { name: "Solução de problemas e otimização", weight: "18%" }
    ]
  },
  {
    id: "soa",
    provider: "aws",
    level: "associate",
    code: "SOA-C02",
    name: "AWS Certified SysOps Administrator – Associate",
    duration: "130 minutos",
    prereq: "Recomendado Cloud Practitioner",
    description:
      "Foco em operações: monitoramento, alta disponibilidade, segurança, redes e automação de infraestrutura na AWS.",
    link: "https://aws.amazon.com/certification/certified-sysops-admin-associate/",
    domains: [
      { name: "Monitoramento, logging e remediação", weight: "20%" },
      { name: "Confiabilidade e continuidade de negócios", weight: "16%" },
      { name: "Implantação, provisionamento e automação", weight: "18%" },
      { name: "Segurança e conformidade", weight: "16%" },
      { name: "Redes e conectividade", weight: "18%" },
      { name: "Gerenciamento de custos e performance", weight: "12%" }
    ]
  },
  {
    id: "sap",
    provider: "aws",
    level: "professional",
    code: "SAP-C02",
    name: "AWS Certified Solutions Architect – Professional",
    duration: "180 minutos",
    prereq: "SAA-C03 recomendado",
    description:
      "Nível avançado: arquiteturas complexas, estratégias multi-conta, migrações e otimização de custos em grande escala.",
    link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/",
    domains: [
      { name: "Projeto para complexidade organizacional", weight: "26%" },
      { name: "Projeto para novas soluções", weight: "29%" },
      { name: "Migração de cargas de trabalho existentes", weight: "25%" },
      { name: "Otimização de custo e performance", weight: "20%" }
    ]
  }
];

/* Mapeamento Azure <-> AWS por categoria. */
const SERVICES = [
  { cat: "Computação", azure: "Máquinas Virtuais (VM)", aws: "EC2", purpose: "Servidores na nuvem sob seu controle total." },
  { cat: "Computação", azure: "VM Scale Sets", aws: "EC2 Auto Scaling", purpose: "Escalar automaticamente a quantidade de instâncias." },
  { cat: "Computação", azure: "Azure App Service", aws: "Elastic Beanstalk / App Runner", purpose: "Publicar aplicações web sem gerenciar servidores." },
  { cat: "Computação", azure: "Azure Functions", aws: "AWS Lambda", purpose: "Funções executadas sob demanda (serverless)." },
  { cat: "Computação", azure: "Azure Batch", aws: "AWS Batch", purpose: "Processamento em lote de grande volume." },
  { cat: "Computação", azure: "Azure VMware Solution", aws: "VMware Cloud on AWS", purpose: "Estender ambientes VMware para a nuvem." },

  { cat: "Contêineres", azure: "Azure Kubernetes Service (AKS)", aws: "Amazon EKS", purpose: "Orquestração de contêineres com Kubernetes gerenciado." },
  { cat: "Contêineres", azure: "Azure Container Apps / Container Instances", aws: "Amazon ECS / Fargate", purpose: "Rodar contêineres sem servidor." },
  { cat: "Contêineres", azure: "Azure Container Registry", aws: "Amazon ECR", purpose: "Registro privado de imagens de contêiner." },

  { cat: "Armazenamento", azure: "Azure Blob Storage", aws: "Amazon S3", purpose: "Armazenamento de objetos (arquivos, backups, sites estáticos)." },
  { cat: "Armazenamento", azure: "Azure Files", aws: "Amazon EFS / FSx", purpose: "Compartilhamento de arquivos via rede." },
  { cat: "Armazenamento", azure: "Managed Disks", aws: "Amazon EBS", purpose: "Discos gerenciados para máquinas virtuais." },
  { cat: "Armazenamento", azure: "Camada de acesso esporádico/arquivo (Blob)", aws: "S3 Glacier", purpose: "Guardar dados frios por baixo custo." },

  { cat: "Banco de dados", azure: "Azure SQL Database", aws: "Amazon RDS for SQL Server", purpose: "Banco SQL gerenciado." },
  { cat: "Banco de dados", azure: "Azure Database for PostgreSQL / MySQL", aws: "Amazon RDS / Aurora", purpose: "Bancos open-source gerenciados." },
  { cat: "Banco de dados", azure: "Azure Cosmos DB", aws: "Amazon DynamoDB", purpose: "Banco NoSQL de alta disponibilidade e escala global." },
  { cat: "Banco de dados", azure: "Azure Cache for Redis", aws: "Amazon ElastiCache", purpose: "Cache em memória para acelerar aplicações." },
  { cat: "Banco de dados", azure: "Azure Database Migration Service", aws: "AWS Database Migration Service (DMS)", purpose: "Migrar bancos para a nuvem com pouco tempo de parada." },

  { cat: "Rede", azure: "Rede Virtual (VNet)", aws: "Amazon VPC", purpose: "Rede privada isolada na nuvem." },
  { cat: "Rede", azure: "Azure Load Balancer", aws: "Classic / Network Load Balancer", purpose: "Distribuir tráfego entre instâncias." },
  { cat: "Rede", azure: "Azure Application Gateway", aws: "Application Load Balancer", purpose: "Balanceamento na camada 7 (HTTP/HTTPS)." },
  { cat: "Rede", azure: "Azure Front Door", aws: "Amazon CloudFront / Global Accelerator", purpose: "CDN e aceleração global de conteúdo." },
  { cat: "Rede", azure: "Azure DNS", aws: "Amazon Route 53", purpose: "DNS gerenciado e altamente disponível." },
  { cat: "Rede", azure: "VPN Gateway", aws: "AWS Site-to-Site VPN", purpose: "Conectar sua rede local à nuvem por VPN." },
  { cat: "Rede", azure: "Azure ExpressRoute", aws: "AWS Direct Connect", purpose: "Conexão dedicada de alta velocidade com a nuvem." },
  { cat: "Rede", azure: "Grupos de Segurança de Rede (NSG)", aws: "Security Groups / NACLs", purpose: "Firewall de camada de rede por sub-rede/instância." },
  { cat: "Rede", azure: "Azure Firewall", aws: "AWS Network Firewall", purpose: "Firewall gerenciado com regras centrais." },

  { cat: "Identidade e segurança", azure: "Microsoft Entra ID", aws: "AWS IAM / IAM Identity Center", purpose: "Gerenciar usuários, grupos e permissões." },
  { cat: "Identidade e segurança", azure: "Azure RBAC", aws: "Políticas do IAM", purpose: "Controle de acesso baseado em papéis." },
  { cat: "Identidade e segurança", azure: "Azure Key Vault", aws: "AWS KMS / Secrets Manager", purpose: "Guardar chaves, segredos e certificados." },
  { cat: "Identidade e segurança", azure: "Microsoft Defender for Cloud", aws: "AWS Security Hub / GuardDuty", purpose: "Postura de segurança e detecção de ameaças." },
  { cat: "Identidade e segurança", azure: "Microsoft Sentinel", aws: "Amazon Security Lake", purpose: "SIEM: análise centralizada de logs de segurança." },

  { cat: "Gerenciamento e DevOps", azure: "Portal do Azure / Azure CLI", aws: "Console AWS / AWS CLI", purpose: "Interfaces de administração das plataformas." },
  { cat: "Gerenciamento e DevOps", azure: "Bicep / Modelos ARM", aws: "CloudFormation / CDK", purpose: "Infraestrutura como código." },
  { cat: "Gerenciamento e DevOps", azure: "Azure Monitor + Log Analytics", aws: "Amazon CloudWatch", purpose: "Métricas, logs e alertas dos recursos." },
  { cat: "Gerenciamento e DevOps", azure: "Azure Policy", aws: "AWS Config / SCPs", purpose: "Aplicar regras e conformidade nos recursos." },
  { cat: "Gerenciamento e DevOps", azure: "Azure Cost Management", aws: "AWS Cost Explorer / Budgets", purpose: "Acompanhar e limitar gastos." },
  { cat: "Gerenciamento e DevOps", azure: "Azure Migrate", aws: "AWS Migration Hub", purpose: "Avaliar e migrar cargas para a nuvem." },
  { cat: "Gerenciamento e DevOps", azure: "Azure Backup", aws: "AWS Backup", purpose: "Backups gerenciados centralizados." },
  { cat: "Gerenciamento e DevOps", azure: "Azure Site Recovery", aws: "AWS Elastic Disaster Recovery", purpose: "Replicação e recuperação de desastres." },

  { cat: "Análise de dados", azure: "Azure Event Hubs", aws: "Amazon Kinesis", purpose: "Ingestão de streams em tempo real." },
  { cat: "Análise de dados", azure: "Azure Data Factory", aws: "AWS Glue", purpose: "Pipelines de ETL e orquestração de dados." },
  { cat: "Análise de dados", azure: "Azure Synapse Analytics", aws: "Amazon Redshift", purpose: "Data warehouse em escala." },
  { cat: "Análise de dados", azure: "Azure HDInsight", aws: "Amazon EMR", purpose: "Processamento big data (Spark, Hadoop)." },
  { cat: "Análise de dados", azure: "Azure Databricks", aws: "Databricks on AWS", purpose: "Plataforma de dados e machine learning com Spark." },
  { cat: "Análise de dados", azure: "Power BI", aws: "Amazon QuickSight", purpose: "Dashboards e visualização de dados." },

  { cat: "IA e machine learning", azure: "Azure Machine Learning", aws: "Amazon SageMaker", purpose: "Treinar, gerenciar e implantar modelos de ML." },
  { cat: "IA e machine learning", azure: "Serviços de IA do Azure", aws: "Serviços de IA da AWS", purpose: "Visão, fala, texto e decisão como APIs." },
  { cat: "IA e machine learning", azure: "Azure OpenAI Service", aws: "Amazon Bedrock", purpose: "Modelos generativos (LLMs) como serviço." }
];

/* Banco de questões. tag: azure | aws | geral */
const QUIZ_BANK = [
  {
    tag: "geral",
    question: "No modelo de responsabilidade compartilhada, quem é responsável por aplicar patches no sistema operacional de uma máquina virtual na nuvem?",
    options: [
      "O provedor de nuvem (Azure ou AWS)",
      "O cliente",
      "Ninguém: VMs não recebem patches",
      "O órgão regulador do país"
    ],
    answer: 1,
    explanation:
      "No IaaS, o provedor cuida do datacenter, da rede física e do hipervisor. O sistema operacional da VM, e tudo que roda sobre ele, é responsabilidade do cliente."
  },
  {
    tag: "geral",
    question: "Qual modelo de serviço entrega software pronto diretamente ao usuário final, sem que ele gerencie servidores, SO ou plataforma?",
    options: ["IaaS", "PaaS", "SaaS", "FaaS"],
    answer: 2,
    explanation:
      "SaaS (Software as a Service) é o software consumido pronto, como e-mail corporativo ou Office 365. IaaS é infraestrutura, PaaS é plataforma para desenvolver e FaaS são funções serverless."
  },
  {
    tag: "geral",
    question: "Migrar de despesa de capital (CapEx) para despesa operacional (OpEx) é uma vantagem de qual modelo de computação?",
    options: ["Computação on-premises", "Computação em nuvem", "Mainframe", "Virtualização local"],
    answer: 1,
    explanation:
      "Na nuvem você paga pelo que consome (pay-as-you-go), transformando investimento inicial em hardware em custo operacional variável."
  },
  {
    tag: "azure",
    question: "Qual serviço do Azure é o equivalente direto do Amazon S3 para armazenamento de objetos?",
    options: ["Azure Files", "Azure Blob Storage", "Azure Disk Storage", "Azure Queue Storage"],
    answer: 1,
    explanation: "Blob Storage é o armazenamento de objetos do Azure; o S3 é o equivalente na AWS. Files equivale ao EFS e Discos ao EBS."
  },
  {
    tag: "azure",
    question: "Na AZ-900, o que significa 'escalar horizontalmente' (scale out) em um serviço de computação?",
    options: [
      "Aumentar CPU/RAM de uma instância existente",
      "Adicionar mais instâncias para dividir a carga",
      "Reduzir o número de instâncias",
      "Migrar a aplicação para outra região"
    ],
    answer: 1,
    explanation:
      "Horizontalmente = mais instâncias (VM Scale Sets / EC2 Auto Scaling). Verticalmente = aumentar o tamanho da instância. Reduzir instâncias é scale in."
  },
  {
    tag: "azure",
    question: "Qual serviço do Azure fornece identidade e controle de acesso, equivalente ao AWS IAM?",
    options: ["Azure Key Vault", "Azure RBAC apenas", "Microsoft Entra ID", "Azure Policy"],
    answer: 2,
    explanation:
      "O Microsoft Entra ID (antes Azure Active Directory) centraliza usuários, grupos e autenticação; o RBAC define papéis, assim como as políticas do IAM na AWS."
  },
  {
    tag: "aws",
    question: "Qual serviço da AWS executa código sem provisionar servidores, sendo equivalente ao Azure Functions?",
    options: ["Amazon EC2", "AWS Lambda", "Amazon ECS", "AWS Batch"],
    answer: 1,
    explanation: "AWS Lambda é o serviço de funções serverless da AWS; Azure Functions é o par direto no Azure."
  },
  {
    tag: "aws",
    question: "No domínio 'Cobrança e preços' do Cloud Practitioner, qual ferramenta cria alertas quando o gasto passa de um limite definido?",
    options: ["AWS Cost Explorer", "AWS Budgets", "AWS Pricing Calculator", "AWS Trusted Advisor"],
    answer: 1,
    explanation:
      "AWS Budgets define orçamentos e alertas. Cost Explorer analisa o histórico de gastos; o Pricing Calculator estima custos futuros; o Trusted Advisor recomenda boas práticas."
  },
  {
    tag: "aws",
    question: "Na AWS, qual é a unidade isolada de rede dentro da qual você lança recursos como EC2 e RDS?",
    options: ["VNet", "Subnet pública", "VPC", "Availability Zone"],
    answer: 2,
    explanation: "VPC (Virtual Private Cloud) é a rede privada da AWS. VNet é o nome do equivalente no Azure."
  },
  {
    tag: "geral",
    question: "Uma empresa quer alta disponibilidade entre zonas. O que ela deve fazer?",
    options: [
      "Colocar todas as instâncias na mesma zona de disponibilidade",
      "Distribuir instâncias por zonas de disponibilidade distintas com balanceador",
      "Usar apenas uma região com uma instância maior",
      "Fazer backups diários sem redundância"
    ],
    answer: 1,
    explanation:
      "Zonas de disponibilidade são datacenters independentes na mesma região. Distribuir a carga entre elas, com um balanceador à frente, sobrevive à falha de uma zona inteira. Vale igual para Azure e AWS."
  },
  {
    tag: "azure",
    question: "Qual par corresponde corretamente à mesma função nas duas nuvens?",
    options: [
      "Azure Cosmos DB e Amazon Redshift",
      "Azure ExpressRoute e AWS Direct Connect",
      "Azure Synapse e AWS Lambda",
      "Azure Key Vault e Amazon Route 53"
    ],
    answer: 1,
    explanation:
      "ExpressRoute e Direct Connect são conexões dedicadas de rede. Cosmos DB equivale ao DynamoDB, Synapse ao Redshift e Key Vault ao KMS/Secrets Manager."
  },
  {
    tag: "aws",
    question: "No Solutions Architect Associate, uma arquitetura 'otimizada para custo' prioriza o quê?",
    options: [
      "Usar a instância mais potente disponível sempre",
      "Escolher tipos/tamanhos certos, reservas e dimensionamento sob demanda",
      "Replicar todos os dados para todas as regiões",
      "Evitar balanceadores de carga"
    ],
    answer: 1,
    explanation:
      "Custo otimizado vem de right-sizing, Reserved Instances/Savings Plans, armazenamento adequado ao acesso e auto scaling que cresce apenas quando necessário."
  }
];
