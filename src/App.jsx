import React, { useState, useEffect, useRef } from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  Award, 
  Globe, 
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Linkedin,
  Download,
  ShoppingBag,
  BarChart3,
  Send,
  GraduationCap 
} from 'lucide-react';
import AnimatedShaderBackground from './components/AnimatedShaderBackground';

// --- Data & Translations ---
const DATA = {
  ru: {
    nav: {
      profile: 'Профиль',
      experience: 'Опыт',
      growth: 'Рост',
      skills: 'Навыки',
      contact: 'Контакты',
      download: 'Скачать CV',
      contactBtn: 'Связаться'
    },
    hero: {
      relocation: 'Готова к релокации',
      role: 'Операционный директор | Коммерческий директор | Руководитель розничной сети',
      quote: '«Превращаю хаос в структуру, а пассивный персонал — в эффективную команду продаж.»',
      profileLabel: 'Профессиональный профиль'
    },
    stats: {
      revenue: { val: '+112%', label: 'Рост выручки', sub: 'LFL год к году. Внедрение новых стандартов.' },
      shops: { val: '32', label: 'Торговые точки', sub: 'Лично открыла в Молдове. 97% эффективности.' },
      turnover: { val: '+57%', label: 'Рост оборота', sub: 'Февраль 2025 к 2024. Системное масштабирование.' },
      team: { val: '100+', label: 'Команда', sub: 'Управление штатом, включая бэк-офис и СБ.' }
    },
    profile: {
      title: 'Профиль',
      subtitle: 'Не «кабинетный» директор. Погружаюсь в процессы в полях, строю системный бизнес.',
      text1: 'Управленец-практик с опытом масштабирования розничных сетей с нуля до 30+ объектов. Специализируюсь на построении системного бизнеса: от регламентов и 1С до стратегии закупок и визуального мерчандайзинга.',
      text2: 'Мой подход — «Системность через людей». Я верю, что бизнес делают люди. Мой стиль управления сочетает жесткую системность в процессах и высокий уровень эмпатии к команде.',
      text3: 'Активно интегрирую современные технологии (AI, Digital, автоматизация) в классический ритейл.',
      education: { 
        title: 'Образование & Сертификаты', 
        degree: 'Магистр: Финансы и Страхование',
        note: 'Обучение полностью на английском языке',
        certs: ['Лицензия таможенного брокера (Квалификация)', 'SMM & Digital Marketing', 'Стратегическое планирование']
      },
      languages: { title: 'Языки', items: [['Русский / Румынский', 'Native'], ['Английский', 'B2 (Work proficiency)'], ['Немецкий', 'A2']] }
    },
    experience: {
      title: 'Опыт работы',
      subtitle: 'Путь трансформации бизнеса и достижения результатов',
      job1: {
        company: 'Cruzeiro SRL',
        role: 'Операционный директор сети',
        period: '2024 — Наст. время',
        location: 'Молдова',
        desc: 'Пришла в компанию с целью кратного роста продаж и систематизации процессов. Выявила проблемы низкой узнаваемости и отсутствия единых стандартов.',
        achievements: [
          'Рост оборота: Март 2025 к 2024 — рост +112% (до 6.5 млн). Результат последовательной работы при полном доверии собственника к стратегии.',
          'Управление продуктом: Личные закупки (Стамбул), Customized Assortment.',
          'Внедрила единый стандарт визуального мерчандайзинга.',
          'Обучила персонал технике SPIN, повысив средний чек на 16%.'
        ]
      },
      job2: {
        company: 'Blago Group SRL',
        role: 'Региональный Директор сети',
        period: '2015 — 2024',
        location: 'Киев — Молдова',
        desc: 'Управление сетью из 36 бизнес-единиц. Прямое подчинение собственнику. Полный цикл startup магазинов.',
        achievements: [
          'Построила сеть с нуля до 32 отделений в Молдове.',
          'Антикризисное управление (Киев): Перезагрузка проблемного филиала.',
          'Организовала скрытый наем и ротацию персонала без остановки процессов.',
          'Свела потери ТМЦ к статистическому минимуму.',
          'ВЭД и Логистика: Отрегулировала «от А до Я» цепочку оформления экспорта сырья и готовой продукции.'
        ]
      }
    },
    growth: {
      title: 'Динамика роста',
      subtitle: 'Показатели эффективности внедренных изменений (2024 vs 2025)',
      desc: 'Демонстрация роста показателей за счет внедрения стандартов продаж и качественного наполнения магазина (ассортимент, востребованный конкретной локацией).',
      feb: 'Февраль',
      mar: 'Март'
    },
    skills: {
      title: 'Навыки & Компетенции',
      subtitle: 'Комплексный набор инструментов современного руководителя',
      cat1: 'Управление & Стратегия',
      cat2: 'Продукт & Продажи',
      cat3: 'Hard Skills & Digital',
      list1: ['Стратегическое планирование', 'Бюджетирование', 'SOP & KPI', 'Кризис-менеджмент', 'Построение команд'],
      list2: ['Category Management', 'Ценообразование', 'Visual Merchandising', 'SPIN Продажи', 'Cross-sell / Up-sell'],
      list3: ['AI & Automation', '1С: Предприятие', 'UNA', 'UDS / CRM', 'Digital Marketing', 'Нейросети']
    },
    contact: {
      title: 'Готовы обсудить сотрудничество?',
      subtitle: 'Открыта к предложениям в Кишиневе и релокации. Ищу компанию, где ценят проактивность и амбициозные цели.',
      phone: 'Телефон',
      email: 'Email',
      telegram: 'Telegram',
      footer: 'Разработано с акцентом на стиль и эффективность.'
    }
  },
  ro: {
    nav: {
      profile: 'Profil',
      experience: 'Experiență',
      growth: 'Creștere',
      skills: 'Abilități',
      contact: 'Contact',
      download: 'Descarcă CV',
      contactBtn: 'Contactează-mă'
    },
    hero: {
      relocation: 'Disponibilă pentru relocare',
      role: 'Director Operațional | Director Comercial | Director Retail',
      quote: '«Transform haosul în structură, iar personalul pasiv — într-o echipă eficientă de vânzări.»',
      profileLabel: 'Profil Profesional'
    },
    stats: {
      revenue: { val: '+112%', label: 'Creștere Venituri', sub: 'LFL an la an. Implementare standarde noi.' },
      shops: { val: '32', label: 'Puncte Comerciale', sub: 'Deschise personal în Moldova. 97% eficiență.' },
      turnover: { val: '+57%', label: 'Creștere Cifră de Afaceri', sub: 'Februarie 2025 vs 2024. Scalare sistemică.' },
      team: { val: '100+', label: 'Echipa', sub: 'Gestionare personal, inclusiv back-office și securitate.' }
    },
    profile: {
      title: 'Profil',
      subtitle: 'Nu sunt un director „de birou". Mă implic în procese pe teren, construiesc afaceri sistemice.',
      text1: 'Manager practician cu experiență în scalarea rețelelor de retail de la zero la 30+ unități. Mă specializez în construirea afacerilor sistemice: de la regulamente și 1C până la strategia de achiziții și visual merchandising.',
      text2: 'Abordarea mea — «Sistem prin oameni». Cred că afacerile sunt făcute de oameni. Stilul meu combină rigoarea în procese cu un nivel înalt de empatie față de echipă.',
      text3: 'Integrez activ tehnologii moderne (AI, Digital, automatizare) în retailul clasic.',
      education: { 
        title: 'Educație & Certificate', 
        degree: 'Master: Finanțe și Asigurări',
        note: 'Studii efectuate integral în limba engleză',
        certs: ['Licență de Broker Vamal (Calificare)', 'SMM & Digital Marketing', 'Planificare Strategică']
      },
      languages: { title: 'Limbi', items: [['Rusă / Română', 'Native'], ['Engleză', 'B2 (Work proficiency)'], ['Germană', 'A2']] }
    },
    experience: {
      title: 'Experiență',
      subtitle: 'Parcursul transformării afacerii și rezultatele obținute',
      job1: {
        company: 'Cruzeiro SRL',
        role: 'Director Operațional al Rețelei',
        period: '2024 — Prezent',
        location: 'Moldova',
        desc: 'Am venit în companie cu scopul de a crește vânzările și a sistematiza procesele. Am identificat probleme de vizibilitate scăzută și lipsa standardelor unice.',
        achievements: [
          'Creștere cifră de afaceri: Martie 2025 vs 2024 — +112% (până la 6.5 mln). Rezultat al muncii consecvente și al încrederii depline a proprietarului.',
          'Management produs: Achiziții personale (Istanbul), Customized Assortment.',
          'Implementare standard unic de visual merchandising.',
          'Instruire personal tehnică SPIN, creștere bon mediu cu 16%.'
        ]
      },
      job2: {
        company: 'Blago Group SRL',
        role: 'Director Regional al Rețelei',
        period: '2015 — 2024',
        location: 'Kiev — Moldova',
        desc: 'Gestionarea unei rețele de 36 unități de business. Subordonare directă proprietarului. Ciclu complet startup magazine.',
        achievements: [
          'Am construit rețeaua de la zero la 32 filiale în Moldova.',
          'Management anticriză (Kiev): Restartarea completă a unei filiale problematice.',
          'Organizare recrutare ascunsă și rotație personal fără oprirea proceselor.',
          'Minimizarea pierderilor de inventar la nivel statistic.',
          'Comerț Exterior: Am reglat ciclul complet (de la A la Z) de procesare a exportului de materii prime și produse finite.'
        ]
      }
    },
    growth: {
      title: 'Dinamica Creșterii',
      subtitle: 'Indicatori de performanță ai schimbărilor implementate (2024 vs 2025)',
      desc: 'Demonstrarea creșterii exponențiale datorită implementării standardelor de vânzări și optimizării stocurilor (sortiment adaptat cererii locale).',
      feb: 'Februarie',
      mar: 'Martie'
    },
    skills: {
      title: 'Abilități & Competențe',
      subtitle: 'Set complex de instrumente al unui lider modern',
      cat1: 'Management & Strategie',
      cat2: 'Produs & Vânzări',
      cat3: 'Hard Skills & Digital',
      list1: ['Planificare Strategică', 'Bugetare', 'SOP & KPI', 'Crisis Management', 'Team Building'],
      list2: ['Category Management', 'Pricing', 'Visual Merchandising', 'Vânzări SPIN', 'Cross-sell / Up-sell'],
      list3: ['AI & Automation', '1C: Enterprise', 'UNA', 'UDS / CRM', 'Digital Marketing', 'Rețele Neuronale']
    },
    contact: {
      title: 'Discutăm o colaborare?',
      subtitle: 'Deschisă pentru propuneri în Chișinău și relocare. Caut o companie care apreciază proactivitatea și obiectivele ambițioase.',
      phone: 'Telefon',
      email: 'Email',
      telegram: 'Telegram',
      footer: 'Dezvoltat cu accent pe stil și eficiență.'
    }
  },
  en: {
    nav: {
      profile: 'Profile',
      experience: 'Experience',
      growth: 'Growth',
      skills: 'Skills',
      contact: 'Contact',
      download: 'Download CV',
      contactBtn: 'Contact Me'
    },
    hero: {
      relocation: 'Open to Relocation',
      role: 'Chief Operating Officer (COO) | Commercial Director | Head of Retail',
      quote: '«Transforming chaos into structure, and passive staff into an effective sales team.»',
      profileLabel: 'Professional Profile'
    },
    stats: {
      revenue: { val: '+112%', label: 'Revenue Growth', sub: 'LFL YoY. Implementation of new standards.' },
      shops: { val: '32', label: 'Retail Stores', sub: 'Personally opened in Moldova. 97% efficiency.' },
      turnover: { val: '+57%', label: 'Turnover Growth', sub: 'Feb 2025 vs 2024. Systemic scaling.' },
      team: { val: '100+', label: 'Team Size', sub: 'Managing staff including back-office and security.' }
    },
    profile: {
      title: 'Profile',
      subtitle: 'Not a "desk" director. Diving into field processes, building systemic business.',
      text1: 'Practitioner manager with experience scaling retail networks from zero to 30+ units. Specializing in building systemic business: from regulations and 1C to purchasing strategy and visual merchandising.',
      text2: 'My approach is "System through people". I believe that business is done by people. My management style combines strict system in processes and high level of empathy for the team.',
      text3: 'Actively integrating modern technologies (AI, Digital, automation) into classic retail.',
      education: { 
        title: 'Education & Certifications', 
        degree: 'Master\'s Degree: Finance & Insurance',
        note: 'Studies conducted strictly in English',
        certs: ['Licensed Customs Broker (Qualified)', 'SMM & Digital Marketing', 'Strategic Planning']
      },
      languages: { title: 'Languages', items: [['Russian / Romanian', 'Native'], ['English', 'B2 (Work proficiency)'], ['German', 'A2']] }
    },
    experience: {
      title: 'Work Experience',
      subtitle: 'The path of business transformation and achieving results',
      job1: {
        company: 'Cruzeiro SRL',
        role: 'Network Operations Director',
        period: '2024 — Present',
        location: 'Moldova',
        desc: 'Joined to drive sales growth and systematize processes. Identified low visibility issues and lack of unified standards.',
        achievements: [
          'Turnover growth: March 2025 vs 2024 — +112% (up to 6.5M). Achieved through consistent effort and the owner\'s full trust in the strategy.',
          'Product Management: Personal purchasing (Istanbul), Customized Assortment.',
          'Implemented unified visual merchandising standard.',
          'Trained staff in SPIN technique, increasing avg check by 16%.'
        ]
      },
      job2: {
        company: 'Blago Group SRL',
        role: 'Regional Network Director',
        period: '2015 — 2024',
        location: 'Kyiv — Moldova',
        desc: 'Managing a network of 36 business units. Direct reporting to owner. Full cycle startup of stores.',
        achievements: [
          'Built network from zero to 32 branches in Moldova.',
          'Crisis management (Kyiv): Rebooted problematic branch.',
          'Organized hidden hiring and staff rotation without stopping processes.',
          'Minimized inventory losses to statistical minimum.',
          'Export Management: Regulated the end-to-end (A to Z) export processing chain for raw materials and finished products.'
        ]
      }
    },
    growth: {
      title: 'Growth Dynamics',
      subtitle: 'Performance indicators of implemented changes (2024 vs 2025)',
      desc: 'Exponential growth driven by sales standards implementation and inventory optimization (assortment adapted to local demand).',
      feb: 'February',
      mar: 'March'
    },
    skills: {
      title: 'Skills & Competencies',
      subtitle: 'Comprehensive toolkit of a modern leader',
      cat1: 'Management & Strategy',
      cat2: 'Product & Sales',
      cat3: 'Hard Skills & Digital',
      list1: ['Strategic Planning', 'Budgeting', 'SOP & KPI', 'Crisis Management', 'Team Building'],
      list2: ['Category Management', 'Pricing', 'Visual Merchandising', 'SPIN Sales', 'Cross-sell / Up-sell'],
      list3: ['AI & Automation', '1C: Enterprise', 'UNA', 'UDS / CRM', 'Digital Marketing', 'Neural Networks']
    },
    contact: {
      title: 'Ready to discuss cooperation?',
      subtitle: 'Open to proposals in Chisinau and relocation. Looking for a company that values proactivity and ambitious goals.',
      phone: 'Phone',
      email: 'Email',
      telegram: 'Telegram',
      footer: 'Developed with a focus on style and efficiency.'
    }
  }
};

