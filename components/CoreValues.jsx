import {
  ArrowUpRight, Check, Cloud, CodeXml, Cpu, GitBranch, Globe2,
  Handshake, Headphones, MapPin, MessageCircle, Server, ShieldCheck, Zap,
} from 'lucide-react';
import styles from './CoreValues.module.css';

const tile = 'grid shrink-0 place-items-center rounded-xl border border-white/90 bg-white text-blue-700 shadow-[0_5px_14px_rgb(var(--brand-ink)/0.10)]';
const motion = styles.detail;

function ExpertiseScene() {
  return (
    <div className="relative h-28 w-64 max-w-full">
      <div className="absolute inset-x-[19%] top-[2.15rem] h-[2.65rem] rounded-t-xl border-x border-t border-blue-400/60" />
      <div className="absolute inset-x-4 bottom-0 flex items-center justify-between">
        <div className={`${tile} ${motion} size-12`}><Server size={20} strokeWidth={1.7} /></div>
        <div className={`${tile} ${motion} size-12`}><CodeXml size={21} strokeWidth={1.7} /></div>
      </div>
      <div className="absolute inset-x-0 top-0 flex justify-center">
        <div className={`${motion} grid size-[4.25rem] place-items-center rounded-[1.25rem] border border-blue-400 bg-blue-600 text-white shadow-[0_10px_24px_rgb(var(--brand-ink)/0.28)]`}>
          <Cloud size={33} strokeWidth={1.55} />
        </div>
      </div>
    </div>
  );
}

const signal = [28, 44, 38, 58, 68, 53, 77, 69, 84, 76, 94, 86];

function ReliabilityScene() {
  return (
    <div className="relative flex h-[6.5rem] w-60 max-w-full items-end gap-1.5 rounded-2xl border border-white bg-white/80 px-4 pb-3 pt-5 shadow-[0_8px_20px_rgb(var(--brand-ink)/0.09)]">
      {signal.map((height, index) => (
        <span key={height} className={`${styles.bar} min-w-0 flex-1 rounded-t-sm bg-gradient-to-t from-blue-500 to-blue-300`} style={{ height: `${height}%`, animationDelay: `${index * 24}ms` }} />
      ))}
      <span className={`${motion} absolute -right-2 -top-3 grid size-11 place-items-center rounded-xl border border-blue-100 bg-white text-blue-700 shadow-sm`}>
        <ShieldCheck size={23} strokeWidth={1.7} />
      </span>
    </div>
  );
}

function SupportScene() {
  return (
    <div className="relative h-28 w-[12.5rem] max-w-full">
      <div className={`${motion} absolute left-1 top-1 flex h-12 w-32 items-center gap-2.5 rounded-2xl rounded-bl-sm border border-white bg-white px-3 text-blue-600 shadow-sm`}>
        <Headphones size={22} strokeWidth={1.75} />
        <span className="h-1.5 flex-1 rounded-full bg-blue-200" />
      </div>
      <div className={`${motion} absolute bottom-2 right-1 flex h-12 w-32 items-center gap-2.5 rounded-2xl rounded-br-sm border border-blue-200 bg-blue-100 px-3 text-blue-700 shadow-sm [animation-delay:120ms]`}>
        <MessageCircle size={21} strokeWidth={1.75} />
        <span className="h-1.5 flex-1 rounded-full bg-blue-300" />
      </div>
    </div>
  );
}

function InnovationScene() {
  return (
    <div className="flex w-56 max-w-full items-center justify-center">
      <span className={`${tile} ${motion} size-12`}><Cpu size={22} strokeWidth={1.75} /></span>
      <span className="h-px flex-1 bg-blue-400" />
      <span className={`${tile} ${motion} size-12 [animation-delay:100ms]`}><GitBranch size={22} strokeWidth={1.75} /></span>
      <span className="h-px flex-1 bg-blue-400" />
      <span className={`${motion} grid size-12 shrink-0 place-items-center rounded-xl bg-blue-600 text-white shadow-[0_7px_16px_rgb(var(--brand-ink)/0.23)] [animation-delay:200ms]`}>
        <Zap size={22} strokeWidth={1.75} />
      </span>
    </div>
  );
}

function ClientScene() {
  return (
    <div className="relative w-[12rem] max-w-full space-y-2 rounded-2xl border border-white bg-white/90 p-3 shadow-[0_8px_20px_rgb(var(--brand-ink)/0.10)]">
      {[82, 64, 73].map((width, index) => (
        <div key={width} className={`${motion} flex h-6 items-center gap-2`} style={{ animationDelay: `${index * 85}ms` }}>
          <span className="grid size-5 shrink-0 place-items-center rounded-md bg-blue-100 text-blue-800">
            <Check size={13} strokeWidth={2.5} />
          </span>
          <span className="h-1.5 rounded-full bg-blue-200" style={{ width: `${width}%` }} />
        </div>
      ))}
      <span className={`${motion} absolute -bottom-2 -right-4 grid size-12 place-items-center rounded-xl border border-white bg-blue-700 text-white shadow-md [animation-delay:240ms]`}>
        <Handshake size={25} strokeWidth={1.65} />
      </span>
    </div>
  );
}

