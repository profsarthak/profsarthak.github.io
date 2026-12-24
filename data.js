/* ============================================================
   SITE CONTENT — the file-cabinet website (all sample data)
   ------------------------------------------------------------
   ▸ HOW TO ADD A DRAWER (tab): add one object to TABS below.
       { id, num, name, desc, side:'l'|'r', kind:'grid'|'list'|'tiles' }
     Then add a matching SECTIONS entry (see App.jsx) pointing at
     its data array + kind. That's it — routing + page are automatic.
   ▸ HOW TO ADD A CARD: push an object into PROJECTS or BLOG:
       { id, cat, ic, t, d, s:[[value,label,tone?], …] }
     `ic` is any Lucide icon name. It renders in the grid AND gets
     a detail page for free. tone 'o' highlights a stat orange.
     `s` takes as many stats as you give it — 2, 3, 4. Nothing is
     padded, so don't invent a number to fill a slot.
     OPTIONAL long-form (shown on the detail page):
       body: ['First paragraph (shown large).', 'Next paragraph.', …]
       pull: 'A pull-quote line.'
       meta: [['Label','value'], …]   → the Details sidebar.
             Omit it and the sidebar disappears; the prose goes full width.
       links:[{ t:'Link label', u:'https://…', d:'optional one-liner' }]
             → a linked list under the prose. Used for repos, live
               sites, and the papers behind a coursework card.
       wip: true → card renders un-clickable (no detail page). For
             announcements like the blog placeholder.
   ▸ HOW TO ADD A LIST ROW: push into EXPERIENCE / REPOS:
       { yr, t, org, ext }        — REPOS also take u:'https://…'
       to make the row a link. Omit `u` and the row is plain text.
   ▸ HOW TO ADD A SOCIAL TILE: push into SOCIALS:
       { ic, n, h, u }  — `h` is the label shown, `u` the real href.
   ============================================================ */
