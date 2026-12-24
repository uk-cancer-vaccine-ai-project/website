const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});

const filterButtons = document.querySelectorAll('.filter-button');
const people = document.querySelectorAll('.person');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    const filter = button.dataset.filter;
    document.querySelectorAll('.person').forEach((person) => {
      person.hidden = filter !== 'all' && !person.dataset.group.split(' ').includes(filter);
    });
    showTeamIntro(filter);
    if (filter === 'all') randomiseTeam();
    else randomiseTeamGroup(filter);
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const newsSection = document.querySelector('#news');
const statisticsSection = document.querySelector('.stats-section');
if (newsSection && statisticsSection) {
  statisticsSection.before(newsSection);
}

const statisticCopy = [
  ['Research investment', 'Supporting a national programme in AI-enabled cancer vaccine discovery.'],
  ['GPU hours', 'Advanced UK supercomputing capacity for cancer immunology analysis.'],
  ['Candidate peptides analysed', 'Building a deeper understanding of cancer targets and immune response.'],
  ['Cancer types investigated', 'Creating knowledge with potential relevance across many forms of cancer.'],
  ['Cancer antigen classes explored', 'Mapping biological signals that can inform future vaccine design.'],
  ['Connected scientific pillars', 'Predict, Prove, Build and Benefit, working as one learning system.']
];
if (statisticsSection) {
  const grid = statisticsSection.querySelector('.stats-grid');
  const heading = document.createElement('div');
  heading.className = 'stats-introduction shell';
  heading.innerHTML = '<p class="eyebrow">Programme at a glance</p><h2>The scale of the programme.</h2><p>A national effort bringing together artificial intelligence, immunology, robotics and clinical science to accelerate the discovery of more precise cancer vaccines.</p>';
  statisticsSection.prepend(heading);
  grid?.querySelectorAll('article').forEach((card, index) => {
    const number = index === 0 ? '£9m' : (card.querySelector('strong')?.textContent || '');
    const copy = statisticCopy[index] || ['', ''];
    card.innerHTML = `<strong>${number}</strong><h3>${copy[0]}</h3><p>${copy[1]}</p>`;
  });
  const orderedStatistics = [3, 0, 2, 1, 4, 5];
  const cards = [...(grid?.querySelectorAll('article') || [])];
  orderedStatistics.forEach((index) => grid?.append(cards[index]));
}

const newsStories = [
  'news/royal-college-physicians-recognition/',
  'news/bristol-supercomputing-award/',
  'news/robotics-autonomous-lab/'
];
document.querySelectorAll('.news-card').forEach((card, index) => {
  card.href = newsStories[index] || '#news';
  card.removeAttribute('target');
  card.removeAttribute('rel');
});
document.querySelector('.news-archive')?.remove();

const newsStyle = document.createElement('style');
newsStyle.textContent = `.news-archive{padding:0 0 112px;background:var(--paper)}.news-story{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.85fr);gap:62px;padding:76px 0;border-top:1px solid var(--line);scroll-margin-top:94px}.news-story:first-child{border-top:0}.news-story h2{font-size:clamp(2rem,3.4vw,3.35rem);margin-bottom:27px}.news-story-copy p{margin-top:18px;font-size:1.03rem}.news-story .news-lead{font-size:1.32rem;font-weight:300;line-height:1.42;margin-top:0}.news-story figure{margin:0;align-self:start}.news-story img{display:block;width:100%;max-height:470px;object-fit:cover}.news-story figcaption{background:#fff;padding:14px 16px;font-size:.84rem;color:#5d6982}.news-story blockquote{margin:28px 0;padding:24px 0;border-top:2px solid var(--orange);border-bottom:1px solid var(--line);font-size:1.23rem;font-weight:300;line-height:1.4}.news-story cite{display:block;font-size:.82rem;font-style:normal;margin-top:14px;color:#5d6982}.stats-section{padding:92px 0 0}.stats-introduction{padding-bottom:42px;display:grid;grid-template-columns:1.05fr .95fr;gap:32px;align-items:end}.stats-introduction .eyebrow{grid-column:1/-1;margin:0;color:#ffd053}.stats-introduction h2{font-size:clamp(2.5rem,4.6vw,4.3rem);max-width:600px}.stats-introduction>p:last-child{font-size:1.12rem;font-weight:300;line-height:1.5;max-width:500px}.stats-grid{padding-top:0}.stats-grid article{padding:34px 27px 38px;min-height:255px;display:flex;flex-direction:column;justify-content:flex-end}.stats-grid strong{font-size:clamp(3.2rem,5vw,5.2rem);letter-spacing:-.07em}.stats-grid h3{margin:23px 0 9px;font-size:1.1rem;font-weight:400;letter-spacing:-.02em}.stats-grid p{margin:0;color:#dbe4f8;font-size:.87rem;line-height:1.5;max-width:255px}.stage span,.science-grid span{display:block;font-size:1.35rem;line-height:1;letter-spacing:-.03em}.stage span{color:#ffd053}.science-grid span{margin-bottom:8px}@media(max-width:800px){.news-story{grid-template-columns:1fr;gap:28px;padding:55px 0}.news-story figure{max-width:700px}.stats-introduction{grid-template-columns:1fr;gap:17px}.stats-grid article{min-height:220px}}`;
document.head.append(newsStyle);

