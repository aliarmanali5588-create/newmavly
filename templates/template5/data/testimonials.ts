export interface NorthstarPerspective {
  id: string;
  quote: string;
  speaker: string;
  context: string;
  projectTag: string;
}

export const NORTHSTAR_PERSPECTIVES: NorthstarPerspective[] = [
  {
    id: 'persp-1',
    quote:
      'Most digital studios hand over safe moodboards. Northstar stripped half our pages out and made the remaining typography impossible to skim past.',
    speaker: 'Illustrative Collaborator Perspective · Head of Brand (Demo)',
    context: 'Sample editorial quote demonstrating agency collaboration tone',
    projectTag: 'SIGNAL / 001 Study',
  },
  {
    id: 'persp-2',
    quote:
      'Having the creative director and WebGL developer sitting in the same critique meant our 3D centerpiece actually shaped the narrative instead of sitting in a box.',
    speaker: 'Illustrative Collaborator Perspective · Product Design Lead (Demo)',
    context: 'Sample editorial quote demonstrating spatial workflow alignment',
    projectTag: 'ORBIT / 002 Study',
  },
];
