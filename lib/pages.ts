export type PageKind = "national" | "product" | "pricing" | "province" | "city";

export type SeoPage = {
  id: number;
  title: string;
  slug: string;
  keyword: string;
  secondary: string[];
  area: string;
  priority: "Top Priority" | "High" | "Medium";
  kind: PageKind;
};

const row = (
  id: number,
  title: string,
  slug: string,
  keyword: string,
  secondary: string,
  area = "Canada",
  priority: SeoPage["priority"] = "Medium",
  kind: PageKind = "city",
): SeoPage => ({ id, title, slug, keyword, secondary: secondary.split("|"), area, priority, kind });

export const PAGES: SeoPage[] = [
  row(1, "Porta Potty Rental in Canada | Same-Day Delivery, Best Rates", "porta-potty-rental", "porta potty rental", "porta potty rentals|rent a porta potty|porta potty for rent|portable toilet rental", "Canada", "Top Priority", "national"),
  row(2, "Porta Potty Rentals Canada | Portable Toilets for Any Event or Site", "porta-potty", "porta potty", "porta potty rental|porta-potty|portable porta potty|porta potty canada", "Canada", "Top Priority", "national"),
  row(3, "Portable Toilet Rental | Clean Units Delivered Across Canada", "portable-toilet-rental", "portable toilet rental", "portable toilets for rent|rent a portable toilet|portable toilet hire|portable toilet rental near me", "Canada", "High", "national"),
  row(4, "Portable Washroom Rental | Canadian Standard Units and Trailers", "portable-washroom-rental", "portable washroom rental", "portable washroom|washroom rental|mobile washroom rental|portable washroom rental cost", "Canada", "High", "national"),
  row(5, "Porta Potty Rental Near Me | Local Delivery and Pickup", "porta-potty-rental-near-me", "porta potty rental near me", "porta potty rentals near me|portable toilet rental near me|porta potty near me|portable toilet near me", "Canada", "Top Priority", "national"),
  row(6, "Luxury Porta Potty Rental | Flushing VIP Units for Weddings and Events", "luxury-porta-potty-rental", "luxury porta potty", "luxury porta potty rental|fancy porta potty|luxury porta potty rental cost|porta potty with sink", "Canada", "High", "product"),
  row(7, "Wedding Porta Potty Rental | Upscale Restroom Units for Your Big Day", "wedding-porta-potty-rental", "wedding porta potty", "wedding porta potty rental|porta potty for wedding|wedding washroom rental|wedding restroom trailer", "Canada", "High", "product"),
  row(8, "Construction Porta Potty Rental | Job Site Toilets with Weekly Service", "construction-porta-potty-rental", "construction porta potty", "construction portable toilet rental|porta potty for construction site|job site portable toilet|long term porta potty rental", "Canada", "High", "product"),
  row(9, "Wheelchair Accessible Porta Potty Rental | Barrier-Free Units", "accessible-porta-potty-rental", "handicap porta potty", "accessible porta potty|wheelchair accessible portable toilet|handicap portable toilet rental|ada porta potty", "Canada", "High", "product"),
  row(10, "Event Porta Potty Rental | Festivals, Parties and Large Gatherings", "event-porta-potty-rental", "event porta potty rental", "porta potty for events|party porta potty rental|festival portable toilet|event portable toilet", "Canada", "Medium", "product"),
  row(11, "Heated Porta Potty Rental | Winter-Ready Units for Canadian Job Sites", "heated-porta-potty-rental", "heated porta potty", "winter porta potty rental|heated portable toilet|insulated porta potty|cold weather portable toilet", "Canada", "Medium", "product"),
  row(12, "Washroom Trailer Rental | Luxury Flushing Restroom Trailers", "washroom-trailer-rental", "washroom trailer rental", "restroom trailer rental|portable restroom trailer rental|luxury restroom trailer|mobile washroom trailer", "Canada", "Top Priority", "product"),
  row(13, "Portable Restroom Rental | Standard and Deluxe Units Nationwide", "portable-restroom-rental", "portable restroom rental", "portable restroom|portable restrooms|portable restroom rentals|portable restroom trailer", "Canada", "High", "product"),
  row(14, "Portable Shower Rental | Trailer and Standalone Shower Units", "portable-shower-rental", "portable shower rental", "portable shower trailer rental|shower trailer rental|mobile shower rental|portable shower and toilet rental", "Canada", "Medium", "product"),
  row(15, "Porta Potty Rental Cost in Canada | 2026 Price Guide", "porta-potty-rental-cost", "porta potty rental cost", "porta potty rental prices|cost to rent a porta potty|porta potty rental cost per day|porta potty cost", "Canada", "High", "pricing"),
  row(16, "Porta Potty Rental Prices Near Me | Local Rates and Instant Quotes", "porta-potty-rental-prices-near-me", "porta potty rental prices near me", "porta potty rental price|porta potty rental rates|porta potty rental cost near me|portable toilet rental prices", "Canada", "High", "pricing"),
  row(17, "How Much Does It Cost to Rent a Porta Potty? Daily, Weekly, Monthly", "how-much-to-rent-a-porta-potty", "how much does it cost to rent a porta potty", "how much to rent a porta potty|how much is a porta potty rental|how much does a porta potty cost|how much to rent a porta potty for a day", "Canada", "High", "pricing"),
  row(18, "Porta Potty Rental Ontario | Portable Toilets Province-Wide", "porta-potty-rental-ontario", "portable toilet rental ontario", "porta potty rental ontario|portable washroom rental ontario|porta potty ontario", "Ontario", "Medium", "province"),
  row(19, "Porta Potty Rental Alberta | Job Site and Event Units", "porta-potty-rental-alberta", "porta potty rental alberta", "portable toilet rental alberta|porta potty alberta|construction porta potty alberta", "Alberta", "Medium", "province"),
  row(20, "Porta Potty Rental BC | Portable Toilets Across British Columbia", "porta-potty-rental-bc", "porta potty rental bc", "portable toilet rental bc|porta potty rental british columbia|portable washroom rental bc", "British Columbia", "Medium", "province"),
  row(21, "Porta Potty Rental Toronto | Delivery, Weekly Service and Pickup", "porta-potty-rental-toronto", "porta potty rental toronto", "portable toilet rental toronto|porta potty rental toronto price|porta potty toronto|portable washroom rental toronto", "Toronto, ON", "Top Priority"),
  row(22, "Porta Potty Rental Ottawa | Delivery, Weekly Service and Pickup", "porta-potty-rental-ottawa", "porta potty rental ottawa", "portable toilet rental ottawa|porta potty rental ottawa cost|porta potty ottawa", "Ottawa, ON", "High"),
  row(23, "Portable Toilet Rental Hamilton | Delivery, Weekly Service and Pickup", "portable-toilet-rental-hamilton", "portable toilet rental hamilton", "porta potty rental hamilton|seasonal portable toilet rental hamilton|construction site portable toilet rental hamilton", "Hamilton, ON", "Top Priority"),
  row(24, "Portable Toilet Rental St Catharines | Delivery, Weekly Service and Pickup", "portable-toilet-rental-st-catharines", "portable toilet rental st catharines", "porta potty rental st catharines|portable toilet st catharines|porta potty st catharines", "St. Catharines, ON", "Top Priority"),
  row(25, "Portable Toilet Rental Stoney Creek | Delivery, Weekly Service and Pickup", "portable-toilet-rental-stoney-creek", "portable toilet rental stoney creek", "porta potty rental stoney creek|portable toilet stoney creek|portable washroom stoney creek", "Stoney Creek, ON", "Top Priority"),
  row(26, "Portable Toilet Rental Niagara Falls | Delivery, Weekly Service and Pickup", "portable-toilet-rental-niagara-falls", "portable toilet rental niagara falls", "porta potty rental niagara falls|portable toilet rental niagara-on-the-lake|porta potty niagara", "Niagara Falls, ON"),
  row(27, "Porta Potty Rental Mississauga | Delivery, Weekly Service and Pickup", "porta-potty-rental-mississauga", "porta potty rental mississauga", "portable toilet rental mississauga|plastic portable toilet rental mississauga|porta potty mississauga", "Mississauga, ON"),
  row(28, "Porta Potty Rental Brampton | Delivery, Weekly Service and Pickup", "porta-potty-rental-brampton", "porta potty rental brampton", "portable toilet rental brampton|porta potty brampton", "Brampton, ON"),
  row(29, "Porta Potty Rental London Ontario | Delivery, Weekly Service and Pickup", "porta-potty-rental-london", "porta potty rental london ontario", "portable toilet rental london ontario|porta potty london ontario", "London, ON"),
  row(30, "Porta Potty Rental Kitchener | Delivery, Weekly Service and Pickup", "porta-potty-rental-kitchener-waterloo", "porta potty rental kitchener", "portable toilet rental kitchener|porta potty rental waterloo|porta potty kitchener waterloo", "Kitchener-Waterloo, ON"),
  row(31, "Porta Potty Rental Barrie | Delivery, Weekly Service and Pickup", "porta-potty-rental-barrie", "porta potty rental barrie", "portable toilet rental barrie|porta potty barrie", "Barrie, ON"),
  row(32, "Porta Potty Rental Oshawa | Delivery, Weekly Service and Pickup", "porta-potty-rental-oshawa", "porta potty rental oshawa", "portable toilet rental oshawa|porta potty oshawa durham", "Oshawa, ON"),
  row(33, "Porta Potty Rental Windsor | Delivery, Weekly Service and Pickup", "porta-potty-rental-windsor", "porta potty rental windsor", "portable toilet rental windsor|porta potty windsor", "Windsor, ON"),
  row(34, "Portable Toilet Rental Burlington | Delivery, Weekly Service and Pickup", "portable-toilet-rental-burlington", "portable toilet rental burlington", "construction portable toilet rental burlington|porta potty rental burlington|porta potty burlington", "Burlington, ON"),
  row(35, "Portable Toilet Rental Milton | Delivery, Weekly Service and Pickup", "portable-toilet-rental-milton", "portable toilet rental milton", "construction portable toilet rental milton|long term portable toilet rental milton|porta potty milton", "Milton, ON"),
  row(36, "Porta Potty Rental Guelph | Delivery, Weekly Service and Pickup", "porta-potty-rental-guelph", "porta potty rental guelph", "portable toilet rental guelph|porta potty guelph", "Guelph, ON"),
  row(37, "Porta Potty Rental Kingston | Delivery, Weekly Service and Pickup", "porta-potty-rental-kingston", "porta potty rental kingston", "portable toilet rental kingston|porta potty kingston ontario", "Kingston, ON", "High"),
  row(38, "Porta Potty Rental Sudbury | Delivery, Weekly Service and Pickup", "porta-potty-rental-sudbury", "porta potty rental sudbury", "portable toilet rental sudbury|porta potty sudbury", "Sudbury, ON"),
  row(39, "Porta Potty Rental Thunder Bay | Delivery, Weekly Service and Pickup", "porta-potty-rental-thunder-bay", "porta potty rental thunder bay", "portable toilet rental thunder bay|porta potty thunder bay", "Thunder Bay, ON", "High"),
  row(40, "Porta Potty Rental North Bay | Delivery, Weekly Service and Pickup", "porta-potty-rental-north-bay", "porta potty rental north bay", "portable toilet rental north bay|porta potty north bay", "North Bay, ON", "High"),
  row(41, "Porta Potty Rental Edmonton | Delivery, Weekly Service and Pickup", "porta-potty-rental-edmonton", "porta potty rental edmonton", "portable toilet rental edmonton|porta potty rental edmonton cost|porta potty edmonton", "Edmonton, AB", "Top Priority"),
  row(42, "Porta Potty Rental Calgary | Delivery, Weekly Service and Pickup", "porta-potty-rental-calgary", "porta potty rental calgary", "portable toilet rental calgary|porta potty calgary", "Calgary, AB", "High"),
  row(43, "Porta Potty Rental Red Deer | Delivery, Weekly Service and Pickup", "porta-potty-rental-red-deer", "porta potty rental red deer", "portable toilet rental red deer|porta potty red deer", "Red Deer, AB"),
  row(44, "Porta Potty Rental Lethbridge | Delivery, Weekly Service and Pickup", "porta-potty-rental-lethbridge", "porta potty rental lethbridge", "portable toilet rental lethbridge|porta potty lethbridge", "Lethbridge, AB"),
  row(45, "Porta Potty Rental Nanaimo | Delivery, Weekly Service and Pickup", "porta-potty-rental-nanaimo", "porta potty rental nanaimo", "portable toilet rental nanaimo|porta potty nanaimo|portable washroom rental nanaimo", "Nanaimo, BC", "Top Priority"),
  row(46, "Portable Toilet Rental Vancouver | Delivery, Weekly Service and Pickup", "portable-toilet-rental-vancouver", "portable toilet rental vancouver", "porta potty rental vancouver|porta potty vancouver|portable washroom rental vancouver", "Vancouver, BC", "High"),
  row(47, "Porta Potty Rental Victoria | Delivery, Weekly Service and Pickup", "porta-potty-rental-victoria", "porta potty rental victoria", "portable toilet rental victoria|porta potty victoria bc", "Victoria, BC", "High"),
  row(48, "Porta Potty Rental Kelowna | Delivery, Weekly Service and Pickup", "porta-potty-rental-kelowna", "porta potty rental kelowna", "portable toilet rental kelowna|porta potty kelowna", "Kelowna, BC", "High"),
  row(49, "Porta Potty Rental Surrey | Delivery, Weekly Service and Pickup", "porta-potty-rental-surrey", "porta potty rental surrey", "portable toilet rental surrey|porta potty surrey", "Surrey, BC"),
  row(50, "Porta Potty Rental Kamloops | Delivery, Weekly Service and Pickup", "porta-potty-rental-kamloops", "porta potty rental kamloops", "portable toilet rental kamloops|porta potty kamloops", "Kamloops, BC"),
  row(51, "Porta Potty Rental Abbotsford | Delivery, Weekly Service and Pickup", "porta-potty-rental-abbotsford", "porta potty rental abbotsford", "portable toilet rental abbotsford|porta potty abbotsford", "Abbotsford, BC"),
  row(52, "Porta Potty Rental Winnipeg | Delivery, Weekly Service and Pickup", "porta-potty-rental-winnipeg", "porta potty rental winnipeg", "portable toilet rental winnipeg|porta potty rental winnipeg cost|porta potty winnipeg", "Winnipeg, MB", "High"),
  row(53, "Porta Potty Rental Saskatoon | Delivery, Weekly Service and Pickup", "porta-potty-rental-saskatoon", "porta potty rental saskatoon", "portable toilet rental saskatoon|porta potty saskatoon", "Saskatoon, SK"),
  row(54, "Porta Potty Rental Regina | Delivery, Weekly Service and Pickup", "porta-potty-rental-regina", "porta potty rental regina", "portable toilet rental regina|porta potty regina", "Regina, SK"),
  row(55, "Porta Potty Rental Halifax | Delivery, Weekly Service and Pickup", "porta-potty-rental-halifax", "porta potty rental halifax", "portable toilet rental halifax|porta potty halifax", "Halifax, NS"),
];

