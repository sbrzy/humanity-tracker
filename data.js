/* =====================================================================
   HUMANITY EVOLUTION TRACKER: the one file you edit.

   DAILY UPDATE (30 seconds):
     Add one line to LOG with today's date, a vibe and a headline.
     The page does the maths. Skip a day and it applies the baseline drift.

   vibe is the needle on the Doom to Boom dial:
                -3 extreme doom   -1 gloom   0 flat   +1 steady (a normal day)
                +2 hope           +3 boom (a genuine breakthrough)
   today's move = driftPct x vibe   (so +1 is +0.0001%, -2 is -0.0002%)
   ===================================================================== */
window.TRACKER = {

  start: "2026-12-17",          // day 1 of the tracker (Brisbane time)

  score: {
    start: 0.7279,              // Kardashev score on day 1. See stats[0].how
    driftPct: 0.0001            // baseline daily drift, in percent
  },

  /* One line per day. Newest at the bottom.
     moves (optional) puts an up or down arrow on a stat for that day. */
  log: [
    { date: "2026-12-17", vibe: 1, news: "Player 1 has entered the game. Tracking starts today.", moves: {} }
  ],

  /* Forecast on the "Score so far" chart: how fast world energy supply is
     assumed to keep growing, in percent a year. 1.7 was last year's growth. */
  forecast: { growthPct: 1.7 },

  /* Levels. The page flashes LEVEL UP when the score crosses one. */
  milestones: [
    { k: 0.73, name: "20 terawatts" },
    { k: 0.75, name: "32 terawatts" },
    { k: 0.80, name: "100 terawatts" },
    { k: 1.00, name: "Type I: all of Earth's power" }
  ],

  /* Long-run score for the chart: Sagan's formula on world energy use.
     Each point is [label, score, hover text].
     APPROXIMATE. From 1800 on: rounded from Vaclav Smil's estimates (via
     Our World in Data). Before 1800: world population times a rough
     energy use per person, so treat those as order-of-magnitude only. */
  career: [
    ["400,000 BC", 0.18, "Fire. A few hundred thousand people, each burning wood."],
    ["10,000 BC", 0.29, "Farming begins. About 4 million people."],
    ["3000 BC", 0.40, "First cities, ox ploughs and sails."],
    ["1 AD", 0.50, "Rome and Han China. About 200 million people."],
    ["1000", 0.52, "Water mills and windmills spread."],
    ["1500", 0.54, "Sailing ships link the continents."],
    ["1800", 0.581, "Steam and coal: the industrial revolution."],
    ["1900", 0.614, "Electricity and oil arrive."],
    ["1950", 0.651, "The post-war boom begins."],
    ["1973", 0.686, "Carl Sagan does the maths: about 0.7."],
    ["2000", 0.711, "The internet age."]
  ],

  /* The "what changed" rows under the Progress report. years = how far back to look.
     The change in score is worked out from the career list above; the note is yours to edit. */
  horizons: [
    { label: "This year", years: 1, note: "Energy use hit another record." },
    { label: "This decade", years: 10, note: "Reusable rockets, mRNA vaccines and AI that can write." },
    { label: "This century", years: 100, note: "Oil, the grid, the atom and the internet." },
    { label: "1,000 years", years: 1000, note: "Printing, science and steam." },
    { label: "10,000 years", years: 10000, note: "Farming, cities and writing." },
    { label: "100,000 years", years: 100000, note: "Language, art and walking out of Africa." }
  ],

  /* The ten stats. val is 0 to 100.
     metrics are the three lines shown on the page. The first is the headline
     the bar is built on, the other two are supporting figures. src is shown
     in the pop-up. The rest of each pop-up lives in details.js.
     kind: DATA = worked out from published numbers
           ESTIMATE = an expert's published guess
           MIX = published numbers blended with an estimate */
  stats: [
    { id: "energy", name: "Energy", val: 73, kind: "DATA",
      metrics: [
        { t: "19 terawatts of power harnessed", src: "Energy Institute, 2026" },
        { t: "86% still comes from fossil fuels", src: "Energy Institute, 2026" },
        { t: "The Sun delivers 9,000x what we use", src: "NASA solar constant" } ] },
    { id: "health", name: "Health", val: 74, kind: "DATA",
      metrics: [
        { t: "73.7 years of life, on average", src: "UN Human Development Report 2026" },
        { t: "2.2 births per woman, down from 5 in 1950", src: "UN World Population Prospects 2024" },
        { t: "1 human disease wiped out: smallpox", src: "World Health Organization, 1980" } ] },
    { id: "fulfilment", name: "Fulfilment", val: 53, kind: "DATA",
      metrics: [
        { t: "33% of people say they are thriving", src: "Gallup Life Evaluation Index, 2025" },
        { t: "Life rated about 5.5 out of 10, on average", src: "World Happiness Report 2026, approximate" },
        { t: "About 7 out of 10 for meaning and flourishing", src: "Global Flourishing Study, 22 countries, approximate" } ] },
    { id: "wealth", name: "Wealth", val: 76, kind: "DATA",
      metrics: [
        { t: "0.764 on the Human Development Index", src: "UN Human Development Report 2026" },
        { t: "1 in 10 people live on under $3 a day", src: "World Bank, 2026" },
        { t: "The richest 10% own 75% of all wealth", src: "World Inequality Report 2026" } ] },
    { id: "resilience", name: "Resilience", val: 83, kind: "ESTIMATE",
      metrics: [
        { t: "5 in 6 odds we survive the century", src: "Toby Ord, The Precipice, 2020" },
        { t: "1 planet, 0 backups", src: "Count of inhabited planets" },
        { t: "1 asteroid deflected so far", src: "NASA DART, 2022" } ] },
    { id: "wisdom", name: "Wisdom", val: 58, kind: "DATA",
      metrics: [
        { t: "Women hold 27.5% of parliament seats", src: "Inter-Parliamentary Union, 2026" },
        { t: "21% of people live in free countries", src: "Freedom House, 2026" },
        { t: "192 of 193 nations signed up to child rights", src: "UN Treaty Collection" } ] },
    { id: "intelligence", name: "Intelligence", val: 36, kind: "DATA",
      metrics: [
        { t: "5% of the universe explained", src: "Planck Collaboration, 2018" },
        { t: "87.7% of adults can read", src: "UNESCO, 2024" },
        { t: "1 of 7 great maths problems solved", src: "Clay Mathematics Institute" } ] },
    { id: "frontier", name: "Frontier", val: 33, kind: "DATA",
      metrics: [
        { t: "1 planet lived on, 10 people off it", src: "Crew lists, December 2026" },
        { t: "1 light-day: our farthest machine", src: "NASA, Voyager 1" },
        { t: "152 robots per 10,000 factory workers", src: "IFR World Robotics 2026" } ] },
    { id: "wonder", name: "Wonder", val: 82, kind: "MIX",
      metrics: [
        { t: "71% of the sea floor still unmapped", src: "Seabed 2030, 2026" },
        { t: "6,000+ planets found past the Sun", src: "NASA Exoplanet Archive" },
        { t: "About 75% of species still unnamed", src: "Mora and others, 2011" } ] },
    { id: "harmony", name: "Harmony", val: 32, kind: "DATA",
      metrics: [
        { t: "62 of 163 countries got more peaceful", src: "Global Peace Index 2026" },
        { t: "65 wars involving a state, a record", src: "Uppsala Conflict Data Program, 2025" },
        { t: "74% of people live under autocracies", src: "V-Dem Democracy Report 2026" } ] }
  ],

  /* Where the hosted site keeps quiz answers and game scores: a free Firebase project.
     This id is public, not a secret. Leave it alone unless you move to a new project. */
  firebase: { projectId: "humanity-tracker" },

  /* What the people on the Earth say when you click them. Add, cut or rewrite freely. */
  quips: [
    "Have you seen my vape?",
    "Can't talk. Burning dinosaurs.",
    "Sorry, busy. Watching reels.",
    "We went to the Moon once. I think.",
    "We're in a meeting about a meeting.",
    "Type I? Is that a new phone?",
    "Hang on, my battery's at 3%.",
    "8 billion of us and nobody can find the remote.",
    "Have you tried turning the planet off and on again?",
    "The Earth is flat. I looked it up on GPS.",
    "Playing GTA 6.",
    "Nobody will tell us what's behind Antarctica.",
    "Birds aren't real. Do your own research."
  ],

  /* The bosses, listed biggest threat first. rank and why drive the #1 badge.
     val is boss health, 0 to 100. Higher is worse.
     Same three-line metrics as the stats. Their pop-ups live in details.js too. */
  bosses: [
    { id: "ai", name: "Rogue AI", val: 89, kind: "ESTIMATE",
      rank: "1", why: "Ranked by Toby Ord's odds of an existential catastrophe this century. Unaligned AI: 1 in 10.",
      metrics: [
        { t: "Human-level AI expected around 2035", src: "Average of three published forecasts" },
        { t: "Forecasts moved 13 years closer in one year", src: "AI Impacts researcher surveys, 2022 and 2023" },
        { t: "1 in 10 risk this century, says Ord", src: "Toby Ord, The Precipice, 2020" } ] },
    { id: "clock", name: "Doomsday Clock", val: 92, kind: "DATA",
      rank: "2=", why: "Ranked by Toby Ord's odds of an existential catastrophe this century. Nuclear war: 1 in 1,000. Tied with climate.",
      metrics: [
        { t: "85 seconds to midnight", src: "Bulletin of the Atomic Scientists, 2026" },
        { t: "12,187 nuclear warheads exist", src: "SIPRI Yearbook 2026" },
        { t: "4,012 of them are deployed and ready", src: "SIPRI Yearbook 2026" } ] },
    { id: "heat", name: "The Heat", val: 72, kind: "DATA",
      rank: "2=", why: "Ranked by Toby Ord's odds of an existential catastrophe this century. Climate change: 1 in 1,000. Tied with nuclear war.",
      metrics: [
        { t: "1.44\u00B0C hotter than pre-industrial", src: "World Meteorological Organization, 2026" },
        { t: "CO2 at a 2-million-year high", src: "WMO Greenhouse Gas Bulletin" },
        { t: "Fossil fuels still supply 86% of energy", src: "Energy Institute, 2026" } ] },
    { id: "rock", name: "Space Rock", val: 1, kind: "MIX",
      rank: "4", why: "Ranked by Toby Ord's odds of an existential catastrophe this century. Asteroid or comet: 1 in 1,000,000.",
      metrics: [
        { t: "1 in 200 chance of a city-killer this century", src: "NASA impact frequency estimate" },
        { t: "14,000 city-killers still unfound", src: "NASA, December 2025" },
        { t: "1 in a million odds of an extinction rock", src: "Toby Ord, The Precipice, 2020" } ] }
  ]
};
