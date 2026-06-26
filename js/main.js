/* ─────────────────────────────────────────────
   CONFIG — 여기에서 내용을 수정하세요!
───────────────────────────────────────────── */

const SKILLS = [
  { name: 'Java',        pct: 80 },
  { name: 'Spring Boot', pct: 80 },
  { name: 'MySQL / PostgreSQL', pct: 80 },
  { name: 'AWS',         pct: 80 },
  { name: 'HTML, CSS, JS', pct: 80 },
  { name: 'react',         pct: 60 },
  { name: 'git',         pct: 80 },
  
  // { name: 'Kubernetes', pct: 50 },  // 필요시 주석 해제
];

const EXPERIENCES = [
  {
    icon: '💼',
    role: '학생',
    company: '홍익대학교',
    period: '2018.03 — 2025.08',
    desc: '홍익대학교 컴퓨터공학과 졸업',
    tags: ['컴퓨터공학', '자료구조', '알고리즘'],
  },
  {
    icon: '💼',
    role: '교육생',
    company: '멋쟁이사자처럼 백엔드 17기',
    period: '2025.05 — 2025.11',
    desc: '백엔드 개발자가 되기 위한 과정을 수료하였습니다',
    tags: ['Java', 'Spring Boot', 'MySQL', 'PostgreSQL'],
  },
  {
    icon: '💼',
    role: '정보보안실 인턴',
    company: '(주) 팬택씨앤아이 ',
    period: '2026.04 — 2026.05',
    desc: '정보보안실 인턴으로 보안과 인프라 업무에 대하여 근무를 도왔습니다. 피싱 메일 훈련 시스템의 클론 페이지를 HTML로 구현하여 임직원 보안 훈련 캠페인에 활용하였으며, chatGPT, Gemini와 같은 AI LLM 모델들을 활용할 때 회사 정보들을 학습시키지 않도록 가이드도 작성하였습니다.',
    tags: ['정보보안', '인프라', 'HTML', 'CSS', 'JavaScript', 'AWS'],
  },
  // 경력 추가 예시:
  // {
  //   icon: '🏢',
  //   role: '직무 / 역할',
  //   company: '회사명',
  //   period: '2023.01 — 2023.12',
  //   desc: '담당 업무 설명을 입력하세요.',
  //   tags: ['Java', 'Spring Boot'],
  // },
];

const CERTIFICATIONS = [
  {
    icon: '📜',
    name: 'SQLD',
    issuer: '한국데이터산업진흥원',
    date: '2025.09',
    desc: '데이터베이스 설계 및 운영 관리 역량을 검증하는 국가기술자격입니다.',
    link: '',  // 🔧 자격증 확인 링크 (없으면 빈 문자열)
  },
  // 자격증 추가 예시:
  // {
  //   icon: '🎓',
  //   name: '자격증명',
  //   issuer: '발급 기관',
  //   date: '2024.01',
  //   desc: '자격증 설명을 입력하세요.',
  //   link: 'https://...',
  // },
];

const PROJECTS = [
  {
    icon: '🛒',
    name: 'travel_hub [TEAM_PROJECT]',
    desc: 'Spring Boot 기반 이커머스 RESTful API. 주문, 결제, 재고 관리 기능 구현.',
    tags: ['Java', 'Spring Boot', 'JPA', 'MySQL'],
    lang: 'Java',
    langClass: 'lang-java',
    stars: 12,
    github: 'https://github.com/hyun-98/travel_hub.git',  // 🔧 변경
  },
  {
    icon: '⚡',
    name: 'music_playlist_web [TEAM_PROJECT]',
    desc: 'WebSocket과 Redis Pub/Sub을 활용한 실시간 채팅 서버.',
    tags: ['Spring', 'WebSocket', 'Redis'],
    lang: 'Java',
    langClass: 'lang-java',
    stars: 8,
    github: 'https://github.com/hyun-98/music_playlist_web.git',  // 🔧 변경
  },
  {
    icon: '🔐',
    name: 'clone pages template [SOLO_PROJECT]',
    desc: '사내 보안 인식 제고를 위한 피싱 메일 훈련 시스템의 클론 페이지를 HTML로 구현했습니다.\n실제 피싱 공격 패턴을 모사한 랜딩 페이지를 제작하여 임직원 보안 훈련 캠페인에 활용했습니다.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    lang: 'HTML',
    langClass: 'lang-html',
    stars: 15,
    github: 'https://github.com/hyun-98/Gophish-pages.git',   // 🔧 변경
  },
  // 프로젝트 추가 예시:
  // {
  //   icon: '📦',
  //   name: 'my-project',
  //   desc: '프로젝트 설명을 여기에 입력하세요.',
  //   tags: ['Java', 'Spring Boot'],
  //   lang: 'Java',
  //   langClass: 'lang-java',
  //   stars: 0,
  //   github: 'https://github.com/your-github/my-project',
  // },
];