export const NATIONAL_PAGES = PAGES.filter((page) => page.kind === "national");
export const PRODUCT_PAGES = PAGES.filter((page) => page.kind === "product");
export const PRICE_PAGES = PAGES.filter((page) => page.kind === "pricing");
export const PROVINCE_PAGES = PAGES.filter((page) => page.kind === "province");
export const CITY_PAGES = PAGES.filter((page) => page.kind === "city");

export const PHONE_DISPLAY = "1-888-609-7298";
export const PHONE_E164 = "+18886097298";
export const SITE_NAME = "The Porta Potty Co.";

export function getPage(slug: string) {
  return PAGES.find((page) => page.slug === slug);
}

export function cleanTitle(title: string) {
  return title.split("|")[0].trim();
}

export function locationName(page: SeoPage) {
  return page.area === "Canada" ? "Canada" : page.area.split(",")[0];
}

export function linkLabelFor(page: SeoPage) {
  if (page.kind === "city") return locationName(page);
  if (page.kind === "province") return page.area;

  const labels: Record<string, string> = {
    "porta-potty-rental": "Standard rentals",
    "porta-potty": "The basics",
    "portable-toilet-rental": "Portable toilets",
    "portable-washroom-rental": "Portable washrooms",
    "porta-potty-rental-near-me": "Check your area",
    "luxury-porta-potty-rental": "Luxury units",
    "wedding-porta-potty-rental": "Weddings",
    "construction-porta-potty-rental": "Construction sites",
    "accessible-porta-potty-rental": "Accessible units",
    "event-porta-potty-rental": "Events and festivals",
    "heated-porta-potty-rental": "Heated units",
    "washroom-trailer-rental": "Washroom trailers",
    "portable-restroom-rental": "Portable restrooms",
    "portable-shower-rental": "Shower rentals",
    "porta-potty-rental-cost": "Price guide",
    "porta-potty-rental-prices-near-me": "Local rates",
    "how-much-to-rent-a-porta-potty": "What rentals cost",
    "porta-potty-rental-ontario": "Ontario",
    "porta-potty-rental-alberta": "Alberta",
    "porta-potty-rental-bc": "British Columbia",
  };

  return labels[page.slug] ?? cleanTitle(page.title);
}

