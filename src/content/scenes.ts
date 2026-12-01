export const scenes = [
  { title: 'Forecourt approach', alt: 'Daytime view of a navy and gold fuel station canopy and forecourt' },
  { title: 'After the rain', alt: 'Amber canopy lights reflected on wet paving at blue hour' },
  { title: 'The canopy edge', alt: 'Sharply angled yellow canopy edge against a blue sky' },
  { title: 'Industrial details', alt: 'Steel pipework, yellow rails and a white petroleum tank' },
  { title: 'On the Potohar road', alt: 'A winding road through the Potohar hills at golden hour' },
  { title: 'At the pump', alt: 'A motorist and attendant beside a car at a fuel pump' },
].map((scene, index) => ({ ...scene, src: `/images/scene-${index + 1}.webp` }));
