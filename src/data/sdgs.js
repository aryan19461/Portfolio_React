// These are thematic alignments, not UN certification or measured impact.
export const goals = {
  4: { title: 'Quality Education', color: '#C5192D' },
  9: { title: 'Industry, Innovation and Infrastructure', color: '#E56B19' },
  16: { title: 'Peace, Justice and Strong Institutions', color: '#00689D' },
}

export const initiatives = [
  {
    goal: 4,
    summary: 'Exploring how technology can support learning through research, teaching and educational interfaces.',
    evidence: [
      { title: 'Adaptive learning effectiveness — Springer chapter', href: 'https://link.springer.com/chapter/10.1007/978-3-032-19678-1_39', type: 'Publication' },
      { title: 'Modern BlackBoard', href: 'https://github.com/aryan19461/ModernBlackBoard', type: 'Project' },
    ],
  },
  {
    goal: 9,
    summary: 'Developing machine learning and data analysis prototypes, with an emphasis on practical and responsible innovation.',
    evidence: [
      { title: 'Deepfake Detection (CNN)', href: 'https://github.com/aryan19461/DeepFake-Detection-V1', type: 'Project' },
      { title: 'DataSet Analyzer', href: 'https://github.com/aryan19461/Datasets_Analyzer', type: 'Project' },
    ],
  },
  {
    goal: 16,
    summary: 'Researching deepfake detection to explore ways of supporting information integrity, digital authenticity and trust.',
    evidence: [
      { title: 'Deepfake Detection (CNN)', href: 'https://github.com/aryan19461/DeepFake-Detection-V1', type: 'Project' },
      { title: 'Deepfake detection research', href: '#publications', type: 'Research' },
    ],
  },
]
