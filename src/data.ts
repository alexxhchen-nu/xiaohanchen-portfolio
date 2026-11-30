export type SectionKey = 'publications';
export type View = 'home' | SectionKey;

export const SECTIONS: { key: SectionKey; no: string; title: string; blurb: string }[] = [
  { key: 'publications', no: '03', title: 'Publications', blurb: 'Preprints, manuscripts & ORCID works' },
];

export type Publication = {
  id: number;
  year: string;
  venue: string;
  status: string;
  title: string;
  authors: string;
  orcid: string;
  summary: string;
  artifacts: string[];
  link?: string;
};

export const PUBLICATIONS: Publication[] = [
  {
    id: 0,
    year: '2026',
    venue: 'Preprint · Target: Social Network Analysis and Mining (SNAM)',
    status: 'Preprint / Zenodo & LaTeX Package Ready',
    title: 'Social Network Extraction from Public Legal Archives: Methods, Error Propagation, and a Motivating Public-Record Case',
    authors: 'Xiaohan Chen (Northwestern University)',
    orcid: '0009-0003-7124-5208',
    summary: 'Reviews text-to-graph extraction pipelines (rules, classical sequence models, LLM prompting/fine-tuning) on docket-scale legal records and argues evaluation must measure network-level perturbation (PageRank, modularity, identity splits) rather than span-level F1 alone. Demonstrates error propagation on a 505-node, 434-edge public DOJ communication graph.',
    artifacts: ['LaTeX Source & PDF (240 KB)', '505-Node Gephi / Interactive Web Graph', 'Zenodo DOI: 10.5281/zenodo.23962378'],
    link: 'https://doi.org/10.5281/zenodo.23962378',
  },
  {
    id: 1,
    year: '2026',
    venue: 'Manuscript · Target: Computational Communication Research (CCR — Research Note)',
    status: 'OJS Submission Package Ready',
    title: 'Repurposing Public Mental-Health Corpora for Intergenerational Trauma Exposure Prediction: Circular Labels, Label-Derived Metadata, and Source Confounds',
    authors: 'Xiaohan Chen (Northwestern University)',
    orcid: '0009-0003-7124-5208',
    summary: 'Audits an end-to-end multimodal prediction pipeline across 4,094 narratives from 8 public corpora. Demonstrates how heuristic keyword labeling and label-derived metadata inflate apparent RoBERTa-large accuracy (0.795 metadata-only vs. 0.321 under source-grouped splits), providing a reusable leakage-audit checklist and reproducible Modal evaluation script.',
    artifacts: ['OJS-Ready Manuscript & 5 Diagnostic Figures', 'Modal Live API (roberta-large honest checkpoint)', 'leakage_eval_modal.py Reproducibility Suite'],
    link: 'https://alexxhchen-nu--project4-multimodal-api.us-east.modal.run',
  },
  {
    id: 2,
    year: '2026',
    venue: 'Working Paper · Computational Social Science (CSS Series #1)',
    status: 'Working Paper (In Progress)',
    title: 'Institutional Fields and News Framing: Cross-System Divergence in Chinese-Language Coverage of International Events',
    authors: 'Xiaohan Chen (Northwestern University)',
    orcid: '0009-0003-7124-5208',
    summary: 'Measures framing divergence across mainland official, mainland commercial, and overseas Chinese-language media (BBC Chinese, Lianhe Zaobao, VOA) using jieba tokenization, BERTopic, and Entman framing lexicons with media-system covariates.',
    artifacts: ['Multi-Source Corpus Pipeline', 'BERTopic + Entman Lexicon Scripts'],
  },
  {
    id: 3,
    year: '2026',
    venue: 'Empirical Research Synthesis & Specification · Clinical NLP',
    status: 'Research Spec v1.0',
    title: 'Source-Fidelity and Multi-Informant Discrepancy Preservation in AI-Assisted Clinical Background Writing',
    authors: 'Xiaohan Chen (Northwestern University)',
    orcid: '0009-0003-7124-5208',
    summary: 'Synthesizes 9 close-read empirical studies (from 35 OpenAlex candidates) on child/adolescent multi-informant correlation and AI clinical documentation errors (omission under concision, sibling attribution bleed, missing-vs-negative conflation) into a testable software specification.',
    artifacts: ['Assessment & Documentation Evidence Matrices', 'Synthetic Benchmark Fixtures (TRAIN-A / TRAIN-B)'],
    link: 'https://github.com/alexxhchen-nu/psychtool',
  },
];
