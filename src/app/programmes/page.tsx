import type { Metadata } from 'next';
import ProgrammeCard from '@/components/ProgrammeCard';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'Our Programmes',
  description:
    'Explore TechIT Eazy programmes, including Digital Explorers and our broader growth pathway into practical technology education.',
};

const programmes = [
  {
    label: 'Current',
    name: 'Digital Explorers',
    summary:
      'TechIT Eazy’s hands-on technology education programme for children in underserved communities, beginning in Likoni, Mombasa.',
    areas: ['Computer fundamentals', 'Digital literacy', 'Coding', 'Robotics', 'Digital creativity', 'Internet safety'],
    duration: '4 Weeks',
    learners: '50 Learners',
    format: 'Hands-on Learning',
    outcome: 'Community showcase of learner projects',
  },
  {
    label: 'Upcoming',
    name: 'School-Embedded Learning',
    summary:
      'A programme model that brings structured digital skills learning into schools so practical technology education becomes part of the school experience.',
    areas: ['School partnerships', 'Curriculum integration', 'Facilitator support', 'Practical project-based learning'],
    duration: 'Planned',
    learners: 'School-based cohorts',
    format: 'Embedded learning',
    outcome: 'Longer-term classroom learning pathways',
  },
  {
    label: 'In Development',
    name: 'Innovation & Competitions',
    summary:
      'Opportunities for learners to connect, build and showcase work through coding challenges, design competitions and robotics activities.',
    areas: ['Inter-school activities', 'Workshops', 'Project showcases', 'Creative technology'],
    duration: 'Planned',
    learners: 'School and community groups',
    format: 'Challenges and showcases',
    outcome: 'Local innovation pathways',
  },
  {
    label: 'Long-Term Vision',
    name: 'Digital Resilience',
    summary:
      'A long-term direction for extending practical technology education into underserved and climate-vulnerable communities where geography limits opportunity.',
    areas: ['Digital skills for resilience', 'Community learning', 'Climate-vulnerable communities', 'Future-ready learning'],
    duration: 'Strategic direction',
    learners: 'Targeted community cohorts',
    format: 'Multi-community expansion',
    outcome: 'Broader access to practical technology education',
  },
];

export default function ProgrammesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Our programmes"
        title="Practical technology education that helps young people build real capability."
        description="Digital Explorers is the flagship programme, but TechIT Eazy is building toward a broader network of hands-on learning opportunities that can grow with schools, communities and local partners."
      />

      <div className="mt-12 space-y-8">
        {programmes.map((programme) => (
          <ProgrammeCard
            key={programme.name}
            label={programme.label}
            name={programme.name}
            summary={programme.summary}
            learners={programme.learners}
            duration={programme.duration}
            format={programme.format}
            outcome={programme.outcome}
            areas={programme.areas}
          />
        ))}
      </div>
    </main>
  );
}
