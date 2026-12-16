// Sticky nav — only toggle on pages with a hero section
const nav = document.getElementById('nav');
const hasHero = document.querySelector('.hero');
if (hasHero) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  });
}

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('nav__links--open');
  navToggle.classList.toggle('nav__toggle--active');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('nav__links--open');
    navToggle.classList.remove('nav__toggle--active');
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Intersection Observer for fade-up animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-up--visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Donut chart
const donutCanvas = document.getElementById('donutChart');
if (donutCanvas) {
  const labels = ['Líder','Jumbo','Santa Isabel','Montecarlo','Ekono','Monserrat','Unimarc','Carrefour','Economax','Puerto Cristo'];
  const data = [40, 12, 7, 6, 6, 4, 3, 2, 2, 2];
  const colors = [
    'rgba(26,58,122,1)',
    'rgba(26,58,122,0.75)',
    'rgba(26,58,122,0.6)',
    '#3dbf8a',
    'rgba(26,58,122,0.5)',
    'rgba(26,58,122,0.4)',
    'rgba(26,58,122,0.35)',
    'rgba(26,58,122,0.3)',
    'rgba(26,58,122,0.25)',
    'rgba(26,58,122,0.2)'
  ];

  // Build legend
  const legendEl = document.getElementById('donutLegend');
  labels.forEach((name, i) => {
    const isHighlight = name === 'Montecarlo';
    const item = document.createElement('div');
    item.className = 'ranking__legend-item' + (isHighlight ? ' ranking__legend-item--highlight' : '');
    item.innerHTML = '<span class="ranking__legend-dot" style="background:' + colors[i] + '"></span>' +
      '<span class="ranking__legend-name">' + name + '</span>' +
      '<span class="ranking__legend-pct">' + data[i] + '%</span>';
    legendEl.appendChild(item);
  });

  // Init chart on scroll
  const donutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        new Chart(donutCanvas, {
          type: 'doughnut',
          data: {
            labels: labels,
            datasets: [{
              data: data,
              backgroundColor: colors,
              borderWidth: 2,
              borderColor: '#ffffff',
              hoverOffset: 8
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '62%',
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#1a3a7a',
                titleFont: { family: 'Inter', weight: '600' },
                bodyFont: { family: 'Inter' },
                padding: 10,
                cornerRadius: 6,
                callbacks: {
                  label: function(ctx) {
                    return ' ' + ctx.label + ': ' + ctx.parsed + '%';
                  }
                }
              }
            },
            animation: {
              animateRotate: true,
              duration: 1200,
              easing: 'easeOutQuart'
            }
          }
        });
        donutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  donutObserver.observe(donutCanvas);
}

