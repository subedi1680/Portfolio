import { studies } from './studies'
import board from './assets/projects/jobbridge-board.webp'
import role from './assets/projects/jobbridge-role.webp'
import saved from './assets/projects/jobbridge-saved.webp'
import feed from './assets/projects/chautari-feed.webp'
import thread from './assets/projects/chautari-thread.webp'
import topics from './assets/projects/chautari-topics.webp'
import election from './assets/projects/ematadan-home.webp'
import ballot from './assets/projects/ematadan-ballot.webp'
import results from './assets/projects/ematadan-results.webp'
import nepali from './assets/projects/myagdi-home.webp'
import services from './assets/projects/myagdi-services.webp'
import access from './assets/projects/myagdi-access.webp'

export const email = 'subedi1680@gmail.com'
export const github = 'https://github.com/subedi1680'
export const linkedin = 'https://www.linkedin.com/in/rajan-subedi-5b5336396/'
export const resume = `/Rajan-Subedi-cv.pdf?v=${import.meta.env.CV_VERSION}`

export const projects = [
  {
    slug: 'myagdi-jyotish-sewa',
    ...studies['myagdi-jyotish-sewa'],
    repo: `${github}/myagdi-jyotish-sewa`,
    site: 'https://myagdi-jyotish-sewa.vercel.app/',
    description: 'A website for an astrology practice in Pokhara. Visitors can compare consultations in Nepali or English and request an appointment through WhatsApp.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    screens: [
      { image: nepali, title: 'Nepali homepage', alt: 'Nepali introduction to the practice beside a gold-framed illustration of Ganesha.' },
      { image: services, title: 'Consultations', alt: 'Illustrated cards for birth chart readings, marriage compatibility, and career guidance in English.' },
      { image: access, title: 'Accessibility', alt: 'English homepage in dark mode with controls to pause animations and enlarge text.' },
    ],
    details: 'Each language has its own link. Visitors can switch languages and keep their preferences for dark mode, larger text, and motion.',
  },
  {
    slug: 'jobbridge',
    ...studies.jobbridge,
    repo: `${github}/JobBridge`,
    site: 'https://jobbridge-rajan.vercel.app/',
    description: 'A job board for openings across Nepal. Search by skill or location, compare salaries, and save roles to a private shortlist.',
    stack: ['React', 'Express', 'MongoDB', 'Redis'],
    screens: [
      { image: board, title: 'Job board', alt: 'Search and work filters above frontend, backend, and product design listings.' },
      { image: role, title: 'Role details', alt: 'The Frontend Developer opening at Phewa Studio with salary, skills, and a save button.' },
      { image: saved, title: 'Saved roles', alt: 'A shortlist with bookmarked jobs in frontend development and product design.' },
    ],
    details: 'Our team built JobBridge to help candidates compare openings, match their skills to job requirements, apply with a CV, and track each application.',
  },
  {
    slug: 'chautari',
    ...studies.chautari,
    repo: `${github}/CHAUTARI`,
    site: 'https://chautarii.vercel.app/',
    description: 'A community forum inspired by Nepal’s traditional gathering places. Browse conversations by topic, read replies, and react to posts.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    screens: [
      { image: feed, title: 'Discussion feed', alt: 'A list of community topics beside discussions about sketching the city and swapping books.' },
      { image: thread, title: 'Threaded replies', alt: 'Asha asks about learning React and Hari replies with a story about a class timetable.' },
      { image: topics, title: 'Topic filter', alt: 'The Travel & Places feed with a liked post about sunrise spots in Pokhara.' },
    ],
    details: 'My team and I built CHAUTARI at Gandaki College of Engineering and Science. The full app supports multimedia posts and real-time notifications.',
  },
  {
    slug: 'ematadan',
    ...studies.ematadan,
    repo: `${github}/eMATADAN`,
    site: 'https://ematadan.onrender.com/',
    launch: '/demos/ematadan/',
    description: 'An online voting app with a practice election. Manage the candidates, cast a ballot for club representative, and see how one vote changes the result.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    screens: [
      { image: election, title: 'Election overview', alt: 'Practice election home with links to the ballot, results, and candidate management.' },
      { image: ballot, title: 'Practice ballot', alt: 'A ballot for club representative with one of three candidates selected.' },
      { image: results, title: 'Election results', alt: 'A confirmed vote and a bar chart showing vote totals and percentages for each candidate.' },
    ],
    details: 'My team and I built eMATADAN for online elections. In this demo, each visitor gets a private practice ballot and can reset the election to try another outcome.',
  },
]
