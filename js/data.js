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
      name: 'CardFrame',
      kind: 'Product · Live',
      year: '2026',
      summary: 'Turns phone photos of trading cards in toploaders and penny sleeves into cropped, matching listing images, in batches.',
      problem: 'Sellers want clean, consistent listing photos without buying a scanner.',
      build: 'Web app on Vercel with Supabase storage. Image processing runs on the user’s own machine.',
      outcome: 'Live and public at cardframe.app.',
      stack: ['Vercel', 'Supabase', 'Image Processing'],
      links: [{ label: 'Live site', url: 'https://cardframe.app' }],
    },
    {
      name: 'transit-pulse',
      kind: 'Data Engineering · Streaming',
      year: '2025', // TODO: confirm year
      summary: 'Real-time transit delay prediction built on live SEPTA and MTA feeds.',
      problem: 'Transit apps show delays only after riders are already stuck.',
      build: 'Streams live feed data through Kafka into TimescaleDB, then models delays as they develop.',
      outcome: 'A streaming architecture built the way production data platforms are.',
      stack: ['Python', 'Kafka', 'TimescaleDB', 'APIs'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/transit-pulse' }],
    },
    {
      name: 'paleopy',
      kind: 'Open Source · Python',
      year: '2025',
      summary: 'A unified Python library for deep-time data, with one interface across paleontology, geology, and phylogenetics sources.',
      problem: 'Deep-time researchers juggle a different client and format for every database.',
      build: 'ADR-first design, squash-merged PRs, and live-API smoke tests required for every source client.',
      outcome: '550+ passing tests; MIT licensed.',
      stack: ['Python', 'pytest', 'REST APIs', 'Open Source'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/paleopy' }],
    },
    {
      name: 'RustFrames',
      kind: 'Open Source · Rust',
      year: '2025', // TODO: confirm year
      summary: 'A DataFrame library written in Rust, built around raw speed and a clean, ergonomic API.',
      problem: 'Data tooling is often either fast or pleasant to use, rarely both.',
      build: 'Performance-first Rust internals with an API designed for people, not just benchmarks.',
      outcome: 'Open source on GitHub.',
      stack: ['Rust', 'Performance', 'API Design'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/rustframes' }],
    },
    {
      name: 'Atlas',
      kind: 'AI · Product',
      year: '2026', // TODO: confirm year
      summary: 'Ingests customer feedback, clusters it into themes, and drafts PRDs and starter code from what users are actually asking for.',
      problem: 'Feedback piles up faster than any team can read it.',
      build: 'FastAPI backend, local LLMs through Ollama, and a React front end. Runs fully on-device.',
      outcome: 'Working MVP from raw feedback to a generated spec.',
      stack: ['FastAPI', 'Ollama', 'React', 'LLMs'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/atlas' }],
    },
    {
      name: 'Nexus Weaver',
      kind: 'Platform · Open Source',
      year: '2025', // TODO: confirm year
      summary: 'An open-source platform that handles building, deploying, networking, and monitoring from a single app manifest.',
      problem: 'Shipping a service means wiring together a dozen infrastructure tools.',
      build: 'Polyglot services in Python, Go, Java, and TypeScript on Google Cloud with Supabase.',
      outcome: 'Open source, with a project site at nexusweaver.tech.',
      stack: ['Go', 'Python', 'TypeScript', 'Google Cloud'],
      links: [
        { label: 'Site', url: 'https://nexusweaver.tech' },
        { label: 'GitHub', url: 'https://github.com/ryan-tobin/nexus-weaver' },
      ],
    },
    {
      name: 'Stamped',
      kind: 'Mobile · React Native',
      year: '2025', // TODO: confirm year
      summary: 'A social check-in app for Philadelphia venues, with passport-style branding and stamp animations for every visit.',
      problem: 'Going out is social, but tracking where you’ve been isn’t.',
      build: 'React Native and Expo on a Supabase backend, with Mapbox for maps.',
      outcome: 'Working mobile app with real-time check-ins.',
      stack: ['React Native', 'Expo', 'Supabase', 'Mapbox'],
      links: [{ label: 'GitHub', url: 'https://github.com/ryan-tobin/stamped' }],
    },
  ];
  
  export const papers = [
    {
      title: 'GenoPath: a pipeline to infer tumor clone composition, mutational history, and metastatic cell migration events from tumor DNA sequencing data',
      authors: '<strong>Tobin RM</strong>, Singh S, Kumar S, Miura S',
      journal: 'Frontiers in Bioinformatics',
      year: '2025',
      doi: '10.3389/fbinf.2025.1615834',
      firstAuthor: true,
    },
    {
      title: 'An evolutionary metric for estimating PhyloAges from bulk sequencing of hematopoietic stem cells reveals the tempo of blood aging in cancer and longevity',
      authors: 'Craig JM, <strong>Tobin RM</strong>, Wolfsberger W, Oleksyk TK, Miura S, Gerhard GS, Kumar S',
      journal: 'Journal of Molecular Evolution',
      year: '2026',
      doi: '10.1007/s00239-025-10296-y',
      firstAuthor: false,
    },
  ];
  
  export const experience = [
    {
      when: '2025 — Present',
      role: 'Researcher',
      org: 'Miura Lab · Mississippi State University',
      desc: 'Designing a single-cell RNA sequencing analysis pipeline and building phylogenetic trees in R for collaborative genomics research.',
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
    Languages: ['Python', 'R', 'SQL', 'TypeScript', 'Rust', 'Go', 'Java'],
    Data: ['PostgreSQL', 'TimescaleDB', 'Kafka', 'SQLite', 'Pandas', 'Streamlit'],
    Science: ['scRNA-seq', 'Phylogenetics', 'Clonal evolution', 'Statistics', 'PyTorch'],
    Product: ['React', 'Next.js', 'React Native', 'Node.js', 'FastAPI', 'Supabase', 'Docker', 'Google Cloud'],
  };