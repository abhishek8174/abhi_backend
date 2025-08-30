const mongoose = require('mongoose');
const Profile = require('./models/Profile');
require('dotenv').config();

// --- Corrected and updated data ---
const myProfileData = {
  name: 'Abhishek Pal',
  email: 'abhishek2005pal28@gmail.com',
  location: 'Kalyani, West Bengal, India',
  bio: 'Computer Science undergraduate at IIIT Kalyani with a strong foundation in full-stack web development, cloud technologies, and competitive programming.',
  about: "Hello! I'm Abhishek. I'm passionate about building scalable applications and solving real-world problems through technology, from competitive programming to AI-driven solutions. I enjoy learning new technologies and applying them in impactful projects.",
  links: {
    github: 'https://github.com/Abhishek2005pal',
    linkedin: 'https://www.linkedin.com/in/abhishek-pal-79215b266',
    leetcode: 'https://leetcode.com/u/Abhishekpal28/',
  },
  stats: {
    projects: '10+',
    yearsExperience: '0-1',
    problemsSolved: '450+',
  },
  education: [
    {
      institution: 'IIIT Kalyani',
      degree: 'Bachelor of Technology in Computer Science',
      duration: '2022 - 2026',
    },
    {
      institution: 'CBSE Board',
      degree: 'Class XII',
      duration: '2021 - 2022',
    },
    {
      institution: 'CBSE Board',
      degree: 'Class X',
      duration: '2019 - 2020',
    },
  ],
  experience: [
    {
      company: 'Mensa Brands Pvt. Ltd.',
      position: 'Frontend Developer Intern',
      duration: 'Jun 2024',
      location: 'Gurugram, India',
      description: 'Contributed to UI development for high-traffic e-commerce platforms and optimized frontend performance.',
      technologies: ['React', 'Bootstrap', 'Tailwind CSS'],
    },
    {
      company: 'RPSG Group: Editorji',
      position: 'Web Developer Intern',
      duration: 'Jun 2025 - Jul 2025',
      location: 'Sultanpur, Delhi, India',
      description: 'Worked on the frontend of a live web application with responsive UI and reusable components.',
      technologies: ['Next.js', 'Tailwind CSS', 'Node.js'],
    },
  ],
  certifications: [
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
      issuer: 'Oracle University',
      date: 'Issued Aug 2025',
      validTill: 'Aug 2027',
      credentialId: '102367862OCI25DSOCP',
    },
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle University',
      date: 'Issued Aug 2025',
      validTill: 'Aug 2027',
      credentialId: '102310588OCI25GAIOCP',
    },
    {
      title: 'The Complete Web Development Bootcamp',
      issuer: 'Udemy',
      date: 'Issued Jun 2024',
      credentialUrl: 'https://www.udemy.com/certificate/your-code',
    },
   
  ],
  skills: [
    'C++',
    'DSA',
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
    'Express',
    'Tailwind CSS',
    'Bootstrap',
    'Machine Learning',
    'Oracle Cloud',
  ],
  projects: [
    {
      title: 'Personal Portfolio',
      description: 'A responsive personal portfolio built with Next.js and Tailwind CSS to showcase my projects and skills.',
      technologies: ['React', 'Next.js', 'Tailwind CSS'],
      link: 'https://abhishek-portfolio-opal-one.vercel.app/',
    },
    {
      title: 'A11ycheck',
      description: 'A web accessibility checker tool to analyze websites and identify accessibility issues. Includes both frontend (Next.js) and backend (Node.js, MongoDB).',
      technologies: ['Next.js', 'Node.js', 'Express', 'MongoDB'],
      link: 'https://a11ycheck.vercel.app/',
    },
    {
      title: 'Weather App',
      description: 'A clean and simple weather application that fetches and displays current weather data using OpenWeather API.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://weather-app-inky-one-53.vercel.app/',
    },
    {
      title: 'DSA Tracker',
      description: 'A web app to track solved DSA problems across platforms with a clean UI and user-friendly interface.',
      technologies: ['React', 'Bootstrap', 'JavaScript'],
      link: 'https://dsa-tracker-five-brown.vercel.app/',
    },
  ],
};
// --- END OF DATA ---

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');
    await Profile.deleteMany({});
    console.log('Existing profiles deleted.');
    await Profile.create(myProfileData);
    console.log('Profile data has been seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
};

seedDatabase();
