const aws = 'Amazon Web Services';
const linuxFoundation = 'The Linux Foundation';

function credlyBadge(asset, id) {
  return {
    image: `/images/credentials/${asset}.svg`,
    url: `https://www.credly.com/badges/${id}/public_url`,
  };
}

export const certifications = [
  {
    name: 'AWS Certified DevOps Engineer – Professional',
    issuer: aws,
    type: 'Professional',
    badge: credlyBadge('aws-devops-professional', 'a635b9ca-1cc1-498c-9100-48f5fe19734b'),
  },
  {
    name: 'AWS Certified Solutions Architect – Professional',
    issuer: aws,
    type: 'Professional',
    badge: credlyBadge('aws-architect-professional', '8bcb1f62-4bda-47cf-a33d-854e371cbcdc'),
  },
  {
    name: 'AWS Certified Machine Learning – Specialty',
    issuer: aws,
    type: 'Specialty',
    badge: credlyBadge('aws-ml-specialty', '2d0ddac2-c304-473c-addb-dc047d44d616'),
  },
  {
    name: 'AWS Certified Machine Learning Engineer – Associate',
    issuer: aws,
    type: 'Associate',
    badge: credlyBadge('aws-ml-engineer-associate', '2b966731-8753-4d1a-969f-8a12de20cef3'),
  },
  {
    name: 'AWS Certified Developer – Associate',
    issuer: aws,
    type: 'Associate',
    badge: credlyBadge('aws-developer-associate', 'ad2345fd-62e7-4d24-9450-22d46092a3a5'),
  },
  {
    name: 'AWS Certified SysOps Administrator – Associate',
    issuer: aws,
    type: 'Associate',
    badge: credlyBadge('aws-sysops-associate', '62398779-f105-45f3-9237-00aaf7a20ea8'),
  },
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: aws,
    type: 'Associate',
    badge: credlyBadge('aws-architect-associate', 'e9453a03-35b2-48a2-b7f0-12fe475abdae'),
  },
  {
    name: 'AWS Certified AI Practitioner',
    issuer: aws,
    type: 'Foundational',
    badge: credlyBadge('aws-ai-practitioner', '7c7f116f-c8e2-4216-b0e0-56ad67722139'),
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: aws,
    type: 'Foundational',
    badge: credlyBadge('aws-cloud-practitioner', '8e5bdba9-a0a9-47b3-87bc-6334dce8d2f7'),
  },
  {
    name: 'Kubernetes and Cloud Native Associate (KCNA)',
    issuer: linuxFoundation,
    type: 'Associate',
    badge: credlyBadge('linux-kcna', 'ff5ce5e3-28e8-4ec6-add7-15022509798b'),
  },
];

export const otherCredentials = [
  {
    name: 'Champion AWS Authorized Instructor',
    issuer: 'AWS Training and Certification',
    type: 'Instructor designation',
    badge: credlyBadge('aws-champion-instructor', '087ad7cc-ebeb-436a-b620-fef8cd6793a2'),
  },
  {
    name: 'Kubernetes and Cloud Native Essentials (LFS250)',
    issuer: linuxFoundation,
    type: 'Course',
    badge: credlyBadge('linux-lfs250', 'e9c908f1-1df7-4d5f-9444-ef5970af969c'),
  },
  { name: 'Front End Development Libraries', issuer: 'freeCodeCamp', type: 'Skills certification' },
  { name: 'ALX-T Cloud Developer', issuer: 'Udacity', type: 'Nanodegree' },
  {
    name: 'AWS re/Start Graduate',
    issuer: aws,
    type: 'Programme',
    badge: credlyBadge('aws-restart-graduate', '2c922577-c40a-4528-8520-7d9cb2ecd74e'),
  },
  { name: 'SQL (Basic)', issuer: 'HackerRank', type: 'Skills certification' },
];

export const awsCertifications = certifications.filter(({ issuer }) => issuer === aws);

export const trainingCountryCount = 18;