window.SITE = {
  author: 'Sarthak Mohanty',
  role: 'Quantitative research · applied behavioural science',
  // Sits where the eyebrow used to, above the greeting on the drawer front.
  quote: 'I almost wish I hadn’t gone down that rabbit-hole—and yet—and yet—it’s rather curious, you know, this sort of life!',
  quoteCite: '— Lewis Carroll, Alice’s Adventures in Wonderland, p. 46',
  // Sentence punctuation here gets the accent colour automatically (see Cabinet).
  greeting: 'Hi! I’m Sarthak.',
  bio: 'I like understanding anything that piques my curiosity. How I understand something is by researching it. To research something, I analyze data (numeric and non-numeric alike) on it, because I believe the story data outlines can be read by anyone curious enough to look. This site is where I document my rabbit-holes.',
  stats: [],

  // Order is display-only; routing keys off id, so reordering breaks no links.
  // side alternates l/r down the list for the folder-tab stagger.
  TABS: [
    { id: 'projects', num: '001', name: 'Projects', desc: 'substantial things I’ve built or am building — the work, not just the code', side: 'l', kind: 'grid' },
    { id: 'repos', num: '002', name: 'Repositories', desc: 'code, data & replication', side: 'r', kind: 'list' },
    { id: 'papers', num: '003', name: 'Papers', desc: 'research write-ups — coursework now, published work as it lands', side: 'l', kind: 'grid' },
    { id: 'blog', num: '004', name: 'Blog', desc: 'data-stories, thoughts & reflections', side: 'r', kind: 'grid' },
    { id: 'experience', num: '005', name: 'Experience', desc: 'roles, fellowships, teaching', side: 'l', kind: 'list' },
    { id: 'socials', num: '006', name: 'Socials', desc: 'where to find me', side: 'r', kind: 'tiles' },
    { id: 'reading', num: '007', name: 'Clippings', desc: 'publications I keep coming back to', side: 'l', kind: 'list' },
  ],

  projects: [
    {
      id: 'qss', cat: 'DOMAIN', ic: 'book-open', t: 'The Quantitative Social Scientist',
      d: 'An intuition-first encyclopedia for quantitative social science — probability through inference, econometrics and causal inference.',
      s: [['250+', 'entries', 'o'], ['12', 'tracks']],
      meta: [['Entries', '250+'], ['Tracks', '12'], ['Format', 'Quarto'], ['Published', 'GitHub Pages'], ['Source', 'Private']],
      links: [
        { t: 'Read it', u: 'https://profsarthak.github.io/quant-social-scientist/', d: 'The live encyclopedia.' },
        { t: 'Find a method', u: 'https://profsarthak.github.io/quant-social-scientist/find-a-method.html', d: 'Answer a few questions about your study and see the designs that fit.' },
      ],
      body: [
        'An intuition-first encyclopedia for quantitative social science research: basic probability through inference, econometrics, causal inference, and the statistical-versus-predictive divide. The aim is intuition before formalism.',
        'More than 250 entries — articles across twelve tracks: an optional primer on logic for researchers; a spine running from an overture and foundations through inference, regression, predictive modelling and causal inference to doing research in the world; and standalone tracks on complexity science, dataframes, machine learning and meta-research, with appendices on the maths, computing and advanced probability.',
        'The home page is drawn as a route map: a main road that climbs from “what is chance?” to “what caused what?”, side roads that branch off when a question needs them, and the appendices running underneath. Not sure which method fits? Find a method asks a few questions about your goal, design and data, then shows the designs that fit, what each assumes, and how to check it. Authored in Quarto and published to GitHub Pages. The published repository is build output — the authoring project is kept separate and private.',
      ],
    },
    {
      id: 'model-cabinet', cat: 'SIMULATION', ic: 'waypoints', t: 'Model Cabinet',
      d: 'Simulations of social systems. Each model is one run seen three ways: as feedback loops, as a network and as agents.',
      s: [['3', 'views', 'o'], ['10,000', 'agents'], ['R', 'in-browser']],
      meta: [['Status', 'One model live · Wright and Minsky next'], ['First model', 'Threshold cascades, after Watts (2002)'], ['Methods', 'Systems thinking · network analysis · agent-based modelling'], ['Stack', 'R, through webR · JavaScript'], ['Licence', 'Code MIT · text and design CC BY 4.0'], ['Host', 'GitHub Pages']],
      links: [
        { t: 'Open the cabinet', u: 'https://profsarthak.github.io/model-cabinet/', d: 'The live site. Every run has its own link.' },
        { t: 'Threshold cascades', u: 'https://profsarthak.github.io/model-cabinet/threshold-cascades/', d: 'The first model. Press play, then change how many ties people have.' },
        { t: 'Repository', u: 'https://github.com/profsarthak/model-cabinet', d: 'The published site, with the R code the models run on.' },
      ],
      body: [
        'Why does one idea take over a whole network while another dies after three people? Model Cabinet is a set of simulations for questions like that. Each model is one run seen three ways: the feedback loops that drive it, the network it spreads through, and the agents whose rules produce it. Change a parameter and all three respond.',
        'The first model re-creates Duncan Watts’s 2002 paper on threshold cascades, in which people adopt something once enough of their neighbours have. I checked my version against his published figures. The point where extra ties stop cascades from spreading lands 0.04 ties per person from his, on average. One of his results doesn’t match mine, and the page says so.',
        'It’s written in R and runs entirely in the browser through webR, with no server and no accounts. You can compare two runs, repeat one over many random seeds, upload a network of your own (it never leaves your device), and export a run as an R script that reproduces it. Each parameter shows where its value comes from, and the page says where the model misleads.',
      ],
    },
    {
      id: 'wip-brain', cat: 'VISUALISATION', ic: 'brain-circuit', t: 'Progress Through Works',
      d: 'An interactive 2D/3D map of my notes on Works in Progress — every essay, the mechanisms it argues for, and the fields they belong to.',
      s: [['1,026', 'mechanisms', 'o'], ['199', 'essays'], ['22', 'domains']],
      meta: [['Source', 'Works in Progress, issues 1–26'], ['Notes', '1,247 · 6,228 links'], ['Fields', '6, by modularity clustering'], ['Views', '2D diagram · 3D brain · timeline'], ['Stack', 'Python (stdlib) · 3d-force-graph'], ['Host', 'GitHub Pages']],
      links: [
        { t: 'Explore it', u: 'https://profsarthak.github.io/wip-brain/', d: 'The live map — press / to search; every note has a shareable link.' },
        { t: 'Repository', u: 'https://github.com/profsarthak/wip-brain', d: 'The publish script and the static page.' },
      ],
      body: [
        'A map of my second brain. I read Works in Progress — the magazine of long essays on progress, and the first entry in my Clippings drawer — into an Obsidian vault in three layers: a note for each essay, a note for each transferable mechanism it argues for, and the broad domains those mechanisms belong to. This turns the vault into a diagram you can pan and zoom, then lift into a 3D brain you can spin.',
        'Twenty-six issues in, it holds 199 essays, 1,026 mechanisms and 22 domains, joined by 6,228 links. The domains group into six fields, found by modularity clustering on how densely they cross-link. Click any note for its core claim, a link to the original essay, and a small local graph of its neighbours; press play to watch the brain grow issue by issue.',
        'Updating it is one command: a standard-library Python script reads the vault — never writing to it — rebuilds the graph and pushes it. Only titles, links and each note’s opening paragraph are published; the full notes stay private. It’s drawn in the same design system as this site: ink on bone paper, one orange accent.',
      ],
      pull: 'Every mechanism is one reusable causal claim.',
    },
    {
      // The working repo (personal-financier) stays private; the public, forkable
      // version is personal-finance-briefs. Keep bank and card-issuer names off this card.
      id: 'personal-financier', cat: 'WIP', ic: 'wallet', t: 'Personal Financier',
      d: 'A personal financial advisor in R — it reads my bank and card statements, checks them to the paisa, labels every transaction, and emails me a month-end brief.',
      s: [['98%', 'auto-labelled', 'o'], ['R', '+ DuckDB']],
      meta: [['Status', 'Running, automated monthly'], ['Output', 'Month-end brief, emailed'], ['Brief', 'Self-contained HTML, phone-ready'], ['Stack', 'R · DuckDB · testthat'], ['Runs', 'Locally, on my laptop'], ['Code', 'Public · MIT']],
      links: [{ t: 'Repository', u: 'https://github.com/profsarthak/personal-finance-briefs', d: 'The public version, built to be forked — a setup script, a doctor that checks the setup, and tests on made-up statements.' }],
      body: [
        'A personal financial advisor, written in R. It reads my bank and credit-card statements, checks every figure to the paisa, labels each transaction, and emails me a month-end brief: how much to move where, which card to use, and what looks unusual.',
        'Correctness comes first. Money is stored as whole paise in DuckDB, every printed balance has to equal the previous one plus the transaction, and card statements are checked against the issuer’s own totals. An import that doesn’t reconcile, repeats a file, or looks like a re-download writes nothing at all. On its first full run, rules labelled 594 of 606 real transactions; I reviewed the other 12 by hand in the console, and those answers become labels the rules never overwrite.',
        'Around that core: card bills linked to the statements they pay, rewards earned against the best card I could have used, and a fun-money section that matches what I spend on to listed companies, upcoming IPOs and draft filings. It runs itself — statements land in a Drive inbox, a scheduled task picks them up, and the brief goes out once everything is in. Still to come: mutual-fund statements — and with them, whether I’m on track for my long-term goal — and AI-suggested categories for the review queue.',
        'The code is public and built to be forked. It reads the statement formats my own accounts use; another bank or card needs its own reader, and the repository shows the pattern. Statements, amounts and credentials never enter it — the tests run on made-up statements.',
      ],
      pull: 'If the balances don’t reconcile to the paisa, nothing gets written.',
    },
    {
      id: 'news-digest', cat: 'PUBLIC DOMAIN', ic: 'newspaper', t: 'News Digest',
      d: 'A daily news reader that groups the same story across outlets into one topic, then explains it in plain English.',
      s: [['~$0.33', '/day', 'o'], ['10', 'topics/day'], ['Next.js', '+ Claude']],
      meta: [['Stack', 'Next.js 16 · TypeScript'], ['Styling', 'Tailwind v4'], ['Models', 'Claude Sonnet + Haiku'], ['Store', 'Neon Postgres'], ['Host', 'Vercel'], ['Schedule', 'Daily via GitHub Actions · ran Jun–Jul 2026']],
      links: [
        { t: 'Working demo', u: 'https://news-digest-theta.vercel.app/', d: 'The reader, with the full archive of its daily run, 9 June – 30 July 2026.' },
        { t: 'Repository', u: 'https://github.com/profsarthak/news-digest', d: 'Built to be forked — wire in your own key and database.' },
      ],
      body: [
        'A personal, installable news reader. Once a day it pulls the last 24 hours from a set of outlets I choose, groups stories covering the same event into a single topic, and writes a plain-English explainer, a jargon glossary, and — for the biggest stories — web-search-backed context and implications. A separate Opinion tab curates a few op-eds with a neutral summary and which way each leans.',
        'The compile takes about two minutes, which exceeds serverless timeouts, so the work is split: a daily GitHub Actions job does the heavy lifting and writes one row per day to Neon Postgres, and Vercel serves only the lightweight reader. Next.js 16 and TypeScript, Tailwind v4, Claude Sonnet for clustering, explainers and picking the op-eds; Haiku for the web-search research and op-ed summaries.',
        'It is a personal project built to be forked — different countries, outlets, languages, models and budgets. Nothing runs until you wire in your own API key and database.',
      ],
      pull: 'Its reader runs on this design system — the same square corners, ink borders and mono chrome as this site.',
    },
    {
      // The id is part of the card's address, so it keeps its first name: links to #/projects/odisha-cyclones still work.
      id: 'odisha-cyclones', cat: 'VISUALISATION', ic: 'cloud-rain-wind', t: 'Cyclone Tracker',
      d: 'Cyclones and typhoons around three places from my life — Mumbai, the Philippines and Odisha — replayed on a map.',
      s: [['23', 'storms', 'o'], ['3', 'regions'], ['1999–2026', 'span']],
      meta: [['Regions', 'Arabian Sea · Western Pacific · Bay of Bengal'], ['Tracks', 'IBTrACS · IMD bulletins'], ['Winds', 'IMD, 3-minute · JMA, 10-minute'], ['Basemap', 'Natural Earth, via QGIS'], ['Stack', 'R · D3'], ['Host', 'GitHub Pages']],
      links: [{ t: 'Open the tracker', u: 'https://profsarthak.github.io/cyclones/', d: 'Pick a region and a storm, then press play or drag the timeline. Every storm has its own link.' }],
      body: [
        'I spent my infancy in Mumbai, my childhood in the Philippines, and my teenage years onwards in Odisha, where my heritage is and where I’ve lived through some of these storms. This is a way to watch the storms of all three places: pick a cyclone, press play or drag the timeline, and see it form at sea, come ashore, and break up.',
        'There are 23. Five are from the Arabian Sea, on Mumbai’s side of India; none of them hit the city itself. Nine are typhoons and tropical storms that crossed the Philippines in the years I lived there, listed by their local names: Ondoy, Sendong, Yolanda. Nine affected Odisha, from the 1999 Super Cyclone to Akvan in 2026. A readout follows each storm’s wind, pressure and distance to land, and an event log marks when it strengthened, made landfall or weakened.',
        'The tracks come from the IBTrACS archive, with the India Meteorological Department’s winds for Mumbai and Odisha and the Japan Meteorological Agency’s for the Philippines. The two measure wind differently, so storms compare within a region but not across them, and the page says so. IBTrACS doesn’t have values for the two 2026 storms yet, so those are read from the bulletins issued at the time. An R script prepares the data and the map is drawn in D3; zoom in and the names thin out the way they do on a web map.',
      ],
    },
    {
      id: 'benign-masochism', cat: 'WIP', ic: 'gamepad-2', t: 'Benign Masochism on Steam',
      d: 'Why are survival-crafting games — and the studios releasing them — booming? An empirical study of a dread-driven cascade.',
      s: [['Pre-data', 'phase'], ['Two-stage', 'design']],
      meta: [['Status', 'Pre-data · lit review first pass done'], ['Next', 'Feasibility probe → pre-registration'], ['Design', 'Two-stage, chained'], ['Demand ID', 'Ukraine-invasion event study'], ['Support', 'Doom-index panel (user + time FE)'], ['Comparison', 'Cozy games (rival) · placebo genre'], ['Supply', 'Genre panel · event study'], ['Data', 'Steam public reviews · R']],
      links: [{ t: 'Repository', u: 'https://github.com/profsarthak/exploring-benign-masochism-on-steam', d: 'R pipeline, and an append-only decision log with the design rationale.' }],
      body: [
        'Why do people love survival-crafting games, and why are studios releasing so many of them? The motivating idea is one causal cascade: as the world feels more precarious, people cope through benign masochism — the taste for hardship you know can’t actually hurt you — and spend it on brutally hard survival games; their unusual success pulls more studios in, and the release rate accelerates.',
        'What the paper will claim is narrower. A salient shock of dread shifts gamers’ reviewing toward survival games, relative to comparable gamers and to cozy games; separately, survival hits pull in new releases. The full cascade is argued as an interpretation, not claimed as identified — and the coping could be benign masochism or simulation and practice, which the design can’t tell apart.',
        'The demand stage measures a within-user shift in how much of someone’s Steam reviewing goes to survival games. Its headline test treats the February 2022 invasion of Ukraine as a sudden jump in global dread, comparing language groups that were threatened but safe with distant ones; a panel on doom indices with user and time fixed effects supports it. Survival and cozy shares are estimated separately against a pre-registered table of predictions, with a placebo genre. The supply stage asks whether success drives entry, through a genre-level panel and event studies around breakout hits.',
        'It’s pre-data: the first pass of the literature is done, and next come a feasibility probe and a pre-registered analysis plan before any pipeline runs. The R code, and an append-only log of every design decision and why it was made, live in the repository.',
      ],
      pull: 'Benign masochism — the taste for hardship you know can’t actually hurt you.',
    },
    {
      id: 'kaggriculture', cat: 'COMPETITION', ic: 'bot', t: 'Kaggriculture',
      d: 'My first agent that plays a game — a greedy planner for a two-farm Kaggle economy, and the instruments built to measure whether it was any good.',
      s: [['#7,097', 'of 10,148', 'o'], ['720', 'moves / game']],
      meta: [['Competition', 'Kaggle · Kaggriculture'], ['Status', 'Closed · Oct 2026'], ['Final standing', '#7,097 / 10,148 · score 509.8'], ['At freeze (Aug)', '#2,075 / 3,687 · 49% wins'], ['Agent', 'Greedy planner, ~1,500 lines'], ['Cadence', '720 decisions/game, <1s each'], ['Code', 'Public · CC BY 4.0']],
      links: [
        { t: 'Repository', u: 'https://github.com/profsarthak/kaggriculture', d: 'The agent, its instruments, and 29 documents on what worked and what didn’t.' },
        { t: 'The competition', u: 'https://www.kaggle.com/competitions/kaggriculture', d: 'Kaggriculture on Kaggle.' },
      ],
      body: [
        'My first autonomous agent: a program that plays a game on my behalf, thousands of times, while I’m asleep. It’s an entry for Kaggriculture, a Kaggle simulation competition — you write a function, upload it, and Kaggle runs it against everyone else’s.',
        'Two neighbouring farms run for thirty in-game days, and whoever has more money at the end wins. The agent makes that farm’s decisions 720 times a game, in under a second each time, so the real currency isn’t money — it’s worker-turns, and most of the strategy is about what not to spend them on. Prices move when you sell, the market is shared with your opponent, and both farms are public, so you can watch a commitment coming days before it reaches market.',
        'What I built is a greedy planner in three layers — decide what each patch of land is for, emit every job that wants doing with a priority, then hand jobs to workers discounted by how far they must walk. Around it sits the part I didn’t expect to dominate the work: instruments to test whether any given change actually helped.',
        'I froze the agent in August, almost exactly the median team at the time; when the competition closed it finished 7,097th of 10,148, below the median — the field nearly tripled over the final seven weeks while the agent stood still. The findings are the interesting part, and most of them are negative. Thirteen structural changes are documented as rejected against three adopted; small positives kept evaporating as I ran more games. Measuring, it turned out, was harder than building.',
        'With the competition over, the repository is public — the agent, the instruments, and twenty-nine documents on what worked, what didn’t, and the times I measured something wrong and had to take it back.',
      ],
      pull: 'Measuring turned out to be harder than building — almost everything that seemed obviously good wasn’t.',
    },
  ],

  // --- Papers: research write-ups, grouped by theme. Coursework for now, each
  // tagged COURSEWORK; published work will land here later under its own tag.
  // Card `links` are the papers on Drive — co-authors aren't named, the PDFs
  // carry the full author lists.
  papers: [
    {
      id: 'cw-education', cat: 'COURSEWORK', ic: 'graduation-cap', t: 'Education & Learning',
      d: 'Four studies on what shapes learning — from school infrastructure and school meals to marking schemes and AI in the classroom.',
      s: [['4', 'papers'], ['2023–25', 'years']],
      meta: [['Papers', '4'], ['Methods', 'ITT · 2×2 factorial · Friedman'], ['Tools', 'R · Jamovi'], ['Institution', 'Ashoka University']],
      body: [
        'Education turns up across my coursework from two directions: as policy, asking what the state provides and whether it works, and as psychology, asking what actually happens to a student sitting an exam.',
        'The policy side looks at whether electoral competition shapes school infrastructure, and whether India’s mid-day meal scheme translated into educational attainment. The psychology side runs experiments on students directly — whether a visible marking scheme and a ticking clock change test performance, and where students draw the line on using AI in their own academic work.',
      ],
      links: [
        { t: 'Electoral Competition and Public Service Delivery', u: 'https://drive.google.com/file/d/1GkDJEPQnwCk0hPPP_buuL8ngRKDlOpO-/view', d: 'Whether electoral competition shapes educational infrastructure across Indian districts, 2010–2020. R.' },
        { t: 'Nutrition for Education', u: 'https://drive.google.com/file/d/1mJ0w-dH6o9TZoYXT7ZqMKCi5XkYK4gj8/view', d: 'Intention-to-treat analysis of the mid-day meal scheme on educational attainment, exploiting staggered state rollout in IHDS-II.' },
        { t: 'Marks, Time and Test Performance', u: 'https://drive.google.com/file/d/17lYyWDS8zkUmcw6kAYpNH45lMiFaHXuP/view', d: 'A 2×2 factorial experiment on 80 students. Neither a visible marking scheme nor time awareness mattered alone — together they did.' },
        { t: 'Attitudes towards AI in Academia', u: 'https://drive.google.com/file/d/1eh6b_vEPU-nxpLWWqdylLxBaG2WcSU0g/view', d: 'Mixed-methods study of when AI feels acceptable: fine for brainstorming and grammar, not for the thinking in between.' },
      ],
    },
    {
      id: 'cw-health-gender', cat: 'COURSEWORK', ic: 'heart-pulse', t: 'Health & Gender',
      d: 'Two studies on intimate partner violence in India — what raises a woman’s risk, and what might get it reported.',
      s: [['2', 'papers'], ['IV + RCT', 'designs']],
      meta: [['Papers', '2'], ['Methods', 'Instrumental variables · RCT design'], ['Tools', 'Stata'], ['Region', 'India · rural Bihar']],
      body: [
        'Two papers approaching intimate partner violence from opposite ends: one asking what raises exposure to it, the other asking what could make it visible.',
        'The first uses age at menarche as an instrument for age at first marriage, to estimate how marrying later changes a woman’s probability of experiencing domestic violence. The second designs a behavioural intervention for Panchayat representatives in rural Bihar — the first people a victim approaches — to raise physical-IPV reporting, with a randomised trial to evaluate it.',
      ],
      links: [
        { t: 'Delayed Marriage, Enhanced Safety', u: 'https://drive.google.com/file/d/1VIYyXL2kUvbIxFwnZTqzqwRcStomBW5m/view', d: 'IV regression on NFHS-4, instrumenting age at first marriage with age at menarche.' },
        { t: 'Pao ki Jutti Nahi, Gram ki Mazbooti Sahi', u: 'https://drive.google.com/file/d/1u7jqE5pGE2u3gw559m_gKnmJLmFUuCYo/view', d: 'A behavioural intervention to raise physical-IPV reporting in rural Bihar by shifting Panchayat representatives’ attitudes.' },
      ],
    },
    {
      id: 'cw-finance', cat: 'COURSEWORK', ic: 'trending-up', t: 'Markets & Manias',
      d: 'Three studies on how markets misbehave — investor bias, a seventeenth-century bubble, and whether price limits actually help.',
      s: [['3', 'papers'], ['1630s–now', 'span']],
      meta: [['Papers', '3'], ['Methods', 'Survey pilot · historical · empirical review'], ['Tools', 'Qualtrics · Jamovi'], ['Markets', 'Istanbul · Taiwan · Tokyo']],
      body: [
        'Three papers on the gap between how markets are supposed to behave and how they do.',
        'One runs a survey pilot on whether behavioural biases show up in undergraduates’ equity portfolio performance. One goes back to the Dutch tulip bubble of the 1630s, and finds it made of credit, honour and social networks rather than simple mania. The third asks whether the price limits exchanges impose to calm volatility instead just delay price discovery, reviewed across the Istanbul, Taiwan and Tokyo exchanges.',
      ],
      links: [
        { t: 'Behavioural Biases and Portfolio Performance', u: 'https://drive.google.com/file/d/1z0uztZt4VJm7eHC5il6nGX72CsaNrr5s/view', d: 'Survey pilot on whether behavioural biases track equity portfolio performance among undergraduates.' },
        { t: 'On Tulipmania and the Obsession', u: 'https://drive.google.com/file/d/1aIyDDR6ZspsY7P2UiOdGtAhgTbxQLPg_/view', d: 'What the 1630s Dutch tulip bubble was actually made of — credit, honour and reputation more than mania.' },
        { t: 'The Impact of Price Limits on the Stock Market', u: 'https://drive.google.com/file/d/1xyQ3nYz0HyYdn5zS7c-QOhCp9rLpGvOQ/view', d: 'Do price limits calm volatility or delay price discovery? Evidence from Istanbul, Taiwan and Tokyo.' },
      ],
    },
    {
      id: 'cw-cross-cultural', cat: 'COURSEWORK', ic: 'globe', t: 'Culture & Cognition',
      d: 'Three papers on how history and schooling leave marks on how people think, feel and assign responsibility.',
      s: [['3', 'papers'], ['Solo', 'authored']],
      meta: [['Papers', '3'], ['Course', 'Cross-Cultural Psychology'], ['Comparisons', 'India · UK/US · Sweden'], ['Authorship', 'Solo']],
      body: [
        'Three solo papers from cross-cultural psychology, each taking a difference between populations and asking what cultural mechanism produced it.',
        'The first argues that schooling, not genetics, explains why Indians educated in India and Indians educated in the UK or US diverge on analytic versus holistic cognition — two genetically similar populations, different classrooms. The second asks whether Delhi’s imperial, repeatedly-conquered history and Mumbai’s mercantile one leave measurably different levels of neuroticism. The third contrasts who is held responsible for caring for disabled adults: family in India, the state in Sweden, and the value systems behind each.',
      ],
      links: [
        { t: 'The Impact of Pedagogy on Styles of Cognition', u: 'https://drive.google.com/file/d/1lPhU7oKTQ4_QW3ig25tcQe0dJNoZUqe6/view', d: 'Why schooling, more than ancestry, separates analytic from holistic cognition in the Indian diaspora.' },
        { t: 'Of Empires and Entrepreneurs', u: 'https://drive.google.com/file/d/10hD1uYFKXPnCAhfrtEZB7okEJMXFpEQY/view', d: 'Whether Delhi’s turbulent political history and Mumbai’s commercial one show up as differences in neuroticism.' },
        { t: 'Burden of Care', u: 'https://drive.google.com/file/d/1t1UOrgE6Y2GO-xiiYs38Hn-MDlWM9lVM/view', d: 'Attribution of responsibility for disabled adults in India and Sweden — family duty against state provision.' },
      ],
    },
    {
      id: 'cw-other', cat: 'COURSEWORK', ic: 'shapes', t: 'Other Work',
      d: 'Two solo pieces that fit nowhere else — a regression on professional boxers, and an essay on names in Homer and Walcott.',
      s: [['2', 'papers'], ['Solo', 'authored']],
      meta: [['Papers', '2'], ['Methods', 'Logistic GLM · literary analysis'], ['Authorship', 'Solo']],
      body: [
        'Two papers that refuse to sit with the others.',
        'The first fits a logistic regression to professional boxers in the lower weight classes, asking whether experience and weighing in under the class limit predict win rate. Experience does, sharply; the weight differential points the right way but never reaches significance on twenty-five observations. It was written for the same statistical-models course I went on to teach.',
        'The second is a literature essay comparing how Homer’s Odyssey and Derek Walcott’s Omeros treat a name — inherited destiny in one, severed ancestry in the other.',
      ],
      links: [
        { t: 'Float like a butterfly, think like a statistician', u: 'https://drive.google.com/file/d/1-IXZ9k-fDqmigvk2YMINQP8f9O_fu0IG/view', d: 'Experience and weight differential as predictors of a boxer’s win rate, via a binomial GLM.' },
        { t: 'The Power of Names', u: 'https://drive.google.com/file/d/1SBq-x1bpPuls0YqvNXCmvh4HnOm1kK08/view', d: 'How The Odyssey and Omeros both make a name the root of identity — one inherited, one taken away.' },
      ],
    },
  ],
  blog: [
    // Essays first published on Busara's blog (featured with permission). The
    // detail pages summarise; the full text and references stay on Busara.
    {
      id: 'to-ride-the-wave-or-not', cat: 'ESSAY', ic: 'scale', t: 'To ride the wave or not',
      d: 'Part two: what masking might cost over a career, the best case against my worry, and a thought experiment with two desks.',
      s: [['15 Dec 2026', 'date', 'o'], ['14 min', 'read']],
      meta: [['Published', 'Busara blog · 15 Dec 2026'], ['Series', 'Part 2 of 2'], ['Method', 'Counterfactual · one analyst, two firms']],
      links: [
        { t: 'Read it on Busara’s blog', u: 'https://busara.global/blog/to-ride-the-wave-or-not-considering-what-it-costs-to-hand-work-to-ai-and-what-it-costs-to-hold-on-to-it/', d: 'To ride the wave or not: Considering what it costs to hand work to AI, and what it costs to hold on to it — the full essay and its references.' },
        { t: 'Part one', u: '#/blog/the-makings-of-a-wave', d: 'What I’m seeing, and what the evidence says.' },
      ],
      body: [
        'The second half of the series. Part one argued that generative AI lets young professionals skip the groundwork that builds judgement while hiding that they did; this part asks what that costs, and whether it costs anything at all.',
        'The recession-graduate literature shows early conditions leaving long scars, but much of that healing came from moving to better employers: the skill was intact, the job was wrong. A masked worker has the opposite wound. They are well placed and promoted, and missing the judgement the early work was meant to build, which no change of firm can teach after the fact.',
        'My friends’ answer is a good one: work has climbed the ladder of abstraction before, and judgement survived every rung. I think they’re right about the constant and wrong about where it comes from. Judgement is learned by producing analyses that fail, and generative AI can take that encounter away. Experiments on students, programmers and consultants point the same way.',
        'Then I treat the claim the way I would a research question: one analyst, held fixed, placed at two firms. One automates her junior work for throughput; the other lets her take the first pass and takes it apart with her. If the two careers cross, as I assume but cannot show, masking is less a trait of a generation than an outcome of the desks we design for it.',
      ],
      pull: 'Masking is less a trait of a generation than an equilibrium outcome of the incentives that generation walks into.',
    },
    {
      id: 'the-makings-of-a-wave', cat: 'ESSAY', ic: 'waves', t: 'The makings of a wave',
      d: 'Part one of two, for Busara’s blog: what generative AI is doing to the first years of a career, and why the damage may not show.',
      s: [['15 Dec 2026', 'date', 'o'], ['10 min', 'read']],
      meta: [['Published', 'Busara blog · 15 Dec 2026'], ['Series', 'Part 1 of 2'], ['Claim', 'Masking']],
      links: [
        { t: 'Read it on Busara’s blog', u: 'https://busara.global/blog/the-makings-of-a-wave-considering-the-impact-of-generative-ai-on-the-new-cohorts/', d: 'The makings of a wave: Considering the impact of generative AI on the new cohorts — the full essay and its references.' },
        { t: 'Part two', u: '#/blog/to-ride-the-wave-or-not', d: 'What it would cost.' },
      ],
      body: [
        'The first of a two-part series I wrote for Busara’s blog on how generative AI is changing the early years of professional life. This part sets out what I’m seeing and what the evidence says; part two weighs what it would cost.',
        'It starts between two camps I can’t choose between: friends whose employers now reward them for how much of their work runs through a model, and a professor who believes you earn an answer by doing the work that produces it. The evidence so far says the wave reaches the newest workers first. In the occupations most exposed to AI, employment for 22-to-25-year-olds fell by about 16% relative to the least exposed (Brynjolfsson et al., 2025), and at firms adopting generative AI, junior employment fell while senior employment held (Hosseini and Lichtinger, 2026).',
        'But the people I worry about are the ones still at their desks. My claim is that generative AI lets young professionals skip the groundwork that builds judgement while making their work look as though they hadn’t. I call it masking. The output looks right, so no one looks harder; the résumé keeps compounding while the judgement underneath does not. Unlike an old bluff, it survives ordinary scrutiny, often including the scrutiny of the person doing it.',
      ],
      pull: 'AI doesn’t only do the work, it hides the failures the work was supposed to teach.',
    },
    {
      // Dated to the site's first commit (21 July 2026), so it mentions nothing later.
      id: 'down-the-rabbit-hole', cat: 'REFLECTION', ic: 'rabbit', t: 'Down the rabbit-hole',
      d: 'An introduction: what this site is, and why I built a file cabinet for my rabbit-holes.',
      s: [['21 Jul 2026', 'date', 'o'], ['1 min', 'read']],
      body: [
        'Hi! I’m Sarthak, and this is where I document my rabbit-holes.',
        'I like understanding anything that piques my curiosity, and how I understand something is by researching it. That usually means finding data on it, numeric or not, and reading the story it outlines. Sometimes the question is serious, like how to measure whether an intervention worked. Sometimes it is why people love video games that are brutally hard on them. I give both the same treatment.',
        'Until now, all of that lived in scattered places: code in repositories, papers in a Drive folder, half-finished ideas in my head. I wanted one place where the work sits together, written for a curious reader and not only for someone who reads code.',
        'So I built a file cabinet. Each drawer holds one kind of thing: projects I’ve built or am building, the repositories behind them, papers, the roles I’ve held, and the publications I keep coming back to. A project gets a page that says what it is, why I started it, and where it stands, including when the answer is “pre-data” or “it didn’t work”.',
        'That last part matters to me. I’d like the things that didn’t work written up as carefully as the things that did. A rabbit-hole doesn’t always lead somewhere, and I’d like this site to say so honestly.',
        'This drawer, the blog, is for the writing that doesn’t fit on a project page: data-stories, thoughts and reflections. More soon.',
        'The quote on the front of the cabinet is from Alice, and it sums the whole thing up: “I almost wish I hadn’t gone down that rabbit-hole—and yet—and yet—it’s rather curious, you know, this sort of life!”',
      ],
      pull: 'A rabbit-hole doesn’t always lead somewhere, and I’d like this site to say so honestly.',
    },
    // wip: no detail page — the card is the whole message.
    { id: 'b1', cat: 'WIP', ic: 'pen-line', t: 'Work in progress', d: 'Writing in progress — data-stories and reflections landing soon.', s: [['—', 'read'], ['—', 'date']], wip: true },
  ],
  // From the CV, most recent first. Coursework research projects are deliberately
  // not listed here — they are course output, not positions.
  // `note` is the one-liner shown under the org stub. Experience-only; list
  // rows elsewhere (repos) omit it.
  experience: [
    { yr: '2026 —', t: 'Senior Analyst, Methods and Research Innovation', org: 'Busara Center for Behavioural Economics · Remote', ext: 'RESEARCH', note: 'Lead impact evaluations of academic and civil-society interventions, using quantitative and computational methods to build academic-grade evidence for the social-impact sector.' },
    { yr: '2025–26', t: 'Research Intern, Strengthening Child and Maternal Nutrition Project', org: 'Centre for Social and Behaviour Change · Remote', ext: 'RESEARCH', note: 'Analysed child-feeding behaviours in rural Bihar and co-authored two policy reports, presented to the Gates Foundation and Government of Bihar.' },
    { yr: '2025', t: 'Teaching Assistant, ECO-3704 Statistical Models', org: 'Economics Department, Ashoka University · Sonipat', ext: 'TEACHING', note: 'Ran weekly R coding support and materials for 35+ students in an advanced statistical-modelling elective.' },
    { yr: '2025', t: 'Teaching Assistant, PSY-3059 Group Processes', org: 'Psychology Department, Ashoka University · Sonipat', ext: 'TEACHING', note: 'Built rubrics and question banks for 30+ students; lectured on the social identity theory of leadership, and on beliefs, behaviours and attitudes toward the environment.' },
    { yr: '2024–25', t: 'Undergraduate Research Assistant, Extending the Republic of Beliefs', org: 'Multi-university collaboration, including Ashoka University · Remote / Sonipat', ext: 'RESEARCH', note: 'Built on Kaushik Basu’s work linking beliefs in legal enforcement to corruption, through a 15-paper literature review, a norms-elicitation survey, and logistics for the pilot experiment.' },
    { yr: '2024', t: 'Research Intern, Behaviour Change', org: 'Atlas of Behaviour Change in Development · New Delhi', ext: 'RESEARCH', note: 'Researched behaviours of interest to civil-society organisations, and organised external programmes to build interest in applied behavioural science.' },
    { yr: '2023–25', t: 'Head of the Consulting Unit', org: 'Ashoka University Behavioural Insights Team · Sonipat', ext: 'LEADERSHIP', note: 'Led a team of 10+ applying behavioural science across client briefs — from retail and consumer goods to campus health and public transport.' },
    { yr: '2023–24', t: 'Head of the Content Team', org: 'Special Olympics Bharat, Ashoka Chapter · Sonipat', ext: 'LEADERSHIP', note: 'Led 7 writers publishing content that advocates for the inclusion of people with intellectual disabilities through sport.' },
    { yr: '2023', t: 'Behavioural Science Summer Scholar', org: 'Cowry Consulting · Remote / London', ext: 'FELLOWSHIP', note: 'Learnt to apply behavioural science and design methods to research — through fieldwork on human–stray-dog conflict and environmental cues prototyped in Figma.' },
  ],
  repos: [
    { yr: '2026', t: 'quant-social-scientist', org: 'Rendered GitHub Pages site for The Quantitative Social Scientist — 250+ entries across twelve tracks and appendices, built from a private Quarto source.', ext: '★ 0', u: 'https://github.com/profsarthak/quant-social-scientist' },
    { yr: '2026', t: 'model-cabinet', org: 'Published site for Model Cabinet: simulations of social systems in R, run in the browser through webR. Starts with Watts’s threshold cascades, checked against the 2002 paper.', ext: '★ 0', u: 'https://github.com/profsarthak/model-cabinet' },
    { yr: '2026', t: 'wip-brain', org: 'Interactive 2D/3D map of my Works in Progress Obsidian vault — 199 essays, 1,026 mechanisms, 22 domains. Standard-library Python publisher and a static 3d-force-graph page.', ext: '★ 0', u: 'https://github.com/profsarthak/wip-brain' },
    { yr: '2026', t: 'personal-finance-briefs', org: 'Personal Financier, forkable: R + DuckDB. Reconciles Indian bank and card statements to the paisa, labels every transaction, and emails a month-end brief.', ext: '★ 0', u: 'https://github.com/profsarthak/personal-finance-briefs' },
    { yr: '2026', t: 'news-digest', org: 'Daily PWA news reader: clusters the same story across outlets, then explains it. Next.js 16 + Claude, GitHub Actions → Neon → Vercel.', ext: '★ 0', u: 'https://github.com/profsarthak/news-digest' },
    { yr: '2026', t: 'exploring-benign-masochism-on-steam', org: 'R pipeline for an empirical study of why survival-crafting games, and their releases, are booming. Pre-data; literature first pass done, pre-registration next.', ext: '★ 0', u: 'https://github.com/profsarthak/exploring-benign-masochism-on-steam' },
    { yr: '2026', t: 'kaggriculture', org: 'Agent for Kaggle’s Kaggriculture simulation: a greedy planner, the A/B and audit instruments that tested it, and 29 documents of findings — most of them negative.', ext: '★ 0', u: 'https://github.com/profsarthak/kaggriculture' },
  ],
  // Clippings. `yr` carries the filing tag and `ext` the domain — the row shape
  // is the same as repos, so this needs no new component.
  // NB: the `org` lines describe what each publication IS. They are not "why I
  // read it" — swap in your own reason wherever you'd rather it be personal.
  reading: [
    { yr: 'PROGRESS', t: 'Works in Progress', org: 'Long essays on scientific and economic progress, and the institutions that produce it.', ext: 'worksinprogress.co', u: 'https://worksinprogress.co' },
    { yr: 'IDEAS', t: 'Big Think', org: 'Interviews and essays from researchers across the sciences and philosophy.', ext: 'bigthink.com', u: 'https://bigthink.com' },
    { yr: 'BEHAVIOUR', t: 'Behavioral Scientist', org: 'Non-profit magazine on behavioural science research and how it meets policy and practice.', ext: 'behavioralscientist.org', u: 'https://behavioralscientist.org' },
    { yr: 'LANGUAGE', t: 'Online Etymology Dictionary', org: 'Where English words came from, and what they used to mean before they meant this.', ext: 'etymonline.com', u: 'https://www.etymonline.com' },
    { yr: 'GAMES', t: 'Polygon', org: 'Games writing that treats the medium as culture rather than product.', ext: 'polygon.com', u: 'https://www.polygon.com' },
    { yr: 'BOXING', t: 'The Ring', org: 'Boxing’s record of itself since 1922 — rankings, reporting and the sport’s long memory.', ext: 'ringmagazine.com', u: 'https://www.ringmagazine.com' },
    { yr: 'SPORT & POWER', t: 'Sports Politika', org: 'Karim Zidan on where sport meets authoritarian politics, money and sportswashing.', ext: 'sportspolitika.news', u: 'https://www.sportspolitika.news' },
    { yr: 'INDIA', t: 'Scroll.in', org: 'Independent Indian reporting on politics, policy and the states.', ext: 'scroll.in', u: 'https://scroll.in' },
    { yr: 'INDIA', t: 'The Wire', org: 'Independent Indian public-interest journalism and investigation.', ext: 'thewire.in', u: 'https://thewire.in' },
  ],

  socials: [
    { ic: 'linkedin', n: 'LinkedIn', h: 'linkedin.com/in/sarthakvm', u: 'https://www.linkedin.com/in/sarthakvm' },
    { ic: 'git-branch', n: 'GitHub', h: 'github.com/profsarthak', u: 'https://github.com/profsarthak' },
    { ic: 'calendar', n: 'Calendly', h: 'calendly.com/sarthakvm/30-minutes', u: 'https://calendly.com/sarthakvm/30-minutes' },
  ],
};