/* ─────────────────────────────────────────────
   RENDER
───────────────────────────────────────────── */

document.getElementById('year').textContent = new Date().getFullYear();

// Skills
const sl = document.getElementById('skillsList');
SKILLS.forEach(s => {
  const div = document.createElement('div');
  div.className = 'skill-item';
  div.innerHTML = `
    <span class="skill-name">${s.name}</span>
    <div class="skill-bar"><div class="skill-fill" data-w="${s.pct}"></div></div>
    <span class="skill-pct">${s.pct}%</span>
  `;
  sl.appendChild(div);
});

// Experience
const eg = document.getElementById('experienceGrid');
EXPERIENCES.forEach(e => {
  const card = document.createElement('div');
  card.className = 'info-card';
  card.innerHTML = `
    <div class="card-top">
      <div class="card-icon-wrap">${e.icon}</div>
      <span class="card-badge">${e.period}</span>
    </div>
    <div class="card-name">${e.role}</div>
    <div class="card-subtitle">${e.company}</div>
    <div class="card-desc">${e.desc}</div>
    <div class="card-tags">${e.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
  `;
  eg.appendChild(card);
});

// Projects
const pg = document.getElementById('projectsGrid');
PROJECTS.forEach(p => {
  const a = document.createElement('a');
  a.href = p.github;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.className = 'info-card';
  a.innerHTML = `
    <div class="card-top">
      <div class="card-icon-wrap">${p.icon}</div>
      <svg class="card-link-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483
          0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466
          -.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832
          .092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688
          -.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0
          012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595
          1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012
          2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    </div>
    <div class="card-name">${p.name}</div>
    <div class="card-desc">${p.desc}</div>
    <div class="card-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    <div class="card-meta">
      <span class="meta-item"><span class="lang-dot ${p.langClass}"></span>${p.lang}</span>
      <span class="meta-item">★ ${p.stars}</span>
    </div>
  `;
  pg.appendChild(a);
});

// Certifications
const cg = document.getElementById('certificationsGrid');
CERTIFICATIONS.forEach(c => {
  const el = c.link
    ? Object.assign(document.createElement('a'), {
        href: c.link,
        target: '_blank',
        rel: 'noopener noreferrer',
      })
    : document.createElement('div');
  el.className = 'info-card';
  el.innerHTML = `
    <div class="card-top">
      <div class="card-icon-wrap">${c.icon}</div>
      ${c.link ? `
      <svg class="card-link-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M14 3h7v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H14V3z"/>
        <path d="M5 5h6V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-6h-2v6H5V5z"/>
      </svg>` : `<span class="card-badge">${c.date}</span>`}
    </div>
    <div class="card-name">${c.name}</div>
    <div class="card-subtitle">${c.issuer}${c.link ? ` · ${c.date}` : ''}</div>
    <div class="card-desc">${c.desc}</div>
  `;
  cg.appendChild(el);
});

/* ─────────────────────────────────────────────
   TYPING ANIMATION
───────────────────────────────────────────── */
const phrases = ['whoami', 'Backend Developer', 'hyun-98.dev'];
let pi = 0, ci = 0, del = false;
const el = document.getElementById('typeTarget');
const tc = document.getElementById('typeCursor');

function type() {
  const cur = phrases[pi];
  el.textContent = del ? cur.slice(0, --ci) : cur.slice(0, ++ci);
  if (!del && ci === cur.length) {
    del = true;
    tc.style.display = 'none';
    setTimeout(type, 1800);
    return;
  }
  if (del && ci === 0) {
    del = false;
    pi = (pi + 1) % phrases.length;
    tc.style.display = 'inline-block';
  }
  setTimeout(type, del ? 55 : 95);
}
type();

/* ─────────────────────────────────────────────
   SKILL BAR ANIMATION (Intersection Observer)
───────────────────────────────────────────── */
const bars = document.querySelectorAll('.skill-fill');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.w + '%';
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => obs.observe(b));

/* ─────────────────────────────────────────────
   NAV MOBILE MENU
───────────────────────────────────────────── */
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
}