// ===== i18n SYSTEM =====
const i18n = {
  es: {
    // Nav
    'nav.portfolio': 'Portafolio',
    'nav.companies': 'Empresas',
    'nav.opportunities': 'Locales y Terrenos',
    'nav.work': 'Trabaja con Nosotros',
    'nav.about': 'Nosotros',
    'nav.contact': 'Contacto',
    // Oportunidades
    'oport.hero_label': 'Locales y Terrenos',
    'oport.hero_title': 'Locales y Terrenos',
    'oport.hero_subtitle': 'Locales comerciales disponibles para arriendo y banco de terrenos',
    'oport.tab_locales': 'Locales Disponibles',
    'oport.tab_terrenos': 'Banco de Terrenos',
    'oport.locales_heading': 'Locales Disponibles',
    'oport.terrenos_heading': 'Banco de Terrenos',
    'oport.photo_soon': 'Foto próximamente',
    'oport.local_name': 'Local Disponible',
    'oport.terreno_name': 'Terreno Disponible',
    'oport.addr_soon': 'Dirección próximamente',
    'oport.loc_soon': 'Ubicación próximamente',
    'oport.consultar': 'Consultar',
    'oport.form_title': 'Consulta de Oportunidad',
    'oport.form_subtitle': 'Completa el formulario y te contactaremos a la brevedad.',
    'oport.ph_name': 'Nombre completo',
    'oport.ph_email': 'Email',
    'oport.ph_phone': 'Teléfono',
    'oport.ph_interest': 'Local/terreno de interés',
    'oport.ph_message': 'Mensaje',
    'oport.form_send': 'Enviar consulta',
    // Hero
    'hero.subtitle': 'Grupo Valcan',
    'hero.title': 'MÁS DE 60 AÑOS CREANDO VALOR',
    'hero.sub': 'Inversiones en Chile y Estados Unidos',
    'hero.btn': 'Conoce nuestros rubros',
    // Rubros
    'rubros.label': 'Nuestros Rubros',
    'rubros.title': 'Diversificación Estratégica',
    'rubros.re': 'Explotación Inmobiliaria',
    'rubros.re_d': 'Administración y arriendo de activos comerciales y residenciales, con una gestión orientada a la rentabilidad de largo plazo.',
    'rubros.dev': 'Proyectos Inmobiliarios',
    'rubros.dev_d': 'Desarrollo integral de proyectos residenciales, comerciales y de usos mixtos, desde la concepción hasta la entrega.',
    'rubros.agr': 'Agricultura',
    'rubros.agr_d': 'Explotación forestal y agrícola y producción de lácteos, con un manejo sustentable de nuestros predios.',
    'rubros.ene': 'Energía',
    'rubros.ene_d': 'Financiamiento y desarrollo de proyectos de energías renovables no convencionales, aportando a una matriz más limpia.',
    'rubros.pe': 'Private Equity',
    'rubros.pe_d': 'Fondos de inversión privada para financiar y acompañar el crecimiento de proyectos innovadores.',
    'rubros.fin': 'Inversiones Financieras',
    'rubros.fin_d': 'Gestión de portafolio y participación en instrumentos financieros de renta fija y variable.',
    // Portafolio
    'port.label': 'Portafolio',
    'port.title': 'Proyectos Destacados',
    'port.subtitle': 'Seis décadas construyendo un portafolio diversificado en Chile y Estados Unidos',
    'port.cat_cc': 'Centro Comercial',
    'port.cat_ret': 'RETAIL',
    'port.cat_res': 'RESIDENCIAL',
    'port.cat_hot': 'HOTELERÍA',
    'port.cat_agr': 'AGRÍCOLA',
    'port.cat_ene': 'ENERGÍA',
    'port.cat_inv': 'Inversiones',
    'port.cat_pe': 'PRIVATE EQUITY',
    'port.cat_parking': 'PARKING',
    'port.cat_may': 'MAYORISTAS',
    'port.cat_gas': 'GASTRONOMÍA',
    'port.energia': 'Energía Renovable',
    'port.tab_destacados': 'Destacados',
    'port.tab_retail': 'Retail',
    'port.tab_residencial': 'Residencial',
    'port.tab_hoteleria': 'Hotelería',
    'port.tab_agricola': 'Agrícola',
    'port.tab_energia': 'Energía',
    'port.tab_pe': 'Private Equity',
    'port.tab_parking': 'Parking',
    'port.tab_mayoristas': 'Mayoristas',
    'port.tab_gastronomia': 'Gastronomía',
    'port.badge_dev': 'EN DESARROLLO',
    'port.stat1': 'M² GLA RETAIL',
    'port.stat1_m': 'M² GLA RETAIL',
    'port.stat2': 'UNIDADES RESIDENCIALES',
    'port.stat2_m': 'UNIDADES RESID.',
    'port.stat3': 'EMPRESAS EN PORTAFOLIO',
    'port.stat3_m': 'EMPRESAS',
    'port.stat4': 'AÑOS DE EXPERIENCIA',
    'port.stat4_m': 'AÑOS',
    'port.stat1_parking': 'ESTACIONAMIENTOS',
    'port.stat2_parking': 'UBICACIONES',
    'port.stat3_parking': 'M² CONSTRUIDOS',
    'port.stat4_parking': 'AÑOS DE OPERACIÓN',
    // Quiénes Somos
    'about.label': 'Nuestra Historia',
    'about.title': 'Quiénes Somos',
    'about.p1': 'Los orígenes del grupo se remontan a 1965, cuando su fundador, Valentín Cantergiani, inaugura un local de alimentos bajo el nombre de «Establecimientos Montecarlo», con una superficie de 38 m² y dos trabajadores.',
    'about.p2': 'Con los años se sumaron nuevos locales y, en 1982, el grupo transformó uno de sus puntos más emblemáticos —en el centro de Santiago— en un supermercado, dando origen a Supermercados Montecarlo.',
    'about.p3': 'Hacia 2004, la cadena era una de las más importantes del país: más de 16 puntos de venta, ventas anuales superiores a USD 235 millones y más de 3.000 trabajadores, reconocida como una de las operaciones más eficientes del sector.',
    'about.p4': 'En noviembre de 2004, el grupo vendió la operación de retail a Cencosud, conservando la propiedad de los locales y centros comerciales, que pasaron a entregarse en arriendo.',
    'about.p5': 'Ese mismo año nace Inversiones Valcan, con el objetivo de administrar y hacer crecer los flujos originados por la operación de venta.',
    'about.p6': 'Desde entonces, Valcan ha diversificado sus inversiones, consolidando un portafolio en real estate, agrícola, energía renovable y participación en diversas compañías, manteniéndose como un holding familiar con visión de largo plazo y presencia en Chile y Estados Unidos.',
    'about.video_label': 'Video Institucional',
    'about.video_title': 'Conoce al Grupo Valcan',
    'about.video_fallback': 'Tu navegador no soporta la reproducción de video.',
    'about.chart': 'Supermercados Preferidos — Chile 2003',
    'about.source': 'Fuente: IBBO Investigación',
    // Fundador
    'founder.quote': 'La clave del éxito está en las personas. Independiente de liderar un desarrollo inmobiliario o una cadena de supermercados, nuestra filosofía se basa en contratar a los mejores profesionales de cada industria.',
    'founder.role': 'Fundador, Valcan Inversiones',
    // Timeline
    'timeline.label': 'Legado',
    'timeline.title': 'Hitos Valcan',
    'tl.h1': 'Establecimientos Montecarlo',
    'tl.p1': 'Valentín Cantergiani inaugura el primer local de alimentos, con 38 m² y dos trabajadores.',
    'tl.h2': 'Supermercados Montecarlo',
    'tl.p2': 'El grupo transforma su local emblemático del centro de Santiago en un supermercado.',
    'tl.h3': 'Premio ASACH',
    'tl.p3': 'Reconocida como la cadena destacada del año por la Asociación de Supermercados de Chile.',
    'tl.h4': 'Cámara de Comercio',
    'tl.p4': 'Distinguida por la Cámara Nacional de Comercio por su excelencia en el retail.',
    'tl.h5': 'Nace Valcan Inversiones',
    'tl.p5': 'Se vende la operación de retail a Cencosud y nace Valcan Inversiones para administrar las inversiones del grupo.',
    'tl.h6': 'Internacionalización del grupo',
    'tl.p6': 'El grupo expande sus operaciones a Estados Unidos, iniciando su presencia internacional.',
    'tl.h7': 'Holding Diversificado',
    'tl.p7': 'Más de 60 años de trayectoria, con presencia en Real Estate, Energía, Agrícola y Private Equity.',
    // Premios
    'awards.label': 'Legado',
    'awards.title': 'Premios y Reconocimientos',
    'awards.intro': 'Entre los logros alcanzados en 22 años de operación en retail, destacan:',
    'awards.t1': 'Premio ASACH',
    'awards.t1d': 'Reconocimiento a la cadena destacada del año 1997.',
    'awards.t2': 'Cámara Nacional de Comercio',
    'awards.t2d': 'Distinción otorgada en el año 2000.',
    'awards.t3': 'Premio a la Capacitación',
    'awards.t3d': 'Otorgado por la Cámara Nacional de Comercio.',
    // Footer
    'footer.desc': 'Más de 60 años construyendo valor con excelencia, diversificación y un equipo de clase mundial.',
    'footer.companies': 'Empresas',
    'footer.contact': 'Contacto',
    'footer.copy': '&copy; 2026 Valcan Inversiones. Todos los derechos reservados.',
    'footer.privacy': 'Política de Privacidad',
    // Consentimiento de datos (formularios Contacto y Locales/Terrenos)
    'consent.label': 'He leído y acepto la <a href="privacidad.html">Política de Privacidad</a> y el tratamiento de mis datos personales conforme a ella.',
    // Banner de cookies
    'cookie.text': 'Usamos cookies técnicas necesarias y, con tu consentimiento, cookies de terceros (como Google Maps).',
    'cookie.link': 'Política de Privacidad',
    'cookie.accept': 'Aceptar',
    'cookie.reject': 'Rechazar',
    'cookie.map_blocked': 'El mapa se mostrará cuando aceptes las cookies de Google Maps.',
    'cookie.map_load': 'Cargar mapa y aceptar cookies',
    // Empresas page
    'emp.label': 'Ecosistema',
    'emp.title': 'Nuestras Empresas',
    'emp.filiales': 'Empresas Filiales',
    'emp.relacionadas': 'Empresas Relacionadas',
    'emp.mc_t': 'Inmobiliaria Montecarlo',
    'emp.mc_d': 'Administra arriendos en Quilicura, Santiago Downtown y La Florida',
    'emp.se_t': 'Inmobiliaria Santa Elena',
    'emp.se_d': 'Administra 6 propiedades: Mercado Central, La Florida, Gran Avenida, Ciudad Satélite, Pajaritos, Huérfanos',
    'emp.vr_t': 'Inmobiliaria Valle Real',
    'emp.vr_d': 'Inversiones en propiedades en Chile y el extranjero',
    'emp.iv_t': 'Inmobiliaria Valcan',
    'emp.iv_d': 'Administra proyectos inmobiliarios de desarrollo integral',
    'emp.li_t': 'La Invernada',
    'emp.li_d': 'Sociedad agrícola orientada a explotación forestal y agrícola',
    'emp.mm_t': 'Multimedical',
    'emp.mm_d': 'Centro médico en Maipú (edificio Jumbo Pajaritos)',
    'emp.cl_t': 'Clenergy',
    'emp.cl_d': 'Financia y desarrolla proyectos de energías renovables no convencionales',
    'emp.cp_t': 'Ceroplas',
    'emp.cp_d': 'Manufactura de packaging 100% compostable y biodegradable — PLA, PBAT, CaCO3',
    'emp.cf_t': 'Cancor FIP',
    'emp.cf_d': 'Fondo de Inversión Privado — financia y apoya proyectos innovadores',
    'emp.sa_t': 'Inmobiliaria Santa Anita',
    'emp.sa_d': 'Desarrolla proyectos inmobiliarios',
    'emp.hp_t': 'Huérfanos Plaza FIP',
    'emp.hp_d': 'Fondo de Inversión Privado inmobiliario',
    'emp.lv_t': 'Lácteos Valle Central',
    'emp.lv_d': 'Producción de quesos — marcas Los Criadores y Longaví',
    'emp.ab_t': 'Comercial Atlantic / Baby Way',
    'emp.ab_d': 'Comercialización de rodados',
    'emp.lg_t': 'Sociedad Agrícola La Laguna',
    'emp.lg_d': 'Explotación forestal',
    // Empresas page (contenido real)
    'empp.label': 'Ecosistema',
    'empp.title1': 'Empresas Administradas por Nosotros',
    'empp.title2': 'Empresas en las que Tenemos Participación',
    'empp.se_intro': 'Administra el arriendo de seis activos comerciales estratégicamente ubicados en la Región Metropolitana:',
    'empp.mc_intro': 'Administra el arriendo de tres activos comerciales de alto flujo:',
    'empp.vr': 'Gestiona una cartera de inversiones inmobiliarias en Chile y el extranjero, orientada a la generación de valor en el largo plazo.',
    'empp.iv': 'Desarrolla y administra proyectos inmobiliarios propios, integrando todas las etapas del ciclo, desde la concepción hasta la operación.',
    'empp.li': 'Sociedad agrícola orientada a la explotación forestal y agrícola, con un manejo sustentable de sus predios.',
    'empp.pr': 'Opera los centros comerciales y demás activos del grupo, entregando servicios integrales de operación, comercialización, facturación, cobranza, mantención y administración de contratos.',
    'empp.mm': 'Centro médico de reconocida trayectoria en la comuna de Maipú, ubicado en el edificio Jumbo Pajaritos.',
    'empp.cl': 'Financia y desarrolla proyectos de energías renovables no convencionales, contribuyendo a la transición hacia una matriz energética más limpia.',
    'empp.lv': 'Producción de lácteos, principalmente quesos, comercializados bajo las marcas Los Criadores y Longaví.',
    'empp.cp': 'Fabricante de soluciones de packaging biodegradable y compostable, comprometido con el medio ambiente y la economía circular.',
    'empp.wn': 'Desarrollo y fabricación de productos orgánicos, diseñados para el consumidor consciente de hoy.',
    'empp.cf': 'Fondo de Inversión Privado que financia y apoya la gestión de proyectos innovadores con alto potencial de crecimiento.',
    'empp.sa': 'Desarrolla proyectos inmobiliarios residenciales y de usos mixtos.',
    'empp.hp': 'Fondo de Inversión Privado orientado al desarrollo de proyectos inmobiliarios.',
    'empp.am': 'Marca de jugos, purés y snacks elaborados con frutas y vegetales 100% orgánicos, sin preservantes, colorantes ni azúcar añadida.',
    // Contacto page
    'contact.label': 'Contáctenos',
    'contact.title': 'Contacto',
    'contact.company': 'Inversiones Valcan Ltda.',
    'contact.form_title': 'Envíanos un mensaje',
    'contact.send': 'Enviar mensaje',
    'contact.ph_name': 'Nombre completo',
    'contact.ph_email': 'Email',
    'contact.ph_phone': 'Teléfono',
    'contact.ph_subject': 'Asunto',
    'contact.ph_message': 'Mensaje',
    // Trabaja page
    'work.hero_label': 'Carreras',
    'work.hero_title': 'Únete a Valcan',
    'work.hero_desc': 'Buscamos personas apasionadas que quieran ser parte de un equipo multidisciplinario de clase mundial.',
    'work.culture_label': 'Nuestra Cultura',
    'work.culture_title': 'Por qué trabajar en Valcan',
    'work.v1': 'Las personas primero',
    'work.v1d': 'Creemos que la clave del éxito está en las personas. Invertimos en el desarrollo profesional y personal de cada integrante de nuestro equipo.',
    'work.v2': 'Excelencia',
    'work.v2d': 'Más de 60 años de trayectoria nos respaldan. Trabajamos con los más altos estándares en cada industria donde operamos.',
    'work.v3': 'Diversificación',
    'work.v3d': 'Oportunidades en Real Estate, Energía, Agricultura, Salud y Private Equity. Tu carrera puede crecer en múltiples direcciones.',
    'work.form_label': 'Postula',
    'work.form_title': 'Formulario de Postulación',
    'work.send': 'Enviar postulación',
    'work.attach': 'Adjuntar CV (PDF, DOC)',
    'work.ph_name': 'Nombre completo',
    'work.ph_email': 'Email',
    'work.ph_phone': 'Teléfono',
    'work.ph_position': 'Cargo de interés',
    'work.ph_message': 'Cuéntanos sobre ti y por qué te gustaría trabajar en Valcan',
    'work.consent_label': 'Acepto el tratamiento de mis datos personales.',
    'work.privacy_info': '<p><strong>Información básica sobre protección de datos:</strong></p><p><strong>Responsable:</strong> Valcan Inversiones Limitada.</p><p><strong>Finalidad:</strong> Gestionar su postulación en nuestros procesos de selección de personal presentes o futuros.</p><p><strong>Legitimación:</strong> Su consentimiento explícito al marcar esta casilla.</p><p><strong>Duración:</strong> Conservaremos su currículum por un plazo máximo de 12 meses desde su recepción, tras el cual será eliminado de forma segura.</p><p><strong>Derechos:</strong> Puede acceder, rectificar, suprimir sus datos y oponerse a su tratamiento enviando un correo a scarlett.parra@valcan.cl.</p><p>Para más detalles, consulte nuestra <a href="privacidad.html">Política de Privacidad de Candidatos</a>.</p>'
  },
  en: {
    // Nav
    'nav.portfolio': 'Portfolio',
    'nav.companies': 'Companies',
    'nav.opportunities': 'Spaces & Land',
    'nav.work': 'Work with Us',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    // Opportunities
    'oport.hero_label': 'Spaces & Land',
    'oport.hero_title': 'Spaces & Land',
    'oport.hero_subtitle': 'Commercial spaces available for lease and land bank',
    'oport.tab_locales': 'Available Spaces',
    'oport.tab_terrenos': 'Land Bank',
    'oport.locales_heading': 'Available Spaces',
    'oport.terrenos_heading': 'Land Bank',
    'oport.photo_soon': 'Photo coming soon',
    'oport.local_name': 'Available Space',
    'oport.terreno_name': 'Available Land',
    'oport.addr_soon': 'Address coming soon',
    'oport.loc_soon': 'Location coming soon',
    'oport.consultar': 'Inquire',
    'oport.form_title': 'Opportunity Inquiry',
    'oport.form_subtitle': 'Fill out the form and we will contact you shortly.',
    'oport.ph_name': 'Full name',
    'oport.ph_email': 'Email',
    'oport.ph_phone': 'Phone',
    'oport.ph_interest': 'Space/land of interest',
    'oport.ph_message': 'Message',
    'oport.form_send': 'Send inquiry',
    // Hero
    'hero.subtitle': 'Grupo Valcan',
    'hero.title': 'OVER 60 YEARS OF VALUE CREATION',
    'hero.sub': 'Investments in Chile and the United States',
    'hero.btn': 'Discover our sectors',
    // Rubros
    'rubros.label': 'Our Sectors',
    'rubros.title': 'Strategic Diversification',
    'rubros.re': 'Real Estate Management',
    'rubros.re_d': 'Management and leasing of commercial and residential assets, with a long-term, returns-focused approach.',
    'rubros.dev': 'Real Estate Development',
    'rubros.dev_d': 'End-to-end development of residential, commercial and mixed-use projects, from conception to delivery.',
    'rubros.agr': 'Agriculture',
    'rubros.agr_d': 'Forestry, farming and dairy production, with sustainable management of our estates.',
    'rubros.ene': 'Energy',
    'rubros.ene_d': 'Financing and development of non-conventional renewable energy projects, contributing to a cleaner energy matrix.',
    'rubros.pe': 'Private Equity',
    'rubros.pe_d': 'Private equity funds to finance and support the growth of innovative projects.',
    'rubros.fin': 'Financial Investments',
    'rubros.fin_d': 'Portfolio management and participation in fixed- and variable-income instruments.',
    // Portafolio
    'port.label': 'Portfolio',
    'port.title': 'Featured Projects',
    'port.subtitle': 'Six decades building a diversified portfolio in Chile and the United States',
    'port.cat_cc': 'Shopping Center',
    'port.cat_ret': 'RETAIL',
    'port.cat_res': 'RESIDENTIAL',
    'port.cat_hot': 'HOSPITALITY',
    'port.cat_agr': 'AGRICULTURE',
    'port.cat_ene': 'ENERGY',
    'port.cat_inv': 'Investments',
    'port.cat_pe': 'PRIVATE EQUITY',
    'port.cat_parking': 'PARKING',
    'port.cat_may': 'WHOLESALE',
    'port.cat_gas': 'DINING',
    'port.energia': 'Renewable Energy',
    'port.tab_destacados': 'Featured',
    'port.tab_retail': 'Retail',
    'port.tab_residencial': 'Residential',
    'port.tab_hoteleria': 'Hospitality',
    'port.tab_agricola': 'Agriculture',
    'port.tab_energia': 'Energy',
    'port.tab_pe': 'Private Equity',
    'port.tab_parking': 'Parking',
    'port.tab_mayoristas': 'Wholesale',
    'port.tab_gastronomia': 'Dining',
    'port.badge_dev': 'IN DEVELOPMENT',
    'port.stat1': 'SQM GLA RETAIL',
    'port.stat1_m': 'SQM GLA RETAIL',
    'port.stat2': 'RESIDENTIAL UNITS',
    'port.stat2_m': 'RESID. UNITS',
    'port.stat3': 'PORTFOLIO COMPANIES',
    'port.stat3_m': 'COMPANIES',
    'port.stat4': 'YEARS OF EXPERIENCE',
    'port.stat4_m': 'YEARS',
    'port.stat1_parking': 'PARKING SPACES',
    'port.stat2_parking': 'LOCATIONS',
    'port.stat3_parking': 'SQM BUILT',
    'port.stat4_parking': 'YEARS OF OPERATION',
    // Quiénes Somos
    'about.label': 'Our History',
    'about.title': 'About Us',
    'about.p1': 'The group\'s origins date back to 1965, when its founder, Valentín Cantergiani, opened a food store under the name "Establecimientos Montecarlo", with an area of 38 sqm and two employees.',
    'about.p2': 'Over the years, new stores were added and, in 1982, the group transformed one of its most iconic locations —in downtown Santiago— into a supermarket, giving rise to Supermercados Montecarlo.',
    'about.p3': 'By 2004, the chain was among the most important in the country: over 16 points of sale, annual sales exceeding USD 235 million and more than 3,000 employees, recognized as one of the most efficient operations in the sector.',
    'about.p4': 'In November 2004, the group sold its retail operation to Cencosud, retaining ownership of the stores and shopping centers, which were then leased out.',
    'about.p5': 'That same year, Inversiones Valcan was established to manage and grow the proceeds generated by the sale.',
    'about.p6': 'Since then, Valcan has diversified its investments, consolidating a portfolio across real estate, agriculture, renewable energy and holdings in various companies, remaining a family-owned holding with a long-term vision and a presence in Chile and the United States.',
    'about.video_label': 'Institutional Video',
    'about.video_title': 'Get to Know Grupo Valcan',
    'about.video_fallback': 'Your browser does not support video playback.',
    'about.chart': 'Preferred Supermarkets — Chile 2003',
    'about.source': 'Source: IBBO Research',
    // Fundador
    'founder.quote': 'The key to success lies in people. Regardless of whether we are leading a real estate development or a supermarket chain, our philosophy is based on hiring the best professionals in each industry.',
    'founder.role': 'Founder, Valcan Inversiones',
    // Timeline
    'timeline.label': 'Legacy',
    'timeline.title': 'Valcan Milestones',
    'tl.h1': 'Establecimientos Montecarlo',
    'tl.p1': 'Valentín Cantergiani opens the first food store, with 38 sqm and two employees.',
    'tl.h2': 'Supermercados Montecarlo',
    'tl.p2': 'The group transforms its flagship store in downtown Santiago into a supermarket.',
    'tl.h3': 'ASACH Award',
    'tl.p3': 'Recognized as the outstanding chain of the year by the Chilean Supermarkets Association.',
    'tl.h4': 'Chamber of Commerce',
    'tl.p4': 'Honored by the National Chamber of Commerce for its retail excellence.',
    'tl.h5': 'Valcan Inversiones is Born',
    'tl.p5': 'The retail operation is sold to Cencosud and Valcan Inversiones is founded to manage the group\'s investments.',
    'tl.h6': 'Group Internationalization',
    'tl.p6': 'The group expands into the United States, beginning its international presence.',
    'tl.h7': 'Diversified Holding',
    'tl.p7': 'Over 60 years of track record with presence in Real Estate, Energy, Agriculture and Private Equity',
    // Premios
    'awards.label': 'Legacy',
    'awards.title': 'Awards & Recognition',
    'awards.intro': 'Among the achievements reached over 22 years of retail operations, the following stand out:',
    'awards.t1': 'ASACH Award',
    'awards.t1d': 'Recognition as the outstanding chain of the year, 1997.',
    'awards.t2': 'National Chamber of Commerce',
    'awards.t2d': 'Distinction awarded in 2000.',
    'awards.t3': 'Training Award',
    'awards.t3d': 'Granted by the National Chamber of Commerce.',
    // Footer
    'footer.desc': 'Over 60 years building value with excellence, diversification and a world-class team.',
    'footer.companies': 'Companies',
    'footer.contact': 'Contact',
    'footer.copy': '&copy; 2026 Valcan Inversiones. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    // Data consent (Contact and Spaces & Land forms)
    'consent.label': 'I have read and accept the <a href="privacidad.html">Privacy Policy</a> and the processing of my personal data in accordance with it.',
    // Cookie banner
    'cookie.text': 'We use necessary technical cookies and, with your consent, third-party cookies (such as Google Maps).',
    'cookie.link': 'Privacy Policy',
    'cookie.accept': 'Accept',
    'cookie.reject': 'Decline',
    'cookie.map_blocked': 'The map will be shown once you accept Google Maps cookies.',
    'cookie.map_load': 'Load map and accept cookies',
    // Empresas page
    'emp.label': 'Ecosystem',
    'emp.title': 'Our Companies',
    'emp.filiales': 'Subsidiary Companies',
    'emp.relacionadas': 'Related Companies',
    'emp.mc_t': 'Inmobiliaria Montecarlo',
    'emp.mc_d': 'Manages leases in Quilicura, Santiago Downtown and La Florida',
    'emp.se_t': 'Inmobiliaria Santa Elena',
    'emp.se_d': 'Manages 6 properties: Mercado Central, La Florida, Gran Avenida, Ciudad Satélite, Pajaritos, Huérfanos',
    'emp.vr_t': 'Inmobiliaria Valle Real',
    'emp.vr_d': 'Property investments in Chile and abroad',
    'emp.iv_t': 'Inmobiliaria Valcan',
    'emp.iv_d': 'Manages comprehensive real estate development projects',
    'emp.li_t': 'La Invernada',
    'emp.li_d': 'Agricultural company focused on forestry and agricultural exploitation',
    'emp.mm_t': 'Multimedical',
    'emp.mm_d': 'Medical center in Maipú (Jumbo Pajaritos building)',
    'emp.cl_t': 'Clenergy',
    'emp.cl_d': 'Finances and develops non-conventional renewable energy projects',
    'emp.cp_t': 'Ceroplas',
    'emp.cp_d': '100% compostable and biodegradable packaging manufacturing — PLA, PBAT, CaCO3',
    'emp.cf_t': 'Cancor FIP',
    'emp.cf_d': 'Private Investment Fund — finances and supports innovative projects',
    'emp.sa_t': 'Inmobiliaria Santa Anita',
    'emp.sa_d': 'Develops real estate projects',
    'emp.hp_t': 'Huérfanos Plaza FIP',
    'emp.hp_d': 'Real estate Private Investment Fund',
    'emp.lv_t': 'Lácteos Valle Central',
    'emp.lv_d': 'Cheese production — brands Los Criadores and Longaví',
    'emp.ab_t': 'Comercial Atlantic / Baby Way',
    'emp.ab_d': 'Commercialization of wheeled goods',
    'emp.lg_t': 'Sociedad Agrícola La Laguna',
    'emp.lg_d': 'Forestry exploitation',
    // Empresas page (actual content)
    'empp.label': 'Ecosystem',
    'empp.title1': 'Companies We Manage',
    'empp.title2': 'Companies We Hold a Stake In',
    'empp.se_intro': 'Manages the lease of six commercial assets strategically located across the Santiago Metropolitan Region:',
    'empp.mc_intro': 'Manages the lease of three high-traffic commercial assets:',
    'empp.vr': 'Manages a portfolio of real estate investments in Chile and abroad, focused on long-term value creation.',
    'empp.iv': 'Develops and manages its own real estate projects, integrating every stage of the cycle, from conception to operation.',
    'empp.li': 'Agricultural company focused on forestry and farming, with sustainable management of its estates.',
    'empp.pr': "Operates the group's shopping centers and other assets, providing integrated services across operations, leasing, billing, collections, maintenance and contract management.",
    'empp.mm': 'A well-established medical center in the Maipú district, located in the Jumbo Pajaritos building.',
    'empp.cl': 'Finances and develops non-conventional renewable energy projects, contributing to the transition toward a cleaner energy matrix.',
    'empp.lv': 'Dairy production, mainly cheeses, marketed under the Los Criadores and Longaví brands.',
    'empp.cp': 'Manufacturer of biodegradable and compostable packaging solutions, committed to the environment and the circular economy.',
    'empp.wn': "Development and manufacture of organic products, designed for today's conscious consumer.",
    'empp.cf': 'Private Investment Fund that finances and supports the management of innovative, high-growth projects.',
    'empp.sa': 'Develops residential and mixed-use real estate projects.',
    'empp.hp': 'Private Investment Fund focused on the development of real estate projects.',
    'empp.am': 'Brand of juices, purées and snacks made with 100% organic fruits and vegetables, free of preservatives, colorants and added sugar.',
    // Contacto page
    'contact.label': 'Get in Touch',
    'contact.title': 'Contact',
    'contact.company': 'Inversiones Valcan Ltda.',
    'contact.form_title': 'Send us a message',
    'contact.send': 'Send message',
    'contact.ph_name': 'Full name',
    'contact.ph_email': 'Email',
    'contact.ph_phone': 'Phone',
    'contact.ph_subject': 'Subject',
    'contact.ph_message': 'Message',
    // Trabaja page
    'work.hero_label': 'Careers',
    'work.hero_title': 'Join Valcan',
    'work.hero_desc': 'We are looking for passionate people who want to be part of a world-class multidisciplinary team.',
    'work.culture_label': 'Our Culture',
    'work.culture_title': 'Why work at Valcan',
    'work.v1': 'People First',
    'work.v1d': 'We believe that the key to success lies in people. We invest in the professional and personal development of every team member.',
    'work.v2': 'Excellence',
    'work.v2d': 'Over 60 years of track record back us up. We work with the highest standards in every industry we operate in.',
    'work.v3': 'Diversification',
    'work.v3d': 'Opportunities in Real Estate, Energy, Agriculture, Health and Private Equity. Your career can grow in multiple directions.',
    'work.form_label': 'Apply',
    'work.form_title': 'Application Form',
    'work.send': 'Submit application',
    'work.attach': 'Attach CV (PDF, DOC)',
    'work.ph_name': 'Full name',
    'work.ph_email': 'Email',
    'work.ph_phone': 'Phone',
    'work.ph_position': 'Position of interest',
    'work.ph_message': 'Tell us about yourself and why you would like to work at Valcan',
    'work.consent_label': 'I accept the processing of my personal data.',
    'work.privacy_info': '<p><strong>Basic information on data protection:</strong></p><p><strong>Data Controller:</strong> Valcan Inversiones Limitada.</p><p><strong>Purpose:</strong> To manage your application in our current or future personnel selection processes.</p><p><strong>Legal basis:</strong> Your explicit consent by checking this box.</p><p><strong>Retention:</strong> We will keep your CV for a maximum period of 12 months from its receipt, after which it will be securely deleted.</p><p><strong>Rights:</strong> You may access, rectify, delete your data and object to its processing by sending an email to scarlett.parra@valcan.cl.</p><p>For more details, please see our <a href="privacidad.html">Candidate Privacy Policy</a>.</p>'
  }
};