const teamLayoutStyle = document.createElement('style');
teamLayoutStyle.textContent = `.team-grid{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:800px){.team-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.team-grid{grid-template-columns:1fr}}`;
document.head.append(teamLayoutStyle);

const featuredProfiles = document.querySelectorAll('.new-profiles .profile-card');
featuredProfiles.forEach((card) => {
  const name = card.querySelector('h3')?.textContent;
  const role = card.querySelector('p');
  if (name === 'Robert Watson' && role) role.textContent = 'Academic Clinical Lecturer';
});

people.forEach((person) => {
  if (person.querySelector('h3')?.textContent === 'Mr Michael Bryan') {
    const role = person.querySelector('p');
    if (role) role.textContent = 'DPhil Student';
  }
  if (person.querySelector('h3')?.textContent === 'Ms Ummi Abdullah') {
    person.querySelector('h3').textContent = 'Dr Ummi Abdullah';
  }
});

const portraits = {
  'Dr Lennard Lee': 'lennard-lee.png',
  'Dr Gareth Bloomfield': 'gareth-bloomfield.jpg',
  'Dr Anthony Hsieh': 'anthony-hsieh.png',
  'Dr Jedrzej Jaworski': 'jedrzej-jaworski.png',
  'Mr Michael Bryan': 'michael-bryan.png',
  'Ms Kaylee Poon': 'kaylee-poon.png',
  'Mr Julian Shellard': 'julian-shellard.jpg',
  'Mr Nicholas Viegas': 'nicholas-viegas.png',
  'Mercedes Randhahn': 'mercedes-randhahn.png',
  'Valerie Wie': 'valerie-wie.png',
  'Mr Jacob Lawrence': 'jacob-lawrence.jpg',
  'Ms Anjum Akhtar': 'anjum-akhtar.jpg',
  'Mr Oluwakorede Adedeji': 'oluwakorede-adedeji.png',
  'Dr Ummi Abdullah': 'ummi-abdullah.png',
  'Dr Camilo Quevedo': 'camilo-quevedo.jpg',
  'Dr Bethan Storey': 'bethan-storey.jpg',
  'Dr Joe Bae': 'joe-bae.png',
  'Dr Harry Potts': 'harry-potts.jpg'
};

people.forEach((person) => {
  const name = person.querySelector('h3')?.textContent;
  const portrait = portraits[name];
  if (!portrait) return;
  const image = document.createElement('img');
  image.className = 'person-photo';
  image.src = `assets/${portrait}`;
  image.alt = name;
  image.loading = 'lazy';
  person.prepend(image);
});

[...document.querySelectorAll('.person')].find((person) =>
  person.querySelector('h3')?.textContent === 'Mr Rick Hanley'
)?.remove();

const setTeamGroup = (name, group, label) => {
  const card = [...people].find((person) => person.querySelector('h3')?.textContent === name);
  if (!card) return;
  card.dataset.group = group;
  const groupLabel = card.querySelector('b');
  if (groupLabel) groupLabel.textContent = label;
};

