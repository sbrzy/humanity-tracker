/* =====================================================================
   The pop-up behind each stat and boss: formula, working, trend, second
   chart, checkpoints, leaders, key people, sources.
   You rarely need to touch this. data.js is the daily file.
   trend.pts are [year, value, hover text]. trend.fc are forecast points, drawn dotted.
   log:true draws a log scale. track, t1 and opp are the on-track line, the Type I
   benchmark and the biggest opportunities.
   chart2.type is "bars" or "split". items are [label, value, hover text, shown value].
   ===================================================================== */
window.DETAILS = {
 "energy": {
  "formula": "<var>K</var> = <span class=\"fr\"><span>log<sub>10</sub> <var>P</var> &minus; 6</span><span>10</span></span>",
  "steps": [],
  "explain": "Carl Sagan's 1973 version of the Kardashev scale. P is the power a civilisation uses, in watts. Type I is 10<sup>16</sup> W, so every +0.1 on the score means 10x more power.",
  "trend": {
   "title": "Power use since the first fires, terawatts, log scale",
   "unit": " TW",
   "pts": [
    [
     "400,000 BC",
     0.00006,
     "Fire. A few hundred thousand people burning wood."
    ],
    [
     "10,000 BC",
     0.0008,
     "Farming begins. About 4 million people."
    ],
    [
     "3000 BC",
     0.01,
     "First cities, oxen and sails."
    ],
    [
     "1 AD",
     0.1,
     "Rome and Han China."
    ],
    [
     "1000",
     0.16,
     "Water mills and windmills spread."
    ],
    [
     "1500",
     0.25,
     "Sailing ships link the continents."
    ],
    [
     "1800",
     0.65,
     "Wood, muscle and a little coal."
    ],
    [
     "1850",
     0.84,
     "Steam spreads through Britain and Europe."
    ],
    [
     "1900",
     1.4,
     "Coal runs the world. Oil is just starting."
    ],
    [
     "1950",
     3.3,
     "Oil and cars take over after the war."
    ],
    [
     "1973",
     7.3,
     "The year Sagan scores us about 0.7."
    ],
    [
     "2000",
     12.8,
     "China's boom is about to begin."
    ],
    [
     "2025",
     19,
     "Supply passes 600 EJ for the first time."
    ]
   ],
   "note": "Points before 1800 are rough estimates from population and energy use per person. Later points are rounded from Smil, and 2025 is the Energy Institute figure. Each step up the scale is 10x more.",
   "fc": [],
   "log": true,
   "cat": true
  },
  "checkpoints": [
   [
    "1712",
    "Newcomen's steam engine starts pumping water out of mines."
   ],
   [
    "1859",
    "First commercial oil well, Pennsylvania."
   ],
   [
    "1882",
    "Edison's Pearl Street station sells electricity in New York."
   ],
   [
    "1942",
    "First controlled nuclear chain reaction, Chicago."
   ],
   [
    "1954",
    "Bell Labs shows the first practical solar cell."
   ],
   [
    "1964",
    "Nikolai Kardashev proposes three types of civilisation."
   ],
   [
    "1973",
    "Carl Sagan turns the types into a sliding formula and scores us about 0.7."
   ],
   [
    "2022",
    "Fusion ignition at the US National Ignition Facility: more energy out than the lasers put in."
   ],
   [
    "2025",
    "World energy supply passes 600 EJ for the first time. About 86% is still fossil fuel."
   ]
  ],
  "leaders": [
   [
    "The Sun",
    "Delivers about 173,000 TW to Earth. Undefeated."
   ],
   [
    "China",
    "Biggest energy user on Earth."
   ],
   [
    "United States",
    "Second biggest."
   ],
   [
    "India",
    "Third."
   ]
  ],
  "people": [
   [
    "James Watt",
    "Made steam power practical.",
    "gear"
   ],
   [
    "Thomas Edison",
    "Built the first power grid.",
    "bulb"
   ],
   [
    "Nikola Tesla",
    "Alternating current.",
    "bolt"
   ],
   [
    "Carl Sagan",
    "Gave us the 0.7 score.",
    "planet"
   ]
  ],
  "sources": [
   "Energy Institute, Statistical Review of World Energy 2026",
   "Sagan, The Cosmic Connection, 1973",
   "Kardashev, Transmission of Information by Extraterrestrial Civilizations, 1964",
   "Smil, Energy Transitions, 2017, via Our World in Data",
   "Cook, The Flow of Energy in an Industrial Society, 1971"
  ],
  "chart2": {
   "title": "Where our energy comes from, 2025",
   "type": "pie",
   "unit": "%",
   "items": [
    [
     "Fossil fuels",
     86.2,
     "Oil, coal and gas.",
     null,
     4
    ],
    [
     "Other renewables",
     5.9,
     "Wind, solar, biofuels and geothermal.",
     null,
     2
    ],
    [
     "Nuclear",
     5.2,
     "",
     null,
     5
    ],
    [
     "Hydro",
     2.7,
     "",
     null,
     1
    ]
   ]
  },
  "track": "On track for 20 TW by 2029 and Type I around 2400, if supply keeps growing 1.7% a year. Type II would follow around 3800. Type III is capped by the speed of light: 100,000 years or more.",
  "t1": "Runs on about 10,000 TW, some 500x today, which in practice means catching far more of the Sun.",
  "opp": [
   "Solar: the Sun delivers 9,000x what we use",
   "Fusion: ignition was reached in 2022, power plants are next",
   "Storage and grids, so clean power works around the clock"
  ],
  "vars": [
   [
    "K",
    "Kardashev score. Type I is 1.0"
   ],
   [
    "P",
    "Power we use, in watts: 600 EJ a year &divide; 31,557,600 seconds = 1.90 &times; 10<sup>13</sup> W, or 19 TW"
   ]
  ],
  "calc": "(13.279 &minus; 6) &divide; 10 = 0.7279, so the bar reads 73"
 },
 "health": {
  "formula": "<var>H</var> = <span class=\"fr\"><span><var>e<sub>0</sub></var></span><span>100 yrs</span></span><i class=\"gp\"></i><var>e<sub>0</sub></var> = &int;<sub>0</sub><sup>&infin;</sup> <var>l</var>(x) dx",
  "steps": [],
  "explain": "Life expectancy at birth is the area under the survival curve l(x): the share of people still alive at each age x, at this year's death rates. A full bar means the average person reaches 100.",
  "trend": {
   "title": "World life expectancy, years",
   "unit": " yrs",
   "pts": [
    [
     1800,
     29,
     "About 4 in 10 children died before the age of 5."
    ],
    [
     1900,
     32,
     "Germ theory is new. Antibiotics do not exist yet."
    ],
    [
     1950,
     46,
     "Vaccines and antibiotics spread worldwide."
    ],
    [
     1975,
     59,
     "Smallpox is nearly gone."
    ],
    [
     2000,
     66,
     "HIV holds parts of Africa back."
    ],
    [
     2019,
     73,
     "The peak before COVID-19."
    ],
    [
     2021,
     71,
     "COVID-19 costs the world almost two years."
    ],
    [
     2025,
     73.7,
     "Back above the pre-pandemic peak."
    ]
   ],
   "note": "UN and Our World in Data, rounded. The 2021 dip is COVID-19.",
   "fc": [
    [
     2054,
     77.4,
     "UN projection."
    ],
    [
     2100,
     82,
     "UN projection, rounded."
    ]
   ]
  },
  "checkpoints": [
   [
    "1796",
    "Edward Jenner tests the first vaccine, against smallpox."
   ],
   [
    "1854",
    "John Snow traces a London cholera outbreak to one water pump."
   ],
   [
    "1928",
    "Alexander Fleming notices penicillin killing bacteria."
   ],
   [
    "1955",
    "Jonas Salk's polio vaccine is licensed."
   ],
   [
    "1980",
    "Smallpox is declared eradicated. Still the only human disease we have wiped out."
   ],
   [
    "2003",
    "The Human Genome Project finishes reading our DNA."
   ],
   [
    "2020",
    "First mRNA vaccines, built in under a year."
   ],
   [
    "2023",
    "First CRISPR gene-editing therapy is approved."
   ]
  ],
  "leaders": [
   [
    "Hong Kong",
    "Longest-lived place, at about 85 years."
   ],
   [
    "Japan",
    "About 85 years."
   ],
   [
    "South Korea",
    "About 84 years."
   ]
  ],
  "people": [
   [
    "Edward Jenner",
    "The first vaccine.",
    "plus"
   ],
   [
    "Louis Pasteur",
    "Proved germs cause disease.",
    "flask"
   ],
   [
    "Alexander Fleming",
    "Discovered penicillin.",
    "dish"
   ]
  ],
  "sources": [
   "UNDP, Human Development Report 2026",
   "UN World Population Prospects 2024, including projections",
   "Our World in Data, Life Expectancy",
   "Pew Research Center, Global fertility trends, 2025",
   "World Health Organization, smallpox eradication, 1980",
   "UN Inter-agency Group for Child Mortality Estimation, 2025",
   "Our World in Data, child mortality since 1800, approximate before 1990"
  ],
  "chart2": {
   "title": "Children who reach their fifth birthday, %",
   "type": "cols",
   "mono": true,
   "unit": "%",
   "items": [
    [
     "1800",
     57,
     "About 43 in every 100 children died before five."
    ],
    [
     "1900",
     64,
     "About 36 in 100 died."
    ],
    [
     "1950",
     78,
     "About 22 in 100 died."
    ],
    [
     "1990",
     91,
     "93 deaths per 1,000 births."
    ],
    [
     "2023",
     96,
     "37 deaths per 1,000 births. Still 4.8 million children a year."
    ]
   ]
  },
  "track": "On track for 77 years by 2054 and about 82 by 2100, on the UN's projection.",
  "t1": "Treats ageing like any other disease, with most people healthy past 100.",
  "opp": [
   "Curing cancer",
   "Slowing ageing itself",
   "Getting today's medicine to everyone, everywhere"
  ],
  "vars": [
   [
    "e<sub>0</sub>",
    "Life expectancy at birth: 73.7 years for the world in 2025"
   ],
   [
    "l(x)",
    "Share of people still alive at age x, at this year's death rates"
   ]
  ],
  "calc": "73.7 &divide; 100 = 74%"
 },
 "intelligence": {
  "formula": "<var>I</var> = <var class=\"bar\">x</var> = <span class=\"fr\"><span>1</span><span>3</span></span><span class=\"op\"><small>3</small><b>&Sigma;</b><small>i = 1</small></span><var>x<sub>i</sub></var>",
  "steps": [],
  "explain": "Three published numbers with equal weight: how many of us can read, how much of the cosmos physics can account for, and how many of the hardest open maths problems have fallen. It measures what humans have worked out so far. If general AI arrives, this is the bar most likely to jump: I. J. Good called it the intelligence explosion in 1965.",
  "trend": {
   "title": "Transistors on one chip",
   "log": true,
   "pts": [
    [
     1971,
     2300,
     "Intel 4004, the first microprocessor."
    ],
    [
     1985,
     275000,
     "Intel 386."
    ],
    [
     2000,
     42000000,
     "Pentium 4."
    ],
    [
     2012,
     1400000000,
     "A quad-core laptop chip."
    ],
    [
     2023,
     134000000000,
     "Apple M2 Ultra."
    ]
   ],
   "note": "Intel 4004 to Apple M2 Ultra. Log scale: each step up is 10x more."
  },
  "checkpoints": [
   [
    "1687",
    "Newton publishes the laws of motion and gravity."
   ],
   [
    "1859",
    "Darwin publishes On the Origin of Species."
   ],
   [
    "1915",
    "Einstein completes general relativity."
   ],
   [
    "1936",
    "Alan Turing describes a universal computing machine."
   ],
   [
    "1953",
    "The double helix structure of DNA is worked out."
   ],
   [
    "1965",
    "I. J. Good writes about an intelligence explosion."
   ],
   [
    "1997",
    "Deep Blue beats world chess champion Garry Kasparov."
   ],
   [
    "2003",
    "Grigori Perelman proves the Poincaré conjecture, the only Millennium Prize problem solved so far."
   ],
   [
    "2012",
    "The Higgs boson is found, completing the Standard Model."
   ],
   [
    "2015",
    "LIGO detects gravitational waves from two black holes colliding."
   ],
   [
    "2016",
    "AlphaGo beats Lee Sedol at Go."
   ],
   [
    "2019",
    "First photo of a black hole."
   ],
   [
    "2020",
    "AlphaFold 2 predicts protein shapes from their sequence."
   ],
   [
    "2022",
    "ChatGPT puts a large language model in front of the public."
   ]
  ],
  "leaders": [
   [
    "Large Hadron Collider",
    "A 27 km ring under the French-Swiss border that smashes protons together. Found the Higgs boson in 2012."
   ],
   [
    "James Webb Space Telescope",
    "A 6.5 m gold mirror parked 1.5 million km away. Sees heat from the first galaxies."
   ],
   [
    "LIGO",
    "Two 4 km lasers that feel space itself ripple when black holes collide. First heard one in 2015."
   ],
   [
    "Event Horizon Telescope",
    "Radio dishes across the planet linked into one Earth-sized eye. Took the first black hole photo."
   ]
  ],
  "people": [
   [
    "Isaac Newton",
    "Laws of motion and gravity.",
    "apple"
   ],
   [
    "Albert Einstein",
    "Relativity.",
    "t:E=mc²"
   ],
   [
    "Alan Turing",
    "Father of computing.",
    "chip"
   ]
  ],
  "sources": [
   "Planck Collaboration, 2018 results",
   "UNESCO Institute for Statistics, adult literacy 2024",
   "Clay Mathematics Institute, Millennium Prize problems",
   "Good, Speculations Concerning the First Ultraintelligent Machine, 1965",
   "Moore, Cramming More Components onto Integrated Circuits, 1965",
   "Event Horizon Telescope Collaboration, 2019 and 2022",
   "LIGO Scientific Collaboration, 2016"
  ],
  "chart2": {
   "title": "Relativity: years from prediction to proof",
   "type": "bars",
   "items": [
    [
     "Gravity bends light",
     4,
     "General relativity, 1915. Seen during the 1919 solar eclipse.",
     "4"
    ],
    [
     "E = mc²",
     27,
     "Special relativity, 1905. Proved by splitting the atom in 1932.",
     "27"
    ],
    [
     "Time slows in gravity",
     44,
     "Predicted 1915. Measured up a Harvard tower in 1959.",
     "44"
    ],
    [
     "Black holes exist",
     55,
     "In the maths by 1916. Cygnus X-1 identified in 1971.",
     "55"
    ],
    [
     "Gravitational waves",
     99,
     "Predicted 1916. LIGO felt two black holes collide in 2015.",
     "99"
    ],
    [
     "A black hole, photographed",
     103,
     "1916 to 2019. Earth-sized telescope needed.",
     "103"
    ],
    [
     "Hawking radiation",
     52,
     "Predicted 1974: black holes should slowly evaporate. Nobody has seen it yet.",
     "52 so far"
    ],
    [
     "The singularity",
     61,
     "Penrose proved in 1965 that the maths breaks at the centre of a black hole. What is really there needs a theory of quantum gravity.",
     "61 so far"
    ]
   ]
  },
  "track": "On track for 9 in 10 adults reading by the late 2030s, at the recent pace of about 0.2 points a year. In physics the last two bars are the open frontier: both need relativity and quantum mechanics to agree.",
  "t1": "Understands most of its universe, not 5% of it, with machines doing much of the science.",
  "opp": [
   "General AI and the intelligence explosion: machines that can improve themselves could pack centuries of science into years",
   "Cracking dark matter and dark energy, the other 95%",
   "Teaching the last 12% of adults to read"
  ],
  "vars": [
   [
    "x<sub>1</sub>",
    "Reading: 87.7% of adults can read"
   ],
   [
    "x<sub>2</sub>",
    "Physics: about 5% of the universe is matter we can explain. The rest is dark matter and dark energy"
   ],
   [
    "x<sub>3</sub>",
    "Maths: 1 of the 7 Millennium Prize problems is solved, or 14.3%"
   ]
  ],
  "calc": "(87.7 + 5 + 14.3) &divide; 3 = 36",
  "factorsTitle": "What physics is chasing now",
  "factors": [
   "<b>Black holes.</b> We photographed one in 2019 and the one at the centre of our own galaxy in 2022. Now the question is what happens inside, where the maths gives up",
   "<b>Quantum gravity.</b> Our two best theories, relativity for the very big and quantum mechanics for the very small, still contradict each other. String theory and loop quantum gravity are the main attempts to join them. No experiment has tested either",
   "<b>Dark matter.</b> About 27% of the universe. Detectors buried deep underground have been listening for it for decades and have heard nothing yet",
   "<b>Dark energy.</b> About 68% of the universe and the reason it is expanding faster. Recent sky surveys hint it may be weakening over time, which would rewrite the textbook",
   "<b>The expansion puzzle.</b> Two trusted ways of measuring how fast the universe is growing give two different answers, and nobody knows why",
   "<b>The first galaxies.</b> The Webb telescope keeps finding galaxies and black holes that look too big, too early"
  ],
  "leadersTitle": "The key machines"
 },
 "frontier": {
  "formula": "<var>F</var> = <span class=\"fr\"><span><span class=\"op\"><small>2</small><b>&Sigma;</b><small>i = 1</small></span><var>w<sub>i</sub></var><var>x<sub>i</sub></var></span><span><span class=\"op\"><small>2</small><b>&Sigma;</b><small>i = 1</small></span><var>w<sub>i</sub></var></span></span>",
  "steps": [],
  "explain": "The frontier is how far we reach beyond Earth, with a nod to the machines doing the reaching. Space reach is measured in powers of ten, from the edge of space, 100 km up, to the nearest star, 40 trillion km away. Robots are the IFR's count per 10,000 factory workers.",
  "trend": null,
  "chart2": {
   "title": "How far we have gone, km, log scale",
   "type": "bars",
   "log": true,
   "items": [
    [
     "Edge of space",
     100,
     "The Kármán line. First crossed by a rocket in 1944 and by a person in 1961.",
     "100"
    ],
    [
     "Space station",
     400,
     "Someone has lived up here without a break since 2000.",
     "400"
    ],
    [
     "GPS and TV satellites",
     35786,
     "Geostationary orbit, where a satellite keeps pace with the ground below.",
     "35,786"
    ],
    [
     "The Moon",
     384400,
     "12 people have walked on it, the last in 1972.",
     "384,400"
    ],
    [
     "Artemis II, 2026",
     407000,
     "The farthest any human has been from Earth.",
     "407,000"
    ],
    [
     "Mars rovers",
     225000000,
     "Average distance. Two rovers are working there now. No person has gone.",
     "225 million"
    ],
    [
     "New Horizons at Pluto",
     5900000000,
     "Flew past in 2015 after a nine-year trip.",
     "5.9 billion"
    ],
    [
     "Voyager 1",
     25900000000,
     "Launched in 1977 and now one light-day away. It adds about 535 million km a year.",
     "25.9 billion"
    ],
    [
     "Nearest star",
     40000000000000,
     "Proxima Centauri. At Voyager's speed, roughly 75,000 years away.",
     "40 trillion"
    ]
   ]
  },
  "track": "Voyager 1 adds about 535 million km a year, so on track for 38.7 billion km by 2050. At that speed the nearest star is roughly 75,000 years away. Back on Earth, robot numbers are on track to match today's South Korea level worldwide around 2050.",
  "t1": "Lives and works across its whole solar system, with robots doing the heavy lifting.",
  "opp": [
   "Cheap, fully reusable rockets",
   "A permanent base on the Moon, then Mars",
   "General-purpose robots to build and run it all"
  ],
  "checkpoints": [
   [
    "1957",
    "Sputnik, the first satellite."
   ],
   [
    "1961",
    "Yuri Gagarin orbits Earth."
   ],
   [
    "1969",
    "Apollo 11 lands two people on the Moon."
   ],
   [
    "1977",
    "Voyager 1 and 2 launch."
   ],
   [
    "1997",
    "Sojourner becomes the first robot rover on Mars."
   ],
   [
    "2000",
    "The International Space Station gets its first crew. Someone has lived there ever since."
   ],
   [
    "2012",
    "Voyager 1 enters interstellar space."
   ],
   [
    "2015",
    "First orbital rocket booster lands and is reused."
   ],
   [
    "2026",
    "Artemis II flies four people around the Moon, farther from Earth than anyone before."
   ],
   [
    "2026",
    "Voyager 1 reaches one light-day from Earth."
   ]
  ],
  "leaders": [
   [
    "United States",
    "NASA and SpaceX. Flew Artemis II around the Moon in 2026."
   ],
   [
    "China",
    "Runs its own crewed space station, Tiangong."
   ],
   [
    "South Korea",
    "Most robots per worker on Earth: 1,066 per 10,000."
   ]
  ],
  "people": [
   [
    "Yuri Gagarin",
    "First human in space.",
    "orbit"
   ],
   [
    "Neil Armstrong",
    "First on the Moon.",
    "helmet"
   ],
   [
    "Isaac Asimov",
    "The Three Laws of Robotics.",
    "robot"
   ]
  ],
  "sources": [
   "NASA, Voyager mission status",
   "NASA, Artemis II mission",
   "International Space Station and Tiangong crew lists, December 2026",
   "International Federation of Robotics, World Robotics 2026: Industrial Robots",
   "International Astronomical Union, planet definition, 2006"
  ],
  "vars": [
   [
    "x<sub>1</sub>",
    "Space reach, weight 3: farthest humans score 31, farthest machine 73, planets lived on 12.5. The average is 39"
   ],
   [
    "x<sub>2</sub>",
    "Robots, weight 1: 152 per 10,000 factory workers, against 1,066 in South Korea. That scores 14"
   ]
  ],
  "calc": "(3 &times; 39 + 14) &divide; 4 = 33"
 },
 "fulfilment": {
  "formula": "<var>F</var> = <var class=\"bar\">x</var> = <span class=\"fr\"><span>1</span><span>3</span></span><span class=\"op\"><small>3</small><b>&Sigma;</b><small>i = 1</small></span><var>x<sub>i</sub></var>",
  "steps": [],
  "explain": "Three surveys that ask people directly how their lives are going. Thriving means rating your life 7 or more today and 8 or more in five years' time. Flourishing covers happiness, health, meaning and purpose, character, relationships and money. The world life rating and the flourishing average are approximate.",
  "trend": {
   "title": "People who say they are thriving, %",
   "unit": "%",
   "pts": [
    [
     2008,
     20,
     "Just after the global financial crisis."
    ],
    [
     2023,
     31,
     "Recovering after the pandemic."
    ],
    [
     2024,
     33,
     "A record high."
    ]
   ],
   "note": "Gallup Life Evaluation Index, middle value across about 140 countries. Gallup's world poll only began in 2005 to 2006, so there is no global figure before that."
  },
  "chart2": {
   "title": "How the world rates its life, 2024",
   "type": "pie",
   "unit": "%",
   "items": [
    [
     "Thriving",
     33,
     "Rate life 7 or more today and 8 or more in five years. The highest share on record.",
     null,
     2
    ],
    [
     "Struggling",
     60,
     "Everyone in between.",
     null,
     5
    ],
    [
     "Suffering",
     7,
     "Rate life 4 or below, now and in five years. The lowest share on record.",
     null,
     4
    ]
   ]
  },
  "track": "On track: the share thriving has risen 13 points in 16 years, a little under one point a year.",
  "t1": "Has most people thriving, with time, purpose and people to share it with.",
  "opp": [
   "Young people: wellbeing is falling among under-25s in several rich countries",
   "Connection: richer countries score lower on relationships and meaning",
   "Lifting the two in three people who are not yet thriving"
  ],
  "checkpoints": [
   [
    "1776",
    "The US Declaration of Independence names the pursuit of happiness as a right."
   ],
   [
    "1943",
    "Abraham Maslow sketches the hierarchy of needs."
   ],
   [
    "1965",
    "Hadley Cantril invents the ladder question: rate your life from 0 to 10."
   ],
   [
    "1972",
    "Bhutan's king says Gross National Happiness matters more than GDP."
   ],
   [
    "2005",
    "The Gallup World Poll starts asking the whole world."
   ],
   [
    "2012",
    "First World Happiness Report."
   ],
   [
    "2023",
    "The Global Flourishing Study begins following 200,000 people in 22 countries."
   ],
   [
    "2026",
    "Finland tops the happiness ranking for the ninth year in a row."
   ]
  ],
  "leaders": [
   [
    "Finland",
    "Rates life 7.76 out of 10, top for nine years."
   ],
   [
    "Iceland and Denmark",
    "Second and third."
   ],
   [
    "Indonesia",
    "Top of the flourishing study, which counts meaning as well as money."
   ]
  ],
  "people": [
   [
    "Aristotle",
    "Called flourishing the goal of life.",
    "column"
   ],
   [
    "Abraham Maslow",
    "The hierarchy of needs.",
    "pyramid"
   ],
   [
    "Viktor Frankl",
    "Man's Search for Meaning.",
    "book"
   ]
  ],
  "sources": [
   "Gallup, Life Evaluation Index, 2025",
   "World Happiness Report 2026",
   "Global Flourishing Study, Harvard, Baylor and Gallup, 2025",
   "Gallup, State of the Global Workplace 2026",
   "Cantril, The Pattern of Human Concerns, 1965"
  ],
  "vars": [
   [
    "x<sub>1</sub>",
    "Thriving: 33% of adults rate their lives highly enough to count, across 142 countries"
   ],
   [
    "x<sub>2</sub>",
    "Life rating: about 5.5 out of 10 on average, which is 55%"
   ],
   [
    "x<sub>3</sub>",
    "Meaning and flourishing: about 7 out of 10 across 22 countries, which is 70%"
   ]
  ],
  "calc": "(33 + 55 + 70) &divide; 3 = 53"
 },
 "wisdom": {
  "formula": "<var>W</var> = <var class=\"bar\">x</var> = <span class=\"fr\"><span>1</span><span>3</span></span><span class=\"op\"><small>3</small><b>&Sigma;</b><small>i = 1</small></span><var>x<sub>i</sub></var>",
  "steps": [],
  "explain": "Borrowed model: Peter Singer's expanding circle. Over centuries the group we treat as counting has grown from family, to tribe, to nation, to all humans, and now towards animals. The bar asks how far that circle reaches in practice.",
  "trend": {
   "title": "Parliament seats held by women, %",
   "unit": "%",
   "pts": [
    [
     1995,
     11.3,
     "The year of the Beijing women's conference."
    ],
    [
     2005,
     16,
     "Quotas start to spread."
    ],
    [
     2015,
     22,
     "Doubled in twenty years."
    ],
    [
     2025,
     27.2,
     "Progress slows to a crawl."
    ],
    [
     2026,
     27.5,
     "Up just 0.3 points in a year."
    ]
   ],
   "note": "Inter-Parliamentary Union. The 2005 and 2015 points are approximate.",
   "fc": [
    [
     2050,
     40,
     "At the average pace since 1995."
    ],
    [
     2070,
     50,
     "Half of all seats, if that pace holds."
    ]
   ]
  },
  "checkpoints": [
   [
    "1215",
    "Magna Carta: even the king is under the law."
   ],
   [
    "1789",
    "Declaration of the Rights of Man and of the Citizen."
   ],
   [
    "1833",
    "Britain passes the Slavery Abolition Act."
   ],
   [
    "1893",
    "New Zealand becomes the first country where women can vote."
   ],
   [
    "1948",
    "Universal Declaration of Human Rights."
   ],
   [
    "1975",
    "Peter Singer's Animal Liberation asks why the circle stops at humans."
   ],
   [
    "1989",
    "The UN adopts the Convention on the Rights of the Child."
   ],
   [
    "1981",
    "Singer publishes The Expanding Circle."
   ],
   [
    "2012",
    "Cambridge Declaration on Consciousness: many animals have the wiring for conscious experience."
   ]
  ],
  "leaders": [
   [
    "Rwanda",
    "The only parliament where women hold more than 60% of seats."
   ],
   [
    "New Zealand",
    "First country where women could vote, 1893."
   ]
  ],
  "people": [
   [
    "Socrates",
    "Know that you know nothing.",
    "t:?"
   ],
   [
    "Confucius",
    "Treat others as you would be treated.",
    "scroll"
   ],
   [
    "Peter Singer",
    "The expanding circle.",
    "rings"
   ]
  ],
  "sources": [
   "Inter-Parliamentary Union, Women in Parliament 2025",
   "Freedom House, Freedom in the World 2026",
   "UN Treaty Collection, Convention on the Rights of the Child",
   "IPU and UN Women, Women in Politics map 2026",
   "Singer, The Expanding Circle, 1981"
  ],
  "chart2": {
   "title": "The three parts of the bar",
   "type": "cols",
   "unit": "%",
   "items": [
    [
     "Children",
     99,
     "Share of UN member countries that ratified the child rights treaty."
    ],
    [
     "Women",
     55,
     "27.5% of seats is 55% of the way to half."
    ],
    [
     "Freedom",
     21,
     "Share of people living in countries rated Free. It was 46% in 2005."
    ]
   ]
  },
  "track": "On track for half of parliament seats around 2070 at the average pace since 1995, or after 2100 at last year's pace.",
  "t1": "Treats every person, and probably every feeling creature, as counting.",
  "opp": [
   "Half of parliament seats held by women",
   "Free societies for the four in five people who live without one",
   "Taking animal suffering seriously"
  ],
  "vars": [
   [
    "x<sub>1</sub>",
    "Children: 192 of 193 UN members have ratified the Convention on the Rights of the Child, 99%"
   ],
   [
    "x<sub>2</sub>",
    "Women in parliament: 27.5% of seats, which is 55% of the way to half"
   ],
   [
    "x<sub>3</sub>",
    "Freedom: 21% of people live in countries rated Free"
   ]
  ],
  "calc": "(99 + 55 + 21) &divide; 3 = 58"
 },
 "harmony": {
  "formula": "<var>H</var> = <var class=\"bar\">x</var> = <span class=\"fr\"><span>1</span><span>2</span></span><span class=\"op\"><small>2</small><b>&Sigma;</b><small>i = 1</small></span><var>x<sub>i</sub></var>",
  "steps": [],
  "explain": "Two halves with equal weight. Peace is the share of countries that got more peaceful on the Global Peace Index, which scores 163 countries on 23 indicators. Power sharing is the share of people who get a real say in who runs their country, from the V-Dem Institute's yearly count.",
  "trend": {
   "title": "Conflicts involving a state",
   "pts": [
    [
     1946,
     17,
     "Records begin, just after the Second World War."
    ],
    [
     1960,
     18,
     "The age of independence wars."
    ],
    [
     1975,
     33,
     "Cold War proxy wars spread."
    ],
    [
     1991,
     52,
     "The Cold War ends. The old peak."
    ],
    [
     2010,
     31,
     "The quietest year since the Cold War."
    ],
    [
     2014,
     40,
     "Syria, Ukraine and Islamic State."
    ],
    [
     2022,
     56,
     "Russia invades Ukraine."
    ],
    [
     2023,
     59,
     "A new record."
    ],
    [
     2024,
     61,
     "Another record."
    ],
    [
     2025,
     65,
     "The most since records began. Wars between countries doubled to eight."
    ]
   ],
   "note": "Uppsala Conflict Data Program. Here up is bad. Points before 2010 are approximate."
  },
  "checkpoints": [
   [
    "1648",
    "Peace of Westphalia: states agree to leave each other's borders alone."
   ],
   [
    "1864",
    "First Geneva Convention sets rules for war."
   ],
   [
    "1945",
    "The United Nations is founded."
   ],
   [
    "1968",
    "Nuclear Non-Proliferation Treaty opens for signing."
   ],
   [
    "1989",
    "The Berlin Wall comes down."
   ],
   [
    "2007",
    "First Global Peace Index is published."
   ],
   [
    "2026",
    "The index falls for the 12th year in a row."
   ]
  ],
  "leaders": [
   [
    "Iceland",
    "Most peaceful country for 19 years running."
   ],
   [
    "New Zealand",
    "Second."
   ],
   [
    "Switzerland",
    "Third."
   ]
  ],
  "people": [
   [
    "Mahatma Gandhi",
    "Non-violent resistance.",
    "wheel"
   ],
   [
    "Martin Luther King Jr.",
    "Civil rights.",
    "peace"
   ],
   [
    "Nelson Mandela",
    "Reconciliation over revenge.",
    "rainbow"
   ]
  ],
  "sources": [
   "Institute for Economics and Peace, Global Peace Index 2026",
   "Uppsala Conflict Data Program, Organized violence 1989 to 2025",
   "Journal of Peace Research, 2026",
   "SIPRI Yearbook 2026",
   "United Nations Charter, 1945",
   "V-Dem Institute, Democracy Report 2026"
  ],
  "chart2": {
   "title": "Who holds the power: people by type of government, 2025",
   "type": "pie",
   "unit": "%",
   "items": [
    [
     "Autocracies",
     74,
     "About 6 billion people in 92 countries.",
     null,
     4
    ],
    [
     "Electoral democracies",
     19,
     "Free elections, weaker checks on power. 56 countries.",
     null,
     5
    ],
    [
     "Liberal democracies",
     7,
     "About 600 million people in 31 countries.",
     null,
     2
    ]
   ]
  },
  "t1": "Settles its arguments without wars, because it has to run one planet together.",
  "opp": [
   "Ending the few big wars that cause most of the deaths",
   "New limits on nuclear arms",
   "A real vote for the three in four people who lack one"
  ],
  "vars": [
   [
    "x<sub>1</sub>",
    "Peace: 62 of 163 countries got more peaceful this year, 38%"
   ],
   [
    "x<sub>2</sub>",
    "Power sharing: 26% of people live in a democracy. The other 74% live under autocracies"
   ]
  ],
  "calc": "(38 + 26) &divide; 2 = 32",
  "track": "Not on track: conflicts have set a new record three years running, and the share of people living in democracies has halved since 2005, from 50% to 26%."
 },
 "wealth": {
  "formula": "HDI = <span class=\"par\">(</span><span class=\"op\"><small>3</small><b>&Pi;</b><small>i = 1</small></span><var>I<sub>i</sub></var><span class=\"par\">)</span><sup>1/3</sup>",
  "steps": [],
  "explain": "A geometric mean: multiply the three indices, each scaled from 0 to 1, and take the cube root. One weak leg drags the whole score down, which is the point.",
  "trend": {
   "title": "World Human Development Index",
   "pts": [
    [
     1990,
     0.6,
     "The first Human Development Report."
    ],
    [
     2000,
     0.65,
     "Extreme poverty is falling fast in Asia."
    ],
    [
     2010,
     0.7,
     "Recovering from the financial crisis."
    ],
    [
     2020,
     0.74,
     "The pandemic causes the first fall on record."
    ],
    [
     2025,
     0.764,
     "Up only 0.001 on the year before."
    ]
   ],
   "note": "Rounded from UN Human Development Reports, so earlier points are approximate. 2025 is the published figure.",
   "fc": [
    [
     2060,
     0.8,
     "The UN's very high development line, at the current pace."
    ]
   ]
  },
  "checkpoints": [
   [
    "1776",
    "Adam Smith publishes The Wealth of Nations."
   ],
   [
    "1820",
    "Most people on Earth live in extreme poverty."
   ],
   [
    "1944",
    "Bretton Woods sets up the World Bank and the IMF."
   ],
   [
    "1990",
    "First Human Development Report, by Mahbub ul Haq with Amartya Sen."
   ],
   [
    "2015",
    "The World Bank reports extreme poverty under 10% of humanity for the first time."
   ],
   [
    "2020",
    "World HDI falls for the first time on record."
   ],
   [
    "2025",
    "World HDI rises just 0.001, the slowest gain outside the pandemic."
   ]
  ],
  "leaders": [
   [
    "Iceland",
    "HDI 0.975."
   ],
   [
    "Norway",
    "0.973."
   ],
   [
    "Switzerland",
    "0.971."
   ]
  ],
  "people": [
   [
    "Adam Smith",
    "The Wealth of Nations.",
    "coin"
   ],
   [
    "John Maynard Keynes",
    "Modern economics.",
    "graph"
   ],
   [
    "Amartya Sen",
    "Development as freedom.",
    "scales"
   ]
  ],
  "sources": [
   "UNDP, Human Development Report 2026",
   "World Bank, Poverty, Prosperity and Planet Report 2026",
   "World Bank, Global Poverty Update, September 2026",
   "Our World in Data, Poverty",
   "UN, Sustainable Development Goals Report 2026",
   "World Inequality Lab, World Inequality Report 2026"
  ],
  "chart2": {
   "title": "How daily income is spread, $0 to $100 a day",
   "type": "dist",
   "mu": 2.41,
   "sigma": 1.08,
   "min": 0.2,
   "max": 100,
   "marks": [
    [
     3,
     "$3"
    ],
    [
     8.3,
     "$8.30"
    ],
    [
     30,
     "$30"
    ]
   ],
   "bands": [
    [
     "Under $3 a day",
     10,
     "The World Bank's extreme poverty line.",
     4
    ],
    [
     "$3 to $8.30",
     35,
     "Out of extreme poverty, still poor.",
     5
    ],
    [
     "$8.30 to $30",
     35,
     "The global middle.",
     2
    ],
    [
     "Over $30 a day",
     20,
     "About where rich countries draw their own poverty lines, and up.",
     1
    ]
   ],
   "note": "Every step along the bottom is the same number of dollars. The percentages are the World Bank's. The curve is a smooth fit through its three lines, so the exact shape is approximate, and the richest run far off the right edge.",
   "linear": true
  },
  "track": "On track to reach 0.800, the UN's very high development line, around 2060 at the current pace.",
  "t1": "Has ended poverty. Abundance is the normal condition.",
  "opp": [
   "Ending extreme poverty for the last 811 million",
   "Growth in sub-Saharan Africa, home to most of the extreme poor",
   "Abundance from AI and automation, widely shared"
  ],
  "vars": [
   [
    "I<sub>1</sub>",
    "Health: (life expectancy &minus; 20) &divide; (85 &minus; 20)"
   ],
   [
    "I<sub>2</sub>",
    "Schooling: years of school, scaled 0 to 1"
   ],
   [
    "I<sub>3</sub>",
    "Income: (ln income per person &minus; ln 100) &divide; (ln 75,000 &minus; ln 100)"
   ]
  ],
  "calc": "World HDI in 2025 = 0.764, so the bar reads 76"
 },
 "resilience": {
  "formula": "<var>R</var> = 1 &minus; <var>p</var>",
  "steps": [
   "His biggest pieces: unaligned AI 1 in 10, engineered pandemics 1 in 30, nuclear war 1 in 1,000, climate change 1 in 1,000, asteroid 1 in 1,000,000"
  ],
  "explain": "One philosopher's published estimate, not a measurement. He calls the numbers rough, and other researchers put them higher or lower.",
  "trend": {
   "title": "Doomsday Clock, minutes to midnight",
   "unit": " min",
   "pts": [
    [
     1947,
     7,
     "The clock begins. Midnight means global catastrophe."
    ],
    [
     1949,
     3,
     "The Soviet Union tests its first atomic bomb."
    ],
    [
     1953,
     2,
     "The US and the Soviets both test hydrogen bombs."
    ],
    [
     1960,
     7,
     "Scientists and governments start talking."
    ],
    [
     1963,
     12,
     "The Partial Test Ban Treaty ends tests in the air."
    ],
    [
     1968,
     7,
     "France and China get the bomb. Wars spread."
    ],
    [
     1969,
     10,
     "The Non-Proliferation Treaty is signed."
    ],
    [
     1972,
     12,
     "The US and Soviets agree to cap missiles."
    ],
    [
     1974,
     9,
     "India tests a bomb. Arms talks stall."
    ],
    [
     1980,
     7,
     "The arms race picks up again."
    ],
    [
     1981,
     4,
     "The Soviets invade Afghanistan. Talks collapse."
    ],
    [
     1984,
     3,
     "The US and Soviets stop talking altogether."
    ],
    [
     1988,
     6,
     "A treaty bans medium-range missiles."
    ],
    [
     1990,
     10,
     "The Berlin Wall falls."
    ],
    [
     1991,
     17,
     "The Cold War ends. The safest setting ever."
    ],
    [
     1995,
     14,
     "Old weapons remain. Spending stays high."
    ],
    [
     1998,
     9,
     "India and Pakistan both test bombs."
    ],
    [
     2002,
     7,
     "Fears of nuclear terrorism after 9/11."
    ],
    [
     2007,
     5,
     "North Korea tests a bomb. Climate change joins the list."
    ],
    [
     2010,
     6,
     "New arms talks and climate pledges."
    ],
    [
     2012,
     5,
     "Little progress on either."
    ],
    [
     2015,
     3,
     "Unchecked warming and renewed arms spending."
    ],
    [
     2017,
     2.5,
     "Loose talk about using nuclear weapons."
    ],
    [
     2018,
     2,
     "Matches 1953, the old record."
    ],
    [
     2020,
     1.67,
     "100 seconds. The clock moves to seconds for the first time."
    ],
    [
     2023,
     1.5,
     "90 seconds, after Russia invades Ukraine."
    ],
    [
     2025,
     1.48,
     "89 seconds."
    ],
    [
     2026,
     1.42,
     "85 seconds. The closest ever."
    ]
   ],
   "note": "Bulletin of the Atomic Scientists: all 28 settings since the clock began in 1947, so there is nothing earlier to show. Up is safer."
  },
  "checkpoints": [
   [
    "1945",
    "Trinity: the first nuclear explosion."
   ],
   [
    "1962",
    "Cuban missile crisis."
   ],
   [
    "1972",
    "Biological Weapons Convention bans germ weapons."
   ],
   [
    "1980",
    "Smallpox eradicated."
   ],
   [
    "1987",
    "Montreal Protocol starts closing the ozone hole."
   ],
   [
    "1991",
    "Doomsday Clock reaches 17 minutes to midnight, its safest setting."
   ],
   [
    "2020",
    "Toby Ord publishes The Precipice."
   ],
   [
    "2022",
    "NASA's DART spacecraft knocks an asteroid onto a new orbit."
   ],
   [
    "2026",
    "Doomsday Clock set to 85 seconds to midnight."
   ]
  ],
  "leaders": [
   [
    "Bulletin of the Atomic Scientists",
    "Has set the Doomsday Clock since 1947."
   ],
   [
    "NASA Planetary Defense",
    "Finds the big rocks and has moved one."
   ],
   [
    "World Health Organization",
    "Led the eradication of smallpox."
   ]
  ],
  "people": [
   [
    "J. Robert Oppenheimer",
    "Built the bomb, then warned about it.",
    "atom"
   ],
   [
    "Carl Sagan",
    "Warned of nuclear winter.",
    "planet"
   ],
   [
    "Toby Ord",
    "Put numbers on the risks.",
    "dice"
   ]
  ],
  "sources": [
   "Ord, The Precipice, 2020",
   "Bulletin of the Atomic Scientists, 2026 Doomsday Clock statement",
   "NASA, DART mission results, 2022",
   "SIPRI Yearbook 2026",
   "World Health Organization, smallpox eradication, 1980"
  ],
  "chart2": {
   "title": "Ord's risk estimates this century",
   "type": "bars",
   "log": true,
   "items": [
    [
     "Unaligned AI",
     10,
     "1 in 10.",
     "1 in 10"
    ],
    [
     "Engineered pandemic",
     3.3,
     "1 in 30.",
     "1 in 30"
    ],
    [
     "Nuclear war",
     0.1,
     "1 in 1,000.",
     "1 in 1,000"
    ],
    [
     "Climate change",
     0.1,
     "1 in 1,000.",
     "1 in 1,000"
    ],
    [
     "Asteroid",
     0.0001,
     "1 in 1,000,000.",
     "1 in a million"
    ]
   ]
  },
  "t1": "Survives anything short of losing its star, with backups off-world.",
  "opp": [
   "A second home for humanity off Earth",
   "Pandemic early warning and faster vaccines",
   "Fewer nuclear weapons kept on hair-trigger alert"
  ],
  "vars": [
   [
    "p",
    "Chance of an existential catastrophe this century: about 1 in 6, on Toby Ord's estimate"
   ]
  ],
  "calc": "1 &minus; 1 &divide; 6 = 5 &divide; 6 = 83%"
 },
 "wonder": {
  "formula": "<var>W</var> = <var class=\"bar\">x</var> = <span class=\"fr\"><span>1</span><span>3</span></span><span class=\"op\"><small>3</small><b>&Sigma;</b><small>i = 1</small></span><var>x<sub>i</sub></var>",
  "steps": [],
  "explain": "Wonder is what is left to find. The bar is the average share still undiscovered across the sea, life and the sky. A high bar means plenty of surprises left.",
  "trend": {
   "title": "Planets found around other stars",
   "pts": [
    [
     1995,
     1,
     "51 Pegasi b, the first around a Sun-like star."
    ],
    [
     2015,
     1900,
     "The Kepler telescope finds them by the hundred."
    ],
    [
     2022,
     5000,
     "The count passes 5,000."
    ],
    [
     2025,
     6000,
     "The count passes 6,000."
    ]
   ],
   "note": "NASA's confirmed count. The 2015 point is approximate.",
   "fc": [
    [
     2040,
     10000,
     "At today's pace of about 290 a year. New telescopes should beat it."
    ]
   ]
  },
  "checkpoints": [
   [
    "1610",
    "Galileo sees moons circling Jupiter."
   ],
   [
    "1968",
    "Earthrise is photographed from Apollo 8."
   ],
   [
    "1977",
    "The Golden Record leaves Earth on the Voyagers."
   ],
   [
    "1990",
    "Voyager 1 looks back and takes the Pale Blue Dot."
   ],
   [
    "1995",
    "First planet found around a Sun-like star."
   ],
   [
    "2019",
    "First image of a black hole."
   ],
   [
    "2017",
    "Seabed 2030 starts with 6% of the ocean floor mapped."
   ],
   [
    "2022",
    "The Webb telescope's first deep field."
   ],
   [
    "2026",
    "The Artemis II crew watch Earth set behind the Moon."
   ]
  ],
  "leaders": [
   [
    "James Webb Space Telescope",
    "The deepest view of the universe so far."
   ],
   [
    "Event Horizon Telescope",
    "Photographed a black hole."
   ],
   [
    "Voyager 1",
    "Still phoning home from a light-day away."
   ]
  ],
  "people": [
   [
    "Galileo Galilei",
    "Pointed a telescope up.",
    "telescope"
   ],
   [
    "Charles Darwin",
    "Explained life's variety.",
    "tree"
   ],
   [
    "Carl Sagan",
    "The Pale Blue Dot.",
    "planet"
   ]
  ],
  "sources": [
   "Nippon Foundation-GEBCO Seabed 2030, April 2026",
   "Mora and others, How Many Species Are There on Earth and in the Ocean?, 2011",
   "NASA Exoplanet Archive",
   "NASA, James Webb Space Telescope",
   "Event Horizon Telescope Collaboration, 2019"
  ],
  "chart2": {
   "title": "Still undiscovered, %",
   "type": "cols",
   "unit": "%",
   "items": [
    [
     "Planets in our galaxy",
     100,
     "6,000+ found of 100 billion or more."
    ],
    [
     "Species",
     75,
     "About 2.2 million named of an estimated 8.7 million."
    ],
    [
     "Sea floor",
     71,
     "28.7% mapped in detail."
    ]
   ]
  },
  "track": "On track to finish mapping the sea floor around 2077, not the 2030 goal. Planet finds should pass 10,000 around 2040.",
  "t1": "Has mapped its own planet completely and is reading the skies of others.",
  "opp": [
   "Finding life beyond Earth",
   "Mapping the whole sea floor",
   "Reading the air of planets around other stars"
  ],
  "vars": [
   [
    "x<sub>1</sub>",
    "Sea floor: 28.7% mapped, so 71% unmapped"
   ],
   [
    "x<sub>2</sub>",
    "Species: about 2.2 million named of an estimated 8.7 million, so about 75% unnamed"
   ],
   [
    "x<sub>3</sub>",
    "Planets: 6,000+ found of 100 billion or more in our galaxy, so close to 100% unfound"
   ]
  ],
  "calc": "(71 + 75 + 100) &divide; 3 = 82"
 },
 "clock": {
  "formula": "<var>D</var> = 1 &minus; <span class=\"fr\"><span><var>t</var></span><span><var>t<sub>max</sub></var></span></span>",
  "steps": [],
  "explain": "Midnight stands for global catastrophe. Each January a board of scientists sets how close we are: the fewer seconds left, the more danger they see. It began as a nuclear warning in 1947 and now also weighs climate change, biological threats and AI. 85 seconds is the closest it has ever been.",
  "factorsTitle": "What moved it this year",
  "factors": [
   "Nuclear: New START, the last limit on US and Russian arsenals, has expired",
   "Climate: record-breaking trends",
   "Biology: growing biosecurity concerns",
   "Technology: AI is adding new threats",
   "Leadership: the Bulletin blames a failure of leadership"
  ],
  "trend": {
   "title": "Minutes to midnight",
   "unit": " min",
   "pts": [
    [
     1947,
     7,
     "The clock begins. Midnight means global catastrophe."
    ],
    [
     1949,
     3,
     "The Soviet Union tests its first atomic bomb."
    ],
    [
     1953,
     2,
     "The US and the Soviets both test hydrogen bombs."
    ],
    [
     1960,
     7,
     "Scientists and governments start talking."
    ],
    [
     1963,
     12,
     "The Partial Test Ban Treaty ends tests in the air."
    ],
    [
     1968,
     7,
     "France and China get the bomb. Wars spread."
    ],
    [
     1969,
     10,
     "The Non-Proliferation Treaty is signed."
    ],
    [
     1972,
     12,
     "The US and Soviets agree to cap missiles."
    ],
    [
     1974,
     9,
     "India tests a bomb. Arms talks stall."
    ],
    [
     1980,
     7,
     "The arms race picks up again."
    ],
    [
     1981,
     4,
     "The Soviets invade Afghanistan. Talks collapse."
    ],
    [
     1984,
     3,
     "The US and Soviets stop talking altogether."
    ],
    [
     1988,
     6,
     "A treaty bans medium-range missiles."
    ],
    [
     1990,
     10,
     "The Berlin Wall falls."
    ],
    [
     1991,
     17,
     "The Cold War ends. The safest setting ever."
    ],
    [
     1995,
     14,
     "Old weapons remain. Spending stays high."
    ],
    [
     1998,
     9,
     "India and Pakistan both test bombs."
    ],
    [
     2002,
     7,
     "Fears of nuclear terrorism after 9/11."
    ],
    [
     2007,
     5,
     "North Korea tests a bomb. Climate change joins the list."
    ],
    [
     2010,
     6,
     "New arms talks and climate pledges."
    ],
    [
     2012,
     5,
     "Little progress on either."
    ],
    [
     2015,
     3,
     "Unchecked warming and renewed arms spending."
    ],
    [
     2017,
     2.5,
     "Loose talk about using nuclear weapons."
    ],
    [
     2018,
     2,
     "Matches 1953, the old record."
    ],
    [
     2020,
     1.67,
     "100 seconds. The clock moves to seconds for the first time."
    ],
    [
     2023,
     1.5,
     "90 seconds, after Russia invades Ukraine."
    ],
    [
     2025,
     1.48,
     "89 seconds."
    ],
    [
     2026,
     1.42,
     "85 seconds. The closest ever."
    ]
   ],
   "note": "Bulletin of the Atomic Scientists: all 28 settings since the clock began in 1947. Up is safer."
  },
  "checkpoints": [
   [
    "1947",
    "The clock first appears, set at 7 minutes."
   ],
   [
    "1953",
    "Hydrogen bomb tests push it to 2 minutes."
   ],
   [
    "1963",
    "Partial Test Ban Treaty: back to 12 minutes."
   ],
   [
    "1991",
    "Cold War ends and arms cuts are signed: 17 minutes, the safest ever."
   ],
   [
    "2007",
    "Climate change is counted for the first time."
   ],
   [
    "2020",
    "The clock moves to seconds: 100 to midnight."
   ],
   [
    "2023",
    "90 seconds."
   ],
   [
    "2026",
    "85 seconds, the closest it has ever been."
   ]
  ],
  "leadersTitle": "Key players",
  "leaders": [
   [
    "Bulletin of the Atomic Scientists",
    "Has set the clock since 1947."
   ],
   [
    "United States and Russia",
    "Hold about 86% of the world's nuclear warheads."
   ],
   [
    "Nine countries",
    "Have nuclear weapons."
   ]
  ],
  "people": [
   [
    "Albert Einstein",
    "Helped found the Bulletin.",
    "t:E=mc²"
   ],
   [
    "J. Robert Oppenheimer",
    "Its first board chair.",
    "atom"
   ],
   [
    "Martyl Langsdorf",
    "Drew the clock.",
    "clock"
   ]
  ],
  "sources": [
   "Bulletin of the Atomic Scientists, 2026 Doomsday Clock statement",
   "SIPRI Yearbook 2026, World Nuclear Forces",
   "Bulletin of the Atomic Scientists, Doomsday Clock timeline",
   "Arms Control Association, New START"
  ],
  "chart2": {
   "title": "Nuclear warheads, January 2026",
   "type": "bars",
   "items": [
    [
     "Russia",
     5420,
     "The largest arsenal."
    ],
    [
     "United States",
     5042,
     "Together with Russia, about 86% of all warheads."
    ],
    [
     "China",
     620,
     "The fastest growing."
    ],
    [
     "India",
     190,
     ""
    ],
    [
     "Pakistan",
     170,
     ""
    ]
   ]
  },
  "t1": "Has no use for doomsday weapons.",
  "opp": [
   "A new US-Russia arms control deal",
   "Pledges never to strike first",
   "Keeping humans in charge of launch decisions"
  ],
  "oppTitle": "How to beat it",
  "vars": [
   [
    "t",
    "Seconds to midnight now: 85"
   ],
   [
    "t<sub>max</sub>",
    "The safest setting ever: 17 minutes, or 1,020 seconds, in 1991"
   ]
  ],
  "calc": "1 &minus; 85 &divide; 1,020 = 92%"
 },
 "heat": {
  "formula": "<var>H</var> = <span class=\"fr\"><span>&Delta;<var>T</var></span><span>2&deg;C</span></span>",
  "steps": [],
  "explain": "The World Meteorological Organization blends eight temperature datasets into one figure. 2024 is the hottest year on record at about 1.55&deg;C. The Paris Agreement aims to hold warming well below 2&deg;C and to pursue 1.5&deg;C.",
  "factorsTitle": "What drives it",
  "factors": [
   "CO2 in the air: 423.9 ppm in 2024, the highest in 2 million years",
   "Fossil fuels still supply about 86% of the world's energy",
   "The sea soaks up about 90% of the extra heat",
   "El Niño and La Niña push single years up or down, which is why 2025 sits below 2024"
  ],
  "trend": {
   "title": "Warming since pre-industrial, °C",
   "unit": "°C",
   "pts": [
    [
     1950,
     0.3,
     "Barely above the 1800s."
    ],
    [
     1980,
     0.5,
     "The modern warming trend takes off."
    ],
    [
     2000,
     0.7,
     "The hottest decade on record, at the time."
    ],
    [
     2015,
     1.1,
     "The Paris Agreement is signed."
    ],
    [
     2020,
     1.3,
     "Ties for the hottest year so far."
    ],
    [
     2024,
     1.55,
     "The hottest year on record."
    ],
    [
     2025,
     1.44,
     "Cooler than 2024, still one of the three hottest."
    ]
   ],
   "note": "Points before 2024 are rounded and approximate. 2024 and 2025 are WMO figures.",
   "fc": [
    [
     2100,
     2.8,
     "UN estimate if current policies continue."
    ]
   ]
  },
  "checkpoints": [
   [
    "1896",
    "Svante Arrhenius calculates that CO2 from coal will warm the planet."
   ],
   [
    "1958",
    "Charles Keeling starts measuring CO2 at Mauna Loa."
   ],
   [
    "1988",
    "The Intergovernmental Panel on Climate Change is set up."
   ],
   [
    "1997",
    "Kyoto Protocol, the first treaty with emission targets."
   ],
   [
    "2015",
    "Paris Agreement: nearly every country signs up to the 2°C line."
   ],
   [
    "2024",
    "Hottest year on record, about 1.55°C."
   ],
   [
    "2025",
    "1.44°C. The last three years are the three hottest measured."
   ]
  ],
  "leadersTitle": "Key players",
  "leaders": [
   [
    "China",
    "Biggest emitter, and biggest builder of solar and wind."
   ],
   [
    "United States",
    "Second biggest emitter today, biggest over history."
   ],
   [
    "IPCC",
    "The UN panel that sums up the science."
   ]
  ],
  "people": [
   [
    "Svante Arrhenius",
    "First warming estimate, 1896.",
    "thermo"
   ],
   [
    "Charles Keeling",
    "The CO2 curve.",
    "graph"
   ],
   [
    "James Hansen",
    "Told the US Senate in 1988.",
    "sun"
   ]
  ],
  "sources": [
   "World Meteorological Organization, global temperature confirmation, January 2026",
   "WMO, State of the Global Climate 2025",
   "WMO, Greenhouse Gas Bulletin",
   "Energy Institute, Statistical Review of World Energy 2026",
   "UN Environment Programme, Emissions Gap Report 2026"
  ],
  "chart2": {
   "title": "Recent years against the Paris lines, °C",
   "type": "zone",
   "unit": "°C",
   "max": 3,
   "lines": [
    [
     1.5,
     "1.5°C goal"
    ],
    [
     2,
     "2°C limit"
    ]
   ],
   "items": [
    [
     "2023",
     1.45,
     "Just under the Paris goal."
    ],
    [
     "2024",
     1.55,
     "The hottest year on record, and the first above 1.5°C."
    ],
    [
     "2025",
     1.44,
     "Cooler than 2024 as El Niño faded."
    ],
    [
     "2100 forecast",
     2.8,
     "On current policies. Well past the outer limit."
    ]
   ]
  },
  "track": "On track for about 2.8°C by 2100 under current policies, or 2.6°C if every national pledge is met.",
  "t1": "Sets its planet's climate on purpose.",
  "opp": [
   "Clean power replacing the 86% that comes from fossil fuels",
   "Electrifying transport, heating and industry",
   "Pulling carbon back out of the air"
  ],
  "oppTitle": "How to beat it",
  "vars": [
   [
    "&Delta;T",
    "Warming since 1850 to 1900: 1.44&deg;C in 2025"
   ],
   [
    "2&deg;C",
    "The outer line of the Paris Agreement"
   ]
  ],
  "calc": "1.44 &divide; 2 = 72%"
 },
 "ai": {
  "formula": "<var>A</var> = <span class=\"fr\"><span><var>t<sub>now</sub></var> &minus; <var>t<sub>0</sub></var></span><span><var>t<sub>AI</sub></var> &minus; <var>t<sub>0</sub></var></span></span>",
  "steps": [],
  "explain": "This boss is scored on when, not if. The bar shows how far we are along the road from the birth of AI research to the average forecast for human-level AI. How dangerous that arrival will be is a separate question: Toby Ord puts the chance of catastrophe at 1 in 10, and plenty of researchers think that is too high or too low.",
  "factorsTitle": "What drives it",
  "factors": [
   "Timing: forecasts keep moving closer. Researchers' middle estimate fell 13 years between their 2022 and 2023 surveys",
   "Capability: AI systems keep getting more capable, often faster than experts predicted",
   "Alignment: there is no proven way yet to make a powerful system reliably want what we want",
   "Control: something smarter than us could be hard to correct or switch off",
   "Racing: companies and countries compete, which rewards speed over caution",
   "The other view: some leading researchers say human-level AI is not close and today's methods will not get there"
  ],
  "trend": {
   "title": "Parameters in a landmark AI model",
   "log": true,
   "pts": [
    [
     2012,
     60000000,
     "AlexNet wins an image contest and starts the deep learning boom."
    ],
    [
     2018,
     340000000,
     "BERT reads text both ways at once."
    ],
    [
     2019,
     1500000000,
     "GPT-2 writes passable paragraphs."
    ],
    [
     2020,
     175000000000,
     "GPT-3: more than 100x bigger in one year."
    ]
   ],
   "note": "AlexNet, BERT, GPT-2 and GPT-3. Log scale. Most later model sizes are unpublished."
  },
  "checkpoints": [
   [
    "1950",
    "Alan Turing asks whether machines can think."
   ],
   [
    "1956",
    "The Dartmouth workshop gives artificial intelligence its name."
   ],
   [
    "1965",
    "I. J. Good describes an intelligence explosion."
   ],
   [
    "1993",
    "Vernor Vinge's essay on the coming technological singularity."
   ],
   [
    "2014",
    "Nick Bostrom publishes Superintelligence."
   ],
   [
    "2020",
    "Toby Ord rates unaligned AI the largest existential risk."
   ],
   [
    "2023",
    "Hundreds of AI researchers sign a statement calling AI risk a global priority."
   ],
   [
    "2023",
    "Governments sign the Bletchley Declaration on AI safety."
   ]
  ],
  "leadersTitle": "Key players",
  "leaders": [
   [
    "Frontier labs",
    "A handful of companies train the largest models."
   ],
   [
    "Governments",
    "28 countries and the EU signed the Bletchley Declaration."
   ],
   [
    "Researchers",
    "Split on how big the risk is."
   ]
  ],
  "people": [
   [
    "Alan Turing",
    "Asked if machines can think.",
    "chip"
   ],
   [
    "John McCarthy",
    "Coined the term artificial intelligence.",
    "t:AI"
   ],
   [
    "Geoffrey Hinton",
    "Deep learning pioneer who now warns about it.",
    "net"
   ]
  ],
  "sources": [
   "Grace and others, Thousands of AI Authors on the Future of AI, 2024",
   "Metaculus community forecasts, 2025 to 2026",
   "Forecast aggregate of Metaculus, Manifold and Kalshi, May 2026",
   "Ord, The Precipice, 2020",
   "80,000 Hours, Shrinking AGI timelines, 2025",
   "Kurzweil, The Singularity Is Nearer, 2024",
   "Jones and Bergen, Turing test study, 2025"
  ],
  "chart2": {
   "title": "AI checkpoints and when they are forecast",
   "type": "bars",
   "log": true,
   "items": [
    [
     "Passes a Turing test",
     1,
     "Done: in a 2025 lab study, judges took an AI for the human more often than the real human.",
     "2025, done"
    ],
    [
     "Early general AI",
     1.6,
     "Forecasters' date for a first, weaker version.",
     "2027"
    ],
    [
     "Human-level AI",
     3,
     "Ray Kurzweil's long-standing date.",
     "2029"
    ],
    [
     "General AI",
     5,
     "Forecasting sites' middle estimate.",
     "2031"
    ],
    [
     "The singularity",
     19,
     "Kurzweil's date for AI far beyond all human minds combined.",
     "2045"
    ],
    [
     "Beats us at every task",
     21,
     "AI researchers' middle estimate in their 2023 survey.",
     "2047"
    ],
    [
     "Every job automatable",
     90,
     "The same survey, for all human work.",
     "2116"
    ]
   ]
  },
  "track": "On the average forecast, arrival is about nine years away.",
  "t1": "Has built minds smarter than itself and stayed on good terms with them.",
  "opp": [
   "Solving alignment before the most capable systems arrive",
   "Shared safety testing and standards",
   "Pointing AI at curing disease and speeding up science"
  ],
  "oppTitle": "How to beat it",
  "vars": [
   [
    "t<sub>0</sub>",
    "1956: the field begins at the Dartmouth workshop"
   ],
   [
    "t<sub>AI</sub>",
    "2035: average of three forecasts for AI that matches us. Forecasters' early version 2027, forecasting sites 2031, AI researchers 2047"
   ]
  ],
  "calc": "(2026 &minus; 1956) &divide; (2035 &minus; 1956) = 70 &divide; 79 = 89%"
 },
 "rock": {
  "formula": "<var>p</var> = <span class=\"fr\"><span>100 yrs</span><span><var>T</var></span></span>",
  "steps": [
   "A 1 km planet-killer: about once every 500,000 to 700,000 years",
   "Extinction from an asteroid or comet this century: about 1 in 1,000,000 (Toby Ord)"
  ],
  "explain": "The bar is the real chance of a city-destroying impact this century. It is low, and no known asteroid that size is on course to hit Earth in the next 100 years. Estimates of how often they strike vary from about 1,000 to 30,000 years depending on the study.",
  "factorsTitle": "What drives it",
  "factors": [
   "Odds: about 1 in 200 per century for a city-killer, far lower for anything bigger",
   "Search: about 45% of city-killers have been found, and more than 90% of the 1 km ones",
   "Blind spot: rocks coming from the Sun's direction hide in the glare",
   "Defence: one successful deflection test so far, DART in 2022",
   "Next: the NEO Surveyor space telescope is built to find 90% of them"
  ],
  "trend": {
   "title": "City-killer asteroids found",
   "pts": [
    [
     2017,
     7800,
     "About a third of the estimated total."
    ],
    [
     2023,
     10500,
     "Roughly 500 more found each year."
    ],
    [
     2025,
     11343,
     "About 45% found. Around 14,000 to go."
    ]
   ],
   "note": "NASA counts of near-Earth asteroids 140 m and larger. The 2017 and 2023 points are approximate.",
   "fc": [
    [
     2048,
     22800,
     "90% found, at today's pace of about 500 a year."
    ]
   ]
  },
  "checkpoints": [
   [
    "1908",
    "Tunguska: a blast over Siberia flattens 2,000 square km of forest."
   ],
   [
    "1980",
    "Luis and Walter Alvarez link an asteroid impact to the end of the dinosaurs."
   ],
   [
    "1994",
    "Comet Shoemaker-Levy 9 hits Jupiter while the world watches."
   ],
   [
    "1998",
    "NASA is told to find 90% of near-Earth asteroids over 1 km."
   ],
   [
    "2005",
    "The target widens to 90% of those over 140 m."
   ],
   [
    "2013",
    "A 20 m rock explodes over Chelyabinsk, Russia."
   ],
   [
    "2022",
    "NASA's DART spacecraft knocks an asteroid onto a new orbit."
   ],
   [
    "2025",
    "Asteroid 2024 YR4 briefly has record odds of hitting in 2032, then is ruled out."
   ]
  ],
  "leadersTitle": "Key players",
  "leaders": [
   [
    "NASA Planetary Defense",
    "Runs the search and flew DART."
   ],
   [
    "Vera C. Rubin Observatory",
    "New survey telescope finding asteroids by the thousand."
   ],
   [
    "NEO Surveyor",
    "Space telescope built to find the dark ones. Not launched yet."
   ]
  ],
  "people": [
   [
    "Eugene Shoemaker",
    "Proved craters come from impacts.",
    "comet"
   ],
   [
    "Luis Alvarez",
    "Tied an impact to the dinosaurs.",
    "dino"
   ]
  ],
  "sources": [
   "NASA Planetary Defense Coordination Office, near-Earth asteroid count, December 2025",
   "NASA JPL Center for Near Earth Object Studies",
   "NASA, DART mission results, 2022",
   "Ord, The Precipice, 2020",
   "The Planetary Society, Will an asteroid hit Earth?"
  ],
  "chart2": {
   "title": "City-killer asteroids, 140 m and larger",
   "type": "pie",
   "items": [
    [
     "Not yet found",
     14000,
     "NASA's estimate of what is still out there.",
     null,
     4
    ],
    [
     "Found and tracked",
     11343,
     "",
     null,
     2
    ]
   ]
  },
  "track": "On track to have found 90% of city-killers around 2048 at today's pace. The NEO Surveyor telescope is built to get there much sooner.",
  "t1": "Nudges any incoming rock away decades in advance.",
  "opp": [
   "Finding the 14,000 city-killers still missing",
   "Launching the NEO Surveyor telescope",
   "More deflection tests like DART"
  ],
  "oppTitle": "How to beat it",
  "vars": [
   [
    "p",
    "Chance of a city-killer impact this century"
   ],
   [
    "T",
    "Years between city-killers, 140 m or larger: about 20,000"
   ]
  ],
  "calc": "100 &divide; 20,000 = 0.5%, or 1 in 200. Shown as the smallest sliver"
 }
};