let currentLang = 'es';

function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key]) {
      el.innerHTML = i18n[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (i18n[lang] && i18n[lang][key]) {
      el.placeholder = i18n[lang][key];
    }
  });
  document.querySelectorAll('.nav__lang-btn').forEach(btn => {
    btn.classList.toggle('nav__lang-btn--active', btn.getAttribute('data-lang') === lang);
  });
  document.documentElement.lang = lang === 'en' ? 'en' : 'es';
  localStorage.setItem('valcan_lang', lang);
  renderFilters();
  renderPortfolio();
}

// Language switcher click handlers
document.querySelectorAll('.nav__lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});

// Saved language is applied after all data is defined (see bottom of file)

// ===== PORTAFOLIO DATA-DRIVEN =====

const catConfig = {
  'retail':       { i18nKey: 'port.cat_ret', bg: 'rgba(93,202,165,0.2)',    color: '#5DCAA5' },
  'residencial':  { i18nKey: 'port.cat_res', bg: 'rgba(127,148,197,0.22)', color: '#A5B4D1' },
  'hoteleria':    { i18nKey: 'port.cat_hot', bg: 'rgba(180,160,120,0.2)',  color: '#D4BC99' },
  'agricola':     { i18nKey: 'port.cat_agr', bg: 'rgba(140,170,120,0.22)', color: '#A9C49A' },
  'energia':      { i18nKey: 'port.cat_ene', bg: 'rgba(200,170,100,0.2)',  color: '#D4BC7A' },
  'private-equity': { i18nKey: 'port.cat_pe', bg: 'rgba(170,140,180,0.22)', color: '#C5AACB' },
  'parking':        { i18nKey: 'port.cat_parking', bg: 'rgba(130,170,200,0.22)', color: '#8BB8D6' },
  'mayoristas':     { i18nKey: 'port.cat_may', bg: 'rgba(220,150,90,0.2)',   color: '#E0A96E' },
  'gastronomia':    { i18nKey: 'port.cat_gas', bg: 'rgba(210,120,110,0.22)', color: '#D98C7E' },
};

const proyectos = [
  // FILA 1 – En Desarrollo (7+5=12)
  { id: 'quilicura', nombre: 'Punto Centro Quilicura', categoria: 'retail', col: 7, row: 2, destacado: true, badges: ['EN DESARROLLO'], imagen: 'punto-centro.jpg' },
  { id: 'hilton', nombre: 'Hotel Hilton', categoria: 'hoteleria', col: 5, row: 2, destacado: true, badges: ['EN DESARROLLO'], imagen: 'hotel hilton.jpg' },
  // FILA 2 (6+6=12)
  { id: 'mapocho', nombre: 'Mapocho', categoria: 'retail', col: 6, minH: '340px', destacado: true, imagen: 'inmobiliaria-montecarlo.png', bgPos: 'center' },
  { id: 'huerfanos', nombre: 'Huérfanos', categoria: 'retail', col: 6, minH: '340px', destacado: true, imagen: 'Local huerfanos.JPG', bgPos: 'center' },
  // FILA 3 (6+6=12)
  { id: 'la-florida', nombre: 'La Florida', categoria: 'retail', col: 6, destacado: true, imagen: 'centro-comercial-la-florda.jpg' },
  { id: 'cantagallo', nombre: 'Cantagallo', categoria: 'retail', col: 6, destacado: true, imagen: 'Local Cantagallo.JPG' },
  // FILA 4 (6+6=12)
  { id: 'pajaritos', nombre: 'Pajaritos', categoria: 'retail', col: 6, destacado: true, imagen: 'Local Pajaritos.JPG' },
  { id: 'ciudad-satelite', nombre: 'Ciudad Satélite', categoria: 'retail', col: 6, destacado: true, imagen: 'Local Ciudad Satelite.JPG' },
  // FILA 5 – Residencial (3+4+2+3=12)
  { id: 'mirador', nombre: 'Mirador Santa Anita', categoria: 'residencial', col: 3, minH: '380px', destacado: true, imagen: 'mirador-santa-anita.jpg' },
  { id: 'gran-santiago', nombre: 'Edificio Gran Santiago', categoria: 'residencial', col: 4, minH: '380px', destacado: true, imagen: 'edificio-gran-santiago.jpg' },
  { id: 'los-leones', nombre: 'Edificio Los Leones', categoria: 'residencial', col: 2, minH: '380px', destacado: true, imagen: 'edificio-los-leones.jpg' },
  { id: 'concepcion', nombre: 'Edificio Concepción', categoria: 'residencial', col: 3, minH: '380px', destacado: true, imagen: 'Edificio Concepcion.jpg' },
  // FILA 6 – Diversificación (4+4+4=12)
  { id: 'la-invernada', nombre: 'Fundo La Invernada', categoria: 'agricola', col: 4, destacado: true, imagen: 'la-invernada-agricultura.jpg' },
  { id: 'central-biomasa', nombre: 'Central Biomasa', categoria: 'energia', col: 4, destacado: true, badges: ['EN DESARROLLO'], imagen: 'Central Biomasa.jpg' },
  { id: 'dunas-tirua', nombre: 'Proyecto Dunas de Tirúa', categoria: 'energia', destacado: false, badges: ['EN DESARROLLO'], imagen: 'energia-renovable.jpg' },
  { id: 'valle-central', nombre: 'Alimentos Valle Central', categoria: 'private-equity', col: 4, destacado: true, imagen: 'pe-banner.png' },
  // No destacados
  { id: 'el-alba', nombre: 'El Alba', categoria: 'retail', destacado: false, imagen: 'El Alba.jpg' },
  { id: 'la-cisterna', nombre: 'La Cisterna', categoria: 'retail', destacado: false, imagen: 'La Cisterna.jpg' },
  { id: 'alameda', nombre: 'Alameda', categoria: 'retail', destacado: false, imagen: 'Alameda.jpg' },
  { id: 'los-trapenses', nombre: 'Los Trapenses', categoria: 'retail', destacado: false, imagen: null },
  { id: 'apoquindo', nombre: 'Apoquindo', categoria: 'retail', destacado: false, imagen: 'Apoquindo.JPG' },
  { id: 'huston', nombre: 'Huston', categoria: 'residencial', destacado: false, imagen: 'Huston.jpg' },
  { id: 'vedao', nombre: 'Vedao', categoria: 'residencial', destacado: false, imagen: 'Vedado.jpg' },
  { id: 'monserrate', nombre: 'Monserrate', categoria: 'residencial', destacado: false, imagen: 'Monserrate.jpg' },
  { id: 'campo-lonquimay', nombre: 'Fundo Lonquimay', categoria: 'agricola', destacado: false, imagen: 'Campo Lonquimay.jpg' },
  { id: 'fundo-montecarlo', nombre: 'Fundo Montecarlo', categoria: 'agricola', destacado: false, imagen: 'Fundo Montecarlo.png' },
  { id: 'multimedical', nombre: 'Multimedical', categoria: 'private-equity', destacado: false, imagen: 'Multimedical.png' },
  { id: 'ceroplas', nombre: 'Ceroplas', categoria: 'private-equity', destacado: false, imagen: 'ceroplas.png',
    descripcionHover: 'Ceroplas es una fábrica de bolsas compostables y biodegradables con certificaciones TÜV Austria Home Compostable e ISO 9001. Pioneros en Chile en el desarrollo de soluciones de packaging sustentable.',
    descripcionHoverEn: 'Ceroplas is a compostable and biodegradable bag factory with TÜV Austria Home Compostable and ISO 9001 certifications. Pioneers in Chile in the development of sustainable packaging solutions.' },
  { id: 'amatime', nombre: 'Amatime', categoria: 'private-equity', destacado: false, imagen: 'AMATIME.jpg' },
  { id: 'wellnature', nombre: 'Wellnature', categoria: 'private-equity', destacado: false, imagen: 'wellnature.png' },
  { id: 'parking-mapocho', nombre: 'Mapocho', categoria: 'parking', destacado: false, imagen: 'estacionamiento1.jpg' },
  { id: 'parking-huerfanos', nombre: 'Huérfanos', categoria: 'parking', destacado: false, imagen: 'estacionamiento2.jpg' },
  // Retail — locales adicionales (sin foto por ahora)
  { id: 'milan', nombre: 'Milán', categoria: 'retail', destacado: false, imagen: null },
  { id: 'macul', nombre: 'Macul', categoria: 'retail', destacado: false, imagen: null },
  // Mayoristas (sin foto por ahora)
  { id: 'may-san-pablo', nombre: 'Local 07 — San Pablo', categoria: 'mayoristas', destacado: false, imagen: null },
  { id: 'may-jjp-7074', nombre: 'Local 08 — J. J. Pérez', categoria: 'mayoristas', destacado: false, imagen: null },
  { id: 'may-jjp-7269', nombre: 'Local 09 — J. J. Pérez', categoria: 'mayoristas', destacado: false, imagen: null },
  // Gastronomía (sin foto por ahora)
  { id: 'catari', nombre: 'Catarí', categoria: 'gastronomia', destacado: false, imagen: null },
];

// ===== UBICACIONES POR PROYECTO =====
// c = ciudad/comuna (vacío => se muestra solo el país); p = país (CL | US)
// Inferidas por CanterX a partir de los datos actuales — revisar y corregir donde corresponda.
const paisLabel = { CL: { es: 'Chile', en: 'Chile' }, US: { es: 'EE.UU.', en: 'USA' } };
const ubicaciones = {
  'quilicura':        { c: 'Quilicura, Santiago', p: 'CL' },
  'hilton':           { c: 'Miami, FL', p: 'US' },
  'mapocho':          { c: 'Santiago', p: 'CL' },
  'huerfanos':        { c: 'Santiago Centro', p: 'CL' },
  'la-florida':       { c: 'La Florida, Santiago', p: 'CL' },
  'cantagallo':       { c: 'Santiago', p: 'CL' },
  'pajaritos':        { c: 'Maipú, Santiago', p: 'CL' },
  'ciudad-satelite':  { c: 'Maipú, Santiago', p: 'CL' },
  'mirador':          { c: 'Santiago', p: 'CL' },
  'gran-santiago':    { c: 'Santiago', p: 'CL' },
  'los-leones':       { c: 'Providencia, Santiago', p: 'CL' },
  'concepcion':       { c: 'Concepción', p: 'CL' },
  'la-invernada':     { c: 'Región del Maule', p: 'CL' },
  'central-biomasa':  { c: '', p: 'CL' },
  'dunas-tirua':      { c: 'Tirúa, Biobío', p: 'CL' },
  'valle-central':    { c: 'Longaví, Maule', p: 'CL' },
  'el-alba':          { c: 'La Florida, Santiago', p: 'CL' },
  'la-cisterna':      { c: 'La Cisterna, Santiago', p: 'CL' },
  'alameda':          { c: 'Santiago Centro', p: 'CL' },
  'los-trapenses':    { c: 'Lo Barnechea, Santiago', p: 'CL' },
  'apoquindo':        { c: 'Las Condes, Santiago', p: 'CL' },
  'huston':           { c: 'Houston, TX', p: 'US' },
  'campo-lonquimay':  { c: 'Lonquimay, Araucanía', p: 'CL' },
  'fundo-montecarlo': { c: '', p: 'CL' },
  'multimedical':     { c: 'Maipú, Santiago', p: 'CL' },
  'ceroplas':         { c: '', p: 'CL' },
  'amatime':          { c: '', p: 'CL' },
  'wellnature':       { c: '', p: 'CL' },
  'parking-mapocho':  { c: 'Santiago', p: 'CL' },
  'parking-huerfanos':{ c: 'Santiago Centro', p: 'CL' },
  'milan':            { c: 'José Joaquín Pérez 7259, Santiago', p: 'CL' },
  'macul':            { c: 'José Pedro Alessandri 1132, Macul', p: 'CL' },
  'may-san-pablo':    { c: 'San Pablo 8860, Santiago', p: 'CL' },
  'may-jjp-7074':     { c: 'José Joaquín Pérez 7074, Santiago', p: 'CL' },
  'may-jjp-7269':     { c: 'José Joaquín Pérez 7269, Santiago', p: 'CL' },
  'catari':           { c: 'Plaza San Valentín', p: 'CL' },
  // Sin ubicación confirmada (confirmar país/ciudad): 'vedao', 'monserrate'
};

let currentFilter = 'destacados';

const filterTabs = [
  { key: 'destacados', i18nKey: 'port.tab_destacados' },
  { key: 'retail', i18nKey: 'port.tab_retail' },
  { key: 'mayoristas', i18nKey: 'port.tab_mayoristas' },
  { key: 'gastronomia', i18nKey: 'port.tab_gastronomia' },
  { key: 'residencial', i18nKey: 'port.tab_residencial' },
  { key: 'parking', i18nKey: 'port.tab_parking' },
  { key: 'hoteleria', i18nKey: 'port.tab_hoteleria' },
  { key: 'agricola', i18nKey: 'port.tab_agricola' },
  { key: 'energia', i18nKey: 'port.tab_energia' },
  { key: 'private-equity', i18nKey: 'port.tab_pe' },
];

function renderFilters() {
  const container = document.getElementById('bento-filters');
  if (!container) return;

  container.innerHTML = filterTabs.map(tab => {
    const count = tab.key === 'destacados'
      ? proyectos.filter(p => p.destacado).length
      : proyectos.filter(p => p.categoria === tab.key).length;
    const isActive = currentFilter === tab.key;
    const activeStyle = 'background:#23bdbb;color:#0F6E56;';
    const inactiveStyle = 'background:rgba(255,255,255,0.08);color:white;border:1px solid rgba(255,255,255,0.12);';
    const countStyle = isActive
      ? 'background:rgba(15,110,86,0.2);padding:2px 8px;border-radius:10px;font-size:11px;'
      : 'color:#B5D4F4;font-size:11px;';
    const tabLabel = i18n[currentLang][tab.i18nKey] || tab.key;
    return `<div class="bento-tab" data-filter="${tab.key}" style="${isActive ? activeStyle : inactiveStyle}padding:10px 18px;border-radius:8px;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;cursor:pointer;">${tabLabel} <span style="${countStyle}">${count}</span></div>`;
  }).join('');

  container.querySelectorAll('.bento-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      if (filter === currentFilter) return;
      currentFilter = filter;
      const grid = document.getElementById('bento-cards');
      grid.style.opacity = '0';
      setTimeout(() => {
        renderPortfolio();
        renderFilters();
        grid.style.opacity = '1';
      }, 200);
    });
  });
}

