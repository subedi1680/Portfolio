export const email = 'subedi1680@gmail.com'
export const github = 'https://github.com/subedi1680'
export const linkedin = 'https://www.linkedin.com/in/rajan-subedi-5b5336396/'
export const resume = '/Rajan-Subedi-cv.pdf'

export const projects = [
  {
    name: 'JobBridge',
    site: 'https://jobbridge-rajan.vercel.app/',
    description: 'A job board where candidates can save openings, apply with a CV, and follow each application through the hiring process.',
    stack: ['React', 'Express', 'MongoDB', 'Redis'],
    features: [
      'The job matcher recognizes different names for the same skill, like JS and JavaScript, and explains which skills match a listing.',
      'A database rule prevents duplicate applications, even when two requests arrive together. Withdrawing lets a candidate apply again without losing their history.',
      'Employers can review CVs, update application statuses, and message candidates directly.',
    ],
  },
  {
    name: 'CHAUTARI',
    site: 'https://chautarii.vercel.app/',
    description: 'A community space inspired by Nepal’s traditional gathering places, where people share posts and join discussions by topic.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    features: [
      'Our team built CHAUTARI at Gandaki College of Engineering and Science to bring the idea of a local meeting place online.',
      'Members can mix text, photos, and video in a post. Categories help readers find conversations about shared interests.',
      'Real-time notifications let people know when someone interacts with their posts.',
    ],
  },
  {
    name: 'eMATADAN',
    site: 'https://ematadan.onrender.com/',
    description: 'An online voting app that takes an election from voter registration and candidate selection to the final count.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    features: [
      'Voters can register, sign in, and review candidates for each position before voting.',
      'Administrators manage the candidate list through a separate dashboard.',
      'The results page groups each candidate’s name, position, and vote count in one table.',
    ],
  },
]
