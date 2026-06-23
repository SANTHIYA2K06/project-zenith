// Zenith space chatbot edge function.
// Answers user questions about space (planets, stars, satellites, solar system, astronomy)
// using a built-in knowledge base. No external API key required.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

type Fact = {
  keywords: string[];
  answer: string;
};

const FACTS: Fact[] = [
  {
    keywords: ["sun", "solar", "star at the center"],
    answer:
      "The Sun is the star at the center of our Solar System. It is a nearly perfect ball of hot plasma, about 1.39 million km across — roughly 109 times the diameter of Earth. The Sun accounts for about 99.86% of the Solar System's mass and powers nearly all life on Earth through sunlight. Its surface temperature is about 5,500°C, while its core reaches about 15 million °C through nuclear fusion of hydrogen into helium.",
  },
  {
    keywords: ["mercury", "smallest planet", "closest planet to sun"],
    answer:
      "Mercury is the smallest planet in the Solar System and the closest to the Sun. It has no atmosphere to retain heat, so temperatures swing from about 430°C during the day to -180°C at night. A year on Mercury lasts only 88 Earth days, while one day-night cycle takes about 176 Earth days. Its surface is heavily cratered, resembling our Moon.",
  },
  {
    keywords: ["venus", "hottest planet", "brightest planet"],
    answer:
      "Venus is the hottest planet in the Solar System, with surface temperatures around 465°C — hotter than Mercury despite being farther from the Sun. This extreme heat comes from a runaway greenhouse effect caused by its thick atmosphere of carbon dioxide. Venus is also the brightest planet in our night sky, often called the Morning Star or Evening Star.",
  },
  {
    keywords: ["earth", "our planet", "third planet", "blue planet"],
    answer:
      "Earth is the third planet from the Sun and the only known world to harbor life. About 71% of its surface is covered by water. Its atmosphere is composed mainly of nitrogen (78%) and oxygen (21%). Earth has one natural satellite, the Moon, which stabilizes its axial tilt and drives the ocean tides.",
  },
  {
    keywords: ["moon", "earth's moon", "natural satellite of earth"],
    answer:
      "The Moon is Earth's only natural satellite and the fifth largest moon in the Solar System. It is about 384,400 km away on average and is in synchronous rotation, meaning it always shows the same face to Earth. The Moon's gravitational pull is the primary driver of Earth's ocean tides. Its phases repeat roughly every 29.5 days.",
  },
  {
    keywords: ["mars", "red planet"],
    answer:
      "Mars, the Red Planet, gets its color from iron oxide (rust) on its surface. It is a cold desert world with an atmosphere made mostly of carbon dioxide. Mars has the largest volcano in the Solar System, Olympus Mons, and a canyon system, Valles Marineris, that dwarfs the Grand Canyon. It is currently the most explored target for human colonization.",
  },
  {
    keywords: ["jupiter", "largest planet", "gas giant", "great red spot"],
    answer:
      "Jupiter is the largest planet in the Solar System — about 11 times the diameter of Earth and more than twice as massive as all other planets combined. It is a gas giant composed mostly of hydrogen and helium. Its famous Great Red Spot is a storm larger than Earth that has raged for at least 350 years. Jupiter has at least 95 known moons, including the four large Galilean moons: Io, Europa, Ganymede, and Callisto.",
  },
  {
    keywords: ["saturn", "rings", "second largest planet"],
    answer:
      "Saturn is famous for its spectacular ring system, made mostly of ice and rock particles ranging in size from grains to house-sized chunks. It is the second-largest planet, a gas giant like Jupiter, and has at least 146 known moons. Its largest moon, Titan, is larger than the planet Mercury and has a thick nitrogen atmosphere and lakes of liquid methane.",
  },
  {
    keywords: ["uranus", "ice giant", "tilted planet"],
    answer:
      "Uranus is an ice giant and the seventh planet from the Sun. Its most unusual feature is that it rotates on its side — its axial tilt is about 98°, likely caused by a massive ancient collision. Methane in its atmosphere gives Uranus a pale blue-green color. It has 13 known rings and 28 known moons.",
  },
  {
    keywords: ["neptune", "farthest planet", "windiest planet"],
    answer:
      "Neptune is the eighth and farthest known planet from the Sun. It is a deep blue ice giant with the fastest winds in the Solar System, reaching speeds of about 2,100 km/h. Neptune has 16 known moons; the largest, Triton, orbits backwards and is likely a captured Kuiper Belt object. One Neptune year equals about 165 Earth years.",
  },
  {
    keywords: ["pluto", "dwarf planet"],
    answer:
      "Pluto is a dwarf planet in the Kuiper Belt beyond Neptune. It was reclassified from the ninth planet to a dwarf planet in 2006 because it has not cleared its orbital neighborhood. NASA's New Horizons spacecraft flew by Pluto in 2015, revealing a stunningly complex world with a heart-shaped nitrogen-ice plain called Tombaugh Regio and mountains made of water ice.",
  },
  {
    keywords: ["star", "what is a star", "how do stars form"],
    answer:
      "A star is a luminous sphere of plasma held together by its own gravity, powered by nuclear fusion in its core — typically converting hydrogen into helium. Stars form from collapsing clouds of gas and dust called nebulae. The Sun is an average-sized, middle-aged star. The nearest star to Earth (after the Sun) is Proxima Centauri, about 4.24 light-years away.",
  },
  {
    keywords: ["sirius", "brightest star", "dog star"],
    answer:
      "Sirius is the brightest star in the night sky, about 25 times more luminous than the Sun. It is actually a binary star system: Sirius A (the visible component) and Sirius B (a white dwarf companion). Sirius is commonly known as the Dog Star because it lies in the constellation Canis Major. It is about 8.6 light-years from Earth.",
  },
  {
    keywords: ["polaris", "north star", "pole star"],
    answer:
      "Polaris, the North Star, lies very close to the north celestial pole, so it appears nearly stationary in the sky while all other stars appear to rotate around it. For observers in the Northern Hemisphere, Polaris's altitude above the horizon equals their latitude. It is a supergiant star about 430 light-years away and is actually a triple-star system.",
  },
  {
    keywords: ["constellation", "what is a constellation"],
    answer:
      "A constellation is a recognized pattern of stars in the sky. The International Astronomical Union officially recognizes 88 constellations covering the entire celestial sphere. Many ancient constellations, like Orion, the Big Dipper (part of Ursa Major), and the zodiac signs, are based on mythology and have been recognized for thousands of years.",
  },
  {
    keywords: ["orion", "hunter constellation", "orion's belt"],
    answer:
      "Orion is one of the most recognizable constellations, visible worldwide and often called The Hunter. Its Belt is formed by three bright stars in a row: Alnitak, Alnilam, and Mintaka. Below the Belt lies the Orion Nebula (M42) — a spectacular star-forming region visible to the naked eye. Betelgeuse, a red supergiant, marks Orion's shoulder.",
  },
  {
    keywords: ["milky way", "our galaxy", "galaxy"],
    answer:
      "The Milky Way is the barred spiral galaxy that contains our Solar System. It is estimated to contain 100–400 billion stars and spans about 100,000 light-years. The Solar System is located in the Orion Arm, about 26,000 light-years from the galactic center, which hosts a supermassive black hole called Sagittarius A*.",
  },
  {
    keywords: ["black hole", "what is a black hole"],
    answer:
      "A black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape once it crosses the event horizon. They form when massive stars collapse at the end of their lives. Each large galaxy typically has a supermassive black hole at its center; ours is Sagittarius A*, about 4 million times the mass of the Sun.",
  },
  {
    keywords: ["satellite", "artificial satellite", "what is a satellite"],
    answer:
      "A satellite is any object that orbits a larger body. Natural satellites, like the Moon, form naturally, while artificial satellites are human-made and launched into orbit. The first artificial satellite was Sputnik 1, launched by the Soviet Union in 1957. Today there are thousands of active satellites used for communications, weather, navigation (GPS), Earth observation, and science.",
  },
  {
    keywords: ["iss", "international space station"],
    answer:
      "The International Space Station (ISS) is a habitable space station in low Earth orbit at about 420 km altitude, moving at roughly 28,000 km/h — completing about 16 orbits of Earth per day. It has been continuously crewed since November 2000 and is a collaborative project of NASA, Roscosmos, ESA, JAXA, and CSA. Crews experience about 16 sunrises and sunsets per day.",
  },
  {
    keywords: ["iss visible", "see the iss", "spot the station"],
    answer:
      "You can see the ISS from the ground as a bright, fast-moving light crossing the sky — it is the brightest human-made object in orbit. The best time is shortly after sunset or before sunrise, when the sky is dark but the ISS is still lit by the Sun. It crosses the sky in about 3–6 minutes. Apps and websites like NASA's Spot The Station give exact pass times for your location.",
  },
  {
    keywords: ["orbits", "how do orbits work", "orbital mechanics"],
    answer:
      "An orbit is the path one object takes around another under gravity. It is essentially constant free-fall — the orbiting body moves sideways fast enough that it keeps missing the planet. Lower orbits require higher speeds: the ISS at 420 km travels around 7.7 km/s, while geostationary satellites at 35,786 km move about 3 km/s. Orbital period depends on altitude.",
  },
  {
    keywords: ["meteor", "meteorite", "shooting star", "meteor shower"],
    answer:
      "A meteor is the streak of light caused when a small piece of space rock (a meteoroid) burns up entering Earth's atmosphere. If any part survives and lands on the ground, it's called a meteorite. Meteor showers happen when Earth passes through debris left by comets — famous ones include the Perseids (August) and the Geminids (December).",
  },
  {
    keywords: ["comet", "what is a comet"],
    answer:
      "A comet is a small icy body that, when close to the Sun, warms and releases gas and dust, forming a glowing coma and often a long tail that always points away from the Sun. Comets come from the Kuiper Belt and the distant Oort Cloud. Famous periodic comets include Halley's Comet, which returns roughly every 76 years.",
  },
  {
    keywords: ["asteroid", "what is an asteroid"],
    answer:
      "Asteroids are rocky bodies, smaller than planets, mostly found in the asteroid belt between Mars and Jupiter. They are remnants from the Solar System's formation. The largest is Ceres, about 940 km across. Some asteroids pass close to Earth and are tracked as near-Earth objects (NEOs).",
  },
  {
    keywords: ["galaxy", "types of galaxies"],
    answer:
      "A galaxy is a vast collection of stars, gas, dust, and dark matter bound by gravity. Galaxies come in three main types: spiral (like the Milky Way), elliptical, and irregular. The nearest large galaxy to the Milky Way is the Andromeda Galaxy (M31), about 2.5 million light-years away, and the two are on a collision course set to merge in about 4.5 billion years.",
  },
  {
    keywords: ["big bang", "origin of the universe"],
    answer:
      "The Big Bang is the prevailing scientific theory for how the universe began — about 13.8 billion years ago, all space, time, and energy emerged from an extremely hot, dense state and has been expanding ever since. Evidence includes the cosmic microwave background radiation and the observed redshift of distant galaxies.",
  },
  {
    keywords: ["light year", "what is a light year"],
    answer:
      "A light-year is the distance light travels in one year — about 9.46 trillion kilometers (5.88 trillion miles). It is used to express astronomical distances. For example, the nearest star system, Alpha Centauri, is about 4.37 light-years away, so its light takes over four years to reach Earth.",
  },
];

