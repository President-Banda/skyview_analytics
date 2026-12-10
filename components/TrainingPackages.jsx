import { Check, ChevronDown, Minus } from 'lucide-react';

const standardDuration = 'Varies with certification difficulty.';

const packages = [
  {
    name: 'Practice',
    summary: 'Practice questions and coaching',
    duration: standardDuration,
    details: [
      'Practice exam questions with detailed explanations',
      'Exam strategies and help identifying weak areas',
      'Ongoing coaching and unlimited practice',
    ],
  },
  {
    name: 'Guided Prep',
    summary: 'Guided lessons and a study plan',
    popular: true,
    duration: standardDuration,
    details: [
      'Instructor-led theory lessons covering each service',
      'Learning roadmap and study plan aligned with the exam blueprint',
      'Architecture discussions and knowledge checks',
    ],
  },
  {
    name: 'Exam Voucher',
    summary: 'AWS exam voucher and registration help',
    duration: standardDuration,
    details: [
      'AWS certification exam voucher and registration guidance',
      'Final readiness assessment',
    ],
  },
  {
    name: 'Labs & Mentoring',
    summary: 'Hands-on labs and project guidance',
    duration: 'Customised for the certification and level.',
    details: [
      'Hands-on labs, demos, and practical assignments',
      'Architecture walkthroughs and end-to-end project guidance',
      'Instructor support and revision sessions',
    ],
  },
];

function InclusionMark({ included, showLabel = false }) {
  const Icon = included ? Check : Minus;

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-neutral-700">
      <span className={`inline-flex size-6 items-center justify-center rounded-full ${included ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-neutral-600'}`}>
        <Icon aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
      </span>
      <span className={showLabel ? '' : 'sr-only'}>{included ? 'Included' : 'Not included'}</span>
    </span>
  );
}

function PackageDetails({ items, duration, previous }) {
  return (
    <>
      {previous && <p className="mb-2 text-xs font-semibold text-neutral-700">Includes everything in {previous}, plus:</p>}
      <ul className="space-y-2 text-sm leading-snug text-neutral-700">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-neutral-600"><span className="font-semibold">Duration</span> · {duration}</p>
    </>
  );
}

export default function TrainingPackages() {
  return (
    <div className="mx-auto max-w-6xl">
      <div id="training-package-key" className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center">
        <InclusionMark included showLabel />
        <InclusionMark included={false} showLabel />
        <p className="basis-full text-xs text-neutral-600 sm:basis-auto">Each package includes everything in the previous package.</p>
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white md:block">
        <table aria-describedby="training-package-key" className="w-full table-fixed border-collapse text-sm">
          <caption className="sr-only">AWS certification package comparison</caption>
          <thead>
            <tr className="bg-slate-50">
              <th scope="col" className="w-[25%] p-4 text-left font-bold text-neutral-900">Compare inclusions</th>
              {packages.map(({ name, summary, popular }) => (
                <th key={name} scope="col" className={`border-l border-slate-200 px-2 py-4 text-center align-top ${popular ? 'bg-blue-50' : ''}`}>
                  <span className="block font-bold leading-tight text-neutral-900">{name}</span>
                  <span className="mt-1 block text-xs font-normal text-neutral-600">{summary}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {packages.map(({ summary }, featureIndex) => (
              <tr key={summary} className="border-t border-slate-200">
                <th scope="row" className="px-4 py-2.5 text-left font-semibold leading-snug text-neutral-800">{summary}</th>
                {packages.map(({ name, popular }, packageIndex) => (
                  <td key={name} className={`border-l border-slate-200 py-2.5 text-center ${popular ? 'bg-blue-50' : ''}`}>
                    <InclusionMark included={featureIndex <= packageIndex} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <details className="group border-t border-slate-200">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-neutral-900 hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
            See full package details
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
          </summary>
          <div className="grid grid-cols-2 gap-5 px-4 pb-4 pt-2 lg:grid-cols-4">
            {packages.map(({ name, details, duration }, index) => (
              <div key={name}>
                <h4 className="mb-2 text-sm font-bold text-neutral-900">{name}</h4>
                <PackageDetails items={details} duration={duration} previous={packages[index - 1]?.name} />
              </div>
            ))}
          </div>
        </details>
      </div>

      <div className="grid gap-2.5 md:hidden" aria-label="AWS certification packages">
        {packages.map(({ name, summary, popular, details, duration }, packageIndex) => (
          <details key={name} name="training-packages" className={`group overflow-hidden rounded-xl border ${popular ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white'}`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3.5 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block text-sm font-bold text-neutral-900">{name}</span>
                <span className="mt-1 block text-xs text-neutral-600">{summary}</span>
              </span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-blue-700 group-open:rotate-180" />
            </summary>
            <div className="border-t border-slate-200 bg-white px-3.5 pb-4 pt-3">
              <dl className="mb-4 divide-y divide-slate-100">
                {packages.map(({ summary }, featureIndex) => (
                  <div key={summary} className="flex items-center justify-between gap-2 py-2">
                    <dt className="text-xs font-semibold leading-snug text-neutral-800">{summary}</dt>
                    <dd><InclusionMark included={featureIndex <= packageIndex} showLabel /></dd>
                  </div>
                ))}
              </dl>
              <PackageDetails items={details} duration={duration} previous={packages[packageIndex - 1]?.name} />
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