function GlobalScene() {
  return (
    <div className="relative grid h-32 w-72 max-w-full place-items-center text-blue-200">
      <span className="absolute h-[3.15rem] w-[72%] -rotate-[15deg] rounded-[50%] border border-blue-300/50" />
      <span className="absolute h-[4.7rem] w-[85%] -rotate-[15deg] rounded-[50%] border border-dashed border-blue-300/30" />
      <Globe2 size={90} strokeWidth={0.9} className={motion} />
      <span className={`${motion} absolute left-[30%] top-[28%] grid size-7 place-items-center rounded-full bg-blue-300 text-neutral-950 shadow-[0_0_15px_rgb(var(--brand-blue)/0.42)] [animation-delay:120ms]`}>
        <MapPin size={16} strokeWidth={2.2} />
      </span>
      <span className={`${motion} absolute right-[17%] top-[20%] rounded-full bg-blue-100/15 p-1.5 text-blue-200 [animation-delay:210ms]`}>
        <ArrowUpRight size={15} strokeWidth={2.2} />
      </span>
    </div>
  );
}

const values = [
  {
    title: 'Crafted Expertise',
    description: 'We design cloud and machine learning infrastructure around your workloads, budget, and operating needs.',
    Icon: Cloud,
    Scene: ExpertiseScene,
    span: 'lg:col-span-5',
  },
  {
    title: 'Always Reliable',
    description: 'We plan for uptime, redundancy, security, and recovery so you can keep critical services running.',
    Icon: ShieldCheck,
    Scene: ReliabilityScene,
    span: 'lg:col-span-4',
  },
  {
    title: 'Extended Support',
    description: 'Our commitment extends far beyond the sale. We offer ongoing guided support, proactive monitoring, and hands-on assistance to ensure you achieve your goals.',
    Icon: Headphones,
    Scene: SupportScene,
    span: 'lg:col-span-3',
  },
  {
    title: 'Innovation-Driven',
    description: 'We keep our cloud, AI, and DevOps skills current and choose tools that fit the work.',
    Icon: Zap,
    Scene: InnovationScene,
    span: 'lg:col-span-3',
  },
  {
    title: 'Client-First Mindset',
    description: 'Every decision starts with your success. We listen deeply, propose honestly, and build solutions that fit your budget, timeline, and long-term vision.',
    Icon: Handshake,
    Scene: ClientScene,
    span: 'lg:col-span-4',
  },
  {
    title: 'Locally Rooted, Globally Skilled',
    description: 'From Lilongwe, we bring cloud and AI expertise to organisations in Malawi and internationally.',
    Icon: Globe2,
    Scene: GlobalScene,
    span: 'lg:col-span-5',
    dark: true,
  },
];

export default function CoreValues() {
  return (
    <section id="values" aria-labelledby="values-heading" className="site-section border-b border-slate-200 bg-white">
      <div className="site-container">
        <div data-reveal="" className="section-header">
          <h2 id="values-heading" className="section-heading">Our Core Values</h2>
          <p className="section-intro">
            The principles that guide every project, every client relationship, and every line of code we write.
          </p>
        </div>

        <ul data-reveal-group="" className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {values.map(({ title, description, Icon, Scene, span, dark }) => (
            <li
              key={title}
              data-reveal=""
              data-reveal-detail=""
              className={`min-w-0 overflow-hidden rounded-2xl border ${span} ${dark ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white text-neutral-900'}`}
            >
              <div
                aria-hidden="true"
                className={`hidden h-36 place-items-center overflow-hidden bg-gradient-to-br px-5 sm:grid lg:h-40 ${dark ? 'from-slate-900 to-slate-950 ' + styles.darkPanel : 'from-blue-50 to-blue-100/80 ' + styles.lightPanel}`}
              >
                <Scene />
              </div>
              <div className="flex items-start gap-3 p-4 sm:block sm:p-5 lg:px-6">
                <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-xl sm:hidden ${dark ? 'bg-blue-400/15 text-blue-200' : 'bg-blue-50 text-blue-700'}`}>
                  <Icon className="size-5" strokeWidth={1.7} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-balance text-lg font-bold leading-tight tracking-tight sm:text-xl">{title}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed sm:mt-2 ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>{description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