const GREETINGS = [
  "hello", "hi", "hey", "greetings", "good morning", "good evening", "good afternoon", "howdy"
];

function generateReply(question: string): string {
  const q = question.toLowerCase();
  if (GREETINGS.some((g) => q.includes(g))) {
    return "Hello! I'm Zenith, your space assistant. Ask me anything about planets, stars, constellations, satellites, galaxies, or the universe. For example: \"Tell me about Jupiter\" or \"What is a black hole?\"";
  }
  if (q.includes("who are you") || q.includes("what can you do") || q.includes("help")) {
    return "I'm Zenith, an AI space assistant. I can answer questions about planets, stars, constellations, the Solar System, satellites, galaxies, black holes, and more. Try asking me about Mars, the ISS, black holes, or the Milky Way!";
  }
  if (q.includes("thank")) {
    return "You're welcome! Keep looking up.";
  }
  let best: { score: number; answer: string } | null = null;
  for (const fact of FACTS) {
    let score = 0;
    for (const kw of fact.keywords) {
      if (q.includes(kw)) score += kw.length;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: fact.answer };
    }
  }
  if (best) return best.answer;
  return "That's a great question! I focus on space topics — planets, stars, constellations, satellites, galaxies, and the universe. Try asking something like \"What is the largest planet?\", \"Tell me about Mars\", or \"How far is a light-year?\"";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }
  try {
    let message = "";
    if (req.method === "GET") {
      const url = new URL(req.url);
      message = url.searchParams.get("q") ?? "";
    } else {
      const body = await req.json();
      message = body?.message ?? body?.question ?? "";
    }
    if (!message || typeof message !== "string") {
      return new Response(JSON.stringify({ error: "Missing 'message' field" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    const reply = generateReply(message);
    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
