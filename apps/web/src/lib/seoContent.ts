export interface ItineraryGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  days: number;
  pace: string;
  bestMonths: string;
  summary: string;
  stops: string[];
  dayByDay: { day: string; title: string; detail: string }[];
  plannerHref: string;
}

export interface TravelGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
  directAnswer: string;
  sections: { heading: string; body: string }[];
  table?: { headers: string[]; rows: string[][] };
  sourceNote?: string;
  plannerHref: string;
}

export const PLANNER_FAQS = [
  {
    q: "Is the Lanka Trip Studio trip planner free to use?",
    a: "Yes. Building and customising your day-by-day Sri Lanka route in the smart trip planner is free. You only pay if you choose to book stays, transport, or a guided package through a partner or agency.",
  },
  {
    q: "How does the smart trip planner build my route?",
    a: "You enter your arrival and departure dates (3 to 31 days), travel pace, interests, and preferred stops. The planner orders destinations using real Sri Lankan road distances and practical daily driving times.",
  },
  {
    q: "Can I change the route after it is generated?",
    a: "Yes. You can add or remove destinations, adjust how many nights you spend in each place, and swap activities before saving your trip.",
  },
  {
    q: "Are hotel and activity prices live?",
    a: "Partner booking links open live availability and pricing on partner platforms such as Booking.com or Agoda, or connect you with a local agency for a confirmed quote.",
  },
  {
    q: "Who reviews my trip plan?",
    a: "The route is generated automatically from distance and pacing rules. If you request a route review or agency package, a human travel planner or verified Sri Lankan partner agency reviews it.",
  },
  {
    q: "How long does it take to build an itinerary?",
    a: "Most travellers complete the three short steps and see a full day-by-day Sri Lanka itinerary in under two minutes.",
  },
];

