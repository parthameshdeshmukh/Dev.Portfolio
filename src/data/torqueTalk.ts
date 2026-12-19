export interface TorqueChartBar {
  label: string;
  value: number; // percentage 0..100 for bar width
  display: string;
  highlight?: boolean;
}

export interface TorqueSection {
  heading: string;
  paragraphs: string[];
  quote?: string;
  bullets?: { title?: string; items: string[] };
  table?: { headers: string[]; rows: string[][] };
  bars?: { title: string; unit?: string; items: TorqueChartBar[] };
  callout?: { label: string; text: string; tone?: 'default' | 'alert' };
}

export interface TorqueArticle {
  id: number;
  issue: string;
  title: string;
  subtitle: string;
  category: 'market' | 'engineering' | 'strategy';
  date: string;
  readTime: string;
  summary: string;
  tldr: string;
  statLabel: string;
  statValue: string;
  image: string;
  keyMetrics: { label: string; value: string; note: string; tone?: 'default' | 'alert' }[];
  sections: TorqueSection[];
  verdict: string;
  references: string[];
}

export const TORQUE_ARTICLES: TorqueArticle[] = [
  {
    id: 1,
    issue: 'ISSUE 01 · NO. 01',
    title: 'The Death of the Entry-Level Hatchback: Is India Ready?',
    subtitle:
      'Regulatory compliance, 7-year EMI engineering, and the structural hollowing-out of the sub-₹5 lakh mobility ladder.',
    category: 'market',
    date: 'Dec 18, 2024',
    readTime: '8 min read',
    summary:
      'Analyzing the systematic dismantling of the sub-₹5 lakh segment — why OEMs are trading volume for margin, and what happens to India’s first-time car buyer.',
    tldr:
      'Entry-level hatchbacks did not fade solely because buyers got richer. Disproportionate regulatory cost inflation, stretched 84-month loan tenures, and OEM margin prioritization systematically priced out the true first-time buyer and funneled aspirational EMI budgets into micro-SUVs.',
    statLabel: 'ENTRY SHARE FY19 → FY24',
    statValue: '25% → 7.8%',
    image: '/assets/torquetalk/hatchback.jpg',
    keyMetrics: [
      { label: 'Segment Share', value: '7.8%', note: 'Down from ~25% in FY19', tone: 'alert' },
      { label: 'Avg. On-Road Price', value: '₹11.5L', note: 'Up from ~₹7.5L in 2018' },
      { label: 'Entry YoY Decline', value: '-42%', note: 'Mini/entry volume contraction', tone: 'alert' },
      { label: 'Two-Wheeler Base', value: '18M+', note: 'Annual sales still dwarf PV' },
    ],
    sections: [
      {
        heading: '1. The Engine That Built Indian Mobility',
        paragraphs: [
          'For three decades, the Indian passenger vehicle (PV) pyramid stood on a remarkably sturdy base: the sub-₹5 lakh hatchback. From the Maruti 800 and Alto to the Hyundai Santro, Eon, and Renault Kwid, these cars served as the crucial first step up from a commuter motorcycle.',
          'Between FY19 and FY24, that foundation fractured. Industry retail figures indicate the entry-level mini/compact base shrank from roughly a quarter of all passenger vehicle volumes to under 8%. Meanwhile, total PV dispatches hit record highs above 4.2 million units — a classic K-shaped divergence where headline records mask collapsing bottom-end demand.',
        ],
        bars: {
          title: 'Estimated PV Segment Mix Shift (India)',
          items: [
            { label: 'FY19 — Entry / Mini Hatchbacks', value: 25, display: '~25%' },
            { label: 'FY24 — Entry / Mini Hatchbacks', value: 8, display: '~7.8%', highlight: true },
            { label: 'FY19 — SUVs & Crossovers', value: 27, display: '~27%' },
            { label: 'FY24 — SUVs & Crossovers', value: 51, display: '~51%', highlight: true },
          ],
        },
      },
      {
        heading: '2. The Asymmetric Math of Regulation',
        paragraphs: [
          'Safety and emissions upgrades — BS6 Phase 1 (2020), BS6 Phase 2 RDE compliance (2023), crash-test norms, ABS, rear parking sensors, and the push toward six airbags — have undeniably improved Indian cars. Yet compliance costs are largely fixed per vehicle rather than proportional to sticker price.',
          'Adding ₹35,000–₹45,000 of OBD-2 hardware, catalytic converters, and safety equipment to a ₹25 lakh SUV represents under 2% of its ex-showroom price. On a ₹4 lakh entry hatchback, that same hardware is a 9–11% shock before GST, road tax, and insurance compound it further.',
        ],
        table: {
          headers: ['Cost Driver (Approx.)', '₹4.5L Entry Hatch', '₹18L Mid-Size SUV', 'Impact Ratio'],
          rows: [
            ['BS6 / RDE Emissions Stack', '~₹22,000 (4.9%)', '~₹28,000 (1.6%)', '3.1× heavier'],
            ['Safety Suite (ABS, Airbags, Structure)', '~₹18,000 (4.0%)', '~₹26,000 (1.4%)', '2.8× heavier'],
            ['Base Commodity / Steel Inflation', '~₹16,000 (3.6%)', '~₹32,000 (1.8%)', '2.0× heavier'],
            ['Net Price Shock (% of Base)', '~12.5% higher', '~4.8% higher', '2.6× worse'],
          ],
        },
        quote:
          'When compliance is a fixed rupee tax, physics and finance team up against the cheapest car in the showroom.',
      },
      {
        heading: '3. The 84-Month EMI Illusion',
        paragraphs: [
          'A second, quieter catalyst is retail financing. Five years ago, a 60-month (5-year) auto loan was the norm. Today, lenders routinely underwrite 7-year (84-month) tenures with balloon schemes and lower upfront down payments.',
          'By stretching the repayment window, a household budgeting ₹14,000–₹16,000 per month can suddenly step over traditional hatchbacks straight into a Tata Punch, Hyundai Exter, or Maruti Fronx. The buyer feels they are upgrading for "just ₹2,500 more a month" — even though total lifetime interest paid rises sharply.',
        ],
        bullets: {
          title: 'Why OEMs Quietly Welcome the Shift',
          items: [
            'Dealer Floor Economics: Selling one ₹12 lakh crossover yields far stronger contribution margin than moving two ₹5 lakh hatchbacks while using identical showroom footprint.',
            'Discontinuation Precedent: Hyundai retired the Santro; Datsun exited India entirely; Renault scaled back Kwid investment — leaving Maruti Suzuki to defend the budget base largely alone.',
            'Pre-Owned Substitution: First-time buyers priced out of new entry cars now absorb used Balenos, Swifts, and i20s rather than ordering bare-bones new models.',
          ],
        },
      },
      {
        heading: '4. What Happens to the Pyramid?',
        paragraphs: [
          'In mature markets like Europe and Japan, compact Kei cars and A-segment icons only survived because tax brackets, city congestion rules, and parking laws actively rewarded small footprints. India’s current GST structure gives identical 28% + 1% cess treatment to a 3.5-metre Alto and a 3.99-metre turbo-petrol sub-compact SUV.',
          'Without meaningful fiscal differentiation for genuinely compact, ultra-efficient vehicles — or an affordable sub-₹7 lakh city EV breakthrough — India risks delaying car ownership for millions of two-wheeler households entering the formal workforce.',
        ],
        callout: {
          label: 'Policy Observation',
          text: 'A 3.5m, 650–800kg city runabout faces the exact same base GST slab as a 3.99m, 1,200kg turbo crossover. Until tax policy rewards lightness and footprint rather than just length under 4 metres, OEMs have little incentive to engineer affordable small cars.',
          tone: 'alert',
        },
      },
    ],
    verdict:
      'The death of the sub-₹5 lakh hatchback is not a consumer whim — it is the predictable outcome of fixed regulatory costs meeting flat tax slabs and 7-year EMI financing. Unless India creates an entry-tier EV or Kei-like tax incentive, the used-car market is officially the nation’s new starter car.',
    references: [
      'SIAM (Society of Indian Automobile Manufacturers) Monthly PV Dispatch Trends, FY19–FY24',
      'JATO Dynamics India Average Transaction Price Analyses (2018–2024)',
      'Maruti Suzuki India Annual Investor Presentations & Earnings Transcripts (FY24)',
      'FADA (Federation of Automobile Dealers Associations) Retail Volume Bulletins',
      'MoRTH BS6 Phase 2 / Real Driving Emissions (RDE) Implementation Notes (April 2023)',
    ],
  },
  {
    id: 2,
    issue: 'ISSUE 01 · NO. 02',
    title: 'The Monocoque Shift: Engineering the New Indian SUV',
    subtitle:
      'Chassis physics, torsional rigidity, and why Tata and Mahindra placed radically opposite structural bets.',
    category: 'engineering',
    date: 'Dec 15, 2024',
    readTime: '9 min read',
    summary:
      'A mechanical deep dive into how monocoque platforms reshaped ride, crash energy absorption, and efficiency — and why body-on-frame still survives for a specific mission.',
    tldr:
      'Over 85% of Indian SUV buyers spend virtually all their mileage on tarmac and broken city roads. A unitary monocoque shell cuts 350–500 kg of unsprung/structural mass over a ladder frame, yielding better braking, cornering, NVH refinement, and fuel economy — forcing body-on-frame icons to compete on sheer road presence, torque, and durability.',
    statLabel: 'MASS ADVANTAGE',
    statValue: '~350–500 kg',
    image: '/assets/torquetalk/monocoque.jpg',
    keyMetrics: [
      { label: 'Typical Weight Delta', value: '350–500 kg', note: 'Monocoque vs. ladder-frame' },
      { label: 'On-Road Usage Share', value: '85%+', note: 'Buyers rarely go off-road' },
      { label: 'Torsional Rigidity', value: '2.0–2.5×', note: 'Higher in modern unitary shells' },
      { label: 'Center of Gravity', value: 'Lower', note: 'Reduced body roll & dive' },
    ],
    sections: [
      {
        heading: '1. Two Philosophies Under One Label',
        paragraphs: [
          'For decades, "SUV" in India meant one unmistakable mechanical recipe: a heavy C-channel steel ladder frame carrying a separate cabin bolted on via rubber bushings, paired with a rear live axle and diesel torque. Think Tata Safari Storme, Mahindra Scorpio, and Toyota Fortuner.',
          'Today, the two homegrown giants have split cleanly down engineering lines. Tata Motors leveraged its Land Rover acquisition to derive the OMEGARC (D8-based) monocoque platform for the Harrier and Safari, while also scaling monocoque ALFA-ARC and X1 platforms below it. Mahindra doubled down on modern third-generation ladder frames for the Scorpio-N and Thar, while simultaneously building ultra-competent monocoque flagships like the XUV700.',
        ],
        table: {
          headers: ['Engineering Parameter', 'Monocoque (Harrier / XUV700)', 'Ladder Frame (Scorpio-N / Fortuner)'],
          rows: [
            ['Primary Load Path', 'Integrated floorpan, pillars & roof', 'Twin longitudinal steel frame rails'],
            ['Curb Weight Band', '~1,600 – 1,750 kg', '~2,050 – 2,250 kg'],
            ['Torsional Stiffness', 'High — cabin acts as stressed box', 'Moderate — frame & body flex independently'],
            ['NVH & Road Isolation', 'Car-like composure, minimal shudder', 'Better pothole abuse tolerance; slight shimmy'],
            ['Rear Suspension Setup', 'Independent / Twist-beam / Multi-link', 'Rigid axle (Watt’s linkage / coil springs)'],
            ['Crumple & Crash Energy', 'Multi-path progressive dissipation', 'Strong frame rails; harder to tune pulse'],
            ['Heavy Towing & Off-Road', 'Moderate (risk of body twist)', 'Superior articulation & impact resilience'],
          ],
        },
      },
      {
        heading: '2. Why Physics Punishes Extra Mass',
        paragraphs: [
          'Every unnecessary kilogram charges a compound tax across four dimensions of driving dynamics: acceleration, braking distance, lateral cornering grip, and real-world fuel consumption. Carrying ~450 kg of steel chassis rail is effectively equivalent to driving around permanently with six extra adult passengers.',
          'To match the straight-line urgency and overtaking punch of a 1,680 kg monocoque crossover running 170 PS, a 2,150 kg ladder-frame SUV must deploy significantly bigger engines, taller cooling stacks, thicker brake rotors, and stiffer springs. That directly raises ownership fuel bills and tire wear.',
        ],
        quote:
          'Power hides weight on a brochure spec sheet — braking zones and tight ghat hairpins expose it immediately.',
      },
      {
        heading: '3. Urban Reality vs. Off-Road Mythology',
        paragraphs: [
          'A ladder frame shines when wheels articulate diagonally across rock crawls or when a fleet operator drags 2 tonnes across rural gravel for 300,000 kilometres. In that environment, the cabin-to-chassis rubber mounts prevent structural cracking and make bent suspension mounts far cheaper to repair.',
          'Yet Indian highways have transformed drastically over the last decade. Concrete expressways, sustained 100–120 km/h cruising, and higher driver expectations around steering precision favor low centers of gravity and independent suspension geometry — areas where monocoque vehicles naturally dominate.',
        ],
        bars: {
          title: 'Primary Engineering Trade-off Index (Qualitative 0–100)',
          items: [
            { label: 'Monocoque — Highway Stability & Handling', value: 88, display: '88 / 100', highlight: true },
            { label: 'Ladder Frame — Highway Stability & Handling', value: 62, display: '62 / 100' },
            { label: 'Monocoque — Extreme Off-Road Durability', value: 54, display: '54 / 100' },
            { label: 'Ladder Frame — Extreme Off-Road Durability', value: 92, display: '92 / 100', highlight: true },
          ],
        },
      },
      {
        heading: '4. The Electrification Accelerator',
        paragraphs: [
          'EVs are pushing the final nail into mass-market body-on-frame architecture. Skateboard battery packs require wide, flat, ultra-rigid underfloor packaging with maximum crash protection around the cells — virtually the textbook definition of a dedicated monocoque EV architecture.',
          'Even globally, legacy frame icons are migrating: the Defender ditched its ladder frame for a stiff aluminum monocoque (D7x), and Mahindra’s own next-gen INGLO EV platform is built around unitary flat-floor packaging.',
        ],
      },
    ],
    verdict:
      'Ladder-frame SUVs are not dying — they are graduating into specialist enthusiast and utility instruments (Thar, Scorpio-N, Fortuner). For everyday Indian buyers seeking safety, efficiency, and highway composure, monocoque physics has decisively won the mainstream.',
    references: [
      'Land Rover D8 / OmegaArc Platform Architecture Briefings & Structural Overview',
      'Team-BHP Technical Specifications & Real-World Curb Weight Comparisons',
      'Bharat NCAP & Global NCAP Structural Load-Path Commentary (2022–2024)',
      'Mahindra & Mahindra Press Briefings — Scorpio-N Gen-3 Frame & Watt’s Linkage Engineering',
    ],
  },
  {
    id: 3,
    issue: 'ISSUE 01 · NO. 03',
    title: 'Citroën’s Strategic Misstep: The Cost of Cost-Cutting',
    subtitle:
      'Invisible mechanical brilliance vs. visible showroom omissions — an anatomy of why the C3 Aircross missed India’s mid-size SUV boom.',
    category: 'strategy',
    date: 'Dec 12, 2024',
    readTime: '7 min read',
    summary:
      'Citroën nailed ride comfort and turbo-petrol punch, yet Indian buyers walked away. Here is the product-planning gap that turned a capable SUV into a cautionary tale.',
    tldr:
      'In India, ₹12–16 lakh is not utilitarian transport — it is a family milestone purchase where cabin perception matters as much as chassis tuning. By stripping away expected showroom touchpoints (auto AC, day/night mirror, flush handles, modern cluster) to hit a price point, Citroën obscured genuine mechanical strengths and lost buyer trust on day one.',
    statLabel: 'AUG 2024 RETAIL',
    statValue: '~120 units',
    image: '/assets/torquetalk/crossover.jpg',
    keyMetrics: [
      { label: 'Hyundai Creta', value: '16,762', note: 'Aug 2024 benchmark volume' },
      { label: 'Kia Seltos', value: '6,536', note: 'Aug 2024 segment No. 2' },
      { label: 'C3 Aircross', value: '~120', note: 'Aug 2024 monthly retail', tone: 'alert' },
      { label: 'Market Share Gap', value: '>99%', note: 'Behind segment leader', tone: 'alert' },
    ],
    sections: [
      {
        heading: '1. The Paradox: A Great Car to Drive',
        paragraphs: [
          'Ask nearly any automotive journalist who drove the Citroën C3 Aircross through cratered monsoons, and you hear the same opening sentence: "The suspension is extraordinary." Paired with Stellantis’s lively 1.2L PureTech 110 turbo-petrol engine (110 PS, 190–205 Nm) and generous 200 mm ground clearance, its core mechanical fundamentals outshine several far pricier rivals.',
          'And yet, on the sales chart, fundamentals alone proved painfully insufficient. While the mid-size SUV segment regularly moves 40,000+ units every single month, the C3 Aircross languished near triple digits.',
        ],
        bars: {
          title: 'Mid-Size SUV Monthly Retail Comparison (Aug 2024 Approx.)',
          items: [
            { label: 'Hyundai Creta', value: 100, display: '16,762 units' },
            { label: 'Kia Seltos', value: 39, display: '6,536 units' },
            { label: 'Citroën C3 Aircross', value: 1, display: '~120 units', highlight: true },
          ],
        },
      },
      {
        heading: '2. Visible vs. Invisible Engineering',
        paragraphs: [
          'European fleet buyers routinely accept spartan cabins if chassis comfort and lease rates check out. In contrast, the Indian SUV shopper enters the dealership with their spouse, parents, and friends. They judge value during the first 120 seconds sitting stationary on the showroom floor — long before a test drive hits a rough patch.',
          'When Citroën deleted expected comfort hardware while pricing top trims close to mid-variant Cretas, Grand Vitaras, and Elevates, it triggered instant buyer cognitive dissonance.',
        ],
        table: {
          headers: ['Cabin / Ownership Feature', 'Segment Expectation (₹12–15L)', 'Launch C3 Aircross Spec'],
          rows: [
            ['Climate Control', 'Automatic AC + rear vents', 'Manual dials only'],
            ['Inside Rear-View Mirror', 'Auto-dimming or tab day/night', 'Fixed mirror (no flip tab)'],
            ['Door Handles & Key', 'Pull-type + passive keyless entry', 'Flap handles + exposed keyhole'],
            ['Rear Power Window Switches', 'Door-armrest mounted', 'Center console mounted'],
            ['Headlamps & Sunroof', 'LED projectors + panoramic/single pane', 'Halogen reflectors; no sunroof'],
          ],
        },
        quote:
          'You can tune spring rates for a decade, but a buyer’s family will always notice the missing climate control knob in five seconds.',
      },
      {
        heading: '3. The Brand & Network Multiplier',
        paragraphs: [
          'Product compromises are survivable when backed by a 1,000-showroom service fortress (think Maruti Suzuki or Hyundai). As a relatively new entrant with a compact dealer footprint, Citroën needed an undeniable "wow factor" — the exact playbook Kia executed when the Seltos exploded onto the scene in 2019 with ventilated seats, Bose audio, connected tech, and bold ambient lighting.',
          'Instead, the C-Cubed program asked cautious buyers to take a leap of faith on service accessibility AND accept fewer features at the same time.',
        ],
      },
      {
        heading: '4. The Late Course Correction',
        paragraphs: [
          'Credit where due: Stellantis listened. Subsequent updates (including the Basalt coupé-SUV and refreshed Aircross variants) introduced automatic climate control, LED projector lamps, rear AC vents, better armrests, and six airbags standard. Yet first impressions in the fiercely competitive Indian market carry long memories — rebuilding showroom momentum costs far more than launching complete on day one.',
        ],
      },
    ],
    verdict:
      'Citroën’s launch wasn’t undone by bad engineering — it was undone by misreading cultural buying psychology. In aspirational markets, invisible chassis polish gets respected only after visible hygiene expectations are met.',
    references: [
      'FADA (Federation of Automobile Dealers Associations) Monthly Retail Snapshots (Aug 2024)',
      'Citroën India C3 Aircross Launch Specifications & Product Brochures (2023–2024)',
      'Autocar India & Team-BHP Long-Term Owner Feature Gap Discussions',
      'Stellantis C-Cubed Program India Strategy Presentations',
    ],
  },
  {
    id: 4,
    issue: 'ISSUE 01 · NO. 04',
    title: "The MPV Resurgence: It's Not Just For Fleets",
    subtitle:
      'How clever SUV-adjacent packaging, turbo-petrol automatics, and three-row practicality erased decades of "taxi stigma."',
    category: 'market',
    date: 'Dec 10, 2024',
    readTime: '6 min read',
    summary:
      'From the Kia Carens "RV" rebrand to the unstoppable Innova Hycross and Ertiga — why modern Indian families are rediscovering the smartest vehicle shape ever invented.',
    tldr:
      'The MPV never had a practicality problem — it had an image problem. By squaring off noses, lifting stance, adding panoramic sunroofs, and pairing refined petrol-automatic/hybrid drivetrains, automakers transformed three-row people-movers into India’s fastest-evolving family lifestyle segment.',
    statLabel: 'SEGMENT GROWTH (YoY)',
    statValue: '+18%',
    image: '/assets/torquetalk/mpv.jpg',
    keyMetrics: [
      { label: 'MPV Share Growth', value: '+18%', note: 'Sustained YoY expansion' },
      { label: 'Petrol-Auto / Hybrid Mix', value: '45%+', note: 'Migrating from diesel manuals' },
      { label: 'Usable Row-3 Space', value: 'Full Adult', note: 'Beats 7-seat faux-SUVs' },
      { label: 'Resale Liquidity', value: 'Top Tier', note: 'High fleet + private demand' },
    ],
    sections: [
      {
        heading: '1. Shedding the "Yellow-Plate" Stigma',
        paragraphs: [
          'For twenty years, buying an MPV for personal use in India carried an unspoken social hurdle. Unless it was a Toyota Innova — which transcended class entirely — sleek boxy vans risked drawing "cab" jokes from neighbors. Meanwhile, buyers crowded into cramped three-row SUVs whose rear benches were realistic only for toddlers or folded-flat luggage.',
          'The inflection point arrived with deliberate visual repositioning. Kia famously refused to call the Carens an MPV, christening it a "Recreational Vehicle" (RV). Toyota gave the Innova Hycross a bold, upright SUV nose and muscular wheel arches. Suddenly, owning a three-row family hauler felt smart rather than utilitarian.',
        ],
        quote:
          'Space is the ultimate luxury once your parents, kids, and weekend luggage all need the same highway lane.',
      },
      {
        heading: '2. Packaging Physics: Why Vans Beat SUVs',
        paragraphs: [
          'Within identical 4.5-metre outer footprints, a dedicated monovolume layout beats a traditional SUV every time on cabin volume. Shorter engine bays, lower step-in heights, taller glasshouses, and flatter floors turn Row 3 from an emergency penalty box into a genuine multi-hour highway seat.',
        ],
        table: {
          headers: ['Practicality Metric (~4.5m Length)', 'Modern MPV (Carens / Hycross)', 'Typical 3-Row SUV'],
          rows: [
            ['Step-in Height (Elderly Friendly)', 'Low & effortless', 'High sill; harder ingress'],
            ['Row-3 Knee & Headroom', 'Adult-viable on 200km+ trips', 'Mostly kids / short hops'],
            ['Glasshouse & Visibility', 'Expansive — reduces motion sickness', 'High beltline; tighter rear view'],
            ['Boot Space (All Rows Up)', '216 – 300 L usable', 'Often < 150 L'],
          ],
        },
      },
      {
        heading: '3. The Powertrain Pivot: Goodbye Rattly Diesels',
        paragraphs: [
          'Perhaps the clearest proof that MPVs now serve private households is their powertrain mix. Nearly 45% of mid- and upper-tier buyers opt for smooth petrol-automatics, turbo-DCTs, or strong hybrids rather than high-mileage diesel manuals.',
          'In dense urban traffic, silence, effortless clutchless crawling, and 18–21 km/l strong-hybrid efficiency (as demonstrated by the Innova Hycross / Invicto twins) beat raw commercial diesel economics for families logging 1,000–1,500 km a month.',
        ],
        bars: {
          title: 'Key Shifts Driving Private MPV Adoption',
          items: [
            { label: 'Desire for Genuine Adult 3rd-Row Comfort', value: 86, display: 'Primary Driver', highlight: true },
            { label: 'Automatic / Strong-Hybrid Uptake', value: 45, display: '~45% Mix', highlight: true },
            { label: 'Feature Parity (Ventilated Seats, ADAS, Sunroof)', value: 78, display: 'High Impact' },
          ],
        },
      },
      {
        heading: '4. Multi-Generational India Wins',
        paragraphs: [
          'Unlike Western single-nuclear suburbs, Indian weekend road trips frequently pack three generations into one vehicle. As highways open up across Maharashtra, Karnataka, and Gujarat, the smartest garage upgrade for many families isn’t a tougher bumper — it’s a calmer, quieter cabin with six captain seats and a great playlist.',
        ],
      },
    ],
    verdict:
      'The modern Indian MPV is quietly pulling off one of the smartest category rebrands in recent memory. By marrying honest monovolume packaging with SUV styling cues and automatic/hybrid ease, it has become the default smart money pick for multi-generational families.',
    references: [
      'Autocar India Annual Market & Segment Mix Review (2024)',
      'Kia India & Toyota Kirloskar Motor Press Releases — Powertrain & Variant Share Notes',
      'SIAM Utility Vehicle Dispatch Trends (FY22–FY24)',
      'Real-World Owner Touring Reports (Team-BHP Hycross & Carens Threads)',
    ],
  },
];
