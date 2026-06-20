// ===================== LOADER =====================
(function(){
  const fill = document.getElementById('loaderFill');
  const pct = document.getElementById('loaderPct');
  const loader = document.getElementById('loader');
  let p = 0;
  const interval = setInterval(()=>{
    p += Math.random()*18;
    if(p >= 100){ p = 100; clearInterval(interval); }
    fill.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
    if(p === 100){
      setTimeout(()=> loader.classList.add('hidden'), 350);
    }
  }, 180);
})();

// ===================== CUSTOM CURSOR =====================
(function(){
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if(!dot) return;
  let mouseX=0, mouseY=0, ringX=0, ringY=0;

  window.addEventListener('mousemove', e=>{
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX+'px';
    dot.style.top = mouseY+'px';
  });

  function animateRing(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX+'px';
    ring.style.top = ringY+'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .project-card, .skill-card, .testimonial-card, input, textarea, .pillar, .timeline-item, .process-step-card').forEach(el=>{
    el.addEventListener('mouseenter', ()=>ring.classList.add('grow'));
    el.addEventListener('mouseleave', ()=>ring.classList.remove('grow'));
  });
})();

// ===================== GRADIENT ORB FOLLOW =====================
(function(){
  const orb = document.getElementById('orb');
  if(!orb) return;
  let targetX = window.innerWidth/2, targetY = window.innerHeight/2;
  window.addEventListener('mousemove', e=>{
    targetX = e.clientX; targetY = e.clientY;
    orb.style.left = targetX + 'px';
    orb.style.top = targetY + 'px';
  });
})();

// ===================== PARTICLES =====================
(function(){
  const container = document.getElementById('particles');
  if(!container) return;
  const count = window.innerWidth < 760 ? 18 : 40;
  for(let i=0;i<count;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random()*3 + 1;
    p.style.width = size+'px';
    p.style.height = size+'px';
    p.style.left = Math.random()*100 + 'vw';
    p.style.bottom = '-10px';
    p.style.animationDuration = (Math.random()*20 + 15) + 's';
    p.style.animationDelay = (Math.random()*20) + 's';
    container.appendChild(p);
  }
})();

// ===================== SCROLL PROGRESS =====================
(function(){
  const progress = document.getElementById('progress');
  window.addEventListener('scroll', ()=>{
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progress.style.width = pct + '%';
  });
})();

// ===================== SCROLL REVEAL =====================
(function(){
  const els = document.querySelectorAll('.reveal, .reveal-stagger');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  els.forEach(el=>obs.observe(el));
})();

// ===================== TYPING ANIMATION =====================
(function(){
  const el = document.getElementById('typed');
  if(!el) return;
  const phrases = [
    'Graphic Designer & Creative Visual Designer',
    'Brand Identity • Social Media • Print',
    'Turning briefs into visuals worth noticing'
  ];
  let phraseIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const current = phrases[phraseIndex];
    if(!deleting){
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === current.length){
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === 0){
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 30 : 55);
  }
  tick();
})();

// ===================== ANIMATED STATS COUNT =====================
(function(){
  const stats = document.querySelectorAll('.stat .num');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const interval = setInterval(()=>{
          cur += step;
          if(cur >= target){ cur = target; clearInterval(interval); }
          el.textContent = cur + (cur === target ? '+' : '');
        }, 35);
        obs.unobserve(el);
      }
    });
  }, {threshold:0.5});
  stats.forEach(el=>obs.observe(el));
})();

// ===================== TIMELINE FILL + DOTS =====================
(function(){
  const timeline = document.querySelector('.timeline');
  const fill = document.getElementById('timelineFill');
  const items = document.querySelectorAll('.timeline-item');
  if(!timeline) return;

  const itemObs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, {threshold:0.4});
  items.forEach(el=>itemObs.observe(el));

  window.addEventListener('scroll', ()=>{
    const rect = timeline.getBoundingClientRect();
    const vh = window.innerHeight;
    let pct = (vh*0.6 - rect.top) / rect.height * 100;
    pct = Math.max(0, Math.min(100, pct));
    fill.style.height = pct + '%';
  });
})();

// ===================== MAGNETIC BUTTONS =====================
(function(){
  document.querySelectorAll('.magnetic').forEach(wrap=>{
    const btn = wrap.querySelector('a, button');
    if(!btn) return;
    wrap.addEventListener('mousemove', e=>{
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      btn.style.transform = `translate(${x*0.25}px, ${y*0.35}px)`;
    });
    wrap.addEventListener('mouseleave', ()=>{
      btn.style.transform = 'translate(0,0)';
    });
  });
})();