export function blurbFor(page: SeoPage) {
  const place = locationName(page);

  if (page.kind === "city") {
    return `Delivery, servicing, and pickup in ${place} and nearby communities.`;
  }
  if (page.kind === "province") {
    return `Coordinated rentals across ${page.area}, from city centres to remote sites.`;
  }
  if (page.kind === "pricing") {
    return "Typical ranges and the details that shape your final quote.";
  }

  const blurbs: Record<string, string> = {
    "porta-potty-rental": "Standard units for job sites, events, and short-term projects.",
    "porta-potty": "How rentals work, what is included, and how to plan ahead.",
    "portable-toilet-rental": "Clean units with delivery, service, and pickup.",
    "portable-washroom-rental": "Standalone units and trailers for every comfort level.",
    "porta-potty-rental-near-me": "See whether we can reach your postal code.",
    "luxury-porta-potty-rental": "Flushing units with sinks for weddings and VIP areas.",
    "wedding-porta-potty-rental": "Restrooms that fit the tone of your celebration.",
    "construction-porta-potty-rental": "Weekly-serviced units built for active job sites.",
    "accessible-porta-potty-rental": "Barrier-free units with room for wheelchairs and support rails.",
    "event-porta-potty-rental": "Capacity for festivals, fairs, and large gatherings.",
    "heated-porta-potty-rental": "Insulated units that hold up through cold winters.",
    "washroom-trailer-rental": "Private stalls, running water, and climate control on wheels.",
    "portable-restroom-rental": "Standard and deluxe standalone units for any setting.",
    "portable-shower-rental": "Standalone or trailer-mounted showers for remote sites.",
    "porta-potty-rental-cost": "Planning ranges and what moves the price up or down.",
    "porta-potty-rental-prices-near-me": "How local delivery and service affect your quote.",
    "how-much-to-rent-a-porta-potty": "Daily, weekly, and monthly costs explained plainly.",
  };

  return blurbs[page.slug] ?? "Matched to your site, guest count, and timeline.";
}

