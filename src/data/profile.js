import daisycrumbleImg from '../assets/projects/daisycrumble.webp';
import kostquImg from '../assets/projects/kostqu.webp';
import simpleNotesImg from '../assets/projects/simple-notes.webp';

export const profile = {
  name: 'Afratsin Wiradhiyaa Asaari',
  shortName: 'Afratsin',
  role: 'Computer Science Undergraduate',
  campus: 'Universitas Sriwijaya',
  intro:
    "Computer Science undergraduate at Universitas Sriwijaya. I know I still have a lot to learn, and that's exactly what drives me: I'm always learning and keep improving with every project I build.",
  about: [
    "I'm just a regular programmer who always wants to get better and better. I enjoy turning ideas into websites that people can actually use, from small CRUD apps to full sites backed by a database.",
    "Right now I'm focusing on strengthening my fundamentals in web development and growing into a well-rounded developer, one project at a time.",
  ],
  email: 'afratsin14@gmail.com',
  phone: '0895639419667',
  whatsapp: '62895639419667',
  birthDate: '07 February 2006',
  github: 'https://github.com/YaBoyAri',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const skills = [
  { name: 'HTML', level: 90, color: '#e34c26', note: 'Semantic, accessible markup' },
  { name: 'CSS', level: 80, color: '#264de4', note: 'Layouts, responsive design, animation' },
  { name: 'JavaScript', level: 65, color: '#e8c400', note: 'DOM, interactivity, React' },
  { name: 'Python', level: 60, color: '#306998', note: 'Scripting and problem solving' },
];

export const quote = {
  text: "You don't understand anything until you learn it more than one way.",
  author: 'Marvin Minsky',
};

export const projects = [
  {
    title: 'Daisycrumble',
    description:
      'A website inspired by Crumbl, designed for managing and organizing bakery items online.',
    image: daisycrumbleImg,
    imageAlt: 'Daisycrumble homepage with a hero banner of frosted cookies on a pink background',
    link: 'https://github.com/YaBoyAri/daisycrumble',
    linkLabel: 'View on GitHub',
    tags: [],
  },
  {
    title: 'KostQu',
    description:
      'A responsive website that helps users find boarding houses, with room-type selection, dynamic pricing, and search. Integrated with a database and an enhanced UI for a better user experience.',
    image: kostquImg,
    imageAlt: 'KostQu homepage showing a search bar, a featured boarding house, and a grid of listings',
    link: 'https://kostqu.store/',
    linkLabel: 'Visit website',
    tags: [],
  },
  {
    title: 'Simple Notes',
    description:
      'A note-taking web app focused on the CRUD pattern: create, read, update, and delete notes with a title, description, and date.',
    image: simpleNotesImg,
    imageAlt: 'Simple Notes app showing a form to add a note with title, description, and date',
    link: 'https://yaboyari.github.io/Simple-Notes/',
    linkLabel: 'Visit website',
    tags: [],
  },
];
