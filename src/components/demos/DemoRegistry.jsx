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
import { SoilClassificationDemo } from './SoilClassificationDemo';
import { OnlineVotingDemo } from './OnlineVotingDemo';
import { TravelIQDemo } from './TravelIQDemo';
import { VictusAIDemo } from './VictusAIDemo';
import { SmartAttendanceDemo } from './SmartAttendanceDemo';
import { RCVERPDemo } from './RCVERPDemo';
import { FreeFireDemo } from './FreeFireDemo';

/**
 * Complete registry mapping ALL 19 projects to interactive in-browser demos.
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
  'victus-ai': {
    label: 'Risk Classifier Lab',
    description: 'Preview VICTUS AI LOW/MEDIUM/HIGH desktop command safety gating.',
    Component: VictusAIDemo,
  },
  'online-job-portal': {
    label: 'Role Board Preview',
    description: 'Switch between Jobseeker & Employer roles to apply or post demo listings.',
    Component: JobPortalDemo,
  },
  'smart-attendance': {
    label: 'Check-In Session Lab',
    description: 'Simulated timed face-match attendance panel updating percentages live.',
    Component: SmartAttendanceDemo,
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
  'truthguard-ai': {
    label: 'Cue Balance Lab',
    description: 'Educational clickbait-cue preview; full TF-IDF + MLP runs in the Flask repo.',
    Component: TruthGuardDemo,
  },
  'rcv-notes': {
    label: 'Live Note Composer',
    description: 'Publish tagged mini-notes with live word count, reading time & category filtering.',
    Component: RCVNotesDemo,
  },
  'rcv-erp': {
    label: 'Inventory Ledger Lab',
    description: 'Sell demo units to trigger stock deduction, low-stock flags & live sales totals.',
    Component: RCVERPDemo,
  },
  'learnspace-ai': {
    label: 'Version Space Lab',
    description: 'Step-by-step Candidate Elimination boundary tracker (S & G) on EnjoySport data.',
    Component: LearnSpaceDemo,
  },
  '1g-to-5g-comparison': {
    label: 'FSPL & Wave Lab',
    description: 'Real Free-Space Path Loss, wavelength & λ/4 antenna calculator for 1G–5G bands.',
    Component: TelecomFSPLDemo,
  },
  'disk-scheduling-simulator': {
    label: 'OS Seek Path Lab',
    description: 'Live FCFS, SSTF, SCAN & C-SCAN head-movement simulator from the React repo.',
    Component: DiskSchedulingDemo,
  },
  'freefire-3d': {
    label: 'Safe-Zone Radar',
    description: '2D preview of shrinking zone & bot steering from the Three.js prototype.',
    Component: FreeFireDemo,
  },
  'ai-soil-classification': {
    label: 'Soil Classifier Lab',
    description: 'Matches our trained Random Forest synthetic centroids across 6 soil classes (94.4% acc).',
    Component: SoilClassificationDemo,
  },
  'online-voting-system': {
    label: 'Ballot & Lock Lab',
    description: 'Cast a single ballot & watch duplicate-vote prevention plus live tally updates.',
    Component: OnlineVotingDemo,
  },
  traveliq: {
    label: 'Trip Optimizer Lab',
    description: 'Real JS port of our weighted multi-supplier hotel & budget sightseeing optimizer.',
    Component: TravelIQDemo,
  },
};

export const DEMO_PROJECT_IDS = Object.keys(DEMO_MAP);
