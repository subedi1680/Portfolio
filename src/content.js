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

export const email = 'subedi1680@gmail.com'
export const github = 'https://github.com/subedi1680'
export const linkedin = 'https://www.linkedin.com/in/rajan-subedi-5b5336396/'
export const resume = '/Rajan-Subedi-cv.pdf'

export const projects = [
  {
    slug: 'jobbridge',
    ...studies.jobbridge,
    site: 'https://jobbridge-rajan.vercel.app/',
    description: 'A job board for openings across Nepal. Search by skill or location, compare salaries, and save roles to a private shortlist.',
    stack: ['React', 'Express', 'MongoDB', 'Redis'],
    screens: [
      { image: board, title: 'Job board', alt: 'Search and work filters above frontend, backend, and product design listings.' },
      { image: role, title: 'Role details', alt: 'The Frontend Developer opening at Phewa Studio with salary, skills, and a save button.' },
      { image: saved, title: 'Saved roles', alt: 'A shortlist with bookmarked jobs in frontend development and product design.' },
    ],
    details: 'The full hiring platform also helps candidates match their skills to job requirements, apply with a CV, and track each application.',
  },
  {
    slug: 'chautari',
    ...studies.chautari,
    site: 'https://chautarii.vercel.app/',
    description: 'A community forum inspired by Nepal’s traditional gathering places. Browse conversations by topic, read replies, and react to posts.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    screens: [
      { image: feed, title: 'Discussion feed', alt: 'A list of community topics beside discussions about sketching the city and swapping books.' },
      { image: thread, title: 'Threaded replies', alt: 'Asha asks about learning React and Hari replies with a story about a class timetable.' },
      { image: topics, title: 'Topic filter', alt: 'The Travel & Places feed with a liked post about sunrise spots in Pokhara.' },
    ],
    details: 'My team at Gandaki College of Engineering and Science built CHAUTARI for local communities. The full app supports multimedia posts and real-time notifications.',
  },
  {
    slug: 'ematadan',
    ...studies.ematadan,
    site: 'https://ematadan.onrender.com/',
    description: 'An online voting app with a practice election. Manage the candidates, cast a ballot for club representative, and see how one vote changes the result.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    screens: [
      { image: election, title: 'Election overview', alt: 'Practice election home with links to the ballot, results, and candidate management.' },
      { image: ballot, title: 'Practice ballot', alt: 'A ballot for club representative with one of three candidates selected.' },
      { image: results, title: 'Election results', alt: 'A confirmed vote and a bar chart showing vote totals and percentages for each candidate.' },
    ],
    details: 'Each visitor gets a private practice election. The app counts one vote per session and lets visitors reset the ballot to try another outcome.',
  },
]
