import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaTools, FaFire, FaNodeJs, FaStripe, FaVuejs, FaDatabase, FaCloud, FaRobot, FaMapMarkerAlt, FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaLaptop } from 'react-icons/fa';

import profileImg from '../assets/profile.png';
import projectImg1 from '../assets/project1.png';
import projectImg2 from '../assets/project2.png';
import projectImg3 from '../assets/project3.png';
import projectImg4 from '../assets/project4.png';
import projectImg5 from '../assets/project5.png';
import projectImg6 from '../assets/project6.png';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love building creative and efficient frontend solutions using modern technologies like React and JavaScript to solve real-world problems.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'I focus on building clean, responsive, and user-friendly interfaces that deliver great user experience across all devices.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I follow best coding practices to write clean, reusable, and maintainable code for scalable web applications.',
      color: 'text-blue'
    },
    {
      icon: FaLaptop  ,
      title: 'Responsive Development',
      description: 'I build fully responsive websites that ensure smooth performance and consistent experience across all screen sizes.',
      color: 'text-blue'
    },
  ];

export const skills = [
  {
    title: 'Frontend Frameworks',
    icon: FaReact,
    description: 'Building dynamic and interactive user interfaces with modern JavaScript frameworks.',
    tags: ['React', 'JavaScript', 'HTML5', 'CSS3']
  },
  {
    title: 'CSS & Styling',
    icon: FaPaintBrush,
    description: 'Creating beautiful and responsive designs with modern CSS frameworks and preprocessors.',
    tags: ['Tailwind CSS', 'Bootstrap', 'Sass', 'Responsive Design']
  },
  {
    title: 'Design Tools',
    icon: FaLightbulb,
    description: 'Creating designs and graphics using industry-standard tools.',
    tags: ['Figma', 'Canva', 'UI Design', 'Graphics']
  },
  {
    title: 'Core Web Technologies',
    icon: FaCode,
    description: 'Strong foundation in essential web development technologies.',
    tags: ['HTML5', 'CSS3', 'JavaScript ES6+', 'DOM Manipulation']
  },
  {
    title: 'Version Control & Tools',
    icon: FaTools,
    description: 'Managing code and projects using modern development tools.',
    tags: ['Git', 'GitHub', 'VS Code', 'NPM']
  },
  {
    title: 'Animation & Interaction',
    icon: FaFire,
    description: 'Adding smooth animations and interactions to enhance user experience.',
    tags: ['Framer Motion', 'CSS Animations', 'Transitions', 'Hover Effects']
  }
];


export const projects = [
  {
    title: "Almora Tourism Website",
    description: "A multi-page tourism website showcasing Almora's culture, temples, and tourist attractions with React Router navigation.",
    image: projectImg1,
    tech: ["React", "React Router", "CSS3", "Responsive Design"],
    icons: [FaReact, FaCode],
    code: "https://github.com/priyanshi-salal/-explore-almora",
  },
  {
    title: "Job Listing Cards",
    description: "Interactive job cards displaying company positions with details like salary, location, and job type.",
    image: projectImg2,
    tech: ["React", "CSS3", "Component Design", "Props"],
    icons: [FaReact, FaPaintBrush],
    code: "https://github.com/priyanshi-salal/cards.git",
  },
  {
  title: "Almora Temples Guide",
  description: "A comprehensive guide to famous temples of Almora with sidebar navigation and individual temple pages.",
  image: projectImg3,
  tech: ["React", "React Router", "CSS Grid", "Sidebar Navigation"],
  icons: [FaReact, FaLightbulb],
  code: "https://github.com/priyanshi-salal/temple",
},
{
  title: "Task Manager (Todo List)",
  description: "A React-based task management application.Users can easily add, edit, delete, and mark tasks as completed.Includes local storage support to persist tasks data.",
  image: projectImg4,
  tech: ["React JS", "JavaScript", "CSS3", "Local Storage"],
  icons: [FaCode, FaPaintBrush],
  code: "#",
},
{
  title: "Contact Management System",
  description: "A React-based contact management application.Users can add, edit, delete, and view contact details efficiently.Includes form validation and local storage for data persistence.",
  image: projectImg5,
  tech: ["React JS", "JavaScript", "CSS3", "Form Validation", "Local Storage"],
  icons: [FaCode, FaLightbulb],
  code: "#",
},
{
  title: "Personal Portfolio Website",
  description: "A responsive portfolio website built with React, featuring reusable components, dynamic project showcase, and smooth animations for an enhanced user experience.",
  image: projectImg6,
  tech: ["React JS", "Tailwind CSS", "Framer Motion"],
  icons: [FaCode, FaPaintBrush],
  code: "#",
}
];