export function eyebrowFor(page: SeoPage) {
  if (page.kind === "city" || page.kind === "province") return page.area;
  if (page.kind === "pricing") return "Pricing";

  const labels: Record<string, string> = {
    "luxury-porta-potty-rental": "Upscale units",
    "wedding-porta-potty-rental": "Weddings",
    "construction-porta-potty-rental": "Job sites",
    "accessible-porta-potty-rental": "Accessible",
    "event-porta-potty-rental": "Events",
    "heated-porta-potty-rental": "Winter rentals",
    "washroom-trailer-rental": "Trailers",
    "portable-restroom-rental": "Restrooms",
    "portable-shower-rental": "Showers",
    "porta-potty-rental-near-me": "Your area",
  };

  if (page.kind === "product") return labels[page.slug] ?? "Rentals";
  return "Canada-wide";
}

export function introFor(page: SeoPage) {
  const place = locationName(page);
  if (page.kind === "pricing") {
    return `Planning a budget? Here is what usually drives the final number—unit type, rental length, how often units need servicing, and how far we are driving. Call when you are ready and we will put a firm quote together.`;
  }
  if (page.kind === "city") {
    return `We deliver clean, stocked portable toilets in ${place} and handle placement, servicing, and pickup so you can focus on the job or event in front of you.`;
  }
  if (page.kind === "province") {
    return `From major centres to remote job sites, we coordinate toilets, trailers, servicing, and pickup across ${page.area} on one straightforward schedule.`;
  }
  if (page.kind === "product") {
    return `Tell us about the people, setting, and comfort level you need. We will help with quantities, placement, delivery, service, and pickup anywhere our network reaches.`;
  }
  return `Tell us where you are, when you need units, and how many people to plan for. We will help you build a rental that fits the site without overcomplicating it.`;
}