setTeamGroup('Dr Jedrzej Jaworski', 'build', 'Build');
setTeamGroup('Dr Gareth Bloomfield', 'predict', 'Predict');
setTeamGroup('Dr Anthony Hsieh', 'autobots', 'Prove (Autobots)');
setTeamGroup('Ms Kaylee Poon', 'autobots', 'Prove (Autobots)');
setTeamGroup('Mr Julian Shellard', 'autobots', 'Prove (Autobots)');
setTeamGroup('Valerie Wie', 'autobots', 'Prove (Autobots)');

featuredProfiles.forEach((card) => {
  const name = card.querySelector('h3')?.textContent;
  const groupLabel = card.querySelector('b');
  if (name === 'Heyna Choi' && groupLabel) groupLabel.textContent = 'Prove (Autobots)';
  if (name === 'Isam Mina' && groupLabel) groupLabel.textContent = 'AI Prediction';
});

const teamGrid = document.querySelector('.team-grid');
if (teamGrid) {
  teamGrid.querySelectorAll('[data-group="leadership"]').forEach((card) => teamGrid.append(card));
}

const featuredGroupMap = {
  'Robert Watson': ['benefit', 'Benefit'],
  'Heyna Choi': ['autobots', 'Prove (Autobots)'],
  'Ahmed Hussain': ['students', 'Students & visiting'],
  'Cerys Wild': ['predict', 'Predict'],
  'Inae Kim': ['students', 'Students & visiting'],
  'Isam Mina': ['build', 'Build'],
  'Jarryl Ng': ['students', 'Students & visiting']
};

const featuredPanel = document.querySelector('.new-profiles');
if (featuredPanel && teamGrid) {
  featuredPanel.querySelectorAll('.profile-card').forEach((card) => {
    const name = card.querySelector('h3')?.textContent;
    const assignment = featuredGroupMap[name];
    if (!assignment) return;
    card.classList.remove('profile-card');
    card.classList.add('person');
    card.dataset.group = assignment[0];
    const image = card.querySelector('img');
    if (image) image.className = 'person-photo';
    const groupLabel = card.querySelector('b');
    if (groupLabel) groupLabel.textContent = assignment[1];
    teamGrid.append(card);
  });
  featuredPanel.remove();
  teamGrid.querySelectorAll('[data-group="leadership"]').forEach((card) => teamGrid.append(card));
}

const addTeamMembership = (name, group, label) => {
  const card = [...document.querySelectorAll('.person')].find((person) => person.querySelector('h3')?.textContent === name);
  if (!card) return;
  const memberships = new Set(card.dataset.group.split(' '));
  memberships.add(group);
  card.dataset.group = [...memberships].join(' ');
  const groupLabel = card.querySelector('b');
  if (groupLabel) groupLabel.textContent = label;
};

addTeamMembership('Dr Gareth Bloomfield', 'leadership', 'Predict · Leadership');
addTeamMembership('Dr Anthony Hsieh', 'leadership', 'Prove (Autobots) · Leadership');
addTeamMembership('Dr Jedrzej Jaworski', 'leadership', 'Build · Leadership');
addTeamMembership('Jarryl Ng', 'predict', 'Students & visiting · Predict');
addTeamMembership('Dr Lennard Lee', 'benefit', 'Programme Leadership · Benefit');

const simplifiedNames = {
  'Ms Kaylee Poon': 'Kaylee Poon',
  'Mr Oluwakorede Adedeji': 'Oluwakorede Adedeji',
  'Mr Nicholas Viegas': 'Nicholas Viegas',
  'Mr Jacob Lawrence': 'Jacob Lawrence',
  'Ms Anjum Akhtar': 'Anjum Akhtar',
  'Mr Julian Shellard': 'Julian Shellard',
  'Mr Michael Bryan': 'Michael Bryan'
};
document.querySelectorAll('.person').forEach((card) => {
  const heading = card.querySelector('h3');
  const simplified = simplifiedNames[heading?.textContent];
  if (!heading || !simplified) return;
  heading.textContent = simplified;
  const portrait = card.querySelector('.person-photo');
  if (portrait) portrait.alt = simplified;
});

