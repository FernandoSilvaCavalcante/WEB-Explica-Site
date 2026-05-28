import { useState, useEffect } from "react"
import { motion } from "motion/react"
import {
  Sun, Moon, Menu, X, Code, Globe, Briefcase,
  Users, Layers, ChevronRight, Monitor, Palette, Database,
  Server, ArrowRight, Terminal, BookOpen, Zap, Star,
  CheckCircle, Layout, Sliders, Eye, Sparkles, Smartphone,
  Tablet, Laptop, AlertCircle, Copy, FileCode, Linkedin
} from "lucide-react"

import fernandoImg from "../assets/Fernando-imagem1.png"
import kaicImg from "../assets/Kaic-imagem.png"
import lucasImg from "../assets/Lucas-Castro-imagem.png"
import marceloImg from "../assets/Marcelo-Moreira-imagem.png"
import pedroImg from "../assets/Pedro-imagem.png"

type Page = "home" | "sobre" | "site" | "design" | "linguagens"

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "sobre", label: "Sobre Nós" },
  { id: "site", label: "Site" },
  { id: "design", label: "Design" },
  { id: "linguagens", label: "Linguagens" },
]

// ─── HEADER ──────────────────────────────────────────────────────────────────────

function Header({
  page,
  setPage,
  dark,
  setDark,
}: {
  page: Page
  setPage: (p: Page) => void
  dark: boolean
  setDark: (d: boolean) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => setPage("home")}
          className="font-display font-bold text-lg tracking-tight"
        >
          WEB<span className="text-primary">Explica</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors font-medium ${page === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Alternar tema"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setPage(item.id)
                setMenuOpen(false)
              }}
              className={`block w-full text-left px-3 py-2 text-sm rounded-lg mb-1 transition-colors font-medium ${page === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="font-display font-bold text-xl mb-3 tracking-tight">
              WEB<span className="text-primary">Explica</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Aprenda a construir para a web de forma didática, moderna e com foco em boas práticas.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Páginas</h4>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setPage(item.id)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Comunidade</h4>
            <ul className="space-y-2">
              {["GitHub", "Discord", "Newsletter", "Twitter"].map((link) => (
                <li key={link}>
                  <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-mono">
            © 2026 WEB Explica — MFKP Software Desenvolvimento LTDA.
          </p>
          <p className="text-xs text-muted-foreground">
            O primeiro passo da Montanha da Web é entender seus fundamentos. Estamos aqui para guiar você nessa jornada.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── HOME ──────────────────────────────────────────────────────────────────────

function HomePage({ setPage }: { setPage: (p: Page) => void }) {
  const modules = [
    {
      id: "site" as Page,
      title: "Fundamentos da Web",
      desc: "Como funciona a internet, servidores, HTML, CSS e JavaScript do zero.",
      icon: Globe,
      tags: ["HTML", "CSS", "JavaScript", "HTTP", "DNS", "Servidor"],
      gradient: "from-indigo-500/20 to-blue-500/5",
      accent: "text-indigo-400",
      featured: true,
    },
    {
      id: "design" as Page,
      title: "Design UI/UX",
      desc: "Princípios de design visual, hierarquia, cores e usabilidade.",
      icon: Palette,
      gradient: "from-purple-500/20 to-pink-500/5",
      accent: "text-purple-400",
      featured: false,
    },
    {
      id: "linguagens" as Page,
      title: "Linguagens",
      desc: "Front-end, Back-end e Bancos de Dados.",
      icon: Code,
      gradient: "from-cyan-500/20 to-teal-500/5",
      accent: "text-cyan-400",
      featured: false,
    },
    {
      id: "sobre" as Page,
      title: "Sobre Nós",
      desc: "Conheça nossa missão e a equipe por trás do WEB Explica.",
      icon: Users,
      gradient: "from-orange-500/20 to-red-500/5",
      accent: "text-orange-400",
      featured: false,
    },
  ]

  const stats = [
    { label: "Módulos", value: "6", icon: BookOpen },
    { label: "Tópicos", value: "40+", icon: Layers },
    { label: "Linguagens", value: "12+", icon: Code },
    { label: "Grátis", value: "100%", icon: Star },
  ]

  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 pt-24 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-block px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full border border-primary/20 mb-8 tracking-wide">
            Plataforma Educacional Web · 2026
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
            Aprenda a construir<br />
            <span className="text-primary">a web.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Entenda o mundo da programação Web, e os conceitos para iniciar uma carreira brilhante na área de tecnologia. Conteúdo gratuito, didático e atualizado para quem quer aprender do zero.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button
              onClick={() => setPage("site")}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 text-sm"
            >
              Começar agora <ArrowRight size={15} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Bento Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto">

          {/* Featured large card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onClick={() => setPage("site")}
            className="md:col-span-2 md:row-span-2 bg-card border border-border rounded-2xl p-8 cursor-pointer group hover:border-primary/40 transition-all flex flex-col"
          >
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${modules[0].gradient} flex items-center justify-center mb-6 shrink-0`}
            >
              <Globe className={modules[0].accent} size={22} />
            </div>
            <h2 className="font-display text-2xl font-bold mb-3">{modules[0].title}</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">{modules[0].desc}</p>
            <div className="grid grid-cols-3 gap-2 mt-auto">
              {modules[0].tags!.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2 py-1.5 bg-muted rounded-lg text-muted-foreground text-center border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className={`mt-6 flex items-center gap-2 text-sm ${modules[0].accent} font-semibold group-hover:gap-3 transition-all`}>
              Explorar módulo <ArrowRight size={14} />
            </div>
          </motion.div>

          {/* Regular cards */}
          {modules.slice(1).map((mod, i) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 + i * 0.08 }}
              onClick={() => setPage(mod.id)}
              className="bg-card border border-border rounded-2xl p-6 cursor-pointer group hover:border-primary/40 transition-all flex flex-col"
            >
              <div
                className={`w-10 h-10 rounded-lg bg-gradient-to-br ${mod.gradient} flex items-center justify-center mb-4 shrink-0`}
              >
                <mod.icon className={mod.accent} size={18} />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{mod.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{mod.desc}</p>
              <div className={`mt-4 flex items-center gap-1 text-xs ${mod.accent} font-semibold group-hover:gap-2 transition-all`}>
                Ver mais <ArrowRight size={11} />
              </div>
            </motion.div>
          ))}

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="md:col-span-4 bg-card border border-border rounded-2xl p-6"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <div className="p-2.5 bg-primary/10 rounded-xl shrink-0">
                    <stat.icon className="text-primary" size={17} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl leading-none">{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

// ─── SOBRE NÓS ─────────────────────────────────────────────────────────────────

