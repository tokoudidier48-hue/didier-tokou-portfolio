
import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Download,
  Globe,
  GraduationCap,
  Mail,
  Menu,
  Music2,
  Smartphone,
  Terminal,
  BriefcaseBusiness,
  X,
} from 'lucide-react'

interface Project {
  number: string
  name: string
  category: string
  description: string
  details: string[]
  technologies: string[]
  color: string
  demo?: string
  github?: string
}

interface Skill {
  name: string
  icon: LucideIcon
  tools: string
}

interface Experience {
  company: string
  position: string
  period: string
  description: string
  tasks: string[]
  technologies: string[]
}

/* =========================================
   DONNÉES DES PROJETS
========================================= */

const projects: Project[] = [
  {
    number: '01',
    name: 'EduBénin',
    category: 'School Management SaaS',
    description:
      'Une plateforme SaaS de gestion scolaire conçue pour accompagner la digitalisation des établissements scolaires au Bénin.',
    details: [
      'Gestion des établissements, des utilisateurs et des rôles.',
      'Gestion des années scolaires, des classes et des élèves.',
      'Gestion des inscriptions et des informations scolaires.',
      'Architecture multi-écoles avec séparation des données.',
      'Authentification et gestion des accès selon les responsabilités.',
    ],
    technologies: [
      'Laravel',
      'Vue.js',
      'TypeScript',
      'PostgreSQL',
      'Sanctum',
      'Spatie Permission',
    ],
    color: 'from-cyan-500/20 to-blue-600/10',
    demo: 'https://edubenin-6c9qvxel0-dev-benin.vercel.app/connexion',
    github: 'https://github.com/tokoudidier48-hue/EduBenin',
  },
  {
    number: '02',
    name: 'ASIN TicketFlow',
    category: 'IT Ticket Management',
    description:
      'Une application web de gestion des demandes et incidents informatiques, permettant de centraliser le suivi des tickets.',
    details: [
      'Gestion des comptes utilisateurs.',
      'Création et suivi des demandes informatiques.',
      'Organisation des tickets et de leur traitement.',
      'Développement d’une API backend avec Laravel.',
      'Conteneurisation de l’environnement avec Docker.',
    ],
    technologies: [
      'Laravel',
      'Angular',
      'TypeScript',
      'PostgreSQL',
      'Docker',
      'Sanctum',
    ],
    color: 'from-violet-500/20 to-blue-600/10',
    demo: 'https://asin-ticketflow.vercel.app/login',
    github: 'https://github.com/tokoudidier48-hue/asin-ticketflow',
  },
  {
    number: '03',
    name: 'LoyaSmart',
    category: 'Intelligent Real Estate',
    description:
      'Une application mobile de gestion locative qui facilite la mise en relation entre propriétaires et locataires grâce à des fonctionnalités numériques et un assistant conversationnel.',
    details: [
      'Gestion des propriétaires, des locataires et des logements.',
      'Consultation et recherche de logements à louer.',
      'Authentification et gestion des utilisateurs.',
      'Intégration d’un assistant conversationnel basé sur Ollama.',
      'Notifications Firebase et envoi d’e-mails avec Brevo.',
      'Intégration de FedaPay pour les paiements.',
      'Développement du backend avec Django et Python.',
    ],
    technologies: [
      'Python',
      'Django',
      'Flutter',
      'PostgreSQL',
      'Ollama',
      'Firebase',
      'Brevo',
      'FedaPay',
    ],
    color: 'from-emerald-500/20 to-cyan-600/10',
  },
]

/* =========================================
   COMPÉTENCES
========================================= */

const skills: Skill[] = [
  {
    name: 'Backend Development',
    icon: Terminal,
    tools: 'Python · PHP · Java · Django · Laravel · API REST',
  },
  {
    name: 'Frontend Development',
    icon: Code2,
    tools: 'React · Angular · Vue.js · TypeScript · Tailwind CSS',
  },
  {
    name: 'Mobile Development',
    icon: Smartphone,
    tools: 'Flutter · Firebase',
  },
  {
    name: 'Artificial Intelligence',
    icon: BrainCircuit,
    tools: 'PyTorch · TensorFlow · NLP · LLM · FAISS',
  },
]

