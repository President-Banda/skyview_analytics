import { BrainCircuit, Cloud, Container, GitBranch, Terminal, Workflow } from 'lucide-react';

const topics = [
  {
    title: 'Automation & Infrastructure as Code',
    description: 'Automate repetitive tasks, provision infrastructure with Terraform, and manage configuration with Ansible.',
    Icon: Workflow,
    outline: 'border-indigo-200 hover:border-indigo-500',
    iconStyle: 'bg-indigo-100 text-indigo-800',
  },
  {
    title: 'Linux & Shell Scripting',
    description: 'Practise Linux administration, Bash scripting, permissions, and troubleshooting.',
    Icon: Terminal,
    outline: 'border-sky-200 hover:border-sky-600',
    iconStyle: 'bg-sky-100 text-sky-800',
  },
  {
    title: 'DevOps & CI/CD',
    description: 'Build Git-based workflows and automate testing, delivery, and deployments with CI/CD pipelines.',
    Icon: GitBranch,
    outline: 'border-emerald-200 hover:border-emerald-600',
    iconStyle: 'bg-emerald-100 text-emerald-800',
  },
  {
    title: 'Containers & Kubernetes',
    description: 'Package applications with Docker and deploy, monitor, and troubleshoot workloads with Kubernetes and Helm.',
    Icon: Container,
    outline: 'border-blue-200 hover:border-blue-600',
    iconStyle: 'bg-blue-100 text-blue-800',
  },
  {
    title: 'Cloud Architecture',
    description: 'Study networking, identity, availability, and cost through practical AWS architecture exercises.',
    Icon: Cloud,
    outline: 'border-cyan-200 hover:border-cyan-600',
    iconStyle: 'bg-cyan-100 text-cyan-800',
  },
  {
    title: 'Machine Learning & MLOps',
    description: 'Train and deploy models, work with Amazon SageMaker, and explore model monitoring and delivery pipelines.',
    Icon: BrainCircuit,
    outline: 'border-violet-200 hover:border-violet-600',
    iconStyle: 'bg-violet-100 text-violet-800',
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
        {topics.map(({ title, description, Icon, outline, iconStyle }) => (
          <li key={title} data-reveal="" className={`rounded-2xl border bg-white p-5 motion-safe:transition-colors ${outline}`}>
            <span className={`mb-3 inline-flex size-10 items-center justify-center rounded-xl ${iconStyle}`}>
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
