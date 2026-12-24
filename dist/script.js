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
newsStyle.textContent = `.news-archive{padding:0 0 112px;background:var(--paper)}.news-story{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.85fr);gap:62px;padding:76px 0;border-top:1px solid var(--line);scroll-margin-top:94px}.news-story:first-child{border-top:0}.news-story h2{font-size:clamp(2rem,3.4vw,3.35rem);margin-bottom:27px}.news-story-copy p{margin-top:18px;font-size:1.03rem}.news-story .news-lead{font-size:1.32rem;font-weight:300;line-height:1.42;margin-top:0}.news-story figure{margin:0;align-self:start}.news-story img{display:block;width:100%;max-height:470px;object-fit:cover}.news-story figcaption{background:#fff;padding:14px 16px;font-size:.84rem;color:#5d6982}.news-story blockquote{margin:28px 0;padding:24px 0;border-top:2px solid var(--orange);border-bottom:1px solid var(--line);font-size:1.23rem;font-weight:300;line-height:1.4}.news-story cite{display:block;font-size:.82rem;font-style:normal;margin-top:14px;color:#5d6982}@media(max-width:800px){.news-story{grid-template-columns:1fr;gap:28px;padding:55px 0}.news-story figure{max-width:700px}}`;
document.head.append(newsStyle);

const featuredProfiles = document.querySelectorAll('.new-profiles .profile-card');
featuredProfiles.forEach((card) => {
  const name = card.querySelector('h3')?.textContent;
  const role = card.querySelector('p');
  if (name === 'Robert Watson' && role) role.textContent = 'Academic Clinical Lecturer';
});

people.forEach((person) => {
  if (person.querySelector('h3')?.textContent === 'Mr Michael Bryan') {
    const role = person.querySelector('p');
    if (role) role.textContent = 'AI Prediction Lead, DPhil Student';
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
