const aws = 'Amazon Web Services';
const linuxFoundation = 'The Linux Foundation';

export const certifications = [
  { name: 'AWS Certified DevOps Engineer – Professional', issuer: aws, type: 'Professional' },
  { name: 'AWS Certified Solutions Architect – Professional', issuer: aws, type: 'Professional' },
  { name: 'AWS Certified Machine Learning – Specialty', issuer: aws, type: 'Specialty' },
  { name: 'AWS Certified Machine Learning Engineer – Associate', issuer: aws, type: 'Associate' },
  { name: 'AWS Certified Developer – Associate', issuer: aws, type: 'Associate' },
  { name: 'AWS Certified SysOps Administrator – Associate', issuer: aws, type: 'Associate' },
  { name: 'AWS Certified Solutions Architect – Associate', issuer: aws, type: 'Associate' },
  { name: 'AWS Certified AI Practitioner', issuer: aws, type: 'Foundational' },
  { name: 'AWS Certified Cloud Practitioner', issuer: aws, type: 'Foundational' },
  { name: 'Kubernetes and Cloud Native Associate (KCNA)', issuer: linuxFoundation, type: 'Associate' },
];

export const otherCredentials = [
  { name: 'Champion AWS Authorized Instructor', issuer: 'AWS Training and Certification', type: 'Instructor designation' },
  { name: 'Kubernetes and Cloud Native Essentials (LFS250)', issuer: linuxFoundation, type: 'Course' },
  { name: 'Front End Development Libraries', issuer: 'freeCodeCamp', type: 'Skills certification' },
  { name: 'ALX-T Cloud Developer', issuer: 'Udacity', type: 'Nanodegree' },
  { name: 'AWS re/Start Graduate', issuer: aws, type: 'Programme' },
  { name: 'SQL (Basic)', issuer: 'HackerRank', type: 'Skills certification' },
];

export const trainingCountryCount = 18;
