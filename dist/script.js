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
      person.hidden = filter !== 'all' && person.dataset.group !== filter;
    });
    if (filter === 'all') randomiseTeam();
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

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
  'Valerie Wie': 'valerie-wie.png',
  'Mr Jacob Lawrence': 'jacob-lawrence.jpg',
  'Ms Anjum Akhtar': 'anjum-akhtar.jpg',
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

function randomiseTeam() {
  if (!teamGrid) return;
  [...teamGrid.children]
    .sort(() => Math.random() - 0.5)
    .forEach((card) => teamGrid.append(card));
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
      person.hidden = person.dataset.group !== 'autobots';
    });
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
      person.hidden = person.dataset.group !== 'build';
    });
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