/* =========================================
   EXPÉRIENCES PROFESSIONNELLES
========================================= */

const experiences: Experience[] = [
  {
    company: 'PixeliumPlus',
    position: 'Stagiaire développeur backend',
    period: '2026 · 3 mois',
    description:
      'Stage de fin de formation consacré à la réalisation de LoyaSmart, une application mobile de gestion locative développée en collaboration avec un autre stagiaire.',
    tasks: [
      'Développement de la partie backend de LoyaSmart avec Python et Django.',
      'Participation à la réalisation des fonctionnalités de gestion locative.',
      'Intégration de services complémentaires : Ollama, Firebase, Brevo et FedaPay.',
      'Collaboration avec un autre développeur chargé de la partie mobile Flutter.',
    ],
    technologies: [
      'Python',
      'Django',
      'PostgreSQL',
      'Ollama',
      'Firebase',
      'Brevo',
      'FedaPay',
    ],
  },
  {
    company: 'Port Autonome de Cotonou',
    position: 'Stagiaire informatique · DSI',
    period: '2025',
    description:
      'Stage au sein de la Direction des Systèmes d’Information, avec une participation aux activités de développement logiciel et de découverte des technologies de conteneurisation.',
    tasks: [
      'Découverte et manipulation de Docker, des images et des conteneurs.',
      'Participation au développement backend du projet ParcAuto avec Laravel.',
      'Contribution à une plateforme de contrôle et de suivi des mouvements des camions quittant le Port, de leur trajet et de leur retour.',
      'Découverte de l’intégration entre un frontend React et un backend Laravel.',
    ],
    technologies: ['Laravel', 'React', 'Docker', 'Images Docker', 'Conteneurs'],
  },
  {
    company: 'Météo-Bénin',
    position: 'Stagiaire informatique · DSI',
    period: '2024',
    description:
      'Stage de découverte et de pratique au sein de la Direction des Systèmes d’Information, orienté vers les réseaux informatiques et la maintenance.',
    tasks: [
      'Sertissage et préparation des câbles réseau.',
      'Configuration des routeurs et découverte des équipements réseau.',
      'Découverte des dispositifs de sécurité réseau et des pare-feu.',
      'Participation aux activités de maintenance informatique.',
      'Découverte de l’environnement des systèmes d’information et du parc informatique.',
    ],
    technologies: [
      'Réseaux informatiques',
      'Configuration routeurs',
      'Maintenance',
      'Sécurité réseau',
    ],
  },
]

/* =========================================
   FORMATION
========================================= */

const education = [
  {
    diploma: 'Licence professionnelle',
    field: 'Génie Électrique et Informatique',
    option: 'Option Informatique et Télécommunications',
    school:
      'Institut National Supérieur de Technologie Industrielle (INSTI)',
    university:
      'Université Nationale des Sciences, Technologies, Ingénierie et Mathématiques (UNSTIM)',
    location: 'Lokossa, Bénin',
    period: '2023 – 2026',
  },
]

/* =========================================
   NAVIGATION
========================================= */

const navigation = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Formation', href: '#education' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Projets', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

/* =========================================
   INFORMATIONS DE CONTACT
========================================= */

const email = 'tokoudidier48@gmail.com'
const githubProfile = 'https://github.com/tokoudidier48-hue/'
const facebookProfile = 'https://www.facebook.com/didier.sonon.2025'
const tiktokProfile = 'https://www.tiktok.com/@benintem'
const cvPath = '/documents/CV-Didier-TOKOU.pdf'

