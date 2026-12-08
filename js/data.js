// =========================================================
// All site content lives here. Edit this file to update the site.
// =========================================================

export const projects = [
    {
      name: 'GenoPath',
      kind: 'Bioinformatics · Published',
      year: '2025',
      summary: 'A pipeline for reconstructing tumor clonal evolution, combining computational methods with visualization so researchers can see how a cancer changes over time.',
      problem: 'Tumor evolution analysis meant stitching disconnected tools together by hand.',
      build: 'An end-to-end Python and R pipeline with built-in visualization, developed at Temple’s IGEM.',
      outcome: 'First-author paper in Frontiers in Bioinformatics (2025).',
      stack: ['Python', 'R', 'Bioinformatics', 'Data Viz'],
      links: [
        { label: 'Paper', url: 'https://doi.org/10.3389/fbinf.2025.1615834' },
        { label: 'GitHub', url: 'https://github.com/ryan-tobin/GenoPath' },
      ],
    },
    {
      name: 'darkdep',
      kind: 'BioML · Preprint',
      year: '2026',
      summary: 'Annotation-free cancer gene dependency prediction in the understudied human proteome (Pharos Tdark), combining ESM-2 protein language models with expression-based paralog buffering.',
      problem: '18.8% of dark human genes lack DepMap CRISPR screens, and curated PPI models collapse on unstudied targets.',
      build: 'Installable Python package with SHA-256 data manifests, 5-fold MMseqs2 30% homology splits, Modal GPU sweeps, and Sanger/gnomAD external validation.',
      outcome: 'Preprint on Preprints.org (2026) with MIT-licensed package and Zenodo archive.',
      stack: ['Python', 'PyTorch', 'ESM-2', 'MMseqs2', 'Modal'],
      links: [
        { label: 'Preprint', url: 'https://doi.org/10.20944/preprints202612.0777.v1' },
        { label: 'GitHub', url: 'https://github.com/ryan-tobin/darkdep' },
        { label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.24802209' },
      ],
    },
    {
      name: 'RustFrames',
      kind: 'Open Source · Rust',
      year: '2025',
      summary: 'A DataFrame library written in Rust, built around raw speed and a clean, ergonomic API.',
      problem: 'Data tooling is often either fast or pleasant to use, rarely both.',
      build: 'Performance-first Rust internals with an API designed for people, not just benchmarks.',
      outcome: 'Open source on GitHub.',
      stack: ['Rust', 'Performance', 'API Design'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/rustframes' }],
    },
    {
      name: 'vcf-fasta-parser',
      kind: 'Bioinformatics Systems · C',
      year: '2025',
      summary: 'A minimal, dependency-free ANSI C command-line parser for reading biological sequence and variant files in VCF and FASTA formats.',
      problem: 'Heavyweight scripting stacks add unnecessary overhead for simple sequence and variant parsing.',
      build: 'Portable ANSI C parser extracting core VCF variant records and FASTA nucleotide sequences with zero external dependencies.',
      outcome: 'Open source on GitHub.',
      stack: ['C', 'Bioinformatics', 'VCF / FASTA', 'CLI'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/vcf-fasta-parser' }],
    },
    {
      name: 'moadecomp',
      kind: 'BioML · Open Source',
      year: '2026',
      summary: 'Target-null auditing and unsupervised orthogonal subspace deconfounding for single-cell chemical perturbation atlases (Tahoe-100M).',
      problem: 'Layered plate/well artifacts and a shared target-independent background subspace dominate perturbation modeling (models put 78–96% of predicted energy into nuisance modes).',
      build: 'Strict zero-leakage benchmark across Tahoe-100M, DepMap/PRISM, and Replogle K562/RPE1 CRISPRi (165 Modal H100 runs) plus label-free orthogonal subspace projection.',
      outcome: 'Open-source MIT package with Zenodo archive; preprint forthcoming (2026).',
      stack: ['Python', 'PyTorch', 'Tahoe-100M', 'Perturb-seq', 'Modal H100'],
      links: [
        { label: 'GitHub', url: 'https://github.com/ryan-tobin/moadecomp' },
        { label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.24968999' },
      ],
    },
  ];
  
  export const papers = [
    {
      title: 'darkdep: a Python package for predicting cancer gene dependencies in the understudied human proteome using protein language models and paralog buffering',
      authors: '<strong>Tobin RM</strong>',
      journal: 'Preprints.org',
      year: '2026',
      doi: '10.20944/preprints202612.0777.v1',
      repo: 'https://github.com/ryan-tobin/darkdep',
      firstAuthor: true,
      preprint: true,
    },
    {
      title: 'Transient ecological states shape interpatient heterogeneity in the periodontal immune–microbial ecosystem',
      authors: 'Dawadi P, <strong>Tobin RM</strong>, Benmansour Y, Frias-Lopez J, Kantarci A, Miura S, Teles F',
      journal: 'ISME Communications',
      year: '2026',
      doi: '10.1093/ismeco/ycag287',
      firstAuthor: false,
    },
    {
      title: 'An evolutionary metric for estimating PhyloAges from bulk sequencing of hematopoietic stem cells reveals the tempo of blood aging in cancer and longevity',
      authors: 'Craig JM, <strong>Tobin RM</strong>, Wolfsberger W, Oleksyk TK, Miura S, Gerhard GS, Kumar S',
      journal: 'Journal of Molecular Evolution',
      year: '2026',
      doi: '10.1007/s00239-025-10296-y',
      firstAuthor: false,
    },
    {
      title: 'GenoPath: a pipeline to infer tumor clone composition, mutational history, and metastatic cell migration events from tumor DNA sequencing data',
      authors: '<strong>Tobin RM</strong>, Singh S, Kumar S, Miura S',
      journal: 'Frontiers in Bioinformatics',
      year: '2025',
      doi: '10.3389/fbinf.2025.1615834',
      repo: 'https://github.com/ryan-tobin/GenoPath',
      firstAuthor: true,
    },
  ];
  
  export const experience = [
    {
      when: '2025 — Present',
      role: 'Independent Researcher',
      org: 'Computational Biology & BioML · Philadelphia, PA',
      desc: 'Designing and building open-source Python packages, anti-leakage benchmarks, and machine learning pipelines for cancer functional genomics and the dark human proteome, combining protein language models (ESM-2), cloud GPU sweeps, and large-scale perturbation datasets (DepMap, Tahoe-100M, TCGA).',
    },
    {
      when: '2022 — 2025',
      role: 'Bioinformatics Data Engineer',
      org: 'IGEM · Temple University',
      desc: 'Built the GenoPath tumor-progression pipeline, analyzed sequence datasets for evolutionary patterns, and created visualization and statistical tools on SQL-backed biological databases.',
    },
    {
      when: '2022 — 2025',
      role: 'Full-Stack Developer',
      org: 'Independent',
      desc: 'Shipped responsive React and Node.js apps, designed PostgreSQL schemas, and wrote tests with Jest and Supertest.',
    },
    {
      when: '2025',
      role: 'B.S. Biology',
      org: 'Temple University',
      desc: 'Concentration in bioinformatics and data science.',
    },
  ];
  
  export const toolkit = {
    Languages: ['Python', 'R', 'SQL', 'Rust', 'C'],
    Data: ['PostgreSQL', 'TimescaleDB', 'Kafka', 'SQLite', 'Pandas', 'Streamlit'],
    Science: ['scRNA-seq', 'Phylogenetics', 'Clonal evolution', 'Statistics', 'PyTorch', 'ESM-2 / PLMs', 'MMseqs2', 'DepMap / TCGA'],
    Product: ['React', 'Next.js', 'FastAPI', 'Supabase', 'Docker', 'Modal'],
  };