const teamDescriptions = {
  predict: 'Using AI and biological insight to identify the most promising cancer vaccine targets.',
  autobots: 'Combining autonomous science and immunology to generate robust experimental evidence.',
  build: 'Turning validated scientific evidence into future vaccine design and manufacturing capability.',
  benefit: 'Keeping patient need, clinical evidence and future impact at the heart of the programme.',
  operations: 'Providing the coordination, governance and resources that enable the programme to deliver.',
  leadership: 'Setting the scientific, technical and strategic direction for the programme.',
  students: 'Developing future scientific talent and bringing new perspectives to the programme.'
};

const teamTitles = {
  predict: 'Predict',
  autobots: 'Prove · Autobots',
  build: 'Build',
  benefit: 'Benefit',
  operations: 'Operations',
  leadership: 'Leadership',
  students: 'Students & Visitors'
};

const teamIntro = document.createElement('div');
teamIntro.className = 'team-filter-intro';
teamIntro.setAttribute('aria-live', 'polite');
const teamIntroTitle = document.createElement('span');
const teamIntroCopy = document.createElement('p');
teamIntro.append(teamIntroTitle, teamIntroCopy);
teamGrid?.before(teamIntro);

function showTeamIntro(filter) {
  const description = teamDescriptions[filter];
  teamIntro.hidden = !description;
  teamIntroTitle.textContent = teamTitles[filter] || '';
  teamIntroCopy.textContent = description || '';
}

function shufflePortraitFirst(cards) {
  const shuffle = (cards) => cards.sort(() => Math.random() - 0.5);
  const withPortraits = shuffle(cards.filter((card) => card.querySelector('.person-photo')));
  const withoutPortraits = shuffle(cards.filter((card) => !card.querySelector('.person-photo')));
  return [...withPortraits, ...withoutPortraits];
}

function randomiseTeam() {
  if (!teamGrid) return;
  shufflePortraitFirst([...teamGrid.children]).forEach((card) => teamGrid.append(card));
}

function randomiseTeamGroup(filter) {
  if (!teamGrid) return;
  const matching = [...teamGrid.children].filter((card) => card.dataset.group.split(' ').includes(filter));
  shufflePortraitFirst(matching).forEach((card) => teamGrid.append(card));
}

const teamToolbar = document.querySelector('.team-toolbar');
const leadershipTab = teamToolbar?.querySelector('[data-filter="leadership"]');
if (teamToolbar && leadershipTab) {
  const autobotsTab = document.createElement('button');
  autobotsTab.className = 'filter-button';
  autobotsTab.dataset.filter = 'autobots';
  autobotsTab.setAttribute('aria-pressed', 'false');
  autobotsTab.textContent = 'Prove (Autobots)';
  autobotsTab.addEventListener('click', () => {
    teamToolbar.querySelectorAll('.filter-button').forEach((button) => button.setAttribute('aria-pressed', 'false'));
    autobotsTab.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('.person').forEach((person) => {
      person.hidden = !person.dataset.group.split(' ').includes('autobots');
    });
    showTeamIntro('autobots');
    randomiseTeamGroup('autobots');
  });
  teamToolbar.insertBefore(autobotsTab, leadershipTab);
  const buildTab = document.createElement('button');
  buildTab.className = 'filter-button';
  buildTab.dataset.filter = 'build';
  buildTab.setAttribute('aria-pressed', 'false');
  buildTab.textContent = 'Build';
  buildTab.addEventListener('click', () => {
    teamToolbar.querySelectorAll('.filter-button').forEach((button) => button.setAttribute('aria-pressed', 'false'));
    buildTab.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('.person').forEach((person) => {
      person.hidden = !person.dataset.group.split(' ').includes('build');
    });
    showTeamIntro('build');
    randomiseTeamGroup('build');
  });
  teamToolbar.insertBefore(buildTab, leadershipTab);
  teamToolbar.append(leadershipTab);
  const studentsTab = teamToolbar.querySelector('[data-filter="students"]');
  if (studentsTab) studentsTab.textContent = 'Students & Visitors';
  ['all', 'predict', 'autobots', 'build', 'benefit', 'operations', 'leadership', 'students'].forEach((filter) => {
    const tab = teamToolbar.querySelector(`[data-filter="${filter}"]`);
    if (tab) teamToolbar.append(tab);
  });
}

