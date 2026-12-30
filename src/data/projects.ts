export const designer = "MohammadAli Maharlouei";
export const role = "Architectural & Product Designer";
export const pad = (n: number) => String(n).padStart(2, "0");
export type Work = {
  slug: string;
  title: string;
  page: number;
  type: string;
  year?: number;
  place?: string;
  award?: string;
  tone: string;
  intro: string;
  detail: string;
  images: string[];
  steps?: number[];
  light?: string;
};
export const projects: Work[] = [
  {
    slug: "escapewithin",
    title: "ESCAPEWITHIN",
    type: "Adaptive reuse",
    page: 3,
    year: 2025,
    place: "Shiraz, Iran",
    award: "Golden Trezzini · Bronze Certificate",
    tone: "#efe6dc",
    intro:
      "In a traditional Shirazi house, deep arches filter daylight into bands of colour. Each shift in light marks a threshold between rooms.",
    detail:
      "A shared studio and private residential areas give work and domestic life separate rhythms. Exposed brick and vaulted ceilings remain visible beside walnut, glass and restrained furniture. Concealed lighting follows the vaults after dark.",
    images: [
      "Colour-filtered arches in the bedroom",
      "Brick vault and seating area",
      "Shared studio and dining space",
      "Daylight on the interior stair",
      "Arched gallery around the courtyard",
    ],
  },
  {
    slug: "spectral-pulse",
    title: "The Spectral Pulse",
    type: "Daylight research",
    year: 2026,
    page: 5,
    tone: "#e2eaef",
    light: "Spectral balance",
    intro:
      "Re-engineering Shiraz’s Orosi for biological well-being in urban retrofits. Can a window adapt the colour of daylight to the needs of residents across seasons?",
    detail:
      "The study starts with a traditional lattice model in Rhino, Grasshopper and Honeybee. A second iteration tests fixed dichroic coatings with Ladybug. The proposed Neo-Orosi pairs sensors with electrochromic and dichroic layers to vary transmission. The final study uses Honeybee Energy and ALFA.",
    images: [
      "Daylight dispersed across a residential interior",
      "Filtered spectrum study",
      "Energy and comfort curves",
      "Traditional Orosi glazing",
      "Daylight performance across retrofit scenarios",
      "Computational envelope model",
    ],
    steps: [3, 1, 5],
  },
  {
    slug: "mazanis-house",
    title: "Mazani’s House",
    type: "Residential architecture",
    place: "Northern Iran",
    page: 7,
    tone: "#e3e1d3",
    intro:
      "A steep thatched roof gives this raised house a familiar outline in the fields of northern Iran. Below it, the plan leaves room for family routines to change.",
    detail:
      "Timber framing supports the roof above an open living level. The section follows the slope, lifting the dwelling away from ground moisture. Sleeping spaces face north-east for gentler morning light.",
    images: [
      "Thatched house above agricultural fields",
      "Exploded axonometric from roof to foundation",
      "Roof sections A and B",
      "Long section through the sloping site",
      "Structure and floor plans",
      "House and terraced fields",
    ],
    steps: [1, 2, 3, 4],
  },
  {
    slug: "elementary-school",
    title: "Elementary School",
    type: "Education",
    page: 9,
    tone: "#dfe5dc",
    intro:
      "How much freedom can a school offer within a closed site? The design uses changes in level to give children several ways to move between classrooms and the landscape.",
    detail:
      "The classroom blocks rotate away from one another. The gaps form buffers between entrances, giving each class a quieter threshold. Curved openings frame trees and connect the circulation route to outdoor play.",
    images: [
      "Children beneath a concrete arch",
      "School grounds seen from above",
      "Topographic site study",
      "Linear classroom arrangement",
      "Staggered classroom blocks",
      "Rotated rooms and buffer spaces",
      "Passage beneath the courtyard arch",
    ],
    steps: [2, 3, 4, 5],
  },
  {
    slug: "farmhouse",
    title: "Farmhouse",
    type: "Residential architecture",
    year: 2024,
    place: "Shiraz, Iran",
    page: 11,
    tone: "#e6d9cd",
    intro:
      "Three bedrooms and a shared courtyard form a weekend retreat on the outskirts of Shiraz. From the living spaces, the courtyard draws the eye out to the surrounding greenery.",
    detail:
      "Living, dining and kitchen spaces meet around the centre. Each bedroom opens to a private patio. Exposed concrete and brick carry the colours of the ground through the building.",
    images: [
      "Brick volumes framing the garden",
      "Roof axonometric",
      "Courtyard layout",
      "Ground floor on site",
      "Construction details",
      "Entrance elevation",
      "Garden passages",
      "Elevation studies",
      "Upper plan",
      "Dimensioned plan",
    ],
  },
  {
    slug: "architecture-faculty",
    title: "Architecture Faculty",
    type: "Higher education",
    place: "Shiraz, Iran",
    page: 13,
    tone: "#e2dfdc",
    intro:
      "Architecture as a framework for social interaction. At the heart of the faculty, a courtyard becomes a meeting place for students moving between disciplines.",
    detail:
      "Studios, exhibition spaces and circulation overlap around a shaded centre. Controlled daylight and semi-open corridors temper the warm, dry climate while keeping work visible across departments.",
    images: [
      "University of Art & Architecture collage",
      "Building footprint",
      "First spatial subdivision",
      "Courtyard circulation",
      "Connected teaching wings",
      "Facade line study",
      "Elevation against a red sun",
    ],
    steps: [1, 2, 3, 4],
  },
  {
    slug: "roundpong",
    title: "RoundPong",
    type: "Gaming furniture",
    year: 2025,
    page: 16,
    award: "IDA 19th Annual Design Awards · Bronze Winner (Toys & Gaming)",
    tone: "#1f2429",
    intro:
      "Remove the corners of a ping-pong table and the head of the table disappears too. A circular edge lets players move around one another and invent new patterns of play.",
    detail:
      "The divided top and interlocking base pack flat. Each part uses post-consumer recycled plastic and can be replaced without adhesives or complex hardware. Joint tolerances were refined in Rhinoceros to keep the surface level.",
    images: [
      "Circular playing surface and split base",
      "Circular play design sheet",
      "From rectangle to circle",
      "Recycled plastic and joint tolerances",
      "Interlocking top and base",
    ],
    steps: [2, 3, 4],
  },
  {
    slug: "mince",
    title: "MINCE",
    type: "Dining chair",
    year: 2025,
    page: 18,
    award: "Seat Prize · Nominee",
    tone: "#fafaf8",
    intro:
      "How little structure does a chair need to support a seated body? A continuous line of tubular steel traces the back and carries the seat.",
    detail:
      "The thin frame keeps the chair visually open. Rounded plywood elements and upholstery soften the points where the body meets the structure. The sketches follow each joint from an observation of posture to the finished chair.",
    images: [
      "Chair and slender shadows",
      "Complete chair development sheet",
      "Posture and dining habits",
      "Frame and load path",
      "Material and curvature",
      "Joints and prototypes",
      "Final chair sketch",
    ],
    steps: [2, 3, 4, 5, 6],
  },
  {
    slug: "blvnc",
    title: "blvnc",
    type: "Table lamp",
    year: 2025,
    page: 20,
    award: "IDA 19th Annual Design Awards · Honorable Mention",
    tone: "#e4e3df",
    light: "Diffused light",
    intro:
      "A frosted glass disc rises from a brushed aluminium block. The weight of the base makes the thin circle of light appear almost suspended.",
    detail:
      "A recessed warm LED sends light up into the glass. CNC milling gives the mount a precise fit and conceals the switch and cord connection. The 200 mm disc sits on a 110 mm base for a total height of 250 mm.",
    images: [
      "Glass disc and orange power cord",
      "Aluminium, glass and electrical components",
      "Diffused light beside the window",
      "Rear connection",
      "Light at the desk edge",
    ],
  },
  {
    slug: "candle",
    title: "Candle",
    type: "Floor lamp",
    year: 2024,
    page: 22,
    award: "IDA 18th Annual Design Awards · Honorable Mention",
    tone: "#221e1a",
    light: "Ambient illumination",
    intro:
      "A slender vertical opening enlarges the gesture of a candle flame. Light falls close to the floor, bringing a quiet pool of warmth to the edge of a room.",
    detail:
      "A matte steel body frames an integrated acrylic diffuser. The base counterbalances the height of the lamp, keeping its footprint small. The position of the LED strip was refined to distribute light along the shaft.",
    images: [
      "Vertical beam on a dark wall",
      "Warm light beside a curtain",
      "Body and diffuser",
      "Illumination on a patterned rug",
      "Lamp in a dining space",
    ],
  },
  {
    slug: "kloon",
    title: "Kloon",
    type: "Door handle",
    year: 2024,
    page: 24,
    award: "National Competition (Dastgireh Iran) · Honorable Mention",
    tone: "#d6d4d0",
    intro:
      "The traditional Iranian Kloon lock survives here in the outline of a lever. The square base eases into a cylindrical grip where the thumb comes to rest.",
    detail:
      "The taper and weight distribution were refined in Rhinoceros for a balanced return. The design calls for precision casting and CNC finishing in brass or brushed stainless steel, with a mechanism suited to standard European and Middle Eastern mortise locks.",
    images: [
      "Curved lever on a dark door",
      "Lever and mortise detail",
      "Evolution of the Kloon lock",
      "Traditional lock components",
      "Abstracted latch geometry",
      "Contemporary grip",
    ],
    steps: [3, 4, 5],
  },
];
export function asset(p: Work, i = 0) {
  if (!i) return p.page + "-0";
  if (p.page === 9) return i < 3 ? "9-" + i : "10-" + [1, 2, 3, 0][i - 3];
  const first = p.page === 7 ? 2 : p.page === 11 ? 3 : 1;
  return i < first ? p.page + "-" + i : p.page + 1 + "-" + (i - first);
}
export const category = (p: Work) => (p.page < 15 ? "Architecture" : "Objects");
