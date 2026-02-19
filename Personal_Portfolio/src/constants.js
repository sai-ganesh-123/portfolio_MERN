// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's

import webverseLogo from './assets/company_logo/blackbuck_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/srkr_logo.jpg';
import bsaLogo from './assets/education_logo/Tirumala_logo.png';
import vpsLogo from './assets/education_logo/Vivekananda_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/Appointment_logo1.jpeg';
import csprepLogo from './assets/work_logo/job_logo.jpeg';
import movierecLogo from './assets/work_logo/E-commerce_logo.jpeg';
import taskremLogo from './assets/work_logo/Background_logo.jpeg';
import npmLogo from './assets/work_logo/Hangman_logo.jpeg';
import webverLogo from './assets/work_logo/Piano_logo.jpeg';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Full Stack Developement Intern",
      company: "BlackBuck Engineers",
      date: "May 2025 - July 2025",
      desc: "I learned how backend systems work, including API development, database operations, and server-side logic, and developed a project using the MERN stack, gaining valuable hands-on experience.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Express JS"
      ],
    },
    {
      id: 1,
      img: webverseLogo,
      role: "Data Science Intern",
      company: "Blackbuck Engineers",
      date: "June 2024 - Aug 2024",
      desc: "During my Data Science internship at Blackbuck Engineers, I developed a heart disease prediction system using machine learning and gained hands-on experience with Python libraries and model building.",
      skills: [
        "Numpy",
        "Pandas",
        "Matplotlib",
        "Scikit-learn",
        "Python",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "Sagi Rama Krishnam Raju Engineering College, Bhimavaram",
      date: "Oct 2022 - Present",
      grade: "9.2 CGPA",
      desc: "I currently pursuing my Bachelor's degree in Computer Science and Engineering from SRKR Engineering college, Bhimavaram. During my academic journey, I have built a strong foundation in programming, full-stack web development, and core computer science subjects such as Data Structures and Algorithms, Object-Oriented Programming, Operating Systems, and Database Management Systems. I have also developed several projects using the MERN stack and completed internships, which helped me gain practical experience and enhance my technical skills.",
      degree: "Bachelor of Technology",
    },
    {
      id: 1,
      img: bsaLogo,
      school: "Tirumala junior College, Katheru",
      date: "June 2020 - March 2022",
      grade: "96.7%",
      desc: "I completed my class 12 from Tirumala Junior College, Katheru, under the State board, I secured the 95th percentile in JEE Main after completing my 12th grade with Mathematics, Physics, and Chemistry as my core subjects.",
      degree: "Board Of Intermediate Education",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "Vivekananda Public School, Malikipuram",
      date: "June 2019 - March 2020",
      grade: "85.8%",
      desc: "I completed my class 10 education from Vivekananda Public School, Malikipuram, under the State board, where I studied Physics, Chemistry and Mathematics.",
      degree: "Board Of Secondary Education",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Hospital Appointment Booking System",
      description:
        "Prescripto is a web platform that connects patients with doctors for online appointments. It features real-time availability checks, secure payment integration , and an intuitive admin dashboard for managing schedules and bookings. This project was built to modernize the healthcare appointment process, reduce wait times, and improve accessibility.",
      image: githubdetLogo,
      tags: ["React JS", "Node.js", "Express.js", "HTML", "CSS", "JavaScript", "MongoDB", "Tailwindcss"],
      github: "https://github.com/sai-ganesh-123/prescripto",
      webapp: "https://prescriptofrontend1.vercel.app/",
    },
    {
      id: 1,
      title: "Job Portal Web Application",
      description:
        "A full-stack MERN job portal connecting job seekers and recruiters. Job seekers can search, filter, apply, track status, and manage profiles with resume uploads. Recruiters can post, edit, and manage jobs via a dashboard.",
      image: csprepLogo,
      tags: ["React JS", "Node.js", "Express.js", "HTML", "CSS", "JavaScript", "MongoDB", "Tailwindcss"],
      github: "https://github.com/sai-ganesh-123/job-portal",
      webapp: "https://job-portalfrontend-eight.vercel.app/",
    },
    {
      id: 2,
      title: "E-Commerence Web Application",
      description:
        "This project is a full-stack E-Commerce application developed using the MERN stack. It features a responsive user-facing storefront and an intuitive admin panel for product and order management. The application supports secure payment processing via Stripe integration as well as a Cash on Delivery option, ensuring flexibility for customers.",
      image: movierecLogo,
      tags: ["React JS", "Node.js", "Express.js", "HTML", "CSS", "JavaScript", "MongoDB", "Tailwindcss"],
      github: "https://github.com/sai-ganesh-123/E-Commerce",
      webapp: "https://e-commerce-frontend-chi-roan.vercel.app/",
    },
    {
      id: 3,
      title: "Text to Image SAAS App",
      description:
        "Imagify is a MERN-based AI SaaS app that creates images from text prompts using the ClipDrop API on a credit-based model. Users get 5 free credits, can buy more via Razorpay, and download images. It features JWT & Bcrypt-secured auth, credit tracking, and a responsive UI with Tailwind CSS, Framer Motion animations.",
      image: taskremLogo,
      tags: ["React JS", "Node.js", "Express.js", "MongoDB", "Tailwindcss"],
      github: "https://github.com/sai-ganesh-123/imagify",
      webapp: "https://imagify-s88i.vercel.app/",
    },
    {
      id: 4,
      title: "Hangman game",
      description:
        "Hangman Game is an interactive word-guessing game developed using HTML, CSS, and JavaScript. Players try to guess a hidden word by suggesting letters one at a time. For each incorrect guess, a part of the hangman is drawn. The game continues until the player either successfully guesses the word or the hangman drawing is completed.",
      image: npmLogo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/sai-ganesh-123/hangman-game",
      webapp: "https://hangman-game-coral-eight.vercel.app/",
    },
    {
      id: 5,
      title: "Piano Game",
      description:
        "Developed a fully functional virtual piano that allows users to play musical notes using both mouse clicks and keyboard inputs. Implemented interactive keypress detection, sound generation. Designed a responsive and user-friendly interface using HTML, CSS, and JavaScript ensuring seamless user experience across devices.",
      image: webverLogo,
      tags: ["HTML", "CSS"],
      github: "https://github.com/sai-ganesh-123/piano_game",
      webapp: "https://piano-game-sage.vercel.app/",
    },
  ];  