export const SAMPLE_ITINERARIES: ItineraryGuide[] = [
  {
    slug: "7-day-sri-lanka-itinerary",
    title: "7-Day Sri Lanka Itinerary: Culture, Hill Country & Coast",
    metaTitle: "7-Day Sri Lanka Itinerary | Classic Route | Lanka Trip Studio",
    metaDescription:
      "A realistic 7-day Sri Lanka itinerary covering Sigiriya, Kandy, Ella, and the south coast with practical driving times and a 1-click planner link.",
    days: 7,
    pace: "Moderate",
    bestMonths: "December to April (South & West) / Year-round Cultural Triangle",
    summary:
      "A balanced one-week loop for first-time visitors combining Sigiriya Rock Fortress, Kandy's Temple of the Tooth, the scenic hill-country train to Ella, and Galle Fort.",
    stops: ["Negombo", "Sigiriya", "Kandy", "Ella", "Galle"],
    dayByDay: [
      { day: "Day 1", title: "Arrival to Sigiriya", detail: "Transfer from Bandaranaike International Airport toward the Cultural Triangle (approx. 3.5–4 hours)." },
      { day: "Day 2", title: "Sigiriya & Dambulla", detail: "Early climb at Sigiriya Lion Rock followed by Dambulla Cave Temple." },
      { day: "Day 3", title: "Sigiriya to Kandy", detail: "Drive south to Kandy (approx. 2.5–3 hours) and visit the Temple of the Sacred Tooth Relic." },
      { day: "Day 4", title: "Hill Country to Ella", detail: "Travel through tea plantations to Ella and walk to Nine Arch Bridge." },
      { day: "Day 5", title: "Ella Highlights", detail: "Morning hike up Little Adam's Peak and relaxed afternoon in Ella town." },
      { day: "Day 6", title: "Ella to Galle", detail: "Drive south to the coast (approx. 3.5–4.5 hours) and explore Galle Fort at sunset." },
      { day: "Day 7", title: "Galle to Colombo Airport", detail: "Return north via the Southern Expressway (approx. 2 hours) for departure." },
    ],
    plannerHref: "/plan?days=7&pace=moderate",
  },
  {
    slug: "10-day-sri-lanka-itinerary",
    title: "10-Day Sri Lanka Itinerary: Heritage, Tea Hills, Safari & Beaches",
    metaTitle: "10-Day Sri Lanka Itinerary | Culture, Safari & Coast | Lanka Trip Studio",
    metaDescription:
      "A well-paced 10-day Sri Lanka route covering Sigiriya, Kandy, Nuwara Eliya, Ella, Yala or Udawalawe safari, and Mirissa or Galle.",
    days: 10,
    pace: "Balanced",
    bestMonths: "December to April (South Coast) / May to September (East Coast swap)",
    summary:
      "Ten days gives you breathing room to add tea country in Nuwara Eliya and a wildlife safari in Yala or Udawalawe before unwinding on the south coast.",
    stops: ["Colombo", "Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Yala", "Mirissa", "Galle"],
    dayByDay: [
      { day: "Days 1–2", title: "Cultural Triangle (Sigiriya)", detail: "Arrive, settle in, climb Sigiriya Rock Fortress, and explore ancient ruins or Minneriya elephants." },
      { day: "Days 3–4", title: "Kandy & Tea Country", detail: "Temple of the Tooth, Peradeniya Gardens, and scenic drive into Nuwara Eliya tea estates." },
      { day: "Days 5–6", title: "Scenic Train & Ella", detail: "Board the highland train to Ella; hike Little Adam's Peak and visit Nine Arch Bridge." },
      { day: "Day 7", title: "Wildlife Safari", detail: "Head south to Yala or Udawalawe National Park for a morning or afternoon jeep safari." },
      { day: "Days 8–9", title: "South Coast Beaches & Galle", detail: "Relax in Mirissa or Weligama, then walk the historic streets of Galle Fort." },
      { day: "Day 10", title: "Return to Colombo", detail: "Expressway transfer to Colombo or Bandaranaike Airport." },
    ],
    plannerHref: "/plan?days=10&pace=moderate",
  },
  {
    slug: "14-day-sri-lanka-itinerary",
    title: "14-Day Sri Lanka Itinerary: Full Island Explorer",
    metaTitle: "14-Day Sri Lanka Itinerary | 2-Week Route | Lanka Trip Studio",
    metaDescription:
      "A 2-week Sri Lanka itinerary with slower 2-night stays across Anuradhapura, Sigiriya, Kandy, Ella, Yala, and the southern beaches.",
    days: 14,
    pace: "Relaxed",
    bestMonths: "Year-round (adjust coast by monsoon season)",
    summary:
      "Two full weeks lets you travel at a calm pace with multi-night stays, adding ancient Anuradhapura or Polonnaruwa and unhurried beach time.",
    stops: ["Negombo", "Anuradhapura", "Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Yala", "Mirissa", "Galle"],
    dayByDay: [
      { day: "Days 1–4", title: "Ancient Kingdoms", detail: "Negombo arrival, Anuradhapura sacred city, Sigiriya Lion Rock, and Polonnaruwa." },
      { day: "Days 5–8", title: "Kandy & Central Highlands", detail: "Kandy cultural sights, Nuwara Eliya tea country, and two full nights in Ella." },
      { day: "Days 9–10", title: "Southern Wildlife", detail: "Udawalawe or Yala National Park safaris." },
      { day: "Days 11–13", title: "South Coast & Galle Fort", detail: "Three relaxed nights between Mirissa, Weligama, and Galle Fort." },
      { day: "Day 14", title: "Colombo & Departure", detail: "Coastal expressway to Colombo for final dining and departure." },
    ],
    plannerHref: "/plan?days=14&pace=relaxed",
  },
];

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    slug: "best-time-to-visit-sri-lanka",
    title: "Best Time to Visit Sri Lanka: Seasons & Monsoons by Coast",
    metaTitle: "Best Time to Visit Sri Lanka | Month-by-Month | Lanka Trip Studio",
    metaDescription:
      "Learn the best time to visit Sri Lanka by coast: December to March for the south and west, and May to September for the east coast.",
    updatedAt: "2026-12-28",
    directAnswer:
      "The best time to visit Sri Lanka depends on which coast you choose. December to April brings dry, sunny weather to the south coast, west coast, and hill country, while May to September is peak dry season on the east coast (Trincomalee and Arugam Bay).",
    table: {
      headers: ["Region", "Best dry months", "Highlights"],
      rows: [
        ["South & West Coast (Galle, Mirissa, Bentota)", "December – April", "Calm beaches, whale watching (Nov–Apr), surfing"],
        ["Hill Country (Kandy, Nuwara Eliya, Ella)", "January – May", "Clear hiking weather, tea estates, scenic train"],
        ["East Coast (Trincomalee, Pasikudah, Arugam Bay)", "May – September", "Sunny beaches, Arugam Bay surf, Minneriya elephants"],
      ],
    },
    sections: [
      {
        heading: "How the two monsoon seasons work",
        body: "Sri Lanka's Yala (southwest) monsoon runs roughly May to September, while the Maha (northeast) monsoon affects the east and north mainly from October to January. Because they hit opposite sides of the island, at least one coast is usually dry.",
      },
      {
        heading: "Shoulder months (April & October)",
        body: "Inter-monsoon months bring brief tropical showers alongside fewer crowds and lower accommodation rates.",
      },
    ],
    plannerHref: "/plan",
  },
  {
    slug: "how-many-days-in-sri-lanka",
    title: "How Many Days Do You Need in Sri Lanka?",
    metaTitle: "How Many Days in Sri Lanka? | Trip Length Guide | Lanka Trip Studio",
    metaDescription:
      "Plan the ideal Sri Lanka trip length: 7 days for highlights, 10 days for culture, tea hills and safari, or 14 days for a relaxed island loop.",
    updatedAt: "2026-12-28",
    directAnswer:
      "Most first-time travellers need 10 to 14 days in Sri Lanka to see the Cultural Triangle, hill country, a wildlife park, and the coast without rushing. Seven days works well if you focus on a tight loop of three or four stops.",
    table: {
      headers: ["Trip length", "Best for", "Recommended stops"],
      rows: [
        ["5–7 days", "Short highlight loop", "Sigiriya, Kandy, Ella or Galle"],
        ["10 days", "Balanced first visit", "Sigiriya, Kandy, Ella, Yala, Mirissa/Galle"],
        ["14 days", "Relaxed pace & deeper regions", "Anuradhapura, Sigiriya, Kandy, Nuwara Eliya, Ella, Yala, South Coast"],
      ],
    },
    sections: [
      {
        heading: "Why driving times matter",
        body: "Distances in Sri Lanka look short on a map, but mountain roads and town traffic mean 120 km can take 3 to 4 hours. Staying two nights per stop keeps your trip calm.",
      },
    ],
    plannerHref: "/plan",
  },
  {
    slug: "getting-around-sri-lanka",
    title: "Getting Around Sri Lanka: Drivers, Trains, Tuk-Tuks & Driving Times",
    metaTitle: "Getting Around Sri Lanka | Transport Guide | Lanka Trip Studio",
    metaDescription:
      "Compare private drivers, scenic hill-country trains, tuk-tuks, and expressway transfers in Sri Lanka with realistic road travel times.",
    updatedAt: "2026-12-28",
    directAnswer:
      "The most comfortable way to travel between Sri Lanka's regions is a private car with a driver, paired with the scenic highland train between Kandy, Nanu Oya (Nuwara Eliya), and Ella. Tuk-tuks are ideal for short local hops.",
    table: {
      headers: ["Route", "Typical road time", "Best option"],
      rows: [
        ["Colombo Airport (CMB) to Sigiriya", "3.5 – 4 hours", "Private car / transfer"],
        ["Sigiriya to Kandy", "2.5 – 3 hours", "Private car"],
        ["Kandy / Nanu Oya to Ella", "3 – 6 hours (train)", "Scenic hill-country train"],
        ["Ella to Galle / Mirissa", "3.5 – 4.5 hours", "Private car (Southern Expressway from Matara)"],
        ["Galle to Colombo Airport", "2 – 2.5 hours", "Southern Expressway"],
      ],
    },
    sections: [
      {
        heading: "Booking train seats in advance",
        body: "Reserved 1st- and 2nd-class seats on the Kandy-to-Ella route sell out weeks ahead during peak months (December to March). Book early or ask your driver to meet you at the destination station.",
      },
    ],
    plannerHref: "/car-rental",
  },
  {
    slug: "sri-lanka-visa-eta",
    title: "Sri Lanka Tourist Visa & ETA Entry Rules",
    metaTitle: "Sri Lanka Visa & ETA Guide | Entry Rules | Lanka Trip Studio",
    metaDescription:
      "How to apply for a Sri Lanka Electronic Travel Authorization (ETA) before arrival, using only the official government portal.",
    updatedAt: "2026-12-28",
    directAnswer:
      "Most foreign visitors require an Electronic Travel Authorization (ETA) or visa before entering Sri Lanka, along with a passport valid for at least six months from arrival and an onward/return ticket. Always verify current fees and exemptions on the official Sri Lanka Immigration portal before travelling.",
    sections: [
      {
        heading: "Apply only on the official portal",
        body: "Use the official Sri Lanka Department of Immigration & Emigration ETA website (eta.gov.lk) to avoid third-party markups. Entry policies and fee-waiver lists can change by nationality.",
      },
    ],
    sourceNote: "Source: Sri Lanka Department of Immigration & Emigration (eta.gov.lk) — verify current rules before departure.",
    plannerHref: "/plan",
  },
];