// ===== STATS POR CATEGORÍA (recuadros bajo el portafolio) =====
// v = valor (string o {es,en}); l = etiqueta {es,en}; sm = valor descriptivo (texto más chico)
const statsByCategory = {
  'destacados': [
    { v: '+50.000', l: { es: 'M² GLA retail', en: 'SQM GLA retail' } },
    { v: '+1.500', l: { es: 'Unidades residenciales', en: 'Residential units' } },
    { v: '+30', l: { es: 'Empresas', en: 'Companies' } },
    { v: '+60', l: { es: 'Años de experiencia', en: 'Years of experience' } }
  ],
  'retail': [
    { v: '+50.000', l: { es: 'M² GLA operativos', en: 'SQM GLA in operation' } },
    { v: '+42.000', l: { es: 'M² en desarrollo', en: 'SQM in development' } },
    { v: '11', l: { es: 'Centros comerciales', en: 'Shopping centers' } },
    { v: { es: 'Multiformato', en: 'Multi-format' }, sm: true, l: { es: 'Comercial', en: 'Retail' } }
  ],
  'residencial': [
    { v: '+1.500', l: { es: 'Unidades', en: 'Units' } },
    { v: '7', l: { es: 'Proyectos', en: 'Projects' } },
    { v: 'Multifamily', sm: true, l: { es: 'Y venta', en: 'And for sale' } },
    { v: { es: 'Chile + EE.UU.', en: 'Chile + USA' }, sm: true, l: { es: 'Presencia', en: 'Presence' } }
  ],
  'hoteleria': [
    { v: '352', l: { es: 'Habitaciones', en: 'Rooms' } },
    { v: 'Hilton', sm: true, l: { es: 'Marca', en: 'Brand' } },
    { v: 'Miami, FL', sm: true, l: { es: 'Ubicación', en: 'Location' } },
    { v: { es: 'EE.UU.', en: 'USA' }, sm: true, l: { es: 'País', en: 'Country' } }
  ],
  'agricola': [
    { v: '+6.000', l: { es: 'Hectáreas', en: 'Hectares' } },
    { v: '3', l: { es: 'Fundos', en: 'Estates' } },
    { v: 'Forestal', sm: true, l: { es: 'Y agrícola', en: 'And agricultural' } },
    { v: 'Araucanía + Maule', sm: true, l: { es: 'Regiones', en: 'Regions' } }
  ],
  'energia': [
    { v: '+US$50M', sm: true, l: { es: 'En proyectos', en: 'In projects' } },
    { v: '23 MW', l: { es: 'Biomasa', en: 'Biomass' } },
    { v: '75 MW', l: { es: 'Eólico', en: 'Wind' } },
    { v: { es: 'Renovables', en: 'Renewables' }, sm: true, l: { es: 'Energía limpia', en: 'Clean energy' } }
  ],
  'private-equity': [
    { v: '5', l: { es: 'Empresas', en: 'Companies' } },
    { v: '+200', l: { es: 'Trabajadores', en: 'Employees' } },
    { v: '4', l: { es: 'Sectores estratégicos', en: 'Strategic sectors' } },
    { v: { es: 'Largo plazo', en: 'Long term' }, sm: true, l: { es: 'Visión', en: 'Vision' } }
  ],
  'parking': [
    { v: '1.235', l: { es: 'Estacionamientos', en: 'Parking spaces' } },
    { v: '+10', l: { es: 'Ubicaciones', en: 'Locations' } },
    { v: { es: 'Urbana', en: 'Urban' }, sm: true, l: { es: 'Cobertura', en: 'Coverage' } },
    { v: { es: 'Continua', en: 'Continuous' }, sm: true, l: { es: 'Operación', en: 'Operation' } }
  ],
  'mayoristas': [
    { v: '3', l: { es: 'Locales', en: 'Stores' } },
    { v: { es: 'Arriendo', en: 'Leasing' }, sm: true, l: { es: 'Modalidad', en: 'Model' } },
    { v: 'Santiago', sm: true, l: { es: 'Ubicación', en: 'Location' } },
    { v: { es: 'Comercial', en: 'Commercial' }, sm: true, l: { es: 'Uso', en: 'Use' } }
  ],
  'gastronomia': [
    { v: '1', l: { es: 'Local', en: 'Venue' } },
    { v: 'Catarí', sm: true, l: { es: 'Marca', en: 'Brand' } },
    { v: 'Plaza San Valentín', sm: true, l: { es: 'Ubicación', en: 'Location' } },
    { v: { es: 'Gastronomía', en: 'Dining' }, sm: true, l: { es: 'Rubro', en: 'Sector' } }
  ]
};

