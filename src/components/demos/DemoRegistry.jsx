import { AlgorBiblioDemo } from './AlgorBiblioDemo';
import { DiskSchedulingDemo } from './DiskSchedulingDemo';
import { EstateAIDemo } from './EstateAIDemo';
import { SentimentIQDemo } from './SentimentIQDemo';
import { TelecomFSPLDemo } from './TelecomFSPLDemo';
import { LearnSpaceDemo } from './LearnSpaceDemo';

/**
 * Registry mapping project IDs to genuinely working in-browser interactive demos.
 */
export const DEMO_MAP = {
  algorbiblio: {
    label: 'Search Trace Lab',
    description: 'Interactive Linear vs Binary Search visualizer on a sorted mini book catalog.',
    Component: AlgorBiblioDemo,
  },
  'disk-scheduling-simulator': {
    label: 'OS Seek Path Lab',
    description: 'Live FCFS, SSTF, SCAN & C-SCAN head-movement simulator from the React repo.',
    Component: DiskSchedulingDemo,
  },
  'estateai-house-predictor': {
    label: 'OLS Valuation Lab',
    description: 'Runs the real trained OLS Linear Regression weights (R² = 0.9053) directly in your browser.',
    Component: EstateAIDemo,
  },
  sentimentiq: {
    label: 'Sentiment Analyzer',
    description: 'Lightweight browser lexicon preview; full TextBlob + Pandas CSV export lives in the Flask repo.',
    Component: SentimentIQDemo,
  },
  '1g-to-5g-comparison': {
    label: 'FSPL & Wave Lab',
    description: 'Real Free-Space Path Loss, wavelength & quarter-wave antenna calculator for 1G–5G bands.',
    Component: TelecomFSPLDemo,
  },
  'learnspace-ai': {
    label: 'Version Space Lab',
    description: 'Step-by-step Candidate Elimination boundary tracker (S & G) on EnjoySport data.',
    Component: LearnSpaceDemo,
  },
};

export const DEMO_PROJECT_IDS = Object.keys(DEMO_MAP);
