import type { Metadata } from 'next';
import GridGenerator from './GridGenerator';

export const metadata: Metadata = {
  title: 'Background Grid Generator — Free SVG Tool',
  description: 'Free tool to generate SVG background grid patterns. Customize grid, dots, columns, diagonal, and more. Copy SVG to paste directly into Figma.',
};

export default function GridGeneratorPage() {
  return <GridGenerator />;
}