const FOUNDERS = [
  {
    name: "Fernando Silva Cavalcante",
    role: "Fundador & Assistente de Operações",
    bio: "Estudante de Análise e Desenvolvimento de Sistemas na Universidade Metodista de São Paulo. Possuo mais de seis anos de experiência na área de Prevenção contra Incêndios, onde atuo como Assistente de Operações. Minhas responsabilidades incluem o auxílio e monitoramento na elaboração de documentação e o fornecimento de treinamento para a operação de processos.",
    image: fernandoImg,
    linkedin: "https://www.linkedin.com/in/fernando-silva-cavalcante-77384a19a"
  },
  {
    name: "Marcelo Moreira Alvarenga",
    role: "Fundador & Especialista em Logística",
    bio: "Tenho 24 anos e atuo há mais de 6 anos na área de informática aplicada à logística, com experiência nos setores de projetos e atendimento ao cliente. Sou formado pela Escola Técnica Estadual Lauro Gomes e pela Universidade Metodista de São Paulo, onde concluí os cursos Técnico e Tecnólogo em Logística. Apaixonado por tecnologia, música e futebol, acredito sobretudo na democratização e no ensino da tecnologia para todas as pessoas trabalhando junto ao time Web Explica desde 2024.",
    image: marceloImg,
    linkedin: "https://www.linkedin.com/in/marcelo-moreira-47aa9b237?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },
  {
    name: "Kaic Silva Lisboa",
    role: "Fundador & Analista de Dados & Dev",
    bio: "Atualmente estou cursando Análise e Desenvolvimento de Sistemas na Universidade Metodista de São Paulo. Demonstro forte interesse pelos segmentos de tecnologia e mercado financeiro, dedicando-me ao aprendizado de Python, SQL e análise de dados. Meu foco profissional é a aplicação de inteligência de dados em soluções estratégicas dentro de fintechs, visando otimizar processos de tomada de decisão e promover a inovação tecnológica no setor bancário e de investimentos.",
    image: kaicImg,
    linkedin: "https://www.linkedin.com/in/kaic-silva-lisboa?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },
  {
    name: "Pedro Henrique Lourenço",
    role: "Fundador & Assistente Administrativo & Dev",
    bio: "Me chamo Pedro Henrique Lourenço Amadeu. Tenho experiência como Jovem Aprendiz nas áreas administrativa e marketing, atuando com organização de documentos, controle de informações, planilhas e suporte às equipes. Atualmente estudo Análise e Desenvolvimento de Sistemas na Universidade Metodista de São Paulo e busco crescer profissionalmente, desenvolvendo minhas habilidades em tecnologia e área administrativa.",
    image: pedroImg,
    linkedin: "https://www.linkedin.com/in/pedro-henrique-louren%C3%A7o-amadeu-2a8703261?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },
  {
    name: "Lucas Silva de Castro",
    role: "Fundador & Analista de Dados",
    bio: "Tenho 24 anos e sigo cursando meu último ano da faculdade. Sou Analista de Dados com 2 anos de experiência, onde trabalho transformando dados em informações, principalmente utilizando o Microsoft Power BI, Excel e também SQL, focando no tratamento dos dados, para serem enviados ao Power BI e transformados em forma visual e dinâmica, seja em gráficos, cartões, tabelas, entre outros diversas funcionalidades.",
    image: lucasImg,
    linkedin: "https://www.linkedin.com/in/lucas-silva-de-castro-4166631b7/"
  }
];

function SobreNosPage() {
  const timeline = [
    {
      year: "2024",
      title: "O Início da Jornada",
      desc: "A Plataforma WebExplica foi criada por um grupo de Estudantes, que iniciaram no mundo da Tecnologia e resolveram compartilhar seus conhecimentos.",
    },
    {
      year: "2025",
      title: "Estruturamos o conteúdo",
      desc: "Organizamos os módulos, pesquisamos as principais dúvidas de quem aprende e definimos o escopo.",
    },
    {
      year: "2026",
      title: "WEB Explica vai ao ar",
      desc: "Lançamos a plataforma com 6 módulos completos cobrindo fundamentos de criação de sites, design e linguagens de programação no Desenvolvimento Web.",
    },
  ]

  const values = [
    {
      title: "Acessibilidade",
      desc: "Conteúdo gratuito, claro e sem jargão desnecessário.",
    },
    {
      title: "Democracia",
      desc: "Promover a equidade através da educação, da paixão da tecnologia e a defesa do mundo democrático.",
    },
    {
      title: "Praticidade",
      desc: "Teoria com aplicação real, não conceitos vazios.",
    },
    {
      title: "Comunidade",
      desc: "Aprender junto é mais eficiente e divertido.",
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-20"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mt-4 mb-6 leading-tight tracking-tight">
          Nossa missão é<br />
          <span className="text-primary">democratizar</span> o aprendizado web.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          O WEB Explica nasceu da frustração com tutoriais desatualizados, mal escritos e sem cuidado visual.
          Queremos mostrar que aprender a criar para a web pode ser claro, bonito e empolgante.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mb-20"
      >
        <h2 className="font-display text-2xl font-bold mb-10">Nossa história</h2>
        <div className="relative">
          <div className="absolute left-[7.5rem] top-0 bottom-0 w-px bg-border" />
          {timeline.map((item) => (
            <div key={item.year} className="flex gap-8 mb-10 relative">
              <div className="w-28 shrink-0 text-right pt-1">
                <span className="font-mono text-sm text-primary font-bold">{item.year}</span>
              </div>
              <div className="relative pl-6">
                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background -translate-x-1.5" />
                <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="font-display text-2xl font-bold mb-8">Nossos valores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {values.map((val, i) => (
            <div key={val.title} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-colors">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-mono text-xs font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg mb-2 text-foreground">{val.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Seção dos Fundadores */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-24 border-t border-border pt-16"
      >
        <div className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-2">Nossos Fundadores</h2>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Conheça as mentes dedicadas por trás da criação e desenvolvimento da plataforma WEB Explica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOUNDERS.map((founder, i) => (
            <div
              key={founder.name}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all flex flex-col items-center text-center group relative overflow-hidden shadow-sm hover:shadow-md"
            >
              {/* Imagem do fundador com efeito de borda e zoom */}
              <div className="relative w-32 h-32 rounded-full overflow-hidden mb-5 border-4 border-muted group-hover:border-primary/60 transition-all duration-300 shadow-inner">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Nome do fundador */}
              <h3 className="font-display font-bold text-lg mb-1 text-foreground transition-colors group-hover:text-primary">
                {founder.name}
              </h3>

              {/* Cargo/Função */}
              <span className="text-xs font-mono px-2.5 py-1 bg-muted rounded-full text-muted-foreground border border-border mb-4 font-semibold">
                {founder.role}
              </span>

              {/* Resumo profissional */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6 font-medium">
                {founder.bio}
              </p>

              {/* Botão para o LinkedIn */}
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary/10 text-primary border border-primary/20 rounded-xl text-sm font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 w-full"
              >
                <Linkedin size={15} />
                Conectar no LinkedIn
              </a>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function SitePage() {
  const pillars = [
    {
      name: "HTML",
      role: "A História",
      colorClass: "border-indigo-500/30 bg-indigo-500/5 text-indigo-400",
    },
  ]

  const steps = [
    {
      step: "01",
      title: "Criando o arquivo base (index.html)",
      desc: "Todo site nasce de um arquivo de texto simples. Usamos a extensão '.html' para o computador saber que é uma página web, e o nome 'index' porque é o padrão que os servidores procuram primeiro.",
      tags: ["Extensão .html", "Arquivo index", "Editor de código"],
    },
    {
      step: "02",
      title: "Declarando o DOCTYPE e o Idioma",
      desc: "A primeiríssima linha do código deve ser <!DOCTYPE html> para avisar ao navegador que estamos usando a versão mais moderna (HTML5). Logo abaixo, definimos <html lang=\"pt-BR\"> para indicar o idioma do site.",
      tags: ["HTML5", "Acessibilidade", "Estrutura Inicial"],
    },
    {
      step: "03",
      title: "Configurando a Cabeça (<head>)",
      desc: "O <head> é a área invisível de configurações. Aqui inserimos metadados essenciais, como o 'charset=\"UTF-8\"' para aceitar acentos e o <title> que define o nome que aparece na aba do navegador.",
      tags: ["Metadados UTF-8", "Configurações", "Título da aba"],
    },
    {
      step: "04",
      title: "Abrindo o Corpo e o Cabeçalho (<body> e <header>)",
      desc: "Tudo o que o usuário final enxerga fica obrigatoriamente dentro da tag <body>. Para organizar o topo do site de forma semântica, iniciamos com a tag <header>, colocando o título principal da página.",
      tags: ["Área visível", "Tag body", "Cabeçalho semântico"],
    },
    {
      step: "05",
      title: "Inserindo o Conteúdo Principal (<main> e <p>)",
      desc: "Delimitamos a área de conteúdo com a tag <main>. Dentro dela, estruturamos os textos usando a tag de parágrafo (<p>). O navegador interpreta essas tags e monta a estrutura visual final do seu site!",
      icon: Layout,
      tags: ["Conteúdo principal", "Parágrafos", "Página Renderizada"],
    },
  ]

  // Estados locais para interatividades
  const [layoutType, setLayoutType] = useState<"landing" | "loja" | "institucional">("landing")
  const [miniSitePage, setMiniSitePage] = useState<"home" | "sobre" | "contato">("home")
  const [mediaTab, setMediaTab] = useState<"galeria" | "produto" | "portfolio">("galeria")
  const [formType, setFormType] = useState<"cadastro" | "login" | "contato">("cadastro")

  // Conteúdos HTML para formulários no simulador
  const formHtmlCodes = {
    cadastro: `<form action="/enviar" method="POST">
  <label for="nome">Nome Completo</label>
  <input type="text" id="nome" placeholder="Digite seu nome">
  
  <label for="email">E-mail</label>
  <input type="email" id="email" placeholder="nome@email.com">
  
  <label for="senha">Senha</label>
  <input type="password" id="senha" placeholder="Crie uma senha">
  
  <div class="checkbox-group">
    <input type="checkbox" id="termos">
    <label for="termos">Aceito os termos de uso</label>
  </div>
  
  <button type="submit">Cadastrar Conta</button>
</form>`,
    login: `<form action="/login" method="POST">
  <label for="email">E-mail</label>
  <input type="email" id="email" placeholder="nome@email.com">
  
  <label for="senha">Senha</label>
  <input type="password" id="senha" placeholder="Sua senha">
  
  <button type="submit">Entrar na Plataforma</button>
</form>`,
    contato: `<form action="/mensagem" method="POST">
  <label for="assunto">Assunto da Mensagem</label>
  <select id="assunto">
    <option value="suporte">Suporte Técnico</option>
    <option value="comercial">Dúvidas Comerciais</option>
    <option value="sugestao">Sugestão / Outros</option>
  </select>
  
  <label for="mensagem">Mensagem</label>
  <textarea id="mensagem" placeholder="Como podemos te ajudar?"></textarea>
  
  <button type="submit">Enviar Mensagem</button>
</form>`
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Cabeçalho */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mt-4 mb-6 leading-tight tracking-tight">
          Como a <span className="text-primary">web funciona</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed font-medium">
          Existem diversas ferramentas para a interpretação da Linguagem Humano Computador, que estão presentes em cada etapa do desenvolvimento de um site.
        </p>
        <h2 className="font-display text-2xl font-bold mt-12 mb-6 tracking-tight">
          VEJA<span className="text-primary"> Alguns Conceitos Basilares</span>
        </h2>
      </motion.div>

      {/* Seção da Espinha Dorsal (Pilares) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mb-20"
      >
        <div className="grid grid-cols-1 gap-6">
          {pillars.map((p) => (
            <div key={p.name} className={`border rounded-2xl p-6 md:p-8 ${p.colorClass}`}>
              <div className="font-mono font-bold text-2xl mb-1">{p.name}</div>
              <div className="text-xs font-semibold uppercase tracking-widest opacity-60 mb-6">{p.role}</div>

              <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
                <p className="font-medium">
                  Se a internet fosse uma casa, o HTML seria o esqueleto dela. Mas você sabe como essa estrutura nasceu? Vamos a uma viagem rápida no tempo.
                </p>

                <div>
                  <h3 className="font-display text-xl font-bold mb-2 text-foreground">1989: O Começo de Tudo</h3>
                  <p className="font-medium">
                    Tudo começou em um laboratório de física na Suíça (o CERN). O cientista Tim Berners-Lee precisava de um jeito fácil para os pesquisadores compartilharem dados.
                    Sua ideia? Criar o Hipertexto (textos com links que se conectam). Em 1991, ele lançou a primeira versão do HTML. O visual? Apenas texto preto e fundo cinza!
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground">A Linha do Tempo da Web</h3>
                  <ul className="list-disc list-inside space-y-2 pl-1 font-medium">
                    <li><strong className="text-foreground">1995 (HTML 2.0):</strong> A Web ganha formulários e tabelas.</li>
                    <li><strong className="text-foreground">1999 (HTML 4.01):</strong> O HTML se junta ao CSS. Agora a web pode ter cores e um design de verdade.</li>
                    <li><strong className="text-foreground">2014 (HTML5) - A Grande Revolução:</strong> Chega a versão que mudou tudo. Fim da necessidade do Flash Player (os vídeos agora rodam direto na tag <code>&lt;video&gt;</code>) e criação de tags organizadas como <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code> e <code>&lt;footer&gt;</code>.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold mb-2 text-foreground">Como o HTML funciona hoje?</h3>
                  <p className="font-medium">
                    Esqueça o "HTML6". Hoje, ele é um <strong className="text-foreground">Padrão Vivo (Living Standard)</strong>. Isso significa que ele é atualizado constantemente para rodar perfeitamente no seu computador, celular ou qualquer outro dispositivo do futuro.
                  </p>
                </div>

                <div className="mt-8 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                  <p className="flex items-start gap-2">
                    <span>
                      <strong className="text-indigo-400 font-bold">Resumo do WEB explica:</strong> O HTML é a base de tudo na internet. Cada site que você acessa começa com as tags que Tim Berners-Lee criou lá atrás!
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Seção do Fluxo de Criação da Página */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mb-20"
      >
        <h2 className="font-display text-2xl font-bold mb-8">
          <span className="text-indigo-700 font-bold">PASSO A PASSO </span>
          <span className="block text-sm text-muted-foreground">Construindo a estrutura básica</span>
        </h2>
        <div className="space-y-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
              className="flex gap-5 bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all group"
            >
              <div className="shrink-0">
                <div className="font-mono text-xs text-primary font-bold mb-2">{step.step}</div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-lg mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed font-medium">{step.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2 py-1 bg-muted rounded-lg text-muted-foreground border border-border">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:flex items-center shrink-0">
                  <ChevronRight className="text-muted-foreground" size={16} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ─── 4. LAYOUT E ORGANIZAÇÃO ─── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="border-t border-border pt-16 mb-20"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">LAYOUT E ORGANIZAÇÃO</span>
            <span className="block text-sm text-muted-foreground">Estruturando o site</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            Páginas HTML5 organizam o conteúdo de forma estruturada e semântica através de blocos funcionais. Em vez de usar apenas tags genéricas (como divs), tags semânticas indicam claramente o papel de cada seção ao navegador.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-mono text-xs font-bold text-primary mb-1">&lt;div&gt;</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Div:</strong> Uma divisão genérica usada como contêiner para agrupar elementos e aplicar estilizações sem trazer um significado semântico específico.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-mono text-xs font-bold text-primary mb-1">&lt;header&gt;</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Header:</strong> Define o cabeçalho de uma página ou seção, contendo geralmente logotipos, títulos, barras de pesquisa e menus de navegação.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-mono text-xs font-bold text-primary mb-1">&lt;main&gt;</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Main:</strong> Representa o conteúdo principal e exclusivo do documento. Deve haver apenas um elemento <code>&lt;main&gt;</code> por página.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-mono text-xs font-bold text-primary mb-1">&lt;footer&gt;</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Footer:</strong> Define o rodapé do site, contendo informações de copyright, links institucionais, redes sociais e formulários de contato.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex gap-2 p-1 bg-muted rounded-xl w-fit">
              {(["landing", "loja", "institucional"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setLayoutType(type)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${layoutType === type
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {type === "landing" ? "Landing Page" : type === "loja" ? "Loja Virtual" : "Página Institucional"}
                </button>
              ))}
            </div>

            {/* Representação visual do layout */}
            <div className="border border-border rounded-2xl bg-card p-6 flex flex-col gap-3 min-h-[300px] shadow-sm justify-between font-mono text-[10px] uppercase font-bold text-center">
              {/* Header simulado */}
              <div className="bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 p-3 rounded-lg flex items-center justify-between">
                <span>&lt;header&gt;</span>
                <span className="text-[8px] bg-indigo-500/20 px-2 py-0.5 rounded text-indigo-300">
                  {layoutType === "landing" && "Logo + Menu Rápido"}
                  {layoutType === "loja" && "Busca + Carrinho"}
                  {layoutType === "institucional" && "Logo + Menu Completo"}
                </span>
              </div>

              {/* Main simulado */}
              <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg flex-1 flex flex-col gap-3 justify-center">
                <span>&lt;main&gt;</span>

                {/* Seções dentro do main dependendo do layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-sans font-semibold text-xs tracking-normal normal-case">
                  {layoutType === "landing" && (
                    <>
                      <div className="bg-card border border-border p-3 rounded-lg text-center md:col-span-3">
                        <div className="font-bold text-foreground">Destaque Hero</div>
                        <div className="text-[10px] text-muted-foreground mt-1">Chamada principal + CTA</div>
                      </div>
                      <div className="bg-card border border-border p-2 rounded-lg text-center">Recurso A</div>
                      <div className="bg-card border border-border p-2 rounded-lg text-center">Recurso B</div>
                      <div className="bg-card border border-border p-2 rounded-lg text-center">Depoimentos</div>
                    </>
                  )}
                  {layoutType === "loja" && (
                    <>
                      <div className="bg-card border border-border p-2 rounded-lg text-center md:col-span-1">Filtros</div>
                      <div className="bg-card border border-border p-3 rounded-lg text-center md:col-span-2 flex flex-col gap-1">
                        <div className="font-bold text-foreground">Vitrine de Produtos</div>
                        <div className="grid grid-cols-2 gap-1.5 mt-1">
                          <div className="bg-muted p-1 rounded text-[10px]">Produto 1</div>
                          <div className="bg-muted p-1 rounded text-[10px]">Produto 2</div>
                        </div>
                      </div>
                    </>
                  )}
                  {layoutType === "institucional" && (
                    <>
                      <div className="bg-card border border-border p-3 rounded-lg text-center md:col-span-2">
                        <div className="font-bold text-foreground">Sobre a Empresa</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">História, Valores e Missão</div>
                      </div>
                      <div className="bg-card border border-border p-3 rounded-lg text-center flex flex-col justify-center">
                        <div className="font-bold text-foreground">Serviços</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Footer simulado */}
              <div className="bg-amber-500/15 border border-amber-500/30 text-amber-500 p-3 rounded-lg flex items-center justify-between">
                <span>&lt;footer&gt;</span>
                <span className="text-[8px] bg-amber-500/20 px-2 py-0.5 rounded text-amber-300">
                  {layoutType === "landing" && "Redes + News"}
                  {layoutType === "loja" && "Segurança + SAC"}
                  {layoutType === "institucional" && "Contato + Endereço"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── 5. LINKS E NAVEGAÇÃO ─── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="border-t border-border pt-16 mb-20"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">LINKS E NAVEGAÇÃO</span>
            <span className="block text-sm text-muted-foreground">Conectando páginas na Web</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            Links servem para conectar páginas na Web. Em HTML, a tag <code>&lt;a&gt;</code> é utilizada para links internos (âncoras na mesma página), links externos (outros domínios) e menus de navegação estruturados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-display font-bold text-sm text-foreground mb-1">Links Internos</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Apontam para seções da própria página ou arquivos internos. Usam IDs locais (como <code>href="#secao"</code>) para navegação fluida em páginas únicas.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-display font-bold text-sm text-foreground mb-1">Links Externos</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Apontam para outros websites. Recomenda-se usar <code>target="_blank"</code> para abrir em uma nova aba e <code>rel="noopener"</code> por segurança.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-display font-bold text-sm text-foreground mb-1">Menus e Navegação</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Organizados usando listas semânticas como <code>&lt;nav&gt;</code> e <code>&lt;ul&gt;</code> com links internos conectando as diferentes partes do site.
                </p>
              </div>
            </div>
          </div>

          {/* Simulador de Mini Site */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-border rounded-2xl bg-card shadow-md overflow-hidden min-h-[320px]">
            <div className="bg-muted px-4 py-3 border-b border-border flex items-center justify-between">
              <div className="flex gap-1.5 items-center select-none">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="bg-card text-muted-foreground font-mono text-[9px] px-2.5 py-0.5 rounded border border-border w-48 text-center truncate">
                minisite.com/{miniSitePage}
              </div>
              <span className="text-[10px] font-bold text-primary font-mono select-none">Simulação</span>
            </div>

            {/* Tela do Mini Site */}
            <div className="flex-1 p-6 bg-background flex flex-col justify-between">
              <div>
                {/* Menu superior simulado */}
                <nav className="flex justify-center border-b border-border pb-3 mb-4">
                  <div className="flex gap-4 text-xs font-semibold">
                    <button
                      onClick={() => setMiniSitePage("home")}
                      className={`hover:text-primary transition-all ${miniSitePage === "home" ? "text-primary border-b border-primary pb-1" : "text-muted-foreground"}`}
                    >
                      Home
                    </button>
                    <button
                      onClick={() => setMiniSitePage("sobre")}
                      className={`hover:text-primary transition-all ${miniSitePage === "sobre" ? "text-primary border-b border-primary pb-1" : "text-muted-foreground"}`}
                    >
                      Sobre
                    </button>
                    <button
                      onClick={() => setMiniSitePage("contato")}
                      className={`hover:text-primary transition-all ${miniSitePage === "contato" ? "text-primary border-b border-primary pb-1" : "text-muted-foreground"}`}
                    >
                      Contato
                    </button>
                  </div>
                </nav>

                {/* Conteúdo dinâmico do Mini Site */}
                <div className="min-h-[100px] flex flex-col justify-center items-center text-center">
                  {miniSitePage === "home" && (
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-foreground">Página Inicial</h4>
                      <p className="text-xs text-muted-foreground max-w-sm">
                        Bem-vindo ao nosso Mini Site! Este é o ponto de partida ideal para os usuários.
                      </p>
                    </div>
                  )}
                  {miniSitePage === "sobre" && (
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-foreground">Sobre Nós</h4>
                      <p className="text-xs text-muted-foreground max-w-sm">
                        Nossa missão é ensinar desenvolvimento web de forma acessível, prática e visualmente excelente.
                      </p>
                    </div>
                  )}
                  {miniSitePage === "contato" && (
                    <div className="space-y-2 w-full max-w-xs">
                      <h4 className="font-display font-bold text-foreground">Fale Conosco</h4>
                      <div className="text-left bg-card p-3 rounded-lg border border-border space-y-1 text-[10px]">
                        <div><strong>E-mail:</strong> ola@exemplo.com</div>
                        <div><strong>Telefone:</strong> (11) 99999-9999</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Exibição do código correspondente ao link selecionado */}
              <div className="mt-4 pt-3 border-t border-border/80 flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground font-mono">TAG DO LINK CLICADO:</span>
                <span className="font-mono text-xs text-primary bg-card px-2.5 py-1 rounded border border-border shadow-sm">
                  {miniSitePage === "home" && `<a href="#home">Home</a>`}
                  {miniSitePage === "sobre" && `<a href="#sobre">Sobre</a>`}
                  {miniSitePage === "contato" && `<a href="#contato">Contato</a>`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── 6. IMAGENS, VÍDEOS E MÍDIAS ─── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border-t border-border pt-16 mb-20"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">IMAGENS, VÍDEOS E MÍDIAS</span>
            <span className="block text-sm text-muted-foreground">Enriquecendo a experiência na web</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            Conteúdo visual enriquece a experiência na web. A inserção de imagens, vídeos e o uso de ícones precisam ser estruturados para garantir responsividade e carregamento ideal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-display font-bold text-sm text-foreground mb-1">Inserção de Imagens</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Utiliza-se a tag <code>&lt;img&gt;</code> com as propriedades <code>src</code> (caminho) e <code>alt</code> (descrição textual para acessibilidade e SEO).
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-display font-bold text-sm text-foreground mb-1">Responsividade Básica</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Para que imagens não extrapolem o tamanho da tela, aplicamos CSS limitador como <code>max-width: 100%</code> e <code>height: auto</code>.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-display font-bold text-sm text-foreground mb-1">Vídeos do YouTube</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Incorporação de vídeos externos usando a tag <code>&lt;iframe&gt;</code>, permitindo reprodução direta de conteúdo hospedado no YouTube ou Vimeo.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex gap-2 p-1 bg-muted rounded-xl w-fit">
              {(["galeria", "produto", "portfolio"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setMediaTab(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${mediaTab === tab
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {tab === "galeria" ? "Galeria de Fotos" : tab === "produto" ? "Visualização de Produto" : "Portfólio com Vídeo"}
                </button>
              ))}
            </div>

            {/* Simulador de Mídias */}
            <div className="border border-border rounded-2xl bg-card p-6 min-h-[300px] shadow-sm flex flex-col justify-center items-center">
              {mediaTab === "galeria" && (
                <div className="w-full space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-primary">&lt;div className="galeria"&gt;</span>
                    <span className="text-[10px] text-muted-foreground">Galeria Responsiva</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((num) => (
                      <div key={num} className="group relative rounded-xl overflow-hidden aspect-video border border-border bg-muted flex flex-col items-center justify-center gap-1.5 p-2 transition-all hover:border-primary/45">
                        <Palette size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="text-[9px] font-mono text-muted-foreground select-none">{`img_${num}.jpg`}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-muted p-2 rounded-lg border border-border font-mono text-[10px] text-foreground/80">
                    <code>{`<img src="foto.jpg" alt="Descrição da imagem" style="max-width: 100%; height: auto;">`}</code>
                  </div>
                </div>
              )}

              {mediaTab === "produto" && (
                <div className="w-full max-w-sm bg-background border border-border rounded-2xl p-4 space-y-4">
                  <div className="aspect-video w-full rounded-xl bg-muted border border-border flex flex-col items-center justify-center relative">
                    <Palette size={24} className="text-primary mb-1 animate-pulse" />
                    <span className="text-[10px] font-mono text-muted-foreground">produto_principal.png</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <h4 className="font-display font-extrabold text-sm text-foreground">Mouse Gamer Pro</h4>
                      <span className="text-xs font-bold text-primary">R$ 250</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-amber-500">
                      <Star size={10} className="fill-amber-500" />
                      <Star size={10} className="fill-amber-500" />
                      <Star size={10} className="fill-amber-500" />
                      <Star size={10} className="fill-amber-500" />
                      <Star size={10} />
                      <span className="text-muted-foreground ml-1">(4.0)</span>
                    </div>
                  </div>
                  <button className="w-full py-2 bg-primary text-primary-foreground font-semibold rounded-lg text-xs hover:opacity-95 transition-opacity">
                    Adicionar ao Carrinho
                  </button>
                </div>
              )}

              {mediaTab === "portfolio" && (
                <div className="w-full space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-primary">&lt;iframe src="youtube.com/embed/..."&gt;</span>
                    <span className="text-[10px] text-muted-foreground">Player de Vídeo Simulador</span>
                  </div>
                  <div className="aspect-video w-full rounded-xl bg-zinc-950 border border-border flex flex-col items-center justify-center relative group cursor-pointer overflow-hidden">
                    <div className="absolute inset-0 bg-indigo-950/20 group-hover:bg-indigo-950/10 transition-colors" />
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110 z-10">
                      <ArrowRight size={20} className="ml-0.5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 mt-3 z-10">Clique para dar play no portfólio</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── 7. FORMULÁRIOS HTML ─── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="border-t border-border pt-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">FORMULÁRIOS HTML</span>
            <span className="block text-sm text-muted-foreground">Coletando informações do usuário</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            Formulários são o principal meio para coletar informações do usuário na internet. Eles usam campos específicos de preenchimento vinculados a tags de controle e identificação para organizar o fluxo de dados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-mono text-xs font-bold text-primary mb-1">&lt;input&gt; &amp; &lt;label&gt;</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  O <code>input</code> define a entrada de dados (tipo text, email, password) e o <code>label</code> rotula o campo para acessibilidade e facilidade de clique.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-mono text-xs font-bold text-primary mb-1">&lt;select&gt;</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Uma lista de seleção que permite ao usuário escolher entre opções pré-definidas em um menu suspenso.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-mono text-xs font-bold text-primary mb-1">Checkboxes &amp; Radios</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <code>checkbox</code> permite selecionar múltiplas opções individuais, enquanto <code>radio</code> limita a escolha a apenas uma opção em um grupo.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex gap-2 p-1 bg-muted rounded-xl w-fit">
              {(["cadastro", "login", "contato"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFormType(type)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${formType === type
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {type === "cadastro" ? "Cadastro" : type === "login" ? "Login" : "Contato"}
                </button>
              ))}
            </div>

            {/* Simulador de Formulários */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Formulário Renderizado */}
              <div className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-center min-h-[300px]">
                {formType === "cadastro" && (
                  <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-foreground">Nome Completo</label>
                      <input type="text" placeholder="Digite seu nome" className="text-xs px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full text-foreground" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-foreground">E-mail</label>
                      <input type="email" placeholder="nome@email.com" className="text-xs px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full text-foreground" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-foreground">Senha</label>
                      <input type="password" placeholder="Crie uma senha" className="text-xs px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full text-foreground" />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <input type="checkbox" id="termos_sim" className="accent-primary" />
                      <label htmlFor="termos_sim" className="text-[10px] text-muted-foreground cursor-pointer">Aceito os termos</label>
                    </div>
                    <button className="w-full py-2 bg-primary text-primary-foreground font-semibold rounded-lg text-xs mt-2 hover:opacity-95 transition-opacity">
                      Cadastrar
                    </button>
                  </form>
                )}

                {formType === "login" && (
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-foreground">E-mail</label>
                      <input type="email" placeholder="nome@email.com" className="text-xs px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full text-foreground" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-foreground">Senha</label>
                      <input type="password" placeholder="Digite sua senha" className="text-xs px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full text-foreground" />
                    </div>
                    <button className="w-full py-2 bg-primary text-primary-foreground font-semibold rounded-lg text-xs mt-3 hover:opacity-95 transition-opacity">
                      Entrar
                    </button>
                  </form>
                )}

                {formType === "contato" && (
                  <form className="space-y-3.5" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-foreground">Assunto</label>
                      <select className="text-xs px-2.5 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full text-foreground">
                        <option>Suporte Técnico</option>
                        <option>Comercial</option>
                        <option>Sugestão / Outros</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-foreground">Mensagem</label>
                      <textarea placeholder="Como podemos te ajudar?" className="text-xs px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary w-full h-20 text-foreground resize-none" />
                    </div>
                    <button className="w-full py-2 bg-primary text-primary-foreground font-semibold rounded-lg text-xs hover:opacity-95 transition-opacity">
                      Enviar
                    </button>
                  </form>
                )}
              </div>

              {/* Código HTML Correspondente */}
              <div className="border border-border rounded-2xl bg-zinc-950 text-zinc-300 p-4 font-mono text-[10px] overflow-x-auto min-h-[300px] flex flex-col justify-center">
                <pre className="whitespace-pre select-all leading-relaxed">
                  <code>{formHtmlCodes[formType]}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── DESIGN ────────────────────────────────────────────────────────────────────

function DesignPage() {
  const [inclusionTab, setInclusionTab] = useState<"inline" | "interno" | "externo">("externo")

  // Cores
  const [colorType, setColorType] = useState<"hex" | "rgb" | "rgba" | "hsl">("hex")
  const [colorAlpha, setColorAlpha] = useState<number>(0.6)

  // Fontes
  const [fontFamily, setFontFamily] = useState<"sans-serif" | "serif" | "monospace">("sans-serif")
  const [fontSize, setFontSize] = useState<number>(18)
  const [fontWeight, setFontWeight] = useState<boolean>(true)
  const [fontStyle, setFontStyle] = useState<boolean>(false)
  const [textAlign, setTextAlign] = useState<"left" | "center" | "right">("left")

  // Bordas
  const [borderWidth, setBorderWidth] = useState<number>(2)
  const [borderStyle, setBorderStyle] = useState<"solid" | "dashed" | "dotted" | "double">("solid")
  const [borderRadius, setBorderRadius] = useState<number>(12)
  const [borderColor, setBorderColor] = useState<string>("#818cf8")

  // Espaçamentos
  const [padding, setPadding] = useState<number>(16)
  const [margin, setMargin] = useState<number>(16)

  // Background
  const [bgType, setBgType] = useState<"solid" | "gradient" | "glass">("gradient")

  // Simulador
  const [simStep, setSimStep] = useState<number>(0)

  // Layout Model (Flexbox vs Grid)
  const [layoutModel, setLayoutModel] = useState<"flexbox" | "grid">("flexbox")

  // Flexbox
  const [flexDirection, setFlexDirection] = useState<"row" | "column">("row")
  const [justifyContent, setJustifyContent] = useState<"flex-start" | "center" | "flex-end" | "space-between" | "space-around">("center")
  const [alignItems, setAlignItems] = useState<"flex-start" | "center" | "flex-end" | "stretch">("center")
  const [flexGap, setFlexGap] = useState<number>(12)

  // Grid
  const [gridCols, setGridCols] = useState<number>(3)
  const [gridGap, setGridGap] = useState<number>(12)

  // Responsividade
  const [deviceView, setDeviceView] = useState<"mobile" | "tablet" | "desktop">("desktop")

  // Função auxiliar para retornar strings de código de cor
  const getColorCode = () => {
    switch (colorType) {
      case "hex": return "#818CF8"
      case "rgb": return "rgb(129, 140, 248)"
      case "rgba": return `rgba(129, 140, 248, ${colorAlpha})`
      case "hsl": return "hsl(234, 89%, 74%)"
    }
  }

  // Função para retornar o estilo CSS dinâmico para a propriedade de cor
  const getColorStyle = () => {
    return {
      color: getColorCode()
    }
  }

  // Estilos dinâmicos de Fontes
  const getFontStyles = () => {
    let fontFam = "sans-serif"
    if (fontFamily === "serif") fontFam = "Georgia, serif"
    if (fontFamily === "monospace") fontFam = "var(--font-mono)"

    return {
      fontFamily: fontFam,
      fontSize: `${fontSize}px`,
      fontWeight: fontWeight ? "bold" : "normal",
      fontStyle: fontStyle ? "italic" : "normal",
      textAlign: textAlign
    }
  }

  // Estilos dinâmicos de Bordas
  const getBorderStyles = () => {
    return {
      borderWidth: `${borderWidth}px`,
      borderStyle: borderStyle,
      borderRadius: `${borderRadius}px`,
      borderColor: borderColor
    }
  }

  // Estilos dinâmicos de Background
  const getBgStyles = () => {
    switch (bgType) {
      case "solid":
        return { backgroundColor: "#1e1b4b" }
      case "gradient":
        return { backgroundImage: "linear-gradient(135deg, #312e81 0%, #1e1b4b 100%)" }
      case "glass":
        return {
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.1)"
        }
    }
  }

  // Código CSS gerado no simulador do passo a passo
  const simCssCodes = [
    `/* Fase 0: Sem Estilização CSS */
/* O navegador aplica os estilos nativos padrão */
p, h2, a, button {
  /* Sem regras definidas */
}`,
    `/* Fase 1: CSS para Site Moderno */
body {
  font-family: 'DM Sans', sans-serif;
  background-color: #F8F9FA;
  color: #1A1A1A;
}

.container {
  max-width: 420px;
  margin: 10px auto;
  padding: 20px;
  background-color: #FFFFFF;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

h2 {
  font-size: 22px;
  font-weight: 700;
  color: #111111;
  margin-bottom: 8px;
}

p {
  font-size: 14px;
  line-height: 1.5;
  color: #4B5563;
  margin-bottom: 16px;
}

a {
  color: #6366F1;
  text-decoration: none;
  font-weight: 500;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #EEF0FF;
  color: #6366F1;
  font-weight: 600;
  border: none;
}`,
    `/* Fase 2: CSS para Tema Dark */
body {
  background-color: #09090F;
  color: #F0F0F8;
}

.container {
  background-color: #111118;
  border-color: rgba(255, 255, 255, 0.08);
}

h2 {
  color: #FFFFFF;
}

p {
  color: #A0A0B5;
}

a {
  color: #818CF8;
}

button {
  background-color: #6366F1;
  color: #FFFFFF;
}`,
    `/* Fase 3: CSS para Página Estilizada */
body {
  background: radial-gradient(circle at center, #1E1B4B 0%, #09090F 100%);
}

.container {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

h2 {
  background: linear-gradient(90deg, #818CF8 0%, #C084FC 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

button {
  background: linear-gradient(135deg, #6366F1 0%, #818CF8 100%);
  border-radius: 9999px;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
}`
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Cabeçalho */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mt-4 mb-6 leading-tight tracking-tight">
          <span className="text-primary">Ornamentação</span>
        </h1>
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-colors shadow-sm">
          <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-6 bg-primary rounded-full inline-block" />
            CSS
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium">
            O CSS permite separar a aparência visual do conteúdo de uma página. Com isso, é possível modificar o layout e o estilo de um site inteiro apenas ajustando o arquivo de estilos, sem alterar a estrutura principal da página.
          </p>
        </div>
      </motion.div>

      {/* Formas de Aplicação */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">INLINE, INTERNO E EXTERNO</span>
            <span className="block text-sm text-muted-foreground">Formas de aplicar CSS</span>
          </h2>

          {/* Card Inline */}
          <div
            className={`bg-card border rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer ${inclusionTab === 'inline' ? 'border-primary shadow-md' : 'border-border hover:border-primary/40'}`}
            onClick={() => setInclusionTab('inline')}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2 py-1 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/20 font-bold">Inline</span>
                <span className="text-xs text-muted-foreground">Direto no elemento</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-medium">
                <strong>Inline:</strong> o estilo é aplicado diretamente no elemento HTML. É usado para mudanças rápidas e específicas.
              </p>
            </div>
            <div className="bg-muted p-3 rounded-xl font-mono text-xs text-foreground/90 overflow-x-auto border border-border">
              <code>{`<p style="color: blue; font-size: 16px;">Texto</p>`}</code>
            </div>
          </div>

          {/* Card Interno */}
          <div
            className={`bg-card border rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer ${inclusionTab === 'interno' ? 'border-primary shadow-md' : 'border-border hover:border-primary/40'}`}
            onClick={() => setInclusionTab('interno')}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2 py-1 bg-blue-500/10 text-blue-500 rounded-lg border border-blue-500/20 font-bold">Interno</span>
                <span className="text-xs text-muted-foreground">Tag &lt;style&gt;</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-medium">
                <strong>Interno:</strong> os estilos ficam dentro da própria página HTML, organizados na seção &lt;style&gt;. Indicado para páginas com estilos únicos.
              </p>
            </div>
            <div className="bg-muted p-3 rounded-xl font-mono text-xs text-foreground/90 overflow-x-auto border border-border">
              <pre className="text-[10px] leading-tight">
                <code>{`<style>
  p {
    color: blue;
    font-size: 16px;
  }
</style>`}</code>
              </pre>
            </div>
          </div>

          {/* Card Externo */}
          <div
            className={`bg-card border rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer ${inclusionTab === 'externo' ? 'border-primary shadow-md' : 'border-border hover:border-primary/40'}`}
            onClick={() => setInclusionTab('externo')}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg border border-emerald-500/20 font-bold">Externo</span>
                <span className="text-xs text-muted-foreground">Arquivo .css</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-medium">
                <strong>Externo:</strong> os estilos são armazenados em um arquivo .css separado e ligados ao HTML. É o método mais utilizado por facilitar a organização e reutilização do código.
              </p>
            </div>
            <div className="bg-muted p-3 rounded-xl font-mono text-xs text-foreground/90 overflow-x-auto border border-border">
              <pre className="text-[10px] leading-tight">
                <code>{`/* arquivo.css */
p {
  color: blue;
  font-size: 16px;
}

/* no HTML: */
<link rel="stylesheet" href="style.css">`}</code>
              </pre>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Propriedades CSS */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">PROPRIEDADES VISUAIS DO CSS</span>
            <span className="block text-sm text-muted-foreground">Enriquecendo a experiência na web</span>
          </h2>
        </div>

        <div className="space-y-6">
          {/* Card Cores */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground">Cores</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                    Em CSS, as cores são usadas para definir a aparência de elementos como textos, fundos, bordas e sombras. Elas podem ser aplicadas usando nomes de cores, valores HEX, RGB, RGBA, HSL e HSLA. Os formatos mais utilizados são HEX e RGB, enquanto RGBA e HSLA permitem adicionar transparência.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 items-center">
                  <span className="text-xs font-semibold text-foreground mr-2">Formato:</span>
                  {(["hex", "rgb", "rgba", "hsl"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setColorType(type)}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${colorType === type
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      {type.toUpperCase()}
                    </button>
                  ))}
                </div>
                {colorType === "rgba" && (
                  <div className="mt-4 bg-muted/50 p-3 rounded-xl border border-border">
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-muted-foreground">Opacidade (Alfa)</span>
                      <span className="font-mono text-primary">{colorAlpha.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={colorAlpha}
                      onChange={(e) => setColorAlpha(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                )}
              </div>
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-muted/30 border border-border rounded-xl p-6 min-h-[160px]">
                <div className="text-center space-y-4 w-full">
                  <div
                    className="text-4xl font-display font-extrabold transition-all duration-300"
                    style={getColorStyle()}
                  >
                    WEBExplica
                  </div>
                  <div className="bg-card px-3 py-2 rounded-lg border border-border font-mono text-xs text-foreground/90 text-center select-all inline-block shadow-sm">
                    {`color: ${getColorCode()};`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Fontes */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground">Fontes</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                    Em CSS, fontes são usadas para definir a aparência do texto, como tipo de letra, tamanho, espessura e estilo. É possível escolher fontes instaladas no sistema ou importar fontes externas. As principais configurações envolvem família da fonte, tamanho, negrito, itálico e alinhamento, ajudando a melhorar a leitura e o visual da página.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-foreground">Família:</span>
                      <div className="flex gap-1.5 bg-muted p-1 rounded-lg w-fit">
                        {(["sans-serif", "serif", "monospace"] as const).map((fam) => (
                          <button
                            key={fam}
                            onClick={() => setFontFamily(fam)}
                            className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${fontFamily === fam
                              ? "bg-card text-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                              }`}
                          >
                            {fam === "sans-serif" ? "Sans" : fam === "serif" ? "Serif" : "Mono"}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-foreground">Estilos:</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setFontWeight(!fontWeight)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${fontWeight
                            ? "bg-primary/10 border-primary/30 text-primary animate-pulse"
                            : "bg-muted border-transparent text-muted-foreground"
                            }`}
                        >
                          Negrito
                        </button>
                        <button
                          onClick={() => setFontStyle(!fontStyle)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${fontStyle
                            ? "bg-primary/10 border-primary/30 text-primary"
                            : "bg-muted border-transparent text-muted-foreground"
                            }`}
                        >
                          Itálico
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-muted-foreground">Tamanho</span>
                        <span className="font-mono text-primary">{fontSize}px</span>
                      </div>
                      <input
                        type="range"
                        min="12"
                        max="32"
                        value={fontSize}
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-foreground block mb-1.5">Alinhamento:</span>
                      <div className="flex gap-1.5 bg-muted p-1 rounded-lg w-fit">
                        {(["left", "center", "right"] as const).map((align) => (
                          <button
                            key={align}
                            onClick={() => setTextAlign(align)}
                            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${textAlign === align
                              ? "bg-card text-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                              }`}
                          >
                            {align === "left" ? "Esquerda" : align === "center" ? "Centro" : "Direita"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-muted/30 border border-border rounded-xl p-6 min-h-[180px]">
                <div className="w-full h-full flex flex-col justify-between space-y-4">
                  <div className="border border-dashed border-border/80 p-3 rounded-lg bg-card/45 min-h-[80px] flex items-center justify-center">
                    <p style={getFontStyles()} className="text-foreground transition-all duration-200 w-full">
                      Exemplo de Texto do CSS
                    </p>
                  </div>
                  <div className="bg-card px-3 py-2 rounded-lg border border-border font-mono text-[10px] sm:text-xs text-foreground/90 overflow-x-auto shadow-sm">
                    {`font-family: ${fontFamily === 'sans-serif' ? 'sans-serif' : fontFamily === 'serif' ? 'serif' : 'monospace'};
font-size: ${fontSize}px;
font-weight: ${fontWeight ? "bold" : "normal"};
font-style: ${fontStyle ? "italic" : "normal"};
text-align: ${textAlign};`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Bordas */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground">Bordas</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                    Em CSS, bordas são usadas para contornar elementos da página, destacando áreas e organizando o layout. Elas podem ter diferentes espessuras, estilos e cores, além de permitir bordas arredondadas para criar um visual mais moderno. As bordas podem ser aplicadas em todos os lados ou apenas em lados específicos de um elemento.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-muted-foreground">Espessura</span>
                      <span className="font-mono text-primary">{borderWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="8"
                      value={borderWidth}
                      onChange={(e) => setBorderWidth(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-muted-foreground">Arredondamento (Radius)</span>
                      <span className="font-mono text-primary">{borderRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="32"
                      value={borderRadius}
                      onChange={(e) => setBorderRadius(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-foreground block mb-1.5">Estilo:</span>
                    <div className="flex flex-wrap gap-1 bg-muted p-1 rounded-lg w-fit">
                      {(["solid", "dashed", "dotted", "double"] as const).map((style) => (
                        <button
                          key={style}
                          onClick={() => setBorderStyle(style)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${borderStyle === style
                            ? "bg-card text-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-foreground block mb-1.5">Cor:</span>
                    <div className="flex gap-2">
                      {["#818cf8", "#f87171", "#34d399", "#fbbf24"].map((color) => (
                        <button
                          key={color}
                          onClick={() => setBorderColor(color)}
                          className="w-6 h-6 rounded-full border border-border shadow-sm flex items-center justify-center transition-all hover:scale-110"
                          style={{ backgroundColor: color }}
                        >
                          {borderColor === color && (
                            <span className="w-1.5 h-1.5 bg-background rounded-full" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-muted/30 border border-border rounded-xl p-6 min-h-[180px]">
                <div className="w-full h-full flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-center py-4">
                    <div
                      style={getBorderStyles()}
                      className="w-24 h-24 bg-card shadow-sm transition-all duration-200"
                    />
                  </div>
                  <div className="bg-card px-3 py-2 rounded-lg border border-border font-mono text-xs text-foreground/90 overflow-x-auto shadow-sm">
                    {`border-width: ${borderWidth}px;
border-style: ${borderStyle};
border-radius: ${borderRadius}px;
border-color: ${borderColor};`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Espaçamento */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground">Espaçamento</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                    Em CSS, o espaçamento é usado para controlar a distância entre elementos e o conteúdo dentro deles. Os principais tipos são o espaçamento interno, que afasta o conteúdo das bordas do elemento, e o espaçamento externo, que define a distância entre um elemento e os outros ao redor. Isso ajuda na organização, alinhamento e melhor visualização da página.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-amber-500 font-bold">Padding (Interno)</span>
                      <span className="font-mono text-amber-500">{padding}px</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="40"
                      value={padding}
                      onChange={(e) => setPadding(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-blue-500 font-bold">Margin (Externo)</span>
                      <span className="font-mono text-blue-500">{margin}px</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="40"
                      value={margin}
                      onChange={(e) => setMargin(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-muted/30 border border-border rounded-xl p-6 min-h-[220px]">
                <div className="w-full h-full flex flex-col justify-between space-y-4">

                  <div className="border border-dashed border-border rounded-xl p-4 bg-blue-500/10 flex items-center justify-center relative overflow-hidden transition-all duration-200" style={{ padding: `${margin}px` }}>
                    <div className="absolute left-1.5 top-1.5 text-[8px] font-mono text-blue-500 font-bold select-none">MARGIN</div>
                    <div className="w-full bg-amber-500/20 border border-amber-500/30 rounded-lg flex items-center justify-center relative transition-all duration-200" style={{ padding: `${padding}px` }}>
                      <div className="absolute left-1.5 top-1.5 text-[8px] font-mono text-amber-500 font-bold select-none">PADDING</div>
                      <div className="bg-card border border-border px-3 py-1.5 rounded text-[10px] font-mono font-bold text-foreground shadow-sm">
                        CONTEÚDO
                      </div>
                    </div>
                  </div>
                  <div className="bg-card px-3 py-2 rounded-lg border border-border font-mono text-xs text-foreground/90 overflow-x-auto shadow-sm">
                    {`padding: ${padding}px;
margin: ${margin}px;`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Background */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground">Background</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                    Em CSS, background é usado para definir o fundo de um elemento. Ele pode receber cores, imagens, gradientes e efeitos visuais para melhorar a aparência da página. Também é possível controlar o posicionamento, repetição e tamanho do fundo, permitindo criar layouts mais personalizados e atrativos.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 items-center">
                  <span className="text-xs font-semibold text-foreground mr-2">Efeito:</span>
                  {(["solid", "gradient", "glass"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setBgType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${bgType === type
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      {type === "solid" ? "Cor Sólida" : type === "gradient" ? "Gradiente" : "Efeito Vidro"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-muted/30 border border-border rounded-xl p-6 min-h-[180px]">
                <div className="w-full h-full flex flex-col justify-between space-y-4">
                  <div
                    style={getBgStyles()}
                    className="w-full h-24 rounded-lg flex items-center justify-center transition-all duration-300 border border-border/20 shadow-md"
                  >
                    <span className="text-white font-display font-semibold text-sm drop-shadow-sm">Fundo Customizado</span>
                  </div>
                  <div className="bg-card px-3 py-2 rounded-lg border border-border font-mono text-[10px] sm:text-xs text-foreground/90 overflow-x-auto shadow-sm">
                    {bgType === "solid" && `background-color: #1E1B4B;`}
                    {bgType === "gradient" && `background-image: linear-gradient(135deg, #312E81 0%, #1E1B4B 100%);`}
                    {bgType === "glass" && `background-color: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.1);`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Simulador */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="border-t border-border pt-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">PASSO A PASSO REAL: A TRANSFORMAÇÃO</span>
            <span className="block text-sm text-muted-foreground">Veja a evolução do código</span>
          </h2>
        </div>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
          Acompanhe na prática como o CSS atua sobre a estrutura da página. Use os botões abaixo para evoluir uma página simples e sem estilos até uma interface totalmente moderna e premium, vendo o código implementado.
        </p>

        <div className="flex flex-wrap gap-2 mb-8 bg-muted/60 p-1.5 rounded-xl border border-border w-fit">
          {[
            { label: "0. HTML Puro", icon: FileCode },
            { label: "1. Site Moderno", icon: Monitor },
            { label: "2. Tema Dark", icon: Moon },
            { label: "3. Página Estilizada", icon: Sparkles }
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <button
                key={idx}
                onClick={() => setSimStep(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${simStep === idx
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center justify-between">
              <span>VISUALIZAÇÃO DA PÁGINA</span>
              <span className="font-mono px-2 py-0.5 bg-muted rounded border border-border text-[10px]">
                {simStep === 0 && "HTML Cru"}
                {simStep === 1 && "Site Moderno"}
                {simStep === 2 && "Tema Dark"}
                {simStep === 3 && "Página Estilizada"}
              </span>
            </div>

            <div className="border border-border rounded-2xl flex-1 flex flex-col overflow-hidden bg-card shadow-lg min-h-[380px] transition-all duration-300">
              <div className="bg-muted px-4 py-3 border-b border-border flex items-center gap-2 select-none">
                <div className="w-3 h-3 rounded-full bg-red-400/80 shrink-0" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80 shrink-0" />
                <div className="w-3 h-3 rounded-full bg-green-400/80 shrink-0" />
                <div className="bg-card text-muted-foreground/80 font-mono text-[10px] px-3 py-1 rounded border border-border flex-1 text-center truncate ml-2">
                  meusite.com.br
                </div>
              </div>

              <div
                className="flex-1 p-6 flex flex-col justify-between transition-all duration-300"
                style={
                  simStep === 0 ? {
                    backgroundColor: "#ffffff",
                    color: "#000000",
                    fontFamily: "Times New Roman, serif",
                    padding: "6px"
                  } : simStep === 1 ? {
                    backgroundColor: "#F8F9FA",
                    color: "#1A1A1A",
                    fontFamily: "sans-serif",
                    padding: "24px"
                  } : simStep === 2 ? {
                    backgroundColor: "#09090F",
                    color: "#F0F0F8",
                    fontFamily: "sans-serif",
                    padding: "24px"
                  } : {
                    background: "radial-gradient(circle at center, #1E1B4B 0%, #09090F 100%)",
                    color: "#F0F0F8",
                    fontFamily: "sans-serif",
                    padding: "24px"
                  }
                }
              >
                <div className="space-y-4">
                  <h2
                    style={
                      simStep === 0 ? {
                        fontSize: "28px",
                        fontWeight: "bold",
                        margin: "12px 0"
                      } : simStep === 1 ? {
                        fontSize: "22px",
                        fontWeight: "800",
                        color: "#111111",
                        marginBottom: "8px"
                      } : simStep === 2 ? {
                        fontSize: "22px",
                        fontWeight: "800",
                        color: "#FFFFFF",
                        marginBottom: "8px"
                      } : {
                        fontSize: "24px",
                        fontWeight: "900",
                        backgroundImage: "linear-gradient(90deg, #818CF8 0%, #C084FC 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        marginBottom: "8px"
                      }
                    }
                  >
                    Olá, Mundo!
                  </h2>

                  <p
                    style={
                      simStep === 0 ? {
                        fontSize: "16px",
                        margin: "12px 0"
                      } : simStep === 1 ? {
                        fontSize: "14px",
                        lineHeight: "1.6",
                        color: "#4B5563",
                        margin: "0 0 16px 0"
                      } : simStep === 2 ? {
                        fontSize: "14px",
                        lineHeight: "1.6",
                        color: "#A0A0B5",
                        margin: "0 0 16px 0"
                      } : {
                        fontSize: "14px",
                        lineHeight: "1.6",
                        color: "#D1D1E0",
                        margin: "0 0 16px 0"
                      }
                    }
                  >
                    Este é um exemplo de página simples estruturada em HTML. Ao aplicar diferentes regras de CSS passo a passo, mudamos fontes, cores de fundo, espaçamentos e introduzimos temas e estilizações visuais ricas.
                  </p>

                  <div className="pt-2">
                    <a
                      href="#ver-mais"
                      onClick={(e) => e.preventDefault()}
                      style={
                        simStep === 0 ? {
                          color: "blue",
                          textDecoration: "underline"
                        } : simStep === 1 ? {
                          color: "#6366F1",
                          textDecoration: "none",
                          fontWeight: "600",
                          fontSize: "13px"
                        } : simStep === 2 ? {
                          color: "#818CF8",
                          textDecoration: "none",
                          fontWeight: "600",
                          fontSize: "13px"
                        } : {
                          color: "#A5B4FC",
                          textDecoration: "none",
                          fontWeight: "700",
                          fontSize: "13px",
                          borderBottom: "1px dashed rgba(165, 180, 252, 0.4)",
                          paddingBottom: "2px"
                        }
                      }
                    >
                      Ler documentação técnica →
                    </a>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-dashed border-border/20">
                  <button
                    style={
                      simStep === 0 ? {
                        padding: "2px 6px",
                        border: "2px solid #ddd",
                        backgroundColor: "#f0f0f0",
                        color: "#000"
                      } : simStep === 1 ? {
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "#EEF0FF",
                        color: "#6366F1",
                        fontWeight: "600",
                        fontSize: "14px",
                        border: "none",
                        borderRadius: "0px"
                      } : simStep === 2 ? {
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "#6366F1",
                        color: "#FFFFFF",
                        fontWeight: "600",
                        fontSize: "14px",
                        border: "none",
                        borderRadius: "0px"
                      } : {
                        width: "100%",
                        padding: "12px",
                        background: "linear-gradient(135deg, #6366F1 0%, #818CF8 100%)",
                        color: "#FFFFFF",
                        fontWeight: "700",
                        fontSize: "14px",
                        border: "none",
                        borderRadius: "9999px",
                        boxShadow: "0 4px 14px rgba(99, 102, 241, 0.3)",
                        cursor: "pointer"
                      }
                    }
                  >
                    Confirmar Inscrição
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center justify-between">
              <span>CÓDIGO CSS CORRESPONDENTE</span>
              <button
                onClick={() => navigator.clipboard.writeText(simCssCodes[simStep]).catch(() => {})}
                className="flex items-center gap-1 hover:text-foreground transition-colors font-mono text-[10px] bg-muted px-2 py-0.5 rounded border border-border cursor-pointer"
              >
                <Copy size={10} /> Copiar
              </button>
            </div>

            <div className="border border-border rounded-2xl bg-zinc-950 text-zinc-300 p-4 font-mono text-xs flex-1 flex flex-col justify-between overflow-x-auto min-h-[380px] shadow-lg">
              <pre className="flex-1 whitespace-pre leading-relaxed select-all">
                <code>{simCssCodes[simStep]}</code>
              </pre>
              <div className="border-t border-zinc-800 pt-3 mt-4 text-[11px] text-zinc-500 leading-normal flex items-start gap-2">
                <AlertCircle size={14} className="shrink-0 text-primary mt-0.5" />
                <span>
                  {simStep === 0 && "Nenhum estilo foi carregado. A estrutura HTML pura herda a fonte e formatação nativa do navegador."}
                  {simStep === 1 && "O layout agora tem fontes geométricas limpas, margens resetadas e espaçamento (padding) correto para conforto visual."}
                  {simStep === 2 && "Cores escuras no background e tons claros no texto aplicam o Tema Dark, mantendo o mesmo esqueleto do HTML."}
                  {simStep === 3 && "Efeitos como gradientes de cores no título, cantos arredondados (border-radius), sombras e desfoque transformam o site por completo."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 4. Layout e Organização (Flexbox & Grid) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border-t border-border pt-16 mb-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">LAYOUT E ORGANIZAÇÃO: FLEXBOX & GRID</span>
            <span className="block text-sm text-muted-foreground">Enriquecendo a experiência na web</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            O posicionamento dos elementos é essencial para o design web. Entenda o funcionamento do <strong>Flexbox</strong> (ideal para alinhar itens em uma única direção) e do <strong>Grid CSS</strong> (perfeito para layouts em duas dimensões: linhas e colunas).
          </p>
        </div>

        {/* Seletor de Modelo de Layout */}
        <div className="flex gap-2 mb-8 bg-muted/60 p-1.5 rounded-xl w-fit border border-border">
          <button
            onClick={() => setLayoutModel("flexbox")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${layoutModel === "flexbox" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            Flexbox
          </button>
          <button
            onClick={() => setLayoutModel("grid")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${layoutModel === "grid" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            Grid CSS
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Painel de Controles */}
          <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h3 className="font-display text-lg font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
                <Sliders size={18} className="text-primary" />
                Configurações de Alinhamento
              </h3>

              {layoutModel === "flexbox" ? (
                // Controles de Flexbox
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground block">flex-direction</label>
                    <div className="flex gap-2">
                      {(["row", "column"] as const).map((dir) => (
                        <button
                          key={dir}
                          onClick={() => setFlexDirection(dir)}
                          className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono font-bold border transition-all ${flexDirection === dir ? "bg-primary/10 border-primary text-primary" : "bg-muted border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                          {dir}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground block">justify-content</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                      {(["flex-start", "center", "flex-end", "space-between", "space-around"] as const).map((just) => (
                        <button
                          key={just}
                          onClick={() => setJustifyContent(just)}
                          className={`py-2 px-3 rounded-lg text-xs font-mono font-bold border transition-all truncate ${justifyContent === just ? "bg-primary/10 border-primary text-primary animate-pulse" : "bg-muted border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                          {just}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground block">align-items</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(["flex-start", "center", "flex-end", "stretch"] as const).map((align) => (
                        <button
                          key={align}
                          onClick={() => setAlignItems(align)}
                          className={`py-2 px-3 rounded-lg text-xs font-mono font-bold border transition-all truncate ${alignItems === align ? "bg-primary/10 border-primary text-primary" : "bg-muted border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                          {align}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-muted-foreground">gap (espaçamento)</span>
                      <span className="font-mono text-primary">{flexGap}px</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="32"
                      step="4"
                      value={flexGap}
                      onChange={(e) => setFlexGap(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>
              ) : (
                // Controles de Grid
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground block font-mono">grid-template-columns</label>
                    <div className="flex gap-2">
                      {([1, 2, 3, 4] as const).map((cols) => (
                        <button
                          key={cols}
                          onClick={() => setGridCols(cols)}
                          className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono font-bold border transition-all ${gridCols === cols ? "bg-primary/10 border-primary text-primary" : "bg-muted border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                          {cols === 1 ? "1fr" : `repeat(${cols}, 1fr)`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-muted-foreground">gap (espaçamento)</span>
                      <span className="font-mono text-primary">{gridGap}px</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="32"
                      step="4"
                      value={gridGap}
                      onChange={(e) => setGridGap(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Código CSS do Layout */}
            <div className="bg-muted p-4 rounded-xl border border-border font-mono text-[11px] text-foreground/90 overflow-x-auto">
              <div className="text-[10px] text-muted-foreground mb-1 select-none font-sans font-bold">// CÓDIGO CSS DO CONTÊINER</div>
              <pre className="leading-tight">
                <code>
                  {layoutModel === "flexbox" ? (
                    `/* Container Flexbox */
.container {
  display: flex;
  flex-direction: ${flexDirection};
  justify-content: ${justifyContent};
  align-items: ${alignItems};
  gap: ${flexGap}px;
}`
                  ) : (
                    `/* Container Grid */
.container {
  display: grid;
  grid-template-columns: ${gridCols === 1 ? "1fr" : `repeat(${gridCols}, 1fr)`};
  gap: ${gridGap}px;
}`
                  )}
                </code>
              </pre>
            </div>
          </div>

          {/* Visualizador do Layout */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center justify-between">
              <span>VISUALIZAÇÃO EM TEMPO REAL</span>
              <span className="font-mono px-2 py-0.5 bg-muted rounded border border-border text-[10px] font-bold">
                {layoutModel.toUpperCase()}
              </span>
            </div>

            <div className="border border-border rounded-2xl flex-1 bg-muted/20 p-6 flex flex-col justify-center min-h-[350px] relative overflow-hidden shadow-sm">
              <div
                className="w-full h-full min-h-[220px] bg-card border border-dashed border-border/80 rounded-xl p-4 transition-all duration-300"
                style={
                  layoutModel === "flexbox"
                    ? {
                      display: "flex",
                      flexDirection: flexDirection,
                      justifyContent: justifyContent,
                      alignItems: alignItems,
                      gap: `${flexGap}px`,
                    }
                    : {
                      display: "grid",
                      gridTemplateColumns: gridCols === 1 ? "1fr" : `repeat(${gridCols}, 1fr)`,
                      gap: `${gridGap}px`,
                    }
                }
              >
                {/* Caixas de demonstração */}
                <div className="w-16 h-16 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex flex-col items-center justify-center shrink-0 shadow-sm">
                  <span className="text-xs font-bold text-indigo-500 font-mono">Box 1</span>
                </div>
                <div className="w-20 h-20 rounded-xl bg-pink-500/10 border border-pink-500/30 flex flex-col items-center justify-center shrink-0 shadow-sm">
                  <span className="text-xs font-bold text-pink-500 font-mono">Box 2</span>
                </div>
                <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center shrink-0 shadow-sm">
                  <span className="text-xs font-bold text-emerald-500 font-mono">Box 3</span>
                </div>
                <div className="w-16 h-18 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col items-center justify-center shrink-0 shadow-sm">
                  <span className="text-xs font-bold text-amber-500 font-mono">Box 4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 5. Responsividade & Mobile First */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="border-t border-border pt-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">RESPONSIVIDADE & MOBILE FIRST</span>
            <span className="block text-sm text-muted-foreground">Enriquecendo a experiência na web</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            Em vez de construir sites separados para celular e computador, o CSS moderno permite adaptar o mesmo design de forma inteligente usando <strong>Media Queries</strong>. A prática recomendada é o <strong>Mobile First</strong>: estilizar primeiro pensando no celular e adicionar regras para telas maiores progressivamente.
          </p>
        </div>

        {/* Seletor de Dispositivo */}
        <div className="flex gap-2 mb-8 bg-muted/60 p-1.5 rounded-xl w-fit border border-border">
          <button
            onClick={() => setDeviceView("mobile")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${deviceView === "mobile" ? "bg-primary text-primary-foreground shadow-sm animate-pulse" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Smartphone size={16} />
            Celular
          </button>
          <button
            onClick={() => setDeviceView("tablet")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${deviceView === "tablet" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Tablet size={16} />
            Tablet
          </button>
          <button
            onClick={() => setDeviceView("desktop")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${deviceView === "desktop" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Laptop size={16} />
            Desktop
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Simulador Físico de Dispositivo */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center bg-muted/30 border border-border rounded-2xl p-6 min-h-[450px]">
            <div className="text-xs font-semibold text-muted-foreground mb-4 self-start flex items-center justify-between w-full font-mono">
              <span>SIMULADOR DE TELA</span>
              <span className="font-mono text-[10px] bg-muted px-2 py-0.5 rounded border border-border font-bold">
                {deviceView === "mobile" && "LARGURA: ~340px (Celular)"}
                {deviceView === "tablet" && "LARGURA: ~580px (Tablet)"}
                {deviceView === "desktop" && "LARGURA: 100% (Desktop)"}
              </span>
            </div>

            {/* O dispositivo simulado */}
            <div
              className="bg-card border-4 border-zinc-800 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 flex flex-col w-full"
              style={{
                maxWidth: deviceView === "mobile" ? "340px" : deviceView === "tablet" ? "580px" : "100%",
                height: "380px",
              }}
            >
              {/* Barra de Status superior do celular/tablet */}
              <div className="bg-zinc-800/20 px-4 py-2 border-b border-border/40 flex justify-between items-center select-none text-[9px] font-mono text-muted-foreground">
                <div className="flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  <span>webexplica.app</span>
                </div>
                <div className="flex gap-2">
                  <span>LTE</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Conteúdo Adaptativo */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {/* Menu / Header Adaptativo */}
                <div className="flex items-center justify-between border-b border-border/80 pb-3">
                  <span className="font-display font-extrabold text-sm text-foreground">Menu Principal</span>
                  {deviceView === "mobile" ? (
                    <Menu size={16} className="text-muted-foreground" />
                  ) : (
                    <div className="flex gap-3 text-[10px] font-semibold text-muted-foreground">
                      <span className="text-primary font-bold">Home</span>
                      <span>Produtos</span>
                      <span>Contato</span>
                    </div>
                  )}
                </div>

                {/* Hero / Banner principal */}
                <div className="bg-gradient-to-r from-primary/10 to-indigo-500/10 border border-primary/20 rounded-xl p-4 text-center">
                  <h4 className="font-display font-bold text-xs text-foreground mb-1">
                    {deviceView === "mobile" ? "Design Mobile" : "Design Responsivo Moderno"}
                  </h4>
                  <p className="text-[10px] text-muted-foreground leading-normal max-w-sm mx-auto">
                    Layout adaptável com CSS Grid e Flexbox que se molda a qualquer resolução de tela de forma elegante.
                  </p>
                </div>

                {/* Grid de Cartões de Produto */}
                <div
                  className="grid gap-3 transition-all duration-300"
                  style={{
                    gridTemplateColumns: deviceView === "mobile" ? "1fr" : deviceView === "tablet" ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
                  }}
                >
                  <div className="border border-border rounded-xl p-3 bg-muted/40 space-y-2 flex flex-col justify-between">
                    <div className="h-16 rounded-lg bg-zinc-800/10 border border-border flex items-center justify-center">
                      <Palette size={20} className="text-primary/70" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold text-foreground">Produto 1</div>
                      <div className="text-[8px] text-muted-foreground leading-snug">Design premium e acabamento refinado.</div>
                    </div>
                  </div>
                  <div className="border border-border rounded-xl p-3 bg-muted/40 space-y-2 flex flex-col justify-between">
                    <div className="h-16 rounded-lg bg-zinc-800/10 border border-border flex items-center justify-center">
                      <Layout size={20} className="text-emerald-500/70" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold text-foreground">Produto 2</div>
                      <div className="text-[8px] text-muted-foreground leading-snug">Otimizado para máxima eficiência diária.</div>
                    </div>
                  </div>
                  {(deviceView === "tablet" || deviceView === "desktop") && (
                    <div className="border border-border rounded-xl p-3 bg-muted/40 space-y-2 flex flex-col justify-between">
                      <div className="h-16 rounded-lg bg-zinc-800/10 border border-border flex items-center justify-center">
                        <Sparkles size={20} className="text-pink-500/70" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-[10px] font-bold text-foreground">Produto 3</div>
                        <div className="text-[8px] text-muted-foreground leading-snug">Efeitos visuais suaves com CSS moderno.</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Painel de Código das Media Queries */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-card border border-border rounded-2xl p-6 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
                <Code size={18} className="text-primary" />
                Media Queries Aplicadas
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mt-3 font-medium">
                Clique nos botões de dispositivos acima para observar a largura se alterando e qual regra do CSS é acionada pelo navegador.
              </p>
            </div>

            <div className="bg-zinc-950 text-zinc-300 p-4 rounded-xl font-mono text-[11px] overflow-x-auto flex-1 flex flex-col justify-between border border-border">
              <div>
                <span className="text-[10px] text-zinc-500 select-none block mb-2 font-bold">// CÓDIGO CSS DO DISPOSITIVO ATUAL</span>
                <pre className="leading-relaxed">
                  <code>
                    {deviceView === "mobile" && (
                      `/* Estilos Base (Mobile First) */
.container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.menu-desktop {
  display: none;
}
.menu-mobile {
  display: block;
}`
                    )}
                    {deviceView === "tablet" && (
                      `/* Tablet e Telas Médias (min-width: 640px) */
@media (min-width: 640px) {
  .container {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .menu-desktop {
    display: flex;
  }
  .menu-mobile {
    display: none;
  }
}`
                    )}
                    {deviceView === "desktop" && (
                      `/* Desktop e Telas Grandes (min-width: 1024px) */
@media (min-width: 1024px) {
  .container {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    max-width: 1000px;
  }
  .menu-desktop {
    display: flex;
  }
  .menu-mobile {
    display: none;
  }
}`
                    )}
                  </code>
                </pre>
              </div>

              <div className="border-t border-zinc-800 pt-3 mt-4 text-[10px] text-zinc-500 leading-normal flex items-start gap-2">
                <AlertCircle size={12} className="shrink-0 text-primary mt-0.5" />
                <span>
                  {deviceView === "mobile" && "Mobile First: os estilos básicos se aplicam a celulares. Nenhuma media query é necessária aqui, mantendo o código mais limpo e rápido para dispositivos móveis."}
                  {deviceView === "tablet" && "Telas médias acionam a media query @media (min-width: 640px). O grid passa a exibir 2 colunas e o menu desktop é exibido."}
                  {deviceView === "desktop" && "Telas grandes acionam @media (min-width: 1024px). O grid se reorganiza em 3 colunas e um limite máximo de largura (max-width) é aplicado ao contêiner."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── LINGUAGENS ────────────────────────────────────────────────────────────────

function LinguagensPage() {
  // Laboratório de JS
  const [jsLab, setJsLab] = useState<"calculadora" | "boas-vindas" | "cores">("calculadora")

  // Calculadora
  const [calcA, setCalcA] = useState<string>("")
  const [calcB, setCalcB] = useState<string>("")
  const [calcOp, setCalcOp] = useState<"+" | "-" | "*" | "/">("+")
  const [calcResult, setCalcResult] = useState<string | null>(null)

  const runCalc = () => {
    const a = parseFloat(calcA)
    const b = parseFloat(calcB)
    if (isNaN(a) || isNaN(b)) {
      setCalcResult("⚠️ Insira números válidos")
      return
    }
    let result = 0
    switch (calcOp) {
      case "+": result = a + b; break
      case "-": result = a - b; break
      case "*": result = a * b; break
      case "/": result = b === 0 ? NaN : a / b; break
    }
    setCalcResult(isNaN(result) ? "⚠️ Não é possível dividir por zero" : String(result))
  }

  // Boas-vindas
  const [userName, setUserName] = useState<string>("")
  const [greeting, setGreeting] = useState<string | null>(null)

  const showGreeting = () => {
    if (userName.trim() === "") {
      setGreeting("⚠️ Digite seu nome primeiro!")
      return
    }
    const hour = new Date().getHours()
    const period = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite"
    setGreeting(`${period}, ${userName}! 👋 Bem-vindo(a) ao WEB Explica.`)
  }

  // Alterador de cor
  const [panelColor, setPanelColor] = useState<string>("#1e1b4b")
  const colorOptions = [
    { hex: "#1e1b4b", label: "Índigo Escuro" },
    { hex: "#064e3b", label: "Esmeralda" },
    { hex: "#7f1d1d", label: "Vermelho Escuro" },
    { hex: "#78350f", label: "Âmbar" },
    { hex: "#312e81", label: "Violeta" },
    { hex: "#0c4a6e", label: "Azul Profundo" },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Cabeçalho */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mt-4 mb-6 leading-tight tracking-tight">
          <span className="text-primary">Linguagens</span>
        </h1>
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-colors shadow-sm">
          <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-6 bg-primary rounded-full inline-block" />
            Introdução ao JavaScript
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium">
            JavaScript é a linguagem que traz vida às páginas web. Enquanto o HTML estrutura e o CSS estiliza, o JavaScript adiciona <strong>interatividade e lógica</strong>. Com ele, é possível reagir a cliques, validar formulários, alterar elementos da página em tempo real e muito mais.
          </p>
        </div>
      </motion.div>

      {/* Conceitos Fundamentais */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">CONCEITOS FUNDAMENTAIS</span>
            <span className="block text-sm text-muted-foreground">A base do JavaScript</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Variáveis */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded-lg border border-yellow-500/20 font-bold">var / let / const</span>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">Variáveis</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium mb-3">
              Variáveis armazenam dados para uso posterior. Use <code className="text-primary font-mono text-xs">let</code> para valores que mudam e <code className="text-primary font-mono text-xs">const</code> para constantes.
            </p>
            <div className="bg-muted p-3 rounded-xl font-mono text-[11px] text-foreground/90 border border-border">
              <code>{`let nome = "Maria";
const idade = 25;
let ativo = true;`}</code>
            </div>
          </div>

          {/* Funções */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-1 bg-blue-500/10 text-blue-500 rounded-lg border border-blue-500/20 font-bold">function</span>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">Funções</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium mb-3">
              Funções são blocos de código reutilizáveis. Você as define uma vez e pode chamá-las quantas vezes precisar.
            </p>
            <div className="bg-muted p-3 rounded-xl font-mono text-[11px] text-foreground/90 border border-border">
              <code>{`function somar(a, b) {
  return a + b;
}
somar(5, 3); // 8`}</code>
            </div>
          </div>

          {/* Eventos */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg border border-emerald-500/20 font-bold">onclick</span>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">Eventos</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium mb-3">
              Eventos permitem que o JavaScript reaja a ações do usuário, como cliques, digitação ou movimentos do mouse.
            </p>
            <div className="bg-muted p-3 rounded-xl font-mono text-[11px] text-foreground/90 border border-border">
              <code>{`<button onclick="mudarCor()">
  Clique aqui
</button>`}</code>
            </div>
          </div>

          {/* Alert */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-1 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 font-bold">alert()</span>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">Alert</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium mb-3">
              Exibe uma caixa de diálogo simples com uma mensagem para o usuário. Muito usada para depuração e avisos rápidos.
            </p>
            <div className="bg-muted p-3 rounded-xl font-mono text-[11px] text-foreground/90 border border-border">
              <code>{`alert("Olá, mundo!");`}</code>
            </div>
          </div>

          {/* Prompt */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-1 bg-purple-500/10 text-purple-500 rounded-lg border border-purple-500/20 font-bold">prompt()</span>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">Prompt</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium mb-3">
              Abre uma caixa de diálogo que captura texto digitado pelo usuário. O valor inserido pode ser armazenado em uma variável.
            </p>
            <div className="bg-muted p-3 rounded-xl font-mono text-[11px] text-foreground/90 border border-border">
              <code>{`let nome = prompt("Qual seu nome?");
alert("Olá, " + nome);`}</code>
            </div>
          </div>

          {/* DOM */}
          <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-1 bg-cyan-500/10 text-cyan-500 rounded-lg border border-cyan-500/20 font-bold">DOM</span>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">Manipulação do DOM</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium mb-3">
              O DOM é a representação da página no navegador. Com JS, você pode alterar textos, cores, estilos e estrutura dos elementos em tempo real.
            </p>
            <div className="bg-muted p-3 rounded-xl font-mono text-[11px] text-foreground/90 border border-border">
              <code>{`document.getElementById("titulo")
  .style.color = "red";`}</code>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Laboratório JavaScript Prático */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border-t border-border pt-16"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-8">
            <span className="text-indigo-700 font-bold">LABORATÓRIO JAVASCRIPT PRÁTICO</span>
            <span className="block text-sm text-muted-foreground">Experimente o código em tempo real</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl font-medium">
            Coloque seus conhecimentos em prática! Selecione um dos laboratórios abaixo para interagir com código JavaScript real e ver os resultados instantaneamente.
          </p>
        </div>

        {/* Seletor de Laboratório */}
        <div className="flex flex-wrap gap-2 mb-8 bg-muted/60 p-1.5 rounded-xl w-fit border border-border">
          <button
            onClick={() => setJsLab("calculadora")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${jsLab === "calculadora" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Terminal size={14} />
            Calculadora
          </button>
          <button
            onClick={() => setJsLab("boas-vindas")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${jsLab === "boas-vindas" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Zap size={14} />
            Boas-Vindas
          </button>
          <button
            onClick={() => setJsLab("cores")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${jsLab === "cores" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Palette size={14} />
            Alterador de Cor
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Painel Interativo */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center justify-between">
              <span>RESULTADO EM TEMPO REAL</span>
              <span className="font-mono px-2 py-0.5 bg-muted rounded border border-border text-[10px] font-bold">
                {jsLab === "calculadora" && "CALCULADORA"}
                {jsLab === "boas-vindas" && "BOAS-VINDAS"}
                {jsLab === "cores" && "ALTERADOR DE COR"}
              </span>
            </div>

            <div className="border border-border rounded-2xl flex-1 bg-card p-6 flex flex-col justify-center min-h-[380px] shadow-sm">

              {/* Lab: Calculadora */}
              {jsLab === "calculadora" && (
                <div className="space-y-6">
                  <div className="text-center mb-2">
                    <h3 className="font-display text-lg font-bold text-foreground">Calculadora Simples</h3>
                    <p className="text-xs text-muted-foreground">Insira dois números, escolha a operação e veja a função JS ser executada.</p>
                  </div>

                  <div className="grid grid-cols-5 gap-3 items-end">
                    <div className="col-span-2">
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">Valor A</label>
                      <input
                        type="number"
                        value={calcA}
                        onChange={(e) => setCalcA(e.target.value)}
                        placeholder="Ex: 10"
                        className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm font-mono text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <div className="flex gap-1 bg-muted p-1 rounded-lg">
                        {(["+", "-", "*", "/"] as const).map((op) => (
                          <button
                            key={op}
                            onClick={() => setCalcOp(op)}
                            className={`w-8 h-8 rounded-md text-sm font-mono font-bold transition-all ${calcOp === op ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                          >
                            {op}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">Valor B</label>
                      <input
                        type="number"
                        value={calcB}
                        onChange={(e) => setCalcB(e.target.value)}
                        placeholder="Ex: 5"
                        className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm font-mono text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    onClick={runCalc}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm"
                  >
                    Executar Função
                  </button>

                  {calcResult !== null && (
                    <div className={`p-4 rounded-xl border text-center font-mono text-lg font-bold transition-all ${calcResult.startsWith("⚠️") ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"}`}>
                      {calcResult.startsWith("⚠️") ? calcResult : `Resultado: ${calcResult}`}
                    </div>
                  )}
                </div>
              )}

              {/* Lab: Boas-Vindas */}
              {jsLab === "boas-vindas" && (
                <div className="space-y-6">
                  <div className="text-center mb-2">
                    <h3 className="font-display text-lg font-bold text-foreground">Mensagem de Boas-Vindas</h3>
                    <p className="text-xs text-muted-foreground">Simule um prompt() que captura o nome e exibe uma saudação personalizada.</p>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">prompt("Qual é o seu nome?")</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Digite seu nome..."
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <button
                    onClick={showGreeting}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm"
                  >
                    Executar alert()
                  </button>

                  {greeting !== null && (
                    <div className="relative">
                      <div className="bg-card border-2 border-primary/30 rounded-2xl p-6 text-center shadow-lg">
                        <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-muted-foreground mb-3">
                          <AlertCircle size={12} className="text-primary" />
                          <span>webexplica.app diz:</span>
                        </div>
                        <p className="text-foreground font-semibold text-base">{greeting}</p>
                        <button
                          onClick={() => setGreeting(null)}
                          className="mt-4 px-6 py-1.5 bg-muted border border-border rounded-lg text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                        >
                          OK
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Lab: Alterador de Cor */}
              {jsLab === "cores" && (
                <div className="space-y-6">
                  <div className="text-center mb-2">
                    <h3 className="font-display text-lg font-bold text-foreground">Alterador de Cor de Fundo</h3>
                    <p className="text-xs text-muted-foreground">Clique em uma cor para alterar o fundo do painel abaixo usando manipulação do DOM.</p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    {colorOptions.map((c) => (
                      <button
                        key={c.hex}
                        onClick={() => setPanelColor(c.hex)}
                        className={`group flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all hover:scale-105 ${panelColor === c.hex ? "border-primary shadow-md bg-primary/5" : "border-border hover:border-primary/40"}`}
                      >
                        <div
                          className="w-10 h-10 rounded-lg shadow-sm border border-border/40"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="text-[9px] font-bold text-muted-foreground group-hover:text-foreground transition-colors">{c.label}</span>
                      </button>
                    ))}
                  </div>

                  <div
                    className="w-full h-32 rounded-2xl flex items-center justify-center transition-all duration-500 border border-border/20 shadow-lg"
                    style={{ backgroundColor: panelColor }}
                  >
                    <span className="text-white font-display font-bold text-sm drop-shadow-md">Painel Dinâmico</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Painel de Código JS */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center justify-between">
              <span>CÓDIGO JAVASCRIPT</span>
              <button
                onClick={() => {
                  const codes: Record<string, string> = {
                    calculadora: `function calcular(a, operador, b) {\n  switch (operador) {\n    case \"+\": return a + b;\n    case \"-\": return a - b;\n    case \"*\": return a * b;\n    case \"/\": return a / b;\n  }\n}\n\nlet resultado = calcular(${calcA || 0}, \"${calcOp}\", ${calcB || 0});\nalert(\"Resultado: \" + resultado);`,
                    "boas-vindas": `let nome = prompt(\"Qual é o seu nome?\");\n\nlet hora = new Date().getHours();\nlet periodo;\n\nif (hora < 12) {\n  periodo = \"Bom dia\";\n} else if (hora < 18) {\n  periodo = \"Boa tarde\";\n} else {\n  periodo = \"Boa noite\";\n}\n\nalert(periodo + \", \" + nome + \"!\");`,
                    cores: `function mudarCor(novaCor) {\n  let painel = document.getElementById(\"painel\");\n  painel.style.backgroundColor = novaCor;\n}\n\n// Uso:\nmudarCor(\"${panelColor}\");`
                  }
                  navigator.clipboard.writeText(codes[jsLab]).catch(() => {})
                }}
                className="flex items-center gap-1 hover:text-foreground transition-colors font-mono text-[10px] bg-muted px-2 py-0.5 rounded border border-border cursor-pointer"
              >
                <Copy size={10} /> Copiar
              </button>
            </div>

            <div className="border border-border rounded-2xl bg-zinc-950 text-zinc-300 p-4 font-mono text-[11px] flex-1 flex flex-col justify-between overflow-x-auto min-h-[380px] shadow-lg">
              <pre className="flex-1 whitespace-pre leading-relaxed select-all">
                <code>
                  {jsLab === "calculadora" && (
                    `// Calculadora Simples em JavaScript\n\nfunction calcular(a, operador, b) {\n  switch (operador) {\n    case \"+\": return a + b;\n    case \"-\": return a - b;\n    case \"*\": return a * b;\n    case \"/\": return a / b;\n  }\n}\n\n// Chamando a função:\nlet resultado = calcular(${calcA || "__"}, \"${calcOp}\", ${calcB || "__"});\nconsole.log(resultado);  ${calcResult && !calcResult.startsWith("⚠️") ? `// ${calcResult}` : ""}`
                  )}
                  {jsLab === "boas-vindas" && (
                    `// Mensagem de Boas-Vindas em JavaScript\n\n// 1. Capturando o nome do usuário\nlet nome = prompt(\"Qual é o seu nome?\");\n// Valor digitado: \"${userName || "..."}\"\n\n// 2. Descobrindo o período do dia\nlet hora = new Date().getHours();  // ${new Date().getHours()}\nlet periodo;\n\nif (hora < 12) {\n  periodo = \"Bom dia\";\n} else if (hora < 18) {\n  periodo = \"Boa tarde\";\n} else {\n  periodo = \"Boa noite\";\n}\n\n// 3. Exibindo o alert\nalert(periodo + \", \" + nome + \"!\");`
                  )}
                  {jsLab === "cores" && (
                    `// Alterador de Cor via DOM em JavaScript\n\n// 1. Selecionar o elemento pelo ID\nlet painel = document.getElementById(\"painel\");\n\n// 2. Função que altera o fundo\nfunction mudarCor(novaCor) {\n  painel.style.backgroundColor = novaCor;\n}\n\n// 3. Chamando a função com a cor atual\nmudarCor(\"${panelColor}\");\n\n// No HTML:\n// <div id=\"painel\">Conteúdo</div>\n// <button onclick=\"mudarCor('#064e3b')\">\n//   Esmeralda\n// </button>`
                  )}
                </code>
              </pre>

              <div className="border-t border-zinc-800 pt-3 mt-4 text-[10px] text-zinc-500 leading-normal flex items-start gap-2">
                <AlertCircle size={12} className="shrink-0 text-primary mt-0.5" />
                <span>
                  {jsLab === "calculadora" && "A função calcular() recebe dois números e um operador, usa switch para decidir a operação e retorna o resultado. Esse é o padrão fundamental de funções com parâmetros no JavaScript."}
                  {jsLab === "boas-vindas" && "O prompt() captura a entrada do usuário e a armazena em uma variável. A lógica condicional (if/else) decide a saudação com base na hora atual. O alert() exibe o resultado."}
                  {jsLab === "cores" && "O document.getElementById() seleciona um elemento pelo seu atributo id. Através da propriedade .style, alteramos o backgroundColor diretamente via JavaScript — isso é manipulação do DOM."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home")
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [page])

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header page={page} setPage={setPage} dark={dark} setDark={setDark} />
      <main>
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "sobre" && <SobreNosPage />}
        {page === "site" && <SitePage />}
        {page === "design" && <DesignPage />}
        {page === "linguagens" && <LinguagensPage />}
      </main>
      <Footer setPage={setPage} />
    </div>
  )
}
