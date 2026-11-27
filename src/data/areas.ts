export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'middletown',
    name: 'Middletown',
    intro: 'We provide pest control throughout Middletown. From ants and rodents to seasonal mosquito treatments, we help homeowners keep their properties comfortable and protected.',
    highlights: [
      'Local service across Middletown neighborhoods',
      'Experience with common Delaware household pests',
      'Clear recommendations after every inspection',
    ],
  },
  {
    slug: 'odessa',
    name: 'Odessa',
    intro: 'Odessa residents rely on us for dependable pest control including general treatments, ant control, and rodent exclusion support. We communicate clearly and work carefully around your home.',
    highlights: [
      'Coverage throughout Odessa',
      'Support for both one-time and recurring service',
      'Attention to interior and exterior pest pressure',
    ],
  },
  {
    slug: 'townsend',
    name: 'Townsend',
    intro: 'Townsend is part of our regular service area for residential pest control. Whether you need help with wasps, ants, or a full seasonal plan, we respond with a practical approach.',
    highlights: [
      'Service across Townsend communities',
      'Capability with yard pests and household invaders',
      'Flexible scheduling for busy households',
    ],
  },
  {
    slug: 'smyrna',
    name: 'Smyrna',
    intro: 'Smyrna homeowners can request pest inspections, general treatments, and specialized services like termite inspections. We bring the same careful approach used throughout the Middletown area.',
    highlights: [
      'Service reach into Smyrna',
      'Support for preventive and reactive pest control',
      'Honest assessments of treatment needs',
    ],
  },
  {
    slug: 'dover',
    name: 'Dover',
    intro: 'Dover properties are within our service territory for residential pest control. We help with common pests, seasonal programs, and targeted treatments when problems arise.',
    highlights: [
      'Coverage for Dover-area homes',
      'Experience with a range of pest pressures',
      'Clear communication from estimate through service',
    ],
  },
  {
    slug: 'bear',
    name: 'Bear',
    intro: 'Bear residents can count on us for pest control services including rodent control, exterior treatments, and mosquito reduction. We provide practical solutions for everyday pest concerns.',
    highlights: [
      'Convenient service for Bear properties',
      'Interior and exterior treatment options',
      'Respectful work in occupied homes',
    ],
  },
  {
    slug: 'glasgow',
    name: 'Glasgow',
    intro: 'Glasgow is within our service area for residential pest management. We help homeowners address ants, spiders, stinging insects, and other common issues.',
    highlights: [
      'Service for Glasgow and nearby communities',
      'Support for one-time treatments and ongoing plans',
      'Practical scheduling and clear pricing',
    ],
  },
  {
    slug: 'newark',
    name: 'Newark',
    intro: 'Newark homeowners can request pest control including inspections, general service, and specialized treatments. We extend reliable service from the Middletown area into nearby communities.',
    highlights: [
      'Coverage for Newark properties',
      'Range of residential pest services',
      'Focus on lasting results and prevention',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
