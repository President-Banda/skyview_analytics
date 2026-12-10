import { BrainCircuit, Cloud, Container, GitBranch, Terminal, Workflow } from 'lucide-react';

const topics = [
  {
    title: 'Automation & Infrastructure as Code',
    description: 'Automate repetitive tasks, provision infrastructure with Terraform, and manage configuration with Ansible.',
    Icon: Workflow,
  },
  {
    title: 'Linux & Shell Scripting',
    description: 'Practise Linux administration, Bash scripting, permissions, and troubleshooting.',
    Icon: Terminal,
  },
  {
    title: 'DevOps & CI/CD',
    description: 'Build Git-based workflows and automate testing, delivery, and deployments with CI/CD pipelines.',
    Icon: GitBranch,
  },
  {
    title: 'Containers & Kubernetes',
    description: 'Package applications with Docker and deploy, monitor, and troubleshoot workloads with Kubernetes and Helm.',
    Icon: Container,
  },
  {
    title: 'Cloud Architecture',
    description: 'Study networking, identity, availability, and cost through practical AWS architecture exercises.',
    Icon: Cloud,
  },
  {
    title: 'Machine Learning & MLOps',
    description: 'Train and deploy models, work with Amazon SageMaker, and explore model monitoring and delivery pipelines.',
    Icon: BrainCircuit,
  },
];

export default function TrainingTopics() {
  return (
    <section id="on-demand-training" aria-labelledby="training-topics-heading" className="mt-10 sm:mt-14">
      <div data-reveal="" className="mb-5 sm:mb-7">
        <h4 id="training-topics-heading" className="subsection-heading">On-Demand Training Topics</h4>
        <p className="section-intro max-w-2xl">Choose a topic or combine several into a workshop for your team.</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map(({ title, description, Icon }) => (
          <li key={title} data-reveal="" className="rounded-2xl border border-blue-200 bg-white p-5 hover:border-blue-600 motion-safe:transition-colors">
            <span className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <h5 className="text-lg font-extrabold leading-tight text-slate-900">{title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