// ===================== CONTACT FORM =====================
(function(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Message Sent ✓';
    btn.style.opacity = '0.7';
    setTimeout(()=>{
      btn.textContent = original;
      btn.style.opacity = '1';
      form.reset();
    }, 2200);
  });
})();

// ===================== PROJECT MODAL DATA =====================
const PROJECT_DATA = {
  bakery: {
    tag: 'Project 01 — Branding',
    title: 'Whisk & Wonderz Bakery',
    img: 'assests/web/bakery.jpg',
    problem: 'A bakery concept needed a cohesive visual identity that felt warm and artisanal across social platforms and print — starting from nothing but a name and a vibe.',
    process: 'Logo first, then color & banners, then brochure',
    palette: 'Warm orange, deep brown, cream',
    type: 'Serif display + clean sans body',
    result: 'Delivered a logo, Facebook and LinkedIn banners, and a brochure — all sharing one warm, consistent visual language built in Photoshop and Canva.',
    learning: 'Locking the color palette and logo first made every other asset faster and more consistent to design.',
    tags: ['Logo','Social Banners','Brochure','Photoshop','Canva']
  },
  hostel: {
    tag: 'Project 02 — Campaign',
    title: 'Student Hostel Campaign',
    img: 'assests/web/hostelvalley.jpg',
    problem: 'HostelValley needed promotional assets that spoke directly to university students searching for housing — friendly, clear, and trustworthy.',
    process: 'Audience research, layout sketches, final banner & posts',
    palette: 'Soft blue, white, warm neutrals',
    type: 'Bold serif headline + sans-serif body',
    result: 'A primary banner and two social media posts highlighting student-life themes with clear visuals and an easy-to-scan layout.',
    learning: 'For platform-search products, leading with the use-case (student life) builds trust faster than leading with the brand name.',
    tags: ['Banner','Social Posts','Canva']
  },
  techzilla1: {
    tag: 'Project 03 — Branding',
    title: 'Corporate Branding — Logos & Identity',
    img: 'assests/web/techzilla1.jpg',
    problem: 'A digital solutions company needed a logo and brand sheet that read as modern and tech-forward without feeling generic.',
    process: 'Logo concepts, refinement, business card layout',
    palette: 'Blue-violet gradient, white, dark navy',
    type: 'Geometric sans-serif',
    result: 'A finalized logo mark and supporting business card / brand sheet layout with consistent spacing and color use.',
    learning: 'Gradient marks need a flat single-color fallback for small sizes — built that into the final delivery.',
    tags: ['Logo','Identity','Brand Sheet']
  },
  techzilla2: {
    tag: 'Project 04 — Branding',
    title: 'Corporate Branding — Posters & Banners',
    img: 'assests/web/techzilla2.jpg',
    problem: 'Following the logo work, the same company needed promotional banners for a healthcare-focused product line, keeping the brand consistent.',
    process: 'Apply existing brand system to new banner formats',
    palette: 'Blue-violet gradient, white, dark navy',
    type: 'Geometric sans-serif',
    result: 'Promotional banners and a refined logo treatment applied consistently across the new materials.',
    learning: 'Reusing an established color and type system made the second round of deliverables much faster to produce.',
    tags: ['Posters','Banners','Branding']
  },
  mlsa: {
    tag: 'Project 05 — Community',
    title: 'MLSA Community Posters',
    img: 'assests/web/mlsa.jpg',
    problem: 'The university\'s Microsoft Learn Student Ambassadors chapter needed a series of event posters that stayed recognizable across very different event topics.',
    process: 'Template system, per-event customization, review',
    palette: 'MLSA blue/purple brand colors, white',
    type: 'Bold sans-serif headlines',
    result: 'A set of posters for chapter events with clear messaging, consistent branding, and strong visual hierarchy for quick recognition.',
    learning: 'Building a flexible template up front made it easy to turn around new event posters quickly without losing consistency.',
    tags: ['Event Posters','Visual Hierarchy','Canva']
  },
  syncrobyte: {
    tag: 'Project 06 — Internship',
    title: 'Syncrobytes Internship Work',
    img: 'assests/web/syncrobyte.jpg',
    problem: 'As a design intern, I needed to produce onboarding and brand content quickly while matching an existing company visual style.',
    process: 'Study existing brand assets, draft, review with team',
    palette: 'Company brand blues and neutrals',
    type: 'Existing company typeface system',
    result: 'Welcome and onboarding graphics for new interns, delivered in a clean, professional style matching the company\'s visual identity.',
    learning: 'Working within someone else\'s established brand system taught me to prioritize consistency over personal style choices.',
    tags: ['Brand Content','Internship','Visuals']
  },
  menus: {
    tag: 'Project 07 — Print',
    title: 'Restaurant Menu Designs',
    img: 'assests/web/menus.jpg',
    problem: 'Two restaurant menu concepts needed layouts that stayed readable and appetizing even with dense item listings.',
    process: 'Grid structure, food photography placement, pricing layout',
    palette: 'Deep red, cream, gold accents',
    type: 'Serif headers + clean sans body for prices',
    result: 'Two complete menu layouts with clear sections (starters, mains, desserts, drinks) and consistent pricing alignment.',
    learning: 'A strict grid for prices and item names made the layout far easier to scan than free-form placement.',
    tags: ['Layout','Print','Photoshop']
  },
  magazine: {
    tag: 'Project 08 — Editorial',
    title: 'Cybersecurity Magazine Design',
    img: 'assests/web/magazine1.jpg',
    problem: 'A magazine on cybersecurity topics needed a cover and interior layout that felt technical and trustworthy without being intimidating.',
    process: 'Cover concept, infographic design, contents page layout',
    palette: 'Dark navy, cyan, white',
    type: 'Bold tech-style display + readable sans body',
    result: 'A cover design, an infographic spread of cybersecurity threat categories, and a color-coded contents page.',
    learning: 'Color-coding sections on the contents page made a dense topic feel much more navigable.',
    tags: ['Cover Design','Infographic','Contents Page','Illustrator']
  },
  practice1: {
    tag: 'Personal Practice',
    title: 'Character Poster Composition',
    img: 'assests/web/avengers.jpg',
    problem: 'A self-directed exercise to practice bold typography paired with character-based imagery and dynamic composition.',
    process: 'Layout exploration using existing reference imagery',
    palette: 'High-contrast dark tones with bright accent type',
    type: 'Bold condensed display type',
    result: 'A set of poster compositions exploring how large type interacts with character imagery and negative space.',
    learning: 'Practiced balancing oversized type against busy imagery without losing legibility.',
    tags: ['Typography','Composition','Practice']
  },
  practice2: {
    tag: 'Personal Practice',
    title: 'Product Advertising Layouts',
    img: 'assests/web/productposters.jpg',
    problem: 'Practice exercise focused on product-style advertising layouts — lighting, framing, and promotional text placement.',
    process: 'Studying reference ads, recreating layout structure',
    palette: 'Warm neutrals and deep contrast backgrounds',
    type: 'Elegant script + minimal sans-serif',
    result: 'A set of product-poster layouts exploring podium staging, lighting direction, and promotional copy placement.',
    learning: 'Practiced how negative space and lighting direction guide attention toward a product.',
    tags: ['Product Shots','Lighting','Practice']
  },
  practice3: {
    tag: 'Personal Practice',
    title: 'Theme-Based Poster Set',
    img: 'assests/web/posters3.jpg',
    problem: 'A set of practice posters exploring how color grading and mood shift a layout across very different themes.',
    process: 'Mood exploration, color grading, layout per theme',
    palette: 'Theme-dependent — desaturated darks to high-contrast neon',
    type: 'Theme-matched display fonts',
    result: 'Three posters with distinct moods, each using color and type choices suited to its theme.',
    learning: 'Practiced adapting an entire visual language — color, type, texture — to match a theme\'s tone.',
    tags: ['Color Grading','Mood','Practice']
  }
};

