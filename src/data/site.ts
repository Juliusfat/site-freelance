// Toutes les informations du site sont ici : modifie ce fichier pour mettre à jour le contenu.

export const site = {
  name: 'Cyrille Paillard',
  title: 'Développeur full-stack freelance',
  tagline: 'Angular · React · Symfony · NestJS',
  description:
    "Développeur full-stack freelance près de Douai. J'accompagne les entreprises dans la conception, la refonte et la maintenance de leurs applications web, du front-end à l'API.",
  location: 'Hornaing (59) — Douai, Valenciennes, Lille',
  remote: 'Télétravail ou sur site',
  email: 'juliusfat@hotmail.fr', // idéalement : contact@ton-domaine.fr
  phone: '06 22 57 65 98', // mets '' pour ne pas l'afficher
  linkedin: 'https://www.linkedin.com/in/cyrillepaillard-public',
  github: '', // ex. 'https://github.com/ton-pseudo'
  url: 'https://www.exemple.fr', // ton futur nom de domaine
};

export const services = [
  {
    title: 'Applications web sur mesure',
    text: "Conception et développement d'applications métier complètes : interface Angular ou React, API Symfony / API Platform ou NestJS, base de données.",
  },
  {
    title: 'Refonte et modernisation',
    text: "Migration d'une application existante vers une stack récente, reprise de code, ajout de fonctionnalités sans tout casser.",
  },
  {
    title: 'Sites vitrines performants',
    text: 'Sites rapides et bien référencés (SSR / génération statique) avec Angular, Nuxt ou Astro.',
  },
  {
    title: 'Renfort d’équipe',
    text: "Intégration dans une équipe Agile existante, en télétravail ou sur site, pour accélérer un projet ou absorber un pic de charge.",
  },
];

export const projects = [
  {
    title: 'DONE.fr',
    period: '2022 – 2026',
    role: 'Développeur senior',
    text: "Plateforme mettant en relation des entreprises qui redistribuent leurs surplus de stock avec des associations. Développement de la plateforme, puis refonte complète avec de nouvelles fonctionnalités, et participation à la mise en place de l'hébergement Kubernetes sur GCP.",
    tags: ['Angular 15+', 'API Platform', 'Laravel', 'Inertia', 'React', 'Kubernetes', 'GCP'],
  },
  {
    title: 'Bonduelle.fr',
    period: 'La Mobilery',
    role: 'Développeur',
    text: 'Participation au développement du site vitrine de la marque, rendu côté serveur pour la performance et le référencement.',
    tags: ['Angular SSR'],
  },
  {
    title: 'Cassegrain.com',
    period: 'La Mobilery',
    role: 'Développeur',
    text: 'Participation au développement du site vitrine de la marque.',
    tags: ['Nuxt.js', 'Vue'],
  },
  {
    title: 'Logistique matières premières',
    period: 'La Mobilery',
    role: 'Développeur',
    text: "Création d'une application de gestion de l'acheminement des matières premières.",
    tags: ['Angular', 'Node.js'],
  },
];

export const skills = [
  { group: 'Front-end', items: ['Angular', 'React', 'Nuxt.js', 'TypeScript', 'HTML / CSS'] },
  { group: 'Back-end', items: ['Symfony', 'API Platform', 'Laravel', 'NestJS', 'Node.js', 'PHP'] },
  { group: 'DevOps', items: ['GitHub / GitLab CI', 'Kubernetes', 'Google Cloud', 'Make'] },
  { group: 'Méthodes', items: ['Agile / Scrum', 'Revue de code', 'Veille technologique'] },
];

export const timeline = [
  { period: '2022 – 2026', title: 'Développeur senior', place: 'DONE.fr, Lille' },
  { period: '2019 – 2022', title: 'Développeur', place: 'La Mobilery, Tourcoing' },
  { period: '2017 – 2018', title: 'Licence en informatique (reconversion)', place: 'M2I, Villeneuve-d’Ascq' },
  { period: '1998 – 2000', title: 'BTS Informatique de gestion', place: 'Valenciennes' },
];