// --- Custom Hook for Scroll Animations ---
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return [ref, isVisible];
};

// --- Components ---
const SectionTitle = ({ children, subtitle }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  return (
    <div ref={ref} className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
        {children}
      </h2>
      <div className="h-1 w-24 bg-amber-500 mb-4"></div>
      {subtitle && <p className="text-gray-400 font-light text-lg max-w-2xl">{subtitle}</p>}
    </div>
  );
};

const StatCard = ({ number, label, subtext, icon: Icon }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2 });
  return (
    <div 
      ref={ref} 
      className={`relative group bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:border-amber-500/50 transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="absolute -top-4 -right-4 bg-amber-500/20 p-3 rounded-full group-hover:bg-amber-500 transition-colors duration-300">
        <Icon className="w-6 h-6 text-amber-500 group-hover:text-black" />
      </div>
      <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2 font-sans tracking-tight">{number}</h3>
      <p className="text-amber-500 font-medium mb-2 uppercase tracking-wider text-sm">{label}</p>
      <p className="text-gray-400 text-sm leading-relaxed">{subtext}</p>
    </div>
  );
};

const ExperienceCard = ({ role, company, period, description, achievements, align = 'left', location }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  
  return (
    <div ref={ref} className={`relative pl-8 md:pl-0 border-l-2 md:border-l-0 border-amber-500/30 md:border-transparent py-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="hidden md:block absolute left-1/2 top-10 w-4 h-4 rounded-full bg-amber-500 -translate-x-1/2 shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
      
      <div className={`md:flex justify-between items-start gap-12 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
        
        <div className={`hidden md:block w-1/2 ${align === 'right' ? 'text-left' : 'text-right'}`}>
          <h3 className="text-2xl font-bold text-white font-serif">{company}</h3>
          <p className="text-amber-500 font-mono mt-1">{period}</p>
          <div className={`mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300`}>
             <MapPin size={14} /> {location}
          </div>
        </div>

        <div className="md:w-1/2">
          <div className="md:hidden mb-4">
             <h3 className="text-xl font-bold text-white font-serif">{company}</h3>
             <p className="text-amber-500 text-sm font-mono">{period}</p>
          </div>

          <h4 className="text-2xl font-bold text-gray-100 mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {role}
          </h4>
          <p className="text-gray-300 mb-6 leading-relaxed italic border-l-2 border-gray-700 pl-4">
            {description}
          </p>
          
          <div className="space-y-4">
            {achievements.map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="mt-1 min-w-[20px]">
                  <CheckCircle className="w-5 h-5 text-amber-500/60" />
                </div>
                <p className="text-gray-300 text-sm md:text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillTag = ({ label }) => (
  <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-500 transition-all cursor-default">
    {label}
  </span>
);

const GrowthBar = ({ label, percentage, value, delay }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  
  return (
    <div ref={ref} className="mb-8">
      <div className="flex justify-between text-sm mb-2 text-gray-400">
        <span className="font-medium text-white">{label}</span>
        <span className="text-amber-500">{value}</span>
      </div>
      <div className="h-4 bg-white/10 rounded-full overflow-hidden relative">
        <div 
          className={`absolute top-0 left-0 h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-[2000ms] ease-out`}
          style={{ width: isVisible ? percentage : '0%', transitionDelay: `${delay}ms` }}
        ></div>
      </div>
    </div>
  );
};

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('ru');

  const t = DATA[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setIsMenuOpen(false);
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrint = () => {
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-200 font-sans selection:bg-amber-500 selection:text-black overflow-x-hidden print:bg-white print:text-black">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Manrope:wght@200;300;400;500;600;700;800&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Manrope', sans-serif; }
        
        @media print {
          body { -webkit-print-color-adjust: exact; }
          nav, .print-hidden { display: none !important; }
          .print-black { color: black !important; }
          .print-bg-white { background: white !important; }
          .print-border { border: 1px solid #ddd !important; }
          a { text-decoration: none !important; color: black !important; }
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold tracking-tighter text-white">
            YS<span className="text-amber-500">.</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase text-gray-400">
            {[
              { id: 'profile', label: t.nav.profile },
              { id: 'experience', label: t.nav.experience },
              { id: 'growth', label: t.nav.growth },
              { id: 'skills', label: t.nav.skills },
              { id: 'contact', label: t.nav.contact }
            ].map((item) => (
              <button 
                key={item.id} 
                onClick={() => scrollTo(item.id)}
                className="hover:text-amber-500 transition-colors"
              >
                {item.label}
              </button>
            ))}

            {/* Language Switcher */}
            <div className="flex items-center gap-2 border-l border-white/20 pl-6">
              <button 
                onClick={() => setLang('ru')} 
                className={`transition-colors ${lang === 'ru' ? 'text-amber-500 font-bold' : 'hover:text-white'}`}
              >
                RU
              </button>
              <span>/</span>
              <button 
                onClick={() => setLang('ro')} 
                className={`transition-colors ${lang === 'ro' ? 'text-amber-500 font-bold' : 'hover:text-white'}`}
              >
                RO
              </button>
              <span>/</span>
              <button 
                onClick={() => setLang('en')} 
                className={`transition-colors ${lang === 'en' ? 'text-amber-500 font-bold' : 'hover:text-white'}`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm font-bold uppercase">
              <button onClick={() => setLang('ru')} className={lang === 'ru' ? 'text-amber-500' : 'text-gray-400'}>RU</button>
              <span className="text-gray-600">/</span>
              <button onClick={() => setLang('ro')} className={lang === 'ro' ? 'text-amber-500' : 'text-gray-400'}>RO</button>
              <span className="text-gray-600">/</span>
              <button onClick={() => setLang('en')} className={lang === 'en' ? 'text-amber-500' : 'text-gray-400'}>EN</button>
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 text-xl font-serif">
          {[
            { id: 'profile', label: t.nav.profile },
            { id: 'experience', label: t.nav.experience },
            { id: 'growth', label: t.nav.growth },
            { id: 'skills', label: t.nav.skills },
            { id: 'contact', label: t.nav.contact }
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => scrollTo(item.id)}
              className="text-white hover:text-amber-500"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden print-bg-white">
        {/* Animated Shader Background - Hidden on Print */}
        <div className="print-hidden">
          <AnimatedShaderBackground />
        </div>
        
        {/* Abstract Background - Hidden on Print */}
        <div className="print-hidden absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[100px] animate-pulse z-0"></div>
        <div className="print-hidden absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] z-0"></div>

        <div className="container mx-auto px-6 relative z-10 text-center md:text-left md:flex items-center justify-between">
          <div className="md:w-3/5 space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-1 border border-amber-500/30 rounded-full bg-amber-500/5 text-amber-500 text-sm tracking-widest uppercase mb-4 print:border-black print:text-black">
              {t.hero.relocation}
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[0.9] print-black">
              {lang === 'ru' ? 'Яна' : 'Yana'} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600 print-black">
                {lang === 'ru' ? 'Скриплюк' : 'Scripliuc'}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 font-light max-w-xl print-black">
              {t.hero.role}
            </p>
            
            <p className="text-lg text-gray-500 italic border-l-2 border-amber-500 pl-4 py-1 max-w-lg print-black">
              {t.hero.quote}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 print-hidden">
              <button onClick={() => scrollTo('contact')} className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-sm font-medium transition-all shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2">
                {t.nav.contactBtn} <ArrowRight size={18} />
              </button>
              <button onClick={handlePrint} className="px-8 py-4 bg-transparent border border-white/20 hover:border-white text-white rounded-sm font-medium transition-all flex items-center justify-center gap-2">
                <Download size={18} /> {t.nav.download}
              </button>
            </div>
          </div>

          <div className="hidden md:block md:w-2/5 relative print-hidden group">
            <div className="w-full aspect-[3/4] rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm relative overflow-hidden flex items-center justify-center transition-all duration-500 group-hover:scale-[1.02] group-hover:border-amber-500/50">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-luminosity grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                style={{ backgroundImage: "url('https://i.postimg.cc/wjCsphgV/960b96db660024766844344fcea3de77-079432a5-7908-4bf0-9dd6-0c3fc8fec8a4.png')" }}
              ></div>
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-40"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-20 bg-[#0F0F0F] relative print-bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              number={t.stats.revenue.val}
              label={t.stats.revenue.label}
              subtext={t.stats.revenue.sub}
              icon={TrendingUp}
            />
            <StatCard 
              number={t.stats.shops.val}
              label={t.stats.shops.label}
              subtext={t.stats.shops.sub}
              icon={MapPin}
            />
            <StatCard 
              number={t.stats.turnover.val}
              label={t.stats.turnover.label}
              subtext={t.stats.turnover.sub}
              icon={Award}
            />
            <StatCard 
              number={t.stats.team.val}
              label={t.stats.team.label}
              subtext={t.stats.team.sub}
              icon={Users}
            />
          </div>
        </div>
      </section>

      {/* Profile / Summary */}
      <section id="profile" className="py-24 relative overflow-hidden print-bg-white print-black">
        <div className="container mx-auto px-6 md:flex gap-16 items-start">
          <div className="md:w-1/3 mb-12 md:mb-0">
             <SectionTitle subtitle={t.profile.subtitle}>
               {t.profile.title}
             </SectionTitle>
          </div>
          <div className="md:w-2/3 space-y-8 text-lg text-gray-300 font-light leading-relaxed print-black">
            <p>{t.profile.text1}</p>
            <p>{t.profile.text2}</p>
            <p>{t.profile.text3}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pt-10 border-t border-white/10 print-border">
              {/* Education Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                   <GraduationCap className="text-amber-500" size={20} />
                   <h4 className="text-white font-serif text-xl print-black">{t.profile.education.title}</h4>
                </div>
                
                <div className="bg-white/5 p-4 rounded-lg border border-white/5 print-border">
                   <p className="text-white font-medium print-black">{t.profile.education.degree}</p>
                   <p className="text-amber-500/80 text-sm mt-1 mb-3 font-medium">{t.profile.education.note}</p>
                   
                   <div className="space-y-2">
                      {t.profile.education.certs.map((cert, i) => (
                        <div key={i} className="flex gap-2 items-start text-sm text-gray-400 print-black">
                          <span className="text-amber-500 mt-1">•</span>
                          <span>{cert}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* Languages Column */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                   <Globe className="text-amber-500" size={20} />
                   <h4 className="text-white font-serif text-xl print-black">{t.profile.languages.title}</h4>
                </div>
                <div className="space-y-2 text-sm text-gray-400 print-black bg-white/5 p-4 rounded-lg border border-white/5 print-border">
                  {t.profile.languages.items.map(([langName, lvl]) => (
                    <div key={langName} className="flex justify-between items-center border-b border-white/5 last:border-0 pb-2 last:pb-0">
                      <span>{langName}</span> <span className="text-amber-500 font-medium">{lvl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-24 bg-[#0F0F0F] print-bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle={t.experience.subtitle}>
            {t.experience.title}
          </SectionTitle>
          
          <div className="relative mt-20 md:mt-32 space-y-20">
            {/* Center Line for Desktop - Hidden Print */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 print-hidden"></div>

            <ExperienceCard 
              company={t.experience.job1.company}
              role={t.experience.job1.role}
              period={t.experience.job1.period}
              location={t.experience.job1.location}
              align="left"
              description={t.experience.job1.desc}
              achievements={t.experience.job1.achievements}
            />

            <ExperienceCard 
              company={t.experience.job2.company}
              role={t.experience.job2.role}
              period={t.experience.job2.period}
              location={t.experience.job2.location}
              align="right"
              description={t.experience.job2.desc}
              achievements={t.experience.job2.achievements}
            />
          </div>
        </div>
      </section>

      {/* NEW: Growth Charts Section */}
      <section id="growth" className="py-24 bg-[#0A0A0A] print-bg-white">
        <div className="container mx-auto px-6 md:flex gap-16 items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
             <SectionTitle subtitle={t.growth.subtitle}>
               {t.growth.title}
             </SectionTitle>
             <p className="text-gray-400 text-lg mb-8 print-black">
               {t.growth.desc}
             </p>
             <div className="inline-flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 px-6 py-4 rounded-lg">
                <BarChart3 className="text-amber-500" />
                <span className="text-amber-500 font-bold font-sans">112% YOY Growth</span>
             </div>
          </div>
          <div className="md:w-1/2 bg-white/5 p-8 rounded-2xl border border-white/10 print-border">
            <h3 className="text-xl font-bold text-white mb-8 print-black font-serif">Revenue Growth (LFL)</h3>
            
            <GrowthBar 
              label={`${t.growth.feb} 2024 vs 2025`} 
              percentage="57%" 
              value="+57%" 
              delay={0}
            />
            
            <GrowthBar 
              label={`${t.growth.mar} 2024 vs 2025`} 
              percentage="100%" 
              value="+112%" 
              delay={500}
            />

            <GrowthBar 
               label="Avg. Check Growth (SPIN)" 
               percentage="30%" 
               value="+16%" 
               delay={1000}
            />
            
            <div className="mt-8 flex justify-between text-xs text-gray-500 border-t border-white/10 pt-4">
              <span>2024 (Base)</span>
              <span>2025 (Target Exceeded)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Competencies */}
      <section id="skills" className="py-24 relative print-bg-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 print-hidden"></div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle subtitle={t.skills.subtitle}>
            {t.skills.title}
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            
            <div className="bg-white/5 p-8 rounded-sm border border-white/5 hover:bg-white/10 transition-colors print-border">
              <Briefcase className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4 print-black">{t.skills.cat1}</h3>
              <div className="flex flex-wrap gap-2">
                {t.skills.list1.map(s => <SkillTag key={s} label={s} />)}
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-sm border border-white/5 hover:bg-white/10 transition-colors print-border">
              <ShoppingBag className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4 print-black">{t.skills.cat2}</h3>
              <div className="flex flex-wrap gap-2">
                {t.skills.list2.map(s => <SkillTag key={s} label={s} />)}
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-sm border border-white/5 hover:bg-white/10 transition-colors print-border">
              <Globe className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4 print-black">{t.skills.cat3}</h3>
              <div className="flex flex-wrap gap-2">
                {t.skills.list3.map(s => <SkillTag key={s} label={s} />)}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <section id="contact" className="py-20 bg-gradient-to-b from-[#0F0F0F] to-black border-t border-white/10 print-bg-white print-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">{t.contact.title}</h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
            <a href="tel:+37360104200" className="group flex items-center justify-center gap-4 bg-white/5 px-8 py-6 rounded-xl hover:bg-amber-600 transition-all duration-300">
              <Phone className="text-amber-500 group-hover:text-white transition-colors" />
              <div className="text-left">
                <p className="text-xs text-gray-400 group-hover:text-white/80 uppercase">{t.contact.phone}</p>
                <p className="text-lg text-white font-bold">+373 601 04 200</p>
              </div>
            </a>

            <a href="mailto:scripliuciana@gmail.com" className="group flex items-center justify-center gap-4 bg-white/5 px-8 py-6 rounded-xl hover:bg-amber-600 transition-all duration-300">
              <Mail className="text-amber-500 group-hover:text-white transition-colors" />
              <div className="text-left">
                <p className="text-xs text-gray-400 group-hover:text-white/80 uppercase">{t.contact.email}</p>
                <p className="text-lg text-white font-bold">scripliuciana@gmail.com</p>
              </div>
            </a>
            
            <a href="https://t.me/yana_brill" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-4 bg-white/5 px-8 py-6 rounded-xl hover:bg-[#2AABEE] transition-all duration-300">
              <Send className="text-amber-500 group-hover:text-white transition-colors" />
              <div className="text-left">
                <p className="text-xs text-gray-400 group-hover:text-white/80 uppercase">{t.contact.telegram}</p>
                <p className="text-lg text-white font-bold">@yana_brill</p>
              </div>
            </a>
          </div>

          <footer className="text-gray-600 text-sm">
            <p>&copy; 2025 Yana Skripliuk. All rights reserved.</p>
            <p className="mt-2 text-xs">{t.contact.footer}</p>
          </footer>
        </div>
      </section>
    </div>
  );
}

