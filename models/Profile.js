const mongoose = require('mongoose');

const LinkSchema = new mongoose.Schema({
  github: String,
  linkedin: String,
  portfolio: String,
});

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  technologies: [String],
  link: String,
});
// --- 1. ADD NEW SCHEMA FOR CERTIFICATIONS ---
const CertificationSchema = new mongoose.Schema({
    title: String,
    issuer: String,
    date: String,
    credentialUrl: String,
});
const StatSchema = new mongoose.Schema({
    projects: String,
    yearsExperience: String,
    problemsSolved: String,
});

const EducationSchema = new mongoose.Schema({
    institution: String,
    degree: String,
    duration: String,
});

const ExperienceSchema = new mongoose.Schema({
    company: String,
    position: String,
    duration: String,
    location: String,
    description: String,
    technologies: [String],
});

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  location: String,
  bio: String,
  about: String, // New field
  links: LinkSchema,
  skills: [String],
  projects: [ProjectSchema],
  stats: StatSchema, // New field
  education: [EducationSchema], // New field
  experience: [ExperienceSchema], // New field
  certifications: [CertificationSchema],
});

module.exports = mongoose.model('Profile', ProfileSchema);