function renderStats() {
  const el = document.getElementById('bento-stats');
  if (!el) return;
  const stats = statsByCategory[currentFilter] || statsByCategory['destacados'];
  const tr = x => (typeof x === 'object' ? (x[currentLang] || x.es) : x);
  el.innerHTML = stats.map(st => {
    const numClass = 'bento-stat__num' + (st.sm ? ' bento-stat__num--sm' : '');
    const numSize = st.sm ? '20px' : '32px';
    const numPad = st.sm ? 'padding-top: 8px;' : '';
    return `<div class="bento-stat" style="text-align: center;"><div class="${numClass}" style="color: #23bdbb; font-size: ${numSize}; font-weight: 500; line-height: 1; ${numPad}">${tr(st.v)}</div><div class="bento-stat__label" style="color: #B5D4F4; font-size: 11px; text-shadow: 0 1px 3px rgba(0,0,0,0.7); margin-top: 8px; letter-spacing: 1px; text-transform: uppercase;">${tr(st.l)}</div></div>`;
  }).join('');
}

function renderPortfolio() {
  const container = document.getElementById('bento-cards');
  if (!container) return;

  let items;
  if (currentFilter === 'destacados') {
    items = proyectos.filter(p => p.destacado);
  } else {
    items = proyectos
      .filter(p => p.categoria === currentFilter)
      .sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0));
  }

  container.innerHTML = items.map(p => {
    const cat = catConfig[p.categoria];
    const hasImage = !!p.imagen;
    const bgPos = p.bgPos || 'center';
    // Layout uniforme en todas las vistas (incl. Destacados): 3 columnas iguales en desktop, sin spans personalizados
    const col = 4;
    const row = 1;
    const isHero = false;

    // Grid span
    const gridCol = col > 1 ? 'grid-column: span ' + col + ';' : '';
    const gridRow = row > 1 ? 'grid-row: span ' + row + ';' : '';
    const heroClass = isHero ? ' portfolio-hero' : '';

    // Min-height
    const minHeight = '280px';

    // Badge HTML
    const badgeStyle = 'padding:4px 11px;font-size:11px;border-radius:4px;font-weight:500;letter-spacing:0.5px;text-transform:uppercase;z-index:3;';
    const catLabel = i18n[currentLang][cat.i18nKey] || cat.i18nKey;
    const catBadge = `<div style="background:${cat.bg};color:${cat.color};${badgeStyle}align-self:flex-start;display:inline-block;">${catLabel}</div>`;
    const extraBadges = (p.badges || []).map(b => {
      const badgeText = b === 'EN DESARROLLO' ? i18n[currentLang]['port.badge_dev'] : b;
      return `<div style="background:rgba(255,255,255,0.95);color:#1e3a6f;${badgeStyle}">${badgeText}</div>`;
    }).join('');

    // Overlay gradient
    const heroOverlay = 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.1) 75%, transparent 100%)';
    const stdOverlay = 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 30%, transparent 60%)';
    const overlay = isHero ? heroOverlay : stdOverlay;

    // Title style
    const titleSize = isHero ? '22px' : '15px';
    const titleStyle = `color:white;font-size:${titleSize};font-weight:500;text-shadow:0 1px 4px rgba(0,0,0,0.8);`;
    const titleClass = 'card-title';
    const contentPad = isHero ? '1.5rem' : '1rem';
    const border = isHero ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(255,255,255,0.08)';

    const hoverOverlay = p.descripcionHover
      ? `<div class="card-overlay"><p>${currentLang === 'en' && p.descripcionHoverEn ? p.descripcionHoverEn : p.descripcionHover}</p></div>`
      : '';

    // Ubicación (ciudad + país) bajo el título
    const loc = ubicaciones[p.id];
    const locText = loc ? (loc.c ? loc.c + ', ' + paisLabel[loc.p][currentLang] : paisLabel[loc.p][currentLang]) : '';
    const locHtml = locText
      ? `<div class="card-loc" style="display:flex;align-items:center;gap:5px;margin-top:5px;color:rgba(255,255,255,0.88);font-size:12px;font-weight:400;text-shadow:0 1px 3px rgba(0,0,0,0.85);"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px;flex-shrink:0;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>${locText}</div>`
      : '';

    if (hasImage) {
      const badgeWrap = `<div style="display:inline-flex;gap:8px;">${catBadge}${extraBadges}</div>`;

      return `<div class="portfolio-card${heroClass}" style="${gridCol}${gridRow}border-radius:12px;position:relative;min-height:${minHeight};border:${border};overflow:hidden;">
  <div style="position:absolute;inset:0;background-image:url('assets/images/${encodeURI(p.imagen)}');background-size:cover;background-position:${bgPos};border-radius:12px;"></div>
  <div style="position:absolute;inset:0;background:${overlay};border-radius:12px;"></div>
  ${hoverOverlay}
  <div style="position:relative;z-index:2;padding:${contentPad};display:flex;flex-direction:column;justify-content:space-between;height:100%;box-sizing:border-box;">
    ${badgeWrap}
    <div>
      <div class="${titleClass}" style="${titleStyle}">${p.nombre}</div>
      ${locHtml}
    </div>
  </div>
</div>`;
    } else {
      const badgeRow = `<div style="display:flex;gap:8px;align-items:flex-start;">${catBadge}${extraBadges}</div>`;
      return `<div class="portfolio-card${heroClass}" style="${gridCol}${gridRow}background:linear-gradient(135deg,#3a4a7a 0%,#2a3a6a 100%);border-radius:12px;padding:1rem;min-height:${minHeight};display:flex;flex-direction:column;justify-content:space-between;border:1px solid rgba(175,169,236,0.3);box-sizing:border-box;position:relative;overflow:hidden;">
    ${hoverOverlay}
    ${badgeRow}
    <div>
      <div class="${titleClass}" style="${titleStyle}">${p.nombre}</div>
      ${locHtml}
    </div>
</div>`;
    }
  }).join('\n');
  renderStats();
}