randomiseTeam();
showTeamIntro('all');

const brandDotsStyle = document.createElement('style');
brandDotsStyle.textContent = `
  .brand-mark { width:32px; height:32px; border-radius:0; background:none; position:relative; flex:0 0 32px; }
  .brand-mark::after { content:""; position:absolute; inset:auto; top:4px; left:4px; width:6px; height:6px; border-radius:50%; background:#071d4b; box-shadow:10px 0 #fa5b1b, 20px 0 #071d4b, 0 10px #071d4b, 10px 10px #071d4b, 20px 10px #fa5b1b, 0 20px #071d4b, 10px 20px #071d4b, 20px 20px #071d4b; }
  .brand-mark::before { content:""; position:absolute; width:2px; height:32px; right:-8px; top:0; background:#fa5b1b; }
  .brand { gap:17px; }
  footer .brand-mark::after { background:#fff; box-shadow:10px 0 #fa5b1b,20px 0 #fff,0 10px #fff,10px 10px #fff,20px 10px #fa5b1b,0 20px #fff,10px 20px #fff,20px 20px #fff; }
  @media(max-width:520px){ .site-header .brand-mark { width:26px; height:26px; flex-basis:26px; } .site-header .brand-mark::after { transform:scale(.78); transform-origin:top left; } .site-header .brand-mark::before { height:26px; right:-6px; } .brand { gap:13px; } }
`;
document.head.append(brandDotsStyle);

const vialSignatureStyle = document.createElement('style');
vialSignatureStyle.textContent = `
  .brand-signature { margin:0; background:#071d4b; overflow:hidden; }
  .brand-signature img { display:block; width:100%; height:clamp(140px,18vw,300px); object-fit:cover; object-position:center; }
  @media(max-width:520px) { .brand-signature img { height:112px; object-position:58% center; } }
`;
document.head.append(vialSignatureStyle);

const brandSignature = document.querySelector('.brand-signature');
const cancerFocusSection = document.querySelector('.cancer-grid')?.closest('section');
if (brandSignature && cancerFocusSection) cancerFocusSection.after(brandSignature);

const roleUpdates = {
  'Dr Harry Potts': 'Specialist Registrar',
  'Dr Bethan Storey': 'Specialist Trainee'
};
document.querySelectorAll('.person').forEach((card) => {
  const name = card.querySelector('h3')?.textContent.trim();
  if (name && roleUpdates[name]) card.querySelector('p').textContent = roleUpdates[name];
});

document.querySelectorAll('.partner-columns p').forEach((partner) => {
  if (partner.textContent.trim() === 'National Robotarium') partner.remove();
});