export function faqHeadingFor(page: SeoPage) {
  const place = locationName(page);
  if (page.kind === "pricing") return "Pricing questions";
  if (page.kind === "city" || page.kind === "province") return `Common questions in ${place}`;
  if (page.kind === "product") return "Before you book";
  return "Common questions";
}

export function faqsFor(page: SeoPage) {
  const place = locationName(page);
  return [
    {
      q: page.kind === "pricing" ? "What moves the price up or down?" : `What should I expect to pay in ${place}?`,
      a: `It depends on the unit, rental length, delivery distance, quantity, and cleaning schedule. Call with your dates and location and we will give you a firm number.`,
    },
    {
      q: "How many portable toilets do I need?",
      a: "Guest count, shift size, event length, alcohol service, and access all matter. As a starting point, plan roughly one standard unit per 50 people for a four-hour event, then adjust for your setup.",
    },
    {
      q: "What is included with delivery?",
      a: "Delivery, level placement, stocked supplies, scheduled cleaning, waste removal, and final pickup can all be part of your quote. We walk through the list before anything goes out.",
    },
    {
      q: `Do you serve ${place}?`,
      a: `Usually, yes—depending on inventory and site access. Call ${PHONE_DISPLAY} with your postal code and we will confirm timing.`,
    },
  ];
}

export function relatedPages(page: SeoPage) {
  if (page.kind === "city") {
    return [PAGES[0], PAGES[7], PAGES[11], PAGES[14], ...CITY_PAGES.filter((item) => item.slug !== page.slug)].slice(0, 8);
  }
  return PAGES.filter((item) => item.slug !== page.slug && (item.kind === page.kind || item.priority === "Top Priority")).slice(0, 8);
}

export function absoluteUrl(path = "") {
  const root = process.env.NEXT_PUBLIC_SITE_URL || "https://theportapottyco.com";
  return `${root.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