renderFilters();
renderPortfolio();

// ===== ENVÍO DE FORMULARIOS (Formspree AJAX) =====
// Intercepta los <form data-ajax>, envía sin recargar la página y muestra estado.
document.querySelectorAll('form[data-ajax]').forEach(form => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = form.getAttribute('action') || '';
    const btn = form.querySelector('[type="submit"]');
    const statusEl = form.querySelector('.form__status');
    const t = (es, en) => (currentLang === 'en' ? en : es);
    const setStatus = (msg, ok) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = 'form__status ' + (ok ? 'form__status--ok' : 'form__status--err');
      statusEl.style.display = 'block';
    };

    // Endpoint aún sin configurar (placeholder)
    if (!action || action.includes('TU_ENDPOINT')) {
      setStatus(t('El formulario aún no está configurado. Contacta al administrador del sitio.',
                  'The form is not configured yet. Please contact the site administrator.'), false);
      return;
    }

    const original = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = t('Enviando…', 'Sending…'); }
    try {
      const res = await fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        form.reset();
        setStatus(t('¡Gracias! Tu mensaje fue enviado. Te contactaremos a la brevedad.',
                    'Thank you! Your message has been sent. We will get back to you shortly.'), true);
      } else {
        setStatus(t('Hubo un problema al enviar. Por favor, intenta nuevamente.',
                    'There was a problem sending the form. Please try again.'), false);
      }
    } catch (err) {
      setStatus(t('Error de conexión. Por favor, intenta nuevamente.',
                  'Network error. Please try again.'), false);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = original; }
    }
  });
});

