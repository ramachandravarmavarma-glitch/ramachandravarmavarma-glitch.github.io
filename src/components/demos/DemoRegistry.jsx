import { AlgorBiblioDemo } from './AlgorBiblioDemo';
import { DiskSchedulingDemo } from './DiskSchedulingDemo';
import { EstateAIDemo } from './EstateAIDemo';
import { SentimentIQDemo } from './SentimentIQDemo';
import { TelecomFSPLDemo } from './TelecomFSPLDemo';
import { LearnSpaceDemo } from './LearnSpaceDemo';
import { MaxAIDemo } from './MaxAIDemo';
import { SurveillanceDemo } from './SurveillanceDemo';
import { WirelessAnalyzerDemo } from './WirelessAnalyzerDemo';
import { RCVNotesDemo } from './RCVNotesDemo';
import { JobPortalDemo } from './JobPortalDemo';
import { TruthGuardDemo } from './TruthGuardDemo';

/**
 * Registry mapping 12 real projects to interactive in-browser mini-demos.
 */
export const DEMO_MAP = {
  'max-ai': {
    label: 'Persona Chat Lab',
    description: 'Interactive multi-turn persona & search toggle UI preview; Gemini runs in the Flask repo.',
    Component: MaxAIDemo,
  },
  'smart-surveillance': {
    label: 'Zone HUD Simulator',
    description: 'Live Canvas perimeter monitor flagging restricted-zone breaches in real time.',
    Component: SurveillanceDemo,
  },
  algorbiblio: {
    label: 'Search Trace Lab',
    description: 'Step-by-step Binary Search O(log n) vs Linear Search O(n) visualizer.',
    Component: AlgorBiblioDemo,
  },
  'wireless-network-analyzer': {
    label: 'Network Scorer Lab',
    description: 'Multi-criteria wireless standard recommender ranking 5G, Wi-Fi 6, LoRaWAN & more.',
    Component: WirelessAnalyzerDemo,
  },
  'estateai-house-predictor': {
    label: 'OLS Valuation Lab',
    description: 'Runs the real trained OLS Linear Regression weights (R² = 0.9053) directly in browser.',
    Component: EstateAIDemo,
  },
  sentimentiq: {
    label: 'Sentiment Analyzer',
    description: 'Browser lexicon preview; full TextBlob + Pandas CSV export runs in the Flask repo.',
    Component: SentimentIQDemo,
  },
  'disk-scheduling-simulator': {
    label: 'OS Seek Path Lab',
    description: 'Live FCFS, SSTF, SCAN & C-SCAN head-movement simulator from the React repo.',
    Component: DiskSchedulingDemo,
  },
  '1g-to-5g-comparison': {
    label: 'FSPL & Wave Lab',
    description: 'Real Free-Space Path Loss, wavelength & λ/4 antenna calculator for 1G–5G bands.',
    Component: TelecomFSPLDemo,
  },
  'learnspace-ai': {
    label: 'Version Space Lab',
    description: 'Step-by-step Candidate Elimination boundary tracker (S & G) on EnjoySport data.',
    Component: LearnSpaceDemo,
  },
  'online-job-portal': {
    label: 'Role Board Preview',
    description: 'Switch between Jobseeker & Employer roles to apply or post demo listings.',
    Component: JobPortalDemo,
  },
  'rcv-notes': {
    label: 'Live Note Composer',
    description: 'Publish tagged mini-notes with live word count, reading time & category filtering.',
    Component: RCVNotesDemo,
  },
  'truthguard-ai': {
    label: 'Cue Balance Lab',
    description: 'Educational clickbait-cue preview; full TF-IDF + MLP runs in the Flask repo.',
    Component: TruthGuardDemo,
  },
};

export const DEMO_PROJECT_IDS = Object.keys(DEMO_MAP);
