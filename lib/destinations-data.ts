export type Destination = {
  slug: string
  title: string
  era: string
  year: string
  heroImage: string
  galleryImages: string[]
  description: string
  historicalContext: string
  climate: string
  risks: string
  difficulty: 'Beginner' | 'Intermediate' | 'Expert'
  difficultyColor: string
  activities: string[]
  clothing: string[]
  warnings: string[]
  accentClass: string
  accentColor: string
  vibe: string
  duration: string
  price: string
}

export const destinations: Record<string, Destination> = {
  'paris-1889': {
    slug: 'paris-1889',
    title: 'Paris 1889',
    era: '19th Century · Belle Époque',
    year: '1889 AD',
    heroImage: '/images/paris-1889.png',
    galleryImages: [
      '/images/paris-gallery-1.png',
      '/images/paris-1889.png',
      '/images/temporal-device.png',
    ],
    description:
      "Step into the golden age of Paris — the Belle Époque. It is 1889, the year of the Universal Exposition, and the Eiffel Tower stands newly completed on the Champ de Mars. The boulevards hum with gas lamps, the salons overflow with Impressionist canvases, and café society buzzes with the ideas that will define the modern world.",
    historicalContext:
      "The Third French Republic is at its cultural zenith. Gustave Eiffel's iron tower — once derided by critics as an 'eyesore' — has become the symbol of a new industrial age. Impressionism is giving way to Post-Impressionism. Seurat, Toulouse-Lautrec, and a young Vincent van Gogh are all working in the city. The Moulin Rouge will open its doors in October of this very year.",
    climate:
      'Temperate and mild. Expect warm summers averaging 25°C (77°F) in July, light rain in the evenings. The Universal Exposition runs May–October, so timing is perfect.',
    risks:
      'Low. Primary risks are petty theft in crowded Exposition areas and minor language barriers. Our neural translator covers 19th-century French dialects. No armed conflict during this period.',
    difficulty: 'Beginner',
    difficultyColor: 'text-emerald-400',
    activities: [
      'Attend the opening ceremony of the Eiffel Tower with Engineer Gustave Eiffel',
      'Visit the Impressionist galleries at the Salon des Independants',
      'Dine at Le Grand Véfour, Paris\'s most celebrated restaurant of the era',
      'Ride the newly opened electric elevators to the top of the tower',
      'Attend a performance at the Opéra Garnier',
      'Walk through the Universal Exposition grounds and see inventions of the future',
    ],
    clothing: [
      'Men: Frock coat, waistcoat, and top hat for formal occasions; lounge suit for daytime',
      'Women: Bustle dress in silk or taffeta, with gloves and a decorated hat',
      'All: Period-accurate undergarments provided — comfort is paramount',
      'Footwear: Leather boots for both genders; we provide modern insoles',
    ],
    warnings: [
      'Do not discuss events after 1889 — temporal contamination protocol',
      'Avoid the Seine embankments after midnight — petty crime risk',
      'Dietary restrictions must be logged in advance — French cuisine is rich',
      'Photography with period cameras only — our team provides equipment',
    ],
    accentClass: 'text-amber-300',
    accentColor: 'oklch(0.78 0.18 72)',
    vibe: 'Romantic · Cultural · Elegant',
    duration: '3 / 7 / 14 days',
    price: 'From $45,000',
  },
  cretaceous: {
    slug: 'cretaceous',
    title: 'Cretaceous Period',
    era: 'Prehistoric · Late Cretaceous',
    year: '−65,000,000 BC',
    heroImage: '/images/cretaceous.png',
    galleryImages: [
      '/images/cretaceous-gallery-1.png',
      '/images/cretaceous.png',
      '/images/temporal-device.png',
    ],
    description:
      'Enter a world 65 million years before civilization. The Late Cretaceous is Earth at its most primordial — vast tropical jungles, active volcanoes, and a sky patrolled by Pterosaurs. Tyrannosaurus Rex rules a landscape no human was ever meant to witness. This is our most extreme expedition, reserved for travelers seeking the absolute edge of what time travel offers.',
    historicalContext:
      'The Cretaceous period lasted from 145 to 66 million years ago. Our displacement targets the final 5 million years — the era of maximum megafauna diversity. The North American interior sea divides the continent. Flowering plants are colonizing the landscape. The K-Pg extinction event that ends this world is approximately 500,000 years in the relative future — safely beyond our operational window.',
    climate:
      'Tropical and humid. Global temperatures are 4–10°C warmer than today. Expect dense canopy, high humidity (85%+), and frequent afternoon thunderstorms. CO₂ levels are 4x modern levels — all travelers receive atmospheric regulators.',
    risks:
      'Extreme. Apex predators include T. Rex, Spinosaurus, and Velociraptors (far larger than cinema portrays). All excursions are conducted within a Quantum Safety Perimeter with armed temporal rangers. No traveler has been harmed in 412 Cretaceous expeditions.',
    difficulty: 'Expert',
    difficultyColor: 'text-red-400',
    activities: [
      'Guided observation of a Tyrannosaurus Rex hunting corridor (from armored observation vehicle)',
      'Pterosaur flight watching from elevated platform above the canopy',
      'River expedition through delta habitats teeming with aquatic dinosaurs',
      'Volcanic ridge hike with geologist guide — witness active lava flows',
      'Botanical survey of the first flowering plant ecosystems on Earth',
      'Night observation of Cretaceous bioluminescence — unknown to modern science',
    ],
    clothing: [
      'Full-body temporal hazmat suit with climate regulation and atmospheric filtering',
      'Reinforced boots rated for jungle and volcanic terrain',
      'Helmet with integrated neural display showing species identification',
      'All clothing provided — personal items not permitted in this era',
    ],
    warnings: [
      'This destination requires Expert certification — a briefing of 8 hours minimum',
      'Quantum Safety Perimeter must never be breached — instant extraction protocol activates',
      'No direct contact with any fauna, flora, or geological features',
      'Atmospheric regulator must remain active at all times outside the sealed vehicle',
      'Psychological screening required — the scale and danger of this era can be overwhelming',
    ],
    accentClass: 'text-emerald-400',
    accentColor: 'oklch(0.65 0.18 145)',
    vibe: 'Wild · Prehistoric · Dangerous',
    duration: '3 / 7 days',
    price: 'From $120,000',
  },
  'florence-1504': {
    slug: 'florence-1504',
    title: 'Florence 1504',
    era: 'Italian Renaissance',
    year: '1504 AD',
    heroImage: '/images/florence-1504.png',
    galleryImages: [
      '/images/florence-gallery-1.png',
      '/images/florence-1504.png',
      '/images/temporal-device.png',
    ],
    description:
      "It is the apex of the Italian Renaissance. Michelangelo has just unveiled the David in the Piazza della Signoria. Leonardo da Vinci is deep in his studies of anatomy and flight. Niccolò Machiavelli is writing The Prince. Florence in 1504 is the most intellectually dense city in human history — a single square mile containing more creative genius than any other place, ever.",
    historicalContext:
      "The Republic of Florence is governed by Piero Soderini, with Machiavelli as his secretary. The Medici have been exiled (they will return in 1512). The city is at the height of its artistic output. Michelangelo's David was carved from 1501–1504 and unveiled on September 8, 1504. Leonardo is simultaneously working on the Mona Lisa and the Battle of Anghiari fresco for the Palazzo Vecchio.",
    climate:
      'Mediterranean. Warm and dry summers (25–30°C), mild winters. Spring and autumn are the most pleasant seasons. The Arno river brings cool evening breezes through the city. Recommended visit: April–October.',
    risks:
      'Low to Moderate. Florence is a civilized republic, not a warzone. Primary risks are disease (our travelers receive full immunization packs), the class system (our cover identities are provided as wealthy Flemish merchants), and navigating the complex social hierarchies of Renaissance patronage.',
    difficulty: 'Beginner',
    difficultyColor: 'text-emerald-400',
    activities: [
      "Private viewing of Michelangelo's David in the Piazza — before the crowds form at dawn",
      "Access to Leonardo da Vinci's workshop through a Medici-network introduction",
      "Attend a private banquet hosted by a Florentine patrician family",
      'Tour the Uffizi collection (then a working administrative building)',
      'Walk the Ponte Vecchio market at its historical peak',
      'Attend a live performance of Renaissance polyphony at the Santa Croce basilica',
    ],
    clothing: [
      "Men: Doublet and hose in rich fabrics — our wardrobe historians provide rank-appropriate attire",
      "Women: Camora gown with headdress — colors signal wealth and status, chosen by our team",
      "All travelers receive a personalized cover identity with genealogy and social standing",
      "Latin and Italian language modules installed via neural translator",
    ],
    warnings: [
      'Cover identity must be maintained at all times — Flemish merchant persona',
      "Do not discuss Copernican astronomy, printing press politics, or the Reformation",
      "Medical immunization pack is mandatory — Renaissance-era diseases are still active",
      "Women travelers receive additional briefing on navigating gender dynamics of the era",
    ],
    accentClass: 'text-orange-300',
    accentColor: 'oklch(0.70 0.18 40)',
    vibe: 'Artistic · Intellectual · Warm',
    duration: '3 / 7 / 14 days',
    price: 'From $55,000',
  },
}