// ===== BANNER DE COOKIES + carga condicional de terceros (Google Maps) =====
(function cookieConsent() {
  const CONSENT_KEY = 'valcan_cookies';
  const loadThirdParty = () => {
    document.querySelectorAll('iframe[data-cookiesrc]').forEach(f => {
      const real = f.getAttribute('data-cookiesrc');
      if (real && f.getAttribute('src') !== real) f.src = real;
    });
    document.querySelectorAll('.contacto__mapa-placeholder').forEach(p => { p.style.display = 'none'; });
  };

  const choice = localStorage.getItem(CONSENT_KEY);
  if (choice === 'accepted') loadThirdParty();

  // Botón dentro del placeholder del mapa (página de contacto)
  const mapBtn = document.getElementById('mapaLoadBtn');
  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      loadThirdParty();
      const b = document.getElementById('cookieBanner');
      if (b) b.remove();
    });
  }

  if (choice) return; // ya decidió: no mostramos el banner

  const t = (k) => (i18n[currentLang] && i18n[currentLang][k]) || i18n.es[k] || '';
  const privacyHref = location.pathname.includes('/pages/') ? 'privacidad.html' : 'pages/privacidad.html';

  const banner = document.createElement('div');
  banner.id = 'cookieBanner';
  banner.className = 'cookie-banner';
  banner.innerHTML =
    '<p class="cookie-banner__text"><span data-i18n="cookie.text">' + t('cookie.text') + '</span> ' +
      '<a href="' + privacyHref + '" data-i18n="cookie.link">' + t('cookie.link') + '</a></p>' +
    '<div class="cookie-banner__actions">' +
      '<button type="button" class="cookie-banner__btn cookie-banner__btn--reject" data-i18n="cookie.reject">' + t('cookie.reject') + '</button>' +
      '<button type="button" class="cookie-banner__btn cookie-banner__btn--accept" data-i18n="cookie.accept">' + t('cookie.accept') + '</button>' +
    '</div>';
  document.body.appendChild(banner);

  banner.querySelector('.cookie-banner__btn--accept').addEventListener('click', () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    loadThirdParty();
    banner.remove();
  });
  banner.querySelector('.cookie-banner__btn--reject').addEventListener('click', () => {
    localStorage.setItem(CONSENT_KEY, 'rejected');
    banner.remove();
  });
})();

// Apply saved language on load (must run after data arrays and render functions)
const savedLang = localStorage.getItem('valcan_lang');
if (savedLang && savedLang !== 'es') {
  setLanguage(savedLang);
}
