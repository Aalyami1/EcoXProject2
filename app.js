/* ==========================================================================
   ECOX Engineering — Interactive Controls & Architectural Stage
   ========================================================================== */

(() => {
  'use strict';

  // Language: index.html is English, index2.html is Arabic (<html lang="ar">)
  const IS_AR = (document.documentElement.lang || '').toLowerCase().startsWith('ar');

  const HERO_MODES_EN = {
    solar: {
      img: './solar-array.jpg',
      alt: 'Utility-scale solar photovoltaic array aligned toward warm morning sunlight',
      discipline: 'Solar & Utility Grid',
      focus: 'Photovoltaic Arrays & HV Substations',
      environment: 'Arid & High-Irradiance Corridors'
    },
    wind: {
      img: './wind-grid.jpg',
      alt: 'Coastal wind turbines and high-voltage transmission corridor in golden sunlight',
      discipline: 'Wind & Transmission',
      focus: 'Turbine Foundations & Grid Balancing',
      environment: 'Coastal & Open-Terrain Ridges'
    },
    civic: {
      img: './sustainable-hub.jpg',
      alt: 'Sustainable steel-and-glass engineering campus with solar canopies and greenery',
      discipline: 'Sustainable Facilities',
      focus: 'Net-Zero Structural & MEP Systems',
      environment: 'Urban Innovation Districts'
    }
  };

  const LIFECYCLE_STAGES_EN = {
    concept: {
      title: '01 · Concept & Site Feasibility',
      desc: 'Before drawing a single beam or feeder line, we evaluate terrain, solar/wind resource profiles, geotechnical conditions, and grid interconnection capacity.',
      deliverables: [
        'Geotechnical & Topographic Survey',
        'Grid Interconnection Modeling',
        'Resource Yield & Load Forecasting',
        'Environmental & Permitting Baseline'
      ],
      svg: `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="20" y="20" width="380" height="140" rx="8" stroke="rgba(238,243,250,0.22)" stroke-dasharray="4 4"/>
          <path d="M40 130 Q120 70 200 105 T370 65" stroke="#00B86B" stroke-width="2.5"/>
          <circle cx="120" cy="88" r="6" fill="#00B86B"/>
          <circle cx="200" cy="105" r="6" fill="#FFFFFF"/>
          <circle cx="310" cy="82" r="6" fill="#00B86B"/>
          <line x1="120" y1="32" x2="120" y2="148" stroke="rgba(238,243,250,0.2)"/>
          <line x1="310" y1="32" x2="310" y2="148" stroke="rgba(238,243,250,0.2)"/>
          <text x="36" y="42" fill="#EEF3FA" font-size="11" font-family="Space Grotesk, sans-serif">SITE ENVELOPE &amp; CORRIDOR AXIS</text>
        </svg>`
    },
    dimensions: {
      title: '02 · Precision Dimensions & Tolerances',
      desc: 'Every structural span, foundation clearance, and conduit spacing is engineered with strict geometric accuracy—eliminating clashes before fabrication.',
      deliverables: [
        'BIM Level-400 Spatial Coordination',
        'Clearance & Setback Matrices',
        'Structural Load & Wind-Tunnel Analysis',
        'Thermal & Cable-Derating Calculations'
      ],
      svg: `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="65" y="42" width="290" height="96" stroke="#FFFFFF" stroke-width="1.5"/>
          <line x1="65" y1="90" x2="355" y2="90" stroke="#00B86B" stroke-width="1.5" stroke-dasharray="6 4"/>
          <line x1="162" y1="42" x2="162" y2="138" stroke="rgba(238,243,250,0.45)"/>
          <line x1="258" y1="42" x2="258" y2="138" stroke="rgba(238,243,250,0.45)"/>
          <path d="M65 26 H355" stroke="#00B86B" stroke-width="1.5"/>
          <circle cx="65" cy="26" r="3" fill="#00B86B"/>
          <circle cx="355" cy="26" r="3" fill="#00B86B"/>
          <text x="168" y="21" fill="#00B86B" font-size="10" font-family="Space Grotesk, sans-serif">CLEARANCE SPAN · W / S</text>
        </svg>`
    },
    design: {
      title: '03 · Structural, Electrical & Civil Design',
      desc: 'Multidisciplinary engineering packages unify civil earthworks, steel structures, medium/high-voltage power distribution, and control telemetry.',
      deliverables: [
        'Issued-for-Construction (IFC) Drawings',
        'Substation & Protection Relay Schematics',
        'Reinforced Concrete & Steel Detailing',
        'SCADA & Automated Telemetry Specs'
      ],
      svg: `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <polygon points="60,136 140,48 220,136" stroke="#00B86B" stroke-width="2" fill="rgba(0,184,107,0.08)"/>
          <polygon points="180,136 260,48 340,136" stroke="#FFFFFF" stroke-width="1.5" fill="rgba(255,255,255,0.04)"/>
          <line x1="40" y1="136" x2="380" y2="136" stroke="#EEF3FA" stroke-width="2"/>
          <line x1="140" y1="48" x2="260" y2="48" stroke="#00B86B" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="42" y="34" fill="#EEF3FA" font-size="11" font-family="Space Grotesk, sans-serif">TRUSS &amp; GRID INTERCONNECTION</text>
        </svg>`
    },
    commissioning: {
      title: '04 · Field Execution & Commissioning',
      desc: 'Our engineers oversee field erection, QA/QC inspection, protection testing, and performance verification through safe commercial handover.',
      deliverables: [
        'On-Site QA/QC & Non-Destructive Testing',
        'Relay Injection & Grid Sync Testing',
        'As-Built Digital Twin Documentation',
        'Operations & Maintenance Handover'
      ],
      svg: `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <polyline points="35,120 95,120 130,68 175,134 215,52 260,110 315,110 345,75 385,75" stroke="#00B86B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="385" cy="75" r="6" fill="#00B86B"/>
          <line x1="35" y1="145" x2="385" y2="145" stroke="rgba(238,243,250,0.28)"/>
          <text x="36" y="38" fill="#EEF3FA" font-size="11" font-family="Space Grotesk, sans-serif">LIVE TELEMETRY &amp; HANDOVER VERIFIED</text>
        </svg>`
    }
  };

  const CAPABILITY_DETAILS_EN = {
    solar: {
      title: 'Utility Solar & Grid Infrastructure',
      summary: 'End-to-end civil, structural, and high-voltage electrical engineering for solar parks, battery energy storage systems (BESS), and utility substations.',
      bullets: [
        'Fixed-tilt and single-axis tracker layout optimization with terrain grading',
        'MV collection networks, step-up substations, and grid-code compliance studies',
        'BESS pad foundations, thermal clearances, and fire-protection integration',
        'SCADA monitoring architecture and commissioning test procedures'
      ],
      scopeValue: 'Solar & Grid'
    },
    wind: {
      title: 'Wind Corridors & High-Voltage Transmission',
      summary: 'Structural foundations, access corridors, and collector substations engineered for high-wind coastal ridges and open desert plains.',
      bullets: [
        'Wind turbine gravity and rock-anchor foundation engineering',
        'Heavy-haul crane pads, internal haul roads, and drainage culverts',
        'Overhead transmission routing and underground HV cable trench design',
        'Harmonic mitigation, reactive power compensation, and protection coordination'
      ],
      scopeValue: 'Wind Energy'
    },
    hub: {
      title: 'Sustainable Civic & Industrial Facilities',
      summary: 'High-efficiency engineering campuses, operations centers, and industrial facilities combining steel-and-glass architecture with clean onsite generation.',
      bullets: [
        'Long-span structural steel framing and solar-integrated louver canopies',
        'High-efficiency HVAC, chilled-water plants, and heat-recovery MEP systems',
        'Daylight modeling, building-envelope thermal optimization, and water reuse',
        'Smart building automation and resilient microgrid backup systems'
      ],
      scopeValue: 'Sustainable Facilities'
    },
    civil: {
      title: 'Civil & Structural Infrastructure',
      summary: 'Precision bridges, transit viaducts, and deep-foundation works built for demanding environments and multi-decade service life.',
      bullets: [
        'Cable-stayed, box-girder, and composite steel-concrete bridge engineering',
        'Seismic, wind-induced vibration, and fatigue life verification',
        'Deep pile foundations, retaining structures, and coastal marine protection',
        'Independent design review, constructability staging, and inspection plans'
      ],
      scopeValue: 'Civil & Structural'
    }
  };

  // ---- Arabic content (used when the page is index2.html) ----
  const HERO_MODES_AR = {
    solar: {
      img: './solar-array.jpg',
      alt: 'محطة ألواح شمسية على نطاق المرافق تتجه نحو شمس الصباح',
      discipline: 'الطاقة الشمسية وشبكات المرافق',
      focus: 'المصفوفات الكهروضوئية ومحطات الجهد العالي',
      environment: 'الممرات الجافة عالية الإشعاع الشمسي'
    },
    wind: {
      img: './wind-grid.jpg',
      alt: 'توربينات رياح ساحلية وممر نقل كهرباء بالجهد العالي تحت ضوء ذهبي',
      discipline: 'الرياح ونقل الطاقة',
      focus: 'أساسات التوربينات وموازنة الشبكة',
      environment: 'المرتفعات الساحلية والأراضي المفتوحة'
    },
    civic: {
      img: './sustainable-hub.jpg',
      alt: 'مجمّع هندسي مستدام من الفولاذ والزجاج مع مظلات شمسية ومساحات خضراء',
      discipline: 'المنشآت المستدامة',
      focus: 'أنظمة إنشائية وكهروميكانيكية صفرية الانبعاثات',
      environment: 'مناطق الابتكار الحضرية'
    }
  };

  const svgFrom = (stages, key, label) => stages[key].svg.replace(/<text[\s\S]*?<\/text>/, label);

  const LIFECYCLE_STAGES_AR = {
    concept: {
      title: '01 · الفكرة ودراسة جدوى الموقع',
      desc: 'قبل رسم أي عارضة أو خط تغذية، نقيّم التضاريس، وموارد الشمس والرياح، والظروف الجيوتقنية، وسعة الربط بالشبكة.',
      deliverables: [
        'المسح الجيوتقني والطبوغرافي',
        'نمذجة الربط بالشبكة',
        'توقّع إنتاجية الموارد والأحمال',
        'خط الأساس البيئي ومتطلبات التصاريح'
      ],
      svg: svgFrom(LIFECYCLE_STAGES_EN, 'concept', '<text x="384" y="42" text-anchor="start" fill="#EEF3FA" font-size="12" font-family="IBM Plex Sans Arabic, sans-serif">نطاق الموقع ومحور الممر</text>')
    },
    dimensions: {
      title: '02 · الأبعاد الدقيقة والتفاوتات',
      desc: 'كل بحر إنشائي وخلوص أساسات وتباعد مجارٍ كهربائية يُصمَّم بدقة هندسية صارمة، فتُزال التعارضات قبل التصنيع.',
      deliverables: [
        'تنسيق مكاني بنمذجة BIM بمستوى LOD 400',
        'مصفوفات الخلوصات والارتدادات',
        'تحليل الأحمال الإنشائية واختبارات نفق الرياح',
        'حسابات الأحمال الحرارية وتخفيض قدرة الكابلات'
      ],
      svg: svgFrom(LIFECYCLE_STAGES_EN, 'dimensions', '<text x="210" y="20" text-anchor="middle" fill="#00B86B" font-size="11" font-family="IBM Plex Sans Arabic, sans-serif">مسافة الخلوص · العرض / التباعد</text>')
    },
    design: {
      title: '03 · التصميم الإنشائي والكهربائي والمدني',
      desc: 'حزم هندسية متعددة التخصصات توحّد أعمال الحفر المدنية، والهياكل الفولاذية، وتوزيع الطاقة بالجهد المتوسط والعالي، وأنظمة التحكم والقياس.',
      deliverables: [
        'مخططات معتمدة للتنفيذ (IFC)',
        'مخططات محطات التحويل ومرحلات الحماية',
        'تفاصيل الخرسانة المسلحة والفولاذ',
        'مواصفات أنظمة SCADA والقياس الآلي'
      ],
      svg: svgFrom(LIFECYCLE_STAGES_EN, 'design', '<text x="378" y="34" text-anchor="start" fill="#EEF3FA" font-size="12" font-family="IBM Plex Sans Arabic, sans-serif">الجملون والربط بالشبكة</text>')
    },
    commissioning: {
      title: '04 · التنفيذ الميداني والتشغيل',
      desc: 'يشرف مهندسونا على التركيب الميداني، وفحوص ضبط الجودة وتأكيدها، واختبارات الحماية، والتحقق من الأداء حتى التسليم التجاري الآمن.',
      deliverables: [
        'ضبط الجودة في الموقع والاختبارات غير الإتلافية',
        'اختبار حقن المرحلات والتزامن مع الشبكة',
        'توثيق التوأم الرقمي حسب التنفيذ الفعلي',
        'تسليم التشغيل والصيانة'
      ],
      svg: svgFrom(LIFECYCLE_STAGES_EN, 'commissioning', '<text x="384" y="38" text-anchor="start" fill="#EEF3FA" font-size="12" font-family="IBM Plex Sans Arabic, sans-serif">قياس مباشر وتسليم موثّق</text>')
    }
  };

  const CAPABILITY_DETAILS_AR = {
    solar: {
      title: 'الطاقة الشمسية وبنية الشبكات',
      summary: 'هندسة مدنية وإنشائية وكهربائية متكاملة بالجهد العالي لمحطات الطاقة الشمسية، وأنظمة تخزين الطاقة بالبطاريات (BESS)، ومحطات التحويل.',
      bullets: [
        'تحسين تخطيط الهياكل الثابتة والمتتبعات أحادية المحور مع تسوية التضاريس',
        'شبكات تجميع الجهد المتوسط، ومحطات رفع الجهد، ودراسات الامتثال لكود الشبكة',
        'قواعد أنظمة BESS، والخلوصات الحرارية، وتكامل أنظمة الحماية من الحريق',
        'بنية مراقبة SCADA وإجراءات اختبارات التشغيل'
      ],
      scopeValue: 'الطاقة الشمسية والشبكات'
    },
    wind: {
      title: 'ممرات الرياح ونقل الطاقة بالجهد العالي',
      summary: 'أساسات إنشائية، وممرات وصول، ومحطات تجميع مصمّمة للمرتفعات الساحلية شديدة الرياح والسهول الصحراوية المفتوحة.',
      bullets: [
        'هندسة أساسات التوربينات الثقالية والمثبّتة في الصخر',
        'منصات الرافعات الثقيلة، والطرق الداخلية، وعبّارات التصريف',
        'تخطيط مسارات النقل الهوائية وتصميم خنادق كابلات الجهد العالي الأرضية',
        'معالجة التوافقيات، وتعويض القدرة غير الفعّالة، وتنسيق الحماية'
      ],
      scopeValue: 'طاقة الرياح'
    },
    hub: {
      title: 'المنشآت المدنية والصناعية المستدامة',
      summary: 'مجمّعات هندسية ومراكز تشغيل ومنشآت صناعية عالية الكفاءة تجمع عمارة الفولاذ والزجاج مع توليد طاقة نظيفة في الموقع.',
      bullets: [
        'هياكل فولاذية طويلة البحور ومظلات كاسرات شمسية مدمجة',
        'أنظمة تكييف عالية الكفاءة، ومحطات مياه مبرّدة، وأنظمة كهروميكانيكية لاستعادة الحرارة',
        'نمذجة الإضاءة الطبيعية، وتحسين الأداء الحراري لغلاف المبنى، وإعادة استخدام المياه',
        'أتمتة المباني الذكية وأنظمة احتياطية مرنة بالشبكات المصغّرة'
      ],
      scopeValue: 'المنشآت المستدامة'
    },
    civil: {
      title: 'البنية التحتية المدنية والإنشائية',
      summary: 'جسور دقيقة، وجسور علوية للنقل، وأعمال أساسات عميقة مصمّمة للبيئات الصعبة ولعمر خدمة يمتد لعقود.',
      bullets: [
        'هندسة الجسور المعلّقة بالكابلات والصندوقية والمركّبة من الفولاذ والخرسانة',
        'التحقق من الأحمال الزلزالية واهتزازات الرياح وعمر الكلال',
        'أساسات الخوازيق العميقة، والجدران الاستنادية، والحماية البحرية الساحلية',
        'مراجعة تصميم مستقلة، ومراحل قابلية التنفيذ، وخطط الفحص'
      ],
      scopeValue: 'الأعمال المدنية والإنشائية'
    }
  };

  const UI = IS_AR ? {
    overlayOn: 'طبقة المخطط: مُفعّلة',
    overlayOff: 'طبقة المخطط: مُطفأة',
    copied: 'تم النسخ',
    copyFail: 'حدّد النص أعلاه لنسخه',
    briefTitle: 'ملخص مشروع إكو إكس للهندسة',
    contact: 'جهة التواصل', notSpecified: 'غير محدد',
    disciplines: 'التخصصات', general: 'استشارة هندسية عامة', listSep: '، ',
    stage: 'مرحلة التنفيذ', site: 'الموقع / المنطقة', tbc: 'يُحدَّد لاحقاً',
    notes: 'ملاحظات النطاق', notesDefault: 'مطلوب استشارة فنية أولية.'
  } : {
    overlayOn: 'Blueprint Overlay: On',
    overlayOff: 'Blueprint Overlay: Off',
    copied: 'Copied to Clipboard',
    copyFail: 'Select text above to copy',
    briefTitle: 'ECOX ENGINEERING BRIEF',
    contact: 'Contact', notSpecified: 'Not specified',
    disciplines: 'Disciplines', general: 'General Engineering Advisory', listSep: ', ',
    stage: 'Delivery Stage', site: 'Site / Region', tbc: 'To be confirmed',
    notes: 'Scope Notes', notesDefault: 'Initial technical consultation requested.'
  };

  const HERO_MODES = IS_AR ? HERO_MODES_AR : HERO_MODES_EN;
  const LIFECYCLE_STAGES = IS_AR ? LIFECYCLE_STAGES_AR : LIFECYCLE_STAGES_EN;
  const CAPABILITY_DETAILS = IS_AR ? CAPABILITY_DETAILS_AR : CAPABILITY_DETAILS_EN;

  // Sticky header elevation
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation drawer
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero mode switcher
  const heroImg = document.getElementById('hero-img');
  const heroDiscipline = document.getElementById('tel-discipline');
  const heroFocus = document.getElementById('tel-focus');
  const heroEnv = document.getElementById('tel-env');
  document.querySelectorAll('.switcher-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modeKey = btn.dataset.mode;
      const mode = HERO_MODES[modeKey];
      if (!mode) return;
      document.querySelectorAll('.switcher-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (heroImg) {
        heroImg.style.opacity = '0.35';
        setTimeout(() => {
          heroImg.src = mode.img;
          heroImg.alt = mode.alt;
          heroImg.style.opacity = '1';
        }, 160);
      }
      if (heroDiscipline) heroDiscipline.textContent = mode.discipline;
      if (heroFocus) heroFocus.textContent = mode.focus;
      if (heroEnv) heroEnv.textContent = mode.environment;
    });
  });

  // Lifecycle stage switcher
  const stageSchematic = document.getElementById('stage-schematic');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageDeliverables = document.getElementById('stage-deliverables');
  document.querySelectorAll('.stage-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = LIFECYCLE_STAGES[btn.dataset.stage];
      if (!stage) return;
      document.querySelectorAll('.stage-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      if (stageSchematic) stageSchematic.innerHTML = stage.svg;
      if (stageTitle) stageTitle.textContent = stage.title;
      if (stageDesc) stageDesc.textContent = stage.desc;
      if (stageDeliverables) {
        stageDeliverables.innerHTML = stage.deliverables.map((d) => `<li>${d}</li>`).join('');
      }
    });
  });

  // Capability inspection modal
  const modal = document.getElementById('cap-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalList = document.getElementById('modal-list');
  const modalApply = document.getElementById('modal-apply');
  const modalClose = document.getElementById('modal-close');
  let activeModalScope = '';

  const closeModal = () => {
    if (modal) modal.classList.remove('is-open');
  };

  document.querySelectorAll('.cap-inspect').forEach((btn) => {
    btn.addEventListener('click', () => {
      const detail = CAPABILITY_DETAILS[btn.dataset.cap];
      if (!detail || !modal) return;
      activeModalScope = detail.scopeValue;
      if (modalTitle) modalTitle.textContent = detail.title;
      if (modalSummary) modalSummary.textContent = detail.summary;
      if (modalList) modalList.innerHTML = detail.bullets.map((b) => `<li>${b}</li>`).join('');
      modal.classList.add('is-open');
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  if (modalApply) {
    modalApply.addEventListener('click', () => {
      if (activeModalScope) {
        document.querySelectorAll('.scope-chip').forEach((chip) => {
          if (chip.dataset.scope === activeModalScope) {
            chip.classList.add('is-selected');
            chip.setAttribute('aria-pressed', 'true');
          }
        });
      }
      closeModal();
      const contactSection = document.getElementById('contact');
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Portfolio category filter & blueprint layer toggle
  const projectTiles = document.querySelectorAll('.project-tile');
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      projectTiles.forEach((tile) => {
        const match = cat === 'all' || tile.dataset.category === cat;
        tile.classList.toggle('is-hidden', !match);
      });
    });
  });

  const layerToggle = document.getElementById('layer-toggle');
  if (layerToggle) {
    layerToggle.addEventListener('click', () => {
      const next = layerToggle.getAttribute('aria-pressed') !== 'true';
      layerToggle.setAttribute('aria-pressed', String(next));
      layerToggle.textContent = next ? UI.overlayOn : UI.overlayOff;
      projectTiles.forEach((tile) => tile.classList.toggle('show-blueprint', next));
    });
  }

  // Interactive Project Brief Builder
  document.querySelectorAll('.scope-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const active = chip.classList.toggle('is-selected');
      chip.setAttribute('aria-pressed', String(active));
    });
  });

  const briefForm = document.getElementById('brief-form');
  const briefOutput = document.getElementById('brief-output');
  const briefText = document.getElementById('brief-text');
  const copyBriefBtn = document.getElementById('copy-brief');

  if (briefForm && briefOutput && briefText) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedScopes = Array.from(document.querySelectorAll('.scope-chip.is-selected'))
        .map((c) => c.dataset.scope);
      const name = document.getElementById('f-name').value.trim();
      const org = document.getElementById('f-org').value.trim();
      const stage = document.getElementById('f-stage').value;
      const location = document.getElementById('f-location').value.trim();
      const notes = document.getElementById('f-notes').value.trim();

      const summary = [
        UI.briefTitle,
        `${UI.contact}: ${name || UI.notSpecified}${org ? ' · ' + org : ''}`,
        `${UI.disciplines}: ${selectedScopes.length ? selectedScopes.join(UI.listSep) : UI.general}`,
        `${UI.stage}: ${stage}`,
        `${UI.site}: ${location || UI.tbc}`,
        `${UI.notes}: ${notes || UI.notesDefault}`
      ].join('\n');

      briefText.textContent = summary;
      briefOutput.classList.add('is-visible');
    });
  }

  if (copyBriefBtn && briefText) {
    copyBriefBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(briefText.textContent);
        const orig = copyBriefBtn.textContent;
        copyBriefBtn.textContent = UI.copied;
        setTimeout(() => { copyBriefBtn.textContent = orig; }, 1800);
      } catch {
        copyBriefBtn.textContent = UI.copyFail;
      }
    });
  }

  // Scroll reveal (visible by default; only elements below the fold animate in)
  const revealEls = document.querySelectorAll('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    });
  }
})();