// ===================== PROJECT MODAL =====================
(function(){
  const overlay = document.getElementById('modalOverlay');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalProblem = document.getElementById('modalProblem');
  const modalProcess = document.getElementById('modalProcess');
  const modalPalette = document.getElementById('modalPalette');
  const modalType = document.getElementById('modalType');
  const modalResult = document.getElementById('modalResult');
  const modalLearning = document.getElementById('modalLearning');
  const modalTags = document.getElementById('modalTags');

  document.querySelectorAll('.project-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const data = PROJECT_DATA[card.dataset.project];
      if(!data) return;
      modalImg.src = data.img;
      modalImg.alt = data.title;
      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalProblem.textContent = data.problem;
      modalProcess.textContent = data.process;
      modalPalette.textContent = data.palette;
      modalType.textContent = data.type;
      modalResult.textContent = 'Result: ' + data.result;
      modalLearning.textContent = 'Key learning: ' + data.learning;
      modalTags.innerHTML = data.tags.map(t=>`<span>${t}</span>`).join('');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', e=>{ if(e.target===overlay) closeModal(); });
  window.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
})();

// ===================== PARALLAX ON HERO GRID =====================
(function(){
  const grid = document.querySelector('.hero-grid-bg');
  if(!grid) return;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    grid.style.transform = `translateY(${y * 0.3}px)`;
  });
})();
