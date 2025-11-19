import { Opportunity } from '../models/Opportunity'

export class OpportunityService {
  private readonly opportunities: Opportunity[]

  constructor() {
    this.opportunities = [
      new Opportunity({
        id: 'opp-1',
        title: 'Research Science Institute',
        description: 'Six-week residential summer program hosted at MIT with full-stack research mentorship.',
        eligibility: {
          gradeLevel: '11th',
          focus: 'Research',
        },
        imageUrl: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=60',
        link: 'https://www.cee.org/programs/research-science-institute',
        createdAt: new Date('2024-01-01'),
      }),
      new Opportunity({
        id: 'opp-2',
        title: 'Knight-Hennessy Scholars Prep',
        description: 'Virtual mentorship around building global impact narratives and scholarship roadmaps.',
        eligibility: {
          focus: 'Leadership',
        },
        imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=60',
        link: 'https://knight-hennessy.stanford.edu/',
        createdAt: new Date('2024-02-15'),
      }),
      new Opportunity({
        id: 'opp-3',
        title: 'Grace Hopper Coding Challenge',
        description: 'Hands-on sprint to build prototypes for social impact organizations in 48 hours.',
        eligibility: {
          focus: 'Hackathons',
        },
        imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=60',
        link: 'https://ghc.anitab.org/',
        createdAt: new Date('2024-03-01'),
      }),
    ]
  }

  public getOpportunities(): Opportunity[] {
    return [...this.opportunities]
  }
}