const organMarks = [
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 46c-9 0-14-7-12-15 1-5 5-8 10-8-2-7 3-13 10-11 2-6 11-6 13 1 7-2 12 3 10 10 5 2 6 9 2 14-4 6-10 9-17 7-5 4-12 4-16 2Z"/><path d="M23 22c4 1 5 4 5 8m7-15c-3 4-2 8 1 11m9-4c-4 1-6 4-6 8m-14 4c4-1 7 2 7 6"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M31 15v13c-5-7-15-5-16 6-2 11 6 18 16 18Zm2 0v13c5-7 15-5 16 6 1 11-6 18-16 18Z"/><path d="M32 15v36"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 18c8-7 22-7 30 0 8 8 8 21 0 29-8 7-22 7-30 0-8-8-8-21 0-29Z"/><circle cx="25" cy="27" r="4"/><circle cx="39" cy="38" r="5"/><circle cx="42" cy="24" r="2.5"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 18c7-6 17-6 24 0 6 5 7 13 3 20-3 5-3 10 0 14H17c3-4 3-9 0-14-4-7-3-15 3-20Z"/><path d="M32 14v12m-9 10h18m-14 9h10"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M38 13c10 1 15 11 11 21-2 6-7 8-8 15-1 7-7 10-14 7-8-3-12-13-9-23 3-11 10-21 20-20Z"/><path d="M29 20c6 5 7 13 5 21m3 7c-4 1-7 0-10-3"/></svg>'
];
document.querySelectorAll('.cancer-mark').forEach((mark, index) => {
  if (organMarks[index]) mark.innerHTML = organMarks[index];
});
const organMarkStyle = document.createElement('style');
organMarkStyle.textContent = `
  .cancer-mark { width:58px; height:58px; display:grid; place-items:center; border:0; background:radial-gradient(circle at 30% 28%,#fff 0 7%,#ffc62b 8% 16%,#fa5b1b 17% 45%,#071d4b 46% 100%); box-shadow:0 7px 15px rgba(7,29,75,.14); }
  .cancer-mark svg { width:37px; height:37px; fill:none; stroke:#fff; stroke-width:3.4; stroke-linecap:round; stroke-linejoin:round; filter:drop-shadow(0 1px 1px rgba(7,29,75,.25)); }
  .mark-two { background:radial-gradient(circle at 70% 28%,#fff 0 7%,#ffc62b 8% 16%,#fa5b1b 17% 48%,#123c82 49% 100%); }
  .mark-three { background:radial-gradient(circle at 55% 62%,#fff 0 7%,#ffc62b 8% 16%,#fa5b1b 17% 48%,#071d4b 49% 100%); }
  .mark-four { background:radial-gradient(circle at 34% 67%,#fff 0 7%,#ffc62b 8% 16%,#fa5b1b 17% 48%,#123c82 49% 100%); }
  .mark-five { background:radial-gradient(circle at 75% 67%,#fff 0 7%,#ffc62b 8% 16%,#fa5b1b 17% 48%,#071d4b 49% 100%); }
`;
document.head.append(organMarkStyle);

const dottedOrgans = [
  [[31,25],[45,20],[58,26],[26,39],[40,37],[55,39],[34,52],[49,54],[63,49,'accent']],
  [[36,26],[50,26],[31,38],[55,38],[30,51],[56,51],[42,46],[47,46],[52,57,'accent']],
  [[33,28],[46,23],[57,30],[27,40],[40,39],[53,42],[34,52],[48,55],[61,48,'accent']],
  [[36,27],[50,27],[31,39],[55,39],[37,51],[49,51],[43,42],[52,56,'accent']],
  [[43,22],[55,28],[35,32],[57,40],[32,44],[52,53],[38,56],[27,51],[60,49,'accent']]
];
document.querySelectorAll('.cancer-mark').forEach((mark, index) => {
  const dots = dottedOrgans[index];
  if (!dots) return;
  mark.innerHTML = `<span class="organ-dot-field">${dots.map(([x, y, accent]) => `<i class="organ-dot${accent ? ' organ-dot-accent' : ''}" style="--x:${x}%;--y:${y}%"></i>`).join('')}</span>`;
});
const dottedOrganStyle = document.createElement('style');
dottedOrganStyle.textContent = `
  .cancer-mark { position:relative; overflow:hidden; }
  .organ-dot-field { position:absolute; inset:0; }
  .organ-dot { position:absolute; left:var(--x); top:var(--y); width:8px; height:8px; margin:-4px; border-radius:50%; background:#fff; box-shadow:0 1px 2px rgba(7,29,75,.28); }
  .organ-dot:nth-child(3n) { background:#ffd053; }
  .organ-dot-accent { width:10px; height:10px; margin:-5px; background:#fa5b1b !important; border:2px solid #fff; }
`;
document.head.append(dottedOrganStyle);

document.querySelectorAll('.cancer-mark').forEach((mark, index) => {
  if (organMarks[index]) mark.innerHTML = organMarks[index];
});
const finalOrganMarkStyle = document.createElement('style');
finalOrganMarkStyle.textContent = `
  .cancer-mark { background:#071d4b url('assets/brand-wave.png') 18% 45% / 255px auto no-repeat; }
  .mark-two { background-position:47% 38%; }
  .mark-three { background-position:75% 42%; }
  .mark-four { background-position:28% 70%; }
  .mark-five { background-position:64% 68%; }
  .cancer-mark svg { display:block; width:39px; height:39px; fill:none; stroke:#fff; stroke-width:5; stroke-linecap:round; stroke-linejoin:round; filter:drop-shadow(0 1px 1px rgba(7,29,75,.28)); }
`;
document.head.append(finalOrganMarkStyle);

