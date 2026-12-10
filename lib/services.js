export const servicePaths = [
  {
    id: 'cloud-hosting',
    label: 'Cloud & Hosting',
    title: 'Host an application',
    description: 'Run websites, applications, and AI workloads on managed hosting and cloud infrastructure.',
    detailsLabel: 'View cloud services',
  },
  {
    id: 'development',
    label: 'Software & Systems',
    title: 'Build a digital product',
    description: 'Plan and build a business system, custom application, or website around what your organisation needs.',
    detailsLabel: 'View build options',
  },
  {
    id: 'training',
    label: 'Technical Training',
    title: 'Train your team',
    description: 'Build practical skills in AWS, cloud engineering, DevOps, and AI with instructor-led training.',
    detailsLabel: 'View training',
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    title: 'How secure is your system?',
    description: 'Identify and reduce risk with penetration testing, security assessments, and threat analysis.',
    detailsLabel: 'View security services',
  },
];

export function serviceQuoteHref(serviceId) {
  return `#quote-${serviceId}`;
}