/* =========================================
   COMPOSANT PRINCIPAL
========================================= */

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d18] text-slate-200">

      {/* =====================================
          NAVIGATION
      ===================================== */}

      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#080d18]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            onClick={closeMobileMenu}
            className="text-xl font-bold tracking-tight text-white"
          >
            Didier<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-6 text-sm text-slate-400 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg border border-cyan-400/30 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950 sm:flex"
          >
            Me contacter
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            className="text-slate-300 transition hover:text-cyan-400 xl:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="max-h-[75vh] overflow-y-auto border-t border-white/5 bg-[#080d18] px-6 py-5 xl:hidden"
          >
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="text-sm text-slate-300 transition hover:text-cyan-400"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950"
              >
                Me contacter
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>

        {/* =====================================
            SECTION ACCUEIL
        ===================================== */}

        <section
          id="home"
          className="relative flex min-h-screen items-center px-6 pb-16 pt-32"
        >
          <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Ouvert aux opportunités professionnelles
              </div>

              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                Bonjour, je suis
              </p>

              <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                Didier
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  TOKOU.
                </span>
              </h1>

              <h2 className="mb-6 text-xl font-medium text-slate-300 sm:text-2xl">
                Développeur Full-Stack
                <span className="text-cyan-400"> & </span>
                Informatique et Télécommunications
              </h2>

              <p className="mb-10 max-w-2xl text-base leading-8 text-slate-400">
                Titulaire d’une Licence professionnelle en Informatique et
                Télécommunications, je conçois et développe des applications
                web et mobiles modernes. Je m’intéresse particulièrement au
                développement backend, à l’intelligence artificielle et aux
                solutions numériques innovantes.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="flex items-center gap-3 rounded-lg bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-300"
                >
                  Découvrir mes projets
                  <ArrowRight size={18} />
                </a>

                <a
                  href={cvPath}
                  download="CV-Didier-TOKOU.pdf"
                  className="flex items-center gap-3 rounded-lg border border-cyan-400/40 px-6 py-3.5 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  Télécharger mon CV
                  <Download size={18} />
                </a>
              </div>

              <div className="mt-12 flex items-center gap-5">
                <a
                  href={githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-slate-500 transition hover:text-cyan-400"
                >
                  <Code2 size={22} />
                </a>

                <a
                  href={facebookProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-slate-500 transition hover:text-cyan-400"
                >
                  <Globe size={22} />
                </a>

                <a
                  href={tiktokProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="text-slate-500 transition hover:text-cyan-400"
                >
                  <Music2 size={22} />
                </a>

                <a
                  href={`mailto:${email}`}
                  aria-label="E-mail"
                  className="text-slate-500 transition hover:text-cyan-400"
                >
                  <Mail size={22} />
                </a>
              </div>
            </div>

            {/* CARTE DE PRÉSENTATION */}

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 blur-3xl" />

              <div className="relative rounded-2xl border border-white/10 bg-[#101827] p-6 shadow-2xl">
                <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>

                  <span className="text-xs text-slate-500">
                    developer.ts
                  </span>
                </div>

                <div className="space-y-4 font-mono text-sm leading-7">
                  <p className="text-violet-400">
                    const developer = {'{'}
                  </p>

                  <p className="pl-5 text-slate-400">
                    name: <span className="text-emerald-400">'Didier TOKOU'</span>,
                  </p>

                  <p className="pl-5 text-slate-400">
                    location: <span className="text-emerald-400">'Benin'</span>,
                  </p>

                  <p className="pl-5 text-slate-400">
                    role:{' '}
                    <span className="text-emerald-400">
                      'Full-Stack Developer'
                    </span>,
                  </p>

                  <p className="pl-5 text-slate-400">
                    education:{' '}
                    <span className="text-emerald-400">
                      'Licence professionnelle'
                    </span>,
                  </p>

                  <p className="pl-5 text-slate-400">
                    passion:{' '}
                    <span className="text-emerald-400">
                      'Technology & AI'
                    </span>,
                  </p>

                  <p className="pl-5 text-slate-400">
                    available: <span className="text-orange-300">true</span>,
                  </p>

                  <p className="text-violet-400">{'}'}</p>

                  <p className="pt-3 text-slate-500">
                    // Building digital solutions...
                  </p>

                  <p className="text-cyan-400">
                    developer.build<span className="animate-pulse">_</span>()
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <p className="text-2xl font-bold text-cyan-400">03+</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Projets présentés
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <p className="text-lg font-bold text-cyan-400">
                      Licence
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Formation professionnelle
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Découvrir la suite"
            className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-cyan-400 md:block"
          >
            <ArrowDown className="animate-bounce" />
          </a>
        </section>

        {/* =====================================
            À PROPOS
        ===================================== */}

        <section
          id="about"
          className="border-t border-white/5 px-6 py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Qui suis-je ?
            </p>

            <h2 className="mb-8 text-3xl font-bold text-white sm:text-4xl">
              À propos de moi<span className="text-cyan-400">.</span>
            </h2>

            <div className="max-w-4xl space-y-5 text-lg leading-9 text-slate-400">
              <p>
                Je suis Didier TOKOU, développeur Full-Stack titulaire d’une
                Licence professionnelle en Génie Électrique et Informatique,
                option Informatique et Télécommunications, obtenue à l’INSTI
                de l’UNSTIM à Lokossa.
              </p>

              <p>
                Mon domaine de prédilection est le développement backend.
                Je travaille notamment avec Python, Django, PHP, Laravel et
                les API REST. Je possède également des compétences en
                développement frontend et mobile avec React, Angular, Vue.js,
                TypeScript et Flutter.
              </p>

              <p>
                Je m’intéresse aussi à l’intelligence artificielle, au
                traitement du langage naturel et aux modèles de langage.
                À travers mes projets personnels et mes stages, je cherche
                à transformer des besoins concrets en solutions numériques
                utiles, maintenables et évolutives.
              </p>

              <p>
                Mon ambition est de continuer à progresser au contact
                d’équipes techniques expérimentées et de contribuer à des
                projets innovants ayant un impact réel.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================
            FORMATION
        ===================================== */}

        <section
          id="education"
          className="border-t border-white/5 bg-[#0b1220] px-6 py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Mon parcours académique
            </p>

            <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
              Formation
              <span className="text-cyan-400">.</span>
            </h2>

            <div className="max-w-4xl rounded-2xl border border-white/10 bg-[#101827] p-7 sm:p-9">
              {education.map((item) => (
                <div key={item.diploma}>
                  <div className="mb-6 flex items-start gap-4">
                    <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3">
                      <GraduationCap
                        size={30}
                        className="text-cyan-400"
                      />
                    </div>

                    <div>
                      <p className="mb-2 text-sm font-semibold text-cyan-400">
                        {item.period}
                      </p>

                      <h3 className="text-2xl font-bold text-white">
                        {item.diploma}
                      </h3>

                      <p className="mt-2 text-lg text-slate-300">
                        {item.field}
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        {item.option}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-white/10 pt-6 text-sm leading-7 text-slate-400">
                    <p>
                      <span className="font-semibold text-slate-200">
                        Établissement :
                      </span>{' '}
                      {item.school}
                    </p>

                    <p>
                      <span className="font-semibold text-slate-200">
                        Université :
                      </span>{' '}
                      {item.university}
                    </p>

                    <p>
                      <span className="font-semibold text-slate-200">
                        Localisation :
                      </span>{' '}
                      {item.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================
            COMPÉTENCES
        ===================================== */}

        <section
          id="skills"
          className="border-t border-white/5 px-6 py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Mon expertise
            </p>

            <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
              Compétences techniques
              <span className="text-cyan-400">.</span>
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {skills.map((skill) => {
                const Icon = skill.icon

                return (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-white/5 bg-[#101827] p-7 transition hover:-translate-y-1 hover:border-cyan-400/30"
                  >
                    <Icon
                      className="mb-6 text-cyan-400"
                      size={30}
                    />

                    <h3 className="mb-3 text-xl font-bold text-white">
                      {skill.name}
                    </h3>

                    <p className="leading-7 text-slate-400">
                      {skill.tools}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* =====================================
            EXPÉRIENCES PROFESSIONNELLES
        ===================================== */}

        <section
          id="experience"
          className="border-t border-white/5 bg-[#0b1220] px-6 py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Mon parcours professionnel
            </p>

            <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
              Expériences professionnelles
              <span className="text-cyan-400">.</span>
            </h2>

            <div className="relative max-w-5xl space-y-7">
              {experiences.map((experience) => (
                <article
                  key={experience.company}
                  className="rounded-2xl border border-white/10 bg-[#101827] p-7 transition hover:border-cyan-400/30 sm:p-9"
                >
                  <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3">
                        <BriefcaseBusiness
                          size={26}
                          className="text-cyan-400"
                        />
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                          {experience.company}
                        </h3>

                        <p className="mt-1 text-sm text-cyan-400">
                          {experience.position}
                        </p>
                      </div>
                    </div>

                    <span className="w-fit rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">
                      {experience.period}
                    </span>
                  </div>

                  <p className="mb-6 leading-8 text-slate-400">
                    {experience.description}
                  </p>

                  <h4 className="mb-4 font-semibold text-white">
                    Missions et réalisations
                  </h4>

                  <ul className="mb-7 space-y-3">
                    {experience.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-3 text-sm leading-7 text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {task}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================
            PROJETS
        ===================================== */}

        <section
          id="projects"
          className="border-t border-white/5 px-6 py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Ce que je construis
            </p>

            <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
              Projets sélectionnés
              <span className="text-cyan-400">.</span>
            </h2>

            <div className="grid gap-6 lg:grid-cols-3">
              {projects.map((project) => {
                const isExpanded = expandedProject === project.number

                return (
                  <article
                    key={project.number}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101827] transition hover:-translate-y-2 hover:border-cyan-400/30"
                  >
                    <div
                      className={`flex h-44 items-center justify-center bg-gradient-to-br ${project.color}`}
                    >
                      <Code2
                        size={55}
                        className="text-white/60 transition group-hover:scale-110 group-hover:text-cyan-300"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-7">
                      <p className="mb-3 text-xs font-semibold tracking-widest text-cyan-400">
                        PROJECT {project.number}
                      </p>

                      <p className="mb-2 text-xs text-slate-500">
                        {project.category}
                      </p>

                      <h3 className="mb-4 text-2xl font-bold text-white">
                        {project.name}
                      </h3>

                      <p className="mb-6 leading-7 text-slate-400">
                        {project.description}
                      </p>

                      <div className="mb-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedProject(isExpanded ? null : project.number)
                        }
                        className="mb-6 flex items-center gap-2 text-left text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                      >
                        {isExpanded ? 'Masquer les détails' : 'Découvrir les fonctionnalités'}
                        <ArrowDown
                          size={16}
                          className={`transition ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                          <h4 className="mb-4 text-sm font-semibold text-white">
                            Fonctionnalités et contributions
                          </h4>

                          <ul className="space-y-3">
                            {project.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2 text-sm leading-6 text-slate-400"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-auto flex flex-wrap gap-3 border-t border-white/10 pt-5">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                          >
                            Voir le projet
                            <ArrowUpRight size={16} />
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-400"
                          >
                            <Code2 size={16} />
                            Code source
                          </a>
                        )}

                        {!project.demo && !project.github && (
                          <span className="text-sm text-slate-500">
                            Projet réalisé en environnement local
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* =====================================
            CONTACT
        ===================================== */}

        <section
          id="contact"
          className="border-t border-white/5 bg-[#0b1220] px-6 py-28"
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Travaillons ensemble
            </p>

            <h2 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
              Un projet en tête ?
            </h2>

            <p className="mx-auto mb-10 max-w-2xl leading-8 text-slate-400">
              Je suis ouvert aux opportunités professionnelles, aux
              collaborations et aux nouveaux défis technologiques.
              N’hésitez pas à me contacter pour échanger sur vos projets.
            </p>

            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 rounded-lg bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <Mail size={19} />
              {email}
            </a>
          </div>
        </section>
      </main>

      {/* =====================================
          PIED DE PAGE
      ===================================== */}

      <footer className="border-t border-white/5 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Didier TOKOU. Tous droits réservés.
          </p>

          <p>
            Conçu avec React & TypeScript{' '}
            <span className="text-cyan-400">♥</span>
          </p>

          <a
            href={cvPath}
            download="CV-Didier-TOKOU.pdf"
            className="inline-flex items-center gap-2 text-cyan-400 transition hover:text-cyan-300"
          >
            <Download size={16} />
            Télécharger mon CV
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
