/**
 * Local-SEO town pages (/service-areas/[slug]).
 *
 * Each town gets content that is actually about that town — place facts are
 * from public sources (Wikipedia / U.S. Census / USPS), distances are road
 * miles from our office. Pages cover Franklin County plus towns within about
 * an hour's drive. Keep it that way: Google treats near-identical
 * "swap the town name" pages as doorway pages. Don't add claims about jobs,
 * reviews or response times in a town unless they're real.
 */

export type AreaRegion =
  // Franklin County
  | "Missouri River"
  | "US-50 & Central"
  | "I-44 South"
  | "East County"
  // Surrounding counties
  | "West St. Louis County"
  | "Jefferson County"
  | "St. Charles County"
  | "Warren & Gasconade Counties"
  | "Crawford County";

export interface AreaNote {
  title: string;
  text: string;
}

export interface ServiceArea {
  slug: string;
  city: string;
  state: string;
  /** County name without the word "County", e.g. "Franklin", "St. Louis". */
  county: string;
  /** "city" = incorporated (city issues permits); "community" = unincorporated (county does). */
  kind: "city" | "community";
  zips: string[];
  /** Approximate road miles from our office. */
  milesFromOffice: number;
  region: AreaRegion;
  /** The town spans two counties. */
  countyNote?: string;
  /** One or two sentences: hero + cards. */
  blurb: string;
  /** "Roofing in {city}" section. */
  about: string[];
  /** Roofing concerns specific to the town's homes, terrain and weather. */
  notes: AreaNote[];
  landmarks: string[];
  /** Smaller nearby places this page also covers. */
  alsoServing?: string[];
  /** Slugs of neighboring town pages. */
  nearby: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: "washington-mo",
    city: "Washington",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63090"],
    milesFromOffice: 8,
    region: "Missouri River",
    blurb:
      "From brick homes near the Missouri River riverfront to newer neighborhoods off Highway 100 and Highway 47, we replace, repair and side homes all over Washington.",
    about: [
      "Washington is Franklin County's largest city, and its houses span well over a century. The historic downtown along the Missouri River has hundreds of buildings listed on the National Register of Historic Places, while the subdivisions that spread south along Highway 47 and west along Highway 100 are much newer.",
      "That range shows up on the roof. Older homes near downtown tend to have steep pitches, chimneys and generations of patch jobs that need a careful tear-off and new flashing. Newer homes are usually a simpler question: whether the original builder-grade shingles have reached the end of their life.",
    ],
    notes: [
      {
        title: "Older and historic homes",
        text: "Steep roofs, brick chimneys and old layers of shingles are common near downtown. We check the decking and flashing before we quote so there are no surprises mid-job.",
      },
      {
        title: "Storms along the river valley",
        text: "Hail and straight-line winds move through the Missouri River valley every spring. Our HAAG-certified inspector can tell you whether there's real storm damage before you call your insurance company.",
      },
      {
        title: "First-roof subdivisions",
        text: "Homes still on their original roof often start showing granule loss, curling tabs and lifted shingles. A replacement with Owens Corning shingles comes with manufacturer warranty options.",
      },
    ],
    landmarks: ["Downtown Washington", "the riverfront", "the Highway 100 corridor", "Highway 47 and the Missouri River bridge"],
    alsoServing: ["Krakow"],
    nearby: ["union-mo", "new-haven-mo", "labadie-mo", "villa-ridge-mo", "marthasville-mo"],
    faqs: [
      {
        question: "Can you match the look of an older home near downtown Washington?",
        answer:
          "Usually, yes. Owens Corning makes architectural shingles in a wide range of colors, and you can try them on a photo of a similar house with the color visualizer on our shingle roofing page. If your home is in a designated historic district, check with the City of Washington about any exterior design rules before choosing.",
      },
    ],
  },
  {
    slug: "union-mo",
    city: "Union",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63084"],
    milesFromOffice: 0,
    region: "US-50 & Central",
    blurb:
      "Roof replacement, storm repair and siding for homes and businesses across Union — from the courthouse square to the neighborhoods along Highway 47, US-50 and the Bourbeuse River.",
    about: [
      "Union has been the Franklin County seat since 1826. Homes range from older houses around the courthouse square and downtown to newer subdivisions out along Highway 47, US-50 and toward East Central College, with the Bourbeuse River winding along the south side of town.",
      "Our office is on Franklin Avenue, so estimates, repairs and storm calls in Union are about as quick as they get for us.",
    ],
    notes: [
      {
        title: "Downtown and older homes",
        text: "Around the square you'll find older homes and commercial buildings with low-slope sections, where flashing and drainage matter as much as the shingles. We do residential and commercial roofing.",
      },
      {
        title: "Wooded lots near the river",
        text: "Big trees along the Bourbeuse drop limbs in storms and keep shaded roofs damp. We look for soft decking, moss and damaged shingles under overhanging branches.",
      },
      {
        title: "Newer subdivisions",
        text: "Homes on their first roof often reach the point where a repair just buys time. We'll tell you honestly whether a repair or a replacement makes more sense.",
      },
    ],
    landmarks: ["Downtown Union and the courthouse square", "the East Central College area", "the Highway 47 & US-50 corridors"],
    alsoServing: ["Krakow", "Clover Bottom"],
    nearby: ["washington-mo", "st-clair-mo", "beaufort-mo", "villa-ridge-mo"],
    faqs: [
      {
        question: "Where is your office?",
        answer: `Our office is at 313 Franklin Ave in Union. Most estimates happen at your home, though — call or book online and we'll come to you.`,
      },
    ],
  },
  {
    slug: "pacific-mo",
    city: "Pacific",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63069"],
    milesFromOffice: 17,
    region: "East County",
    countyNote: "Pacific sits on the Franklin–St. Louis County line; we serve both sides.",
    blurb:
      "Pacific homes and businesses along Historic Route 66, the Meramec River and I-44 get the full range of roofing, storm repair and siding services from us.",
    about: [
      "Pacific grew up along the railroad and later Route 66, which still runs through downtown. The city straddles the Franklin–St. Louis County line, with the Meramec River and the bluffs of the Pacific Palisades on its south side and I-44 running right through.",
      "Between the older homes and storefronts downtown and the newer subdivisions on the hills, Pacific has a bit of everything, and storms moving along the I-44 corridor hit all of it.",
    ],
    notes: [
      {
        title: "I-44 corridor storms",
        text: "Hail and wind often follow the interstate. After a storm, we document damage with photos so you have what you need for an insurance claim.",
      },
      {
        title: "Main street buildings",
        text: "Commercial buildings along Route 66 often have flat or low-slope roofs. We install and repair TPO, EPDM and roof coatings as well as shingle roofs.",
      },
      {
        title: "Hillside homes",
        text: "Homes on the ridges above the river take the full force of the wind. Proper starter strips, nailing and ridge caps make the difference in keeping shingles down.",
      },
    ],
    landmarks: ["Downtown Pacific on Route 66", "the Meramec River and Pacific Palisades", "the I-44 corridor"],
    nearby: ["gray-summit-mo", "catawissa-mo", "robertsville-mo", "villa-ridge-mo", "eureka-mo"],
    faqs: [
      {
        question: "Do you work on the St. Louis County side of Pacific?",
        answer:
          "Yes. Pacific spans both counties and we serve the whole city, along with nearby Catawissa, Robertsville and Gray Summit.",
      },
    ],
  },
  {
    slug: "sullivan-mo",
    city: "Sullivan",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63080"],
    milesFromOffice: 23,
    region: "I-44 South",
    countyNote: "Sullivan reaches into Crawford County; we serve the whole city.",
    blurb:
      "Shingle and metal roofing, storm repair and siding for Sullivan homes, farms and businesses — from downtown out to the wooded hills around Meramec State Park.",
    about: [
      "Sullivan sits along I-44 and Highway 185 in the southwest corner of Franklin County, reaching into Crawford County. Meramec State Park is just east of town, and much of the country around it is wooded hills.",
      "Homes here run from in-town neighborhoods to houses on acreage with barns and shops, so we're as likely to be quoting a metal roof for an outbuilding as an architectural shingle roof for a house.",
    ],
    notes: [
      {
        title: "Wooded lots",
        text: "Shade and falling debris shorten a roof's life. We check valleys, flashing and shaded slopes for rot and moss and replace soft decking when we find it.",
      },
      {
        title: "Barns and outbuildings",
        text: "Metal roofing is a good fit for shops, barns and homes on acreage that want a roof built for the long haul. We install standing seam and other metal systems.",
      },
      {
        title: "Storms along I-44",
        text: "When hail comes through, we'll inspect for free and tell you straight whether it's worth filing a claim.",
      },
    ],
    landmarks: ["Downtown Sullivan", "I-44 and Highway 185", "the Meramec State Park area"],
    alsoServing: ["Oak Grove Village", "Miramiguoa Park"],
    nearby: ["stanton-mo", "st-clair-mo", "lonedell-mo", "bourbon-mo"],
    faqs: [
      {
        question: "Is Sullivan too far out for a free estimate?",
        answer:
          "No. Sullivan is about 23 miles from our office and it's part of our regular service area. Estimates are always free.",
      },
    ],
  },
  {
    slug: "st-clair-mo",
    city: "St. Clair",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63077"],
    milesFromOffice: 9,
    region: "I-44 South",
    blurb:
      "Roof repair, replacement and siding for St. Clair, Parkway and Lake St. Clair — between the Meramec and Bourbeuse rivers along I-44.",
    about: [
      "St. Clair sits between the Meramec and Bourbeuse rivers where I-44 meets Highways 30 and 47. The village of Parkway borders it to the southeast, and the lake community of Lake St. Clair borders it to the south.",
      "Most St. Clair homes are single-family houses on in-town streets, with more rural property and lake homes just outside the city limits.",
    ],
    notes: [
      {
        title: "Lake homes",
        text: "Homes around Lake St. Clair are often tucked into trees on sloped lots, which means shade, leaf buildup in valleys and tricky access. We plan the tear-off and cleanup around it.",
      },
      {
        title: "Hail on the I-44 corridor",
        text: "Storms tracking along the interstate regularly bring hail. We inspect, photograph what we find, and help you through the insurance process if there's real damage.",
      },
      {
        title: "Siding after storms",
        text: "Hail that damages a roof often cracks or dents vinyl siding too. We repair and replace siding, so one crew can handle both.",
      },
    ],
    landmarks: ["Downtown St. Clair", "I-44 and Highways 30 & 47", "Lake St. Clair"],
    alsoServing: ["Parkway", "Lake St. Clair"],
    nearby: ["union-mo", "lonedell-mo", "stanton-mo", "sullivan-mo"],
    faqs: [
      {
        question: "Do you serve Lake St. Clair and Parkway too?",
        answer: "Yes. Both share the 63077 ZIP with St. Clair, and we cover all three.",
      },
    ],
  },
  {
    slug: "new-haven-mo",
    city: "New Haven",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63068"],
    milesFromOffice: 20,
    region: "Missouri River",
    blurb:
      "Roofing and siding for New Haven's historic river town and the farms and bluff-top homes around it, on the edge of Missouri wine country.",
    about: [
      "New Haven started as a Missouri River landing and still has the look of a river town. Its downtown commercial and residential historic districts are on the National Register of Historic Places, and the bluffs above the river overlook farmland stretching toward Hermann wine country.",
      "That means a lot of older homes with steep roofs and original details, plus farmhouses and outbuildings out in the countryside.",
    ],
    notes: [
      {
        title: "Historic houses",
        text: "Older New Haven homes often have multiple roof planes, dormers and chimneys. Careful flashing work is what keeps them dry, and we take the time to do it right.",
      },
      {
        title: "Bluff-top exposure",
        text: "Homes up on the bluffs catch wind coming up the river valley. We use the manufacturer's high-wind nailing and sealed ridge caps on exposed roofs.",
      },
      {
        title: "Farm buildings",
        text: "We install metal roofing on barns, sheds and shops, and on houses where the owner wants a roof that outlasts shingles.",
      },
    ],
    landmarks: ["Downtown New Haven", "the Missouri River bluffs", "Highway 100"],
    nearby: ["washington-mo", "berger-mo", "gerald-mo", "hermann-mo"],
    faqs: [
      {
        question: "Do you install metal roofs on houses in New Haven, or just barns?",
        answer:
          "Both. Standing seam metal is a great option for houses, especially older farmhouses, and we also install metal on barns, shops and other outbuildings.",
      },
    ],
  },
  {
    slug: "gray-summit-mo",
    city: "Gray Summit",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63039"],
    milesFromOffice: 14,
    region: "East County",
    blurb:
      "Roofing, storm repair and siding for Gray Summit homes and businesses near Highway 100 and I-44, out toward Shaw Nature Reserve.",
    about: [
      "Gray Summit sits where Highway 100 meets I-44 in northeastern Franklin County, about 11 miles from Washington. It's unincorporated, a mix of homes near the highway and more rural property, with the 2,400-acre Shaw Nature Reserve nearby.",
      "With the interstate and Highway 100 crossing here, there's a mix of homes and commercial buildings, and we work on both.",
    ],
    notes: [
      {
        title: "Open-country wind",
        text: "Homes on open lots take wind from every direction. Ridge caps, starter strips and nailing patterns are where a roof usually fails first, so that's where we're most careful.",
      },
      {
        title: "Commercial roofs",
        text: "For businesses near the highway, we install and repair low-slope commercial systems including TPO, EPDM and roof coatings.",
      },
      {
        title: "County permits",
        text: "Gray Summit is unincorporated, so if a project needs a permit it goes through Franklin County rather than a city office.",
      },
    ],
    landmarks: ["Highway 100 and I-44", "the Shaw Nature Reserve area"],
    nearby: ["villa-ridge-mo", "labadie-mo", "pacific-mo", "st-albans-mo", "wildwood-mo"],
    faqs: [
      {
        question: "Do you work on commercial buildings in Gray Summit?",
        answer:
          "Yes. Along with residential roofing, we handle commercial roofing including TPO, EPDM and roof coatings. Call us to set up a free inspection.",
      },
    ],
  },
  {
    slug: "villa-ridge-mo",
    city: "Villa Ridge",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63089"],
    milesFromOffice: 10,
    region: "East County",
    blurb:
      "Shingle and metal roofing for Villa Ridge homes, acreages and outbuildings between I-44 and Highway 100.",
    about: [
      "Villa Ridge is an unincorporated community on Route M, between I-44 two miles to the south and Highway 100 a mile to the north, about six miles from Union and seven from Pacific. It's named for the ridge it sits on, and the U.S. Census counts most of it as rural.",
      "Much of Villa Ridge is homes on larger lots, often with a detached garage, shop or barn that needs a roof too.",
    ],
    notes: [
      {
        title: "Houses on the ridge",
        text: "Ridge-top homes take more wind than houses tucked into a valley. We use the manufacturer's recommended nailing so your shingles stay put and your warranty stays valid.",
      },
      {
        title: "Shops and barns",
        text: "Metal roofing is a durable, low-maintenance choice for outbuildings, and we can roof the house and the shop in the same visit.",
      },
      {
        title: "Storm checks",
        text: "After hail or high wind, a free inspection tells you whether you have damage that's covered, before you call your insurance company.",
      },
    ],
    landmarks: ["Route M", "the I-44 and Highway 100 corridors"],
    nearby: ["gray-summit-mo", "union-mo", "pacific-mo", "robertsville-mo"],
    faqs: [
      {
        question: "Can you roof my house and my shop or barn at the same time?",
        answer:
          "Yes. Plenty of Villa Ridge properties have both, and doing them together saves a trip. We install shingles and metal, so you can choose what fits each building.",
      },
    ],
  },
  {
    slug: "labadie-mo",
    city: "Labadie",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63055"],
    milesFromOffice: 13,
    region: "Missouri River",
    blurb:
      "Roofing and siding for Labadie homes and farms in the Missouri River bottoms and bluffs north of Gray Summit.",
    about: [
      "Labadie is an unincorporated community about three miles north of Gray Summit, where Labaddie Creek meets the Missouri River. Its historic Bethel Church and James North House are on the National Register of Historic Places, and Ameren's Labadie Energy Center sits on the river nearby.",
      "Homes here range from farmhouses in the river bottoms to houses up in the wooded hills, often on acreage with outbuildings.",
    ],
    notes: [
      {
        title: "Wind across the bottoms",
        text: "Flat, open river bottoms give wind a long run at your roof. Sealed shingles, proper starter courses and good ridge caps matter more here than in town.",
      },
      {
        title: "Farmhouses and outbuildings",
        text: "We roof older farmhouses as well as the barns and sheds around them, in shingles or metal.",
      },
      {
        title: "Wooded hillsides",
        text: "Shaded roofs in the hills stay damp longer. We look for moss, soft decking and clogged valleys during every inspection.",
      },
    ],
    landmarks: ["the Missouri River bottoms", "Labaddie Creek", "the Bethel Church area"],
    nearby: ["gray-summit-mo", "st-albans-mo", "washington-mo", "villa-ridge-mo"],
    faqs: [
      {
        question: "Labadie is unincorporated — who handles permits?",
        answer:
          "Without a city government, permits for projects that need one go through Franklin County. If your project needs a permit, we'll tell you up front.",
      },
    ],
  },
  {
    slug: "gerald-mo",
    city: "Gerald",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63037"],
    milesFromOffice: 20,
    region: "US-50 & Central",
    blurb:
      "Roofing, storm repair and siding for Gerald and the farms along US-50 near the Gasconade County line.",
    about: [
      "Gerald was platted in 1901 along the railroad and sits on US-50 about two miles from the Gasconade County line, with Leslie five miles to the east. The Old Gerald School is on the National Register of Historic Places.",
      "In town you'll find older homes on small lots; outside it, farms with houses, barns and machine sheds.",
    ],
    notes: [
      {
        title: "Older in-town homes",
        text: "Homes from Gerald's early decades often have several layers of old shingles. We tear off down to the deck, replace bad boards and start fresh.",
      },
      {
        title: "Farm roofs",
        text: "Metal roofing on barns and machine sheds holds up to Missouri weather with very little upkeep.",
      },
      {
        title: "Wind along US-50",
        text: "Open farmland west of Union means stronger gusts. After a windstorm, look for missing or lifted shingles, and call us for a free inspection if you spot any.",
      },
    ],
    landmarks: ["Downtown Gerald", "US-50", "the Old Gerald School"],
    alsoServing: ["Leslie"],
    nearby: ["beaufort-mo", "union-mo", "new-haven-mo", "owensville-mo"],
    faqs: [
      {
        question: "Do you come out to Gerald for small repairs?",
        answer:
          "Yes. Gerald is about 20 miles from our office along US-50, and we handle everything from a few missing shingles to a full replacement.",
      },
    ],
  },
  {
    slug: "beaufort-mo",
    city: "Beaufort",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63013"],
    milesFromOffice: 11,
    region: "US-50 & Central",
    blurb:
      "Roofing for Beaufort homes and farms around US-50 and Route 185, about 11 miles west of Union.",
    about: [
      "Beaufort sits at US-50 and Route 185, about 11 miles west of Union. The first settlement dates to 1849, and in 1887 the whole town moved to its present site when the railroad came through.",
      "Most properties here are rural homes and farms, many with a barn, shed or shop alongside the house.",
    ],
    notes: [
      {
        title: "Rural homes",
        text: "Homes on open land take more weather. We size the job for the whole property, from the house to the detached garage.",
      },
      {
        title: "Metal roofing",
        text: "Standing seam and other metal systems are a strong choice for farm buildings and for houses where you never want to re-roof again.",
      },
      {
        title: "Storm inspections",
        text: "Our HAAG-certified inspector can tell real hail damage from normal wear, which matters when you're deciding whether to file a claim.",
      },
    ],
    landmarks: ["US-50 and Route 185"],
    alsoServing: ["Leslie"],
    nearby: ["union-mo", "gerald-mo", "st-clair-mo"],
    faqs: [
      {
        question: "Is Beaufort in your service area?",
        answer:
          "Yes. Beaufort is about 11 miles from our office, and we serve the farms and homes along US-50 and Route 185 out to Leslie and Gerald. Estimates are always free.",
      },
    ],
  },
  {
    slug: "robertsville-mo",
    city: "Robertsville",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63072"],
    milesFromOffice: 13,
    region: "East County",
    blurb:
      "Storm repair, roof replacement and siding for Robertsville homes on Route O near Robertsville State Park.",
    about: [
      "Robertsville is an unincorporated community on Route O, about six miles southwest of Pacific, and home to the 1,225-acre Robertsville State Park along the Meramec River. On December 31, 2010, an EF2 tornado tore through the community, a reminder of how severe storms can get here.",
      "Most homes sit on wooded lots or open acreage, many with outbuildings.",
    ],
    notes: [
      {
        title: "Severe storm damage",
        text: "When a storm causes serious damage, we can tarp the roof to stop leaks, document everything for your insurance company and handle the full rebuild.",
      },
      {
        title: "Trees and limbs",
        text: "Wooded lots mean limb strikes in storms and leaves piling up in valleys. Catching soft spots early keeps a repair from turning into a replacement.",
      },
      {
        title: "Outbuildings",
        text: "We roof barns, sheds and shops in metal or shingles, so the whole property is covered.",
      },
    ],
    landmarks: ["Route O", "Robertsville State Park", "the Meramec River"],
    nearby: ["catawissa-mo", "pacific-mo", "villa-ridge-mo", "st-clair-mo"],
    faqs: [
      {
        question: "Do you offer emergency tarping after a storm in Robertsville?",
        answer: `Yes. Call our 24/7 line and we'll get your roof covered to prevent further water damage, then inspect and quote the permanent repair.`,
      },
    ],
  },
  {
    slug: "catawissa-mo",
    city: "Catawissa",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63015"],
    milesFromOffice: 15,
    region: "East County",
    blurb:
      "Roofing and siding for Catawissa homes at Routes N and O, just south-southwest of Pacific.",
    about: [
      "Catawissa was laid out in 1858 along what became the Frisco railroad. It sits at the junction of Routes N and O, about four miles south-southwest of Pacific, with Winch Creek along its east side.",
      "It's quiet, wooded country, mostly homes on larger lots.",
    ],
    notes: [
      {
        title: "Shaded roofs",
        text: "Heavy tree cover keeps roofs damp and drops debris into valleys. We look closely at decking and flashing in those spots.",
      },
      {
        title: "Storm season",
        text: "Spring storms bring hail and limbs down on roofs. We'll inspect for free and show you photos of what we find.",
      },
      {
        title: "Shingles or metal",
        text: "We install both, and we'll walk you through cost, lifespan and looks so you can pick what fits.",
      },
    ],
    landmarks: ["Routes N and O", "Winch Creek"],
    nearby: ["pacific-mo", "robertsville-mo", "villa-ridge-mo"],
    faqs: [
      {
        question: "How long does a roof replacement take in Catawissa?",
        answer:
          "Most homes are done in a day or two, depending on size and weather. We'll give you a timeline with your estimate and clean up the yard when we're done.",
      },
    ],
  },
  {
    slug: "lonedell-mo",
    city: "Lonedell",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63060"],
    milesFromOffice: 19,
    region: "I-44 South",
    blurb:
      "Shingle and metal roofing for Lonedell homes and farms around Route 30 and the Little Meramec River.",
    about: [
      "Lonedell is an unincorporated community at Route 30 and Routes N and FF, about eight miles east of St. Clair, named for the remote dell it sits in. The Little Meramec River runs just south of it.",
      "It's rural, wooded country, mostly homes on acreage, often with a barn or shop.",
    ],
    notes: [
      {
        title: "Wooded acreage",
        text: "Shade and falling limbs are the main enemies of roofs out here. We check for rot, moss and impact damage and fix the decking under them.",
      },
      {
        title: "Metal for the long haul",
        text: "Metal roofing is popular for houses and outbuildings out here because it sheds debris and lasts for decades.",
      },
      {
        title: "Storm checks",
        text: "After hail or high wind, call us for a free inspection. We'll tell you plainly whether it's worth an insurance claim.",
      },
    ],
    landmarks: ["Route 30", "Routes N and FF", "the Little Meramec River"],
    alsoServing: ["Luebbering"],
    nearby: ["st-clair-mo", "robertsville-mo", "sullivan-mo"],
    faqs: [
      {
        question: "Do you serve rural addresses outside Lonedell?",
        answer:
          "Yes. We cover the countryside around Lonedell, including out toward Luebbering on Route FF.",
      },
    ],
  },
  {
    slug: "stanton-mo",
    city: "Stanton",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63079"],
    milesFromOffice: 18,
    region: "I-44 South",
    blurb:
      "Roofing, storm repair and siding for Stanton homes and businesses along I-44, near Meramec Caverns.",
    about: [
      "Stanton sits on I-44 at Route W, the exit for Meramec Caverns two miles to the southeast along the Meramec River. The community took its name from the old Stanton copper mines and is part of the Sullivan school district.",
      "With the interstate exit in town, Stanton has highway businesses alongside homes in town and out in the surrounding hills.",
    ],
    notes: [
      {
        title: "Highway businesses",
        text: "Commercial buildings near the exit often have low-slope roofs. We install and repair TPO, EPDM and coatings.",
      },
      {
        title: "Hill-country homes",
        text: "Homes in the wooded hills around the Meramec deal with shade, debris and wind on exposed ridges. We tailor the job to the site.",
      },
      {
        title: "I-44 hail",
        text: "Storms tracking along the interstate bring hail every few years. A free inspection tells you where you stand.",
      },
    ],
    landmarks: ["I-44 and Route W", "the Meramec Caverns area", "the Meramec River"],
    alsoServing: ["Charmwood"],
    nearby: ["sullivan-mo", "st-clair-mo", "lonedell-mo"],
    faqs: [
      {
        question: "Do you roof commercial buildings in Stanton?",
        answer:
          "Yes. Along with homes, we install and repair commercial roofs, including TPO, EPDM and roof coatings.",
      },
    ],
  },
  {
    slug: "st-albans-mo",
    city: "St. Albans",
    state: "MO",
    county: "Franklin",
    kind: "community",
    zips: ["63073"],
    milesFromOffice: 20,
    region: "Missouri River",
    blurb:
      "Roofing and siding for St. Albans homes above the Missouri River, northeast of Labadie.",
    about: [
      "St. Albans was founded in 1837 on high ground above the Missouri River floodplain, about five miles northeast of Labadie. The St. Albans General Store, the St. Albans Farms stone barn and Tavern Cave, which the Lewis and Clark Expedition visited, are all on the National Register of Historic Places.",
      "Homes here sit on the hills and bluffs above the river, many on large, wooded lots.",
    ],
    notes: [
      {
        title: "Larger, complex roofs",
        text: "Homes with many roof planes, valleys and dormers need precise flashing. We take the time to get every transition right.",
      },
      {
        title: "Bluff exposure",
        text: "Wind coming up the river valley hits bluff-top homes hard. We use high-wind installation methods on exposed roofs.",
      },
      {
        title: "Premium options",
        text: "From Owens Corning designer shingles to standing seam metal, we'll show you options that fit the look of your home.",
      },
    ],
    landmarks: ["the Missouri River bluffs", "the St. Albans village area"],
    nearby: ["labadie-mo", "gray-summit-mo", "washington-mo", "augusta-mo"],
    faqs: [
      {
        question: "Can I see shingle colors on a house like mine before choosing?",
        answer:
          "Yes. The Owens Corning visualizer on our shingle roofing page lets you try colors on sample homes, and we bring samples to every estimate.",
      },
    ],
  },
  {
    slug: "berger-mo",
    city: "Berger",
    state: "MO",
    county: "Franklin",
    kind: "city",
    zips: ["63014"],
    milesFromOffice: 30,
    region: "Missouri River",
    blurb:
      "Roofing for Berger homes and farms on the Berger Bottom, south of the Missouri River between New Haven and Hermann.",
    about: [
      "Berger is a small city in northwest Franklin County, with a post office dating to 1856, on the Berger Bottom floodplain south of the Missouri River. Its few hundred residents live in town and on the farms spread across the bottoms.",
      "Out here, a roof has to stand up to open-country weather, whether it's on a house or a machine shed.",
    ],
    notes: [
      {
        title: "Open-bottom wind",
        text: "Flat river bottoms give storms room to build. We install shingles to the manufacturer's high-wind specs so they stay sealed.",
      },
      {
        title: "Farm buildings",
        text: "We roof barns, machine sheds and shops in metal, which holds up well and needs little upkeep.",
      },
      {
        title: "Worth the drive",
        text: "Berger is about 30 miles from our office, and we come out for free estimates the same as anywhere else we serve.",
      },
    ],
    landmarks: ["the Berger Bottom", "the Missouri River"],
    nearby: ["new-haven-mo", "gerald-mo", "washington-mo", "hermann-mo"],
    faqs: [
      {
        question: "Do you really come out as far as Berger?",
        answer:
          "Yes. Berger is part of our Franklin County service area. Call or book online and we'll schedule a free inspection.",
      },
    ],
  },

  // ── Surrounding counties (within about an hour of our office) ──
// stl-west
  {
    slug: "eureka-mo",
    city: "Eureka",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63025"],
    milesFromOffice: 24,
    region: "West St. Louis County",
    countyNote: "Eureka lies mostly in St. Louis County, with a small piece across the line in Jefferson County; we serve both sides.",
    blurb:
      "From the old railroad-era blocks on Central Avenue to ridge-top subdivisions off Route 109 and homes in the Meramec River valley, we replace and repair roofs and siding across Eureka.",
    about: [
      "Eureka was platted in 1858 along the route of the Pacific Railroad, and the blocks around Central Avenue still form its historic downtown. The city wasn't incorporated until 1954, and today about 32,000 people live here, spread from the Meramec River bottoms up onto the forested ridges along Interstate 44 and Route 109. Newer neighborhoods such as Windswept Farms have pushed the city limits south toward Jefferson County.",
      "That mix of elevations matters for a roof. Homes on the ridges catch the full force of storms crossing the valley, while houses down near the Meramec sit in a damp, low-lying setting where the river has flooded badly, including in December 2015 and again in April 2017. Downtown, many buildings have stood for more than a century.",
    ],
    notes: [
      { title: "Exposed ridge-top homes", text: "Houses on the high ground along Route 109 take the brunt of gusty spring storms. We install shingles to Owens Corning's high-wind specifications so the edges and ridges stay put." },
      { title: "Century-old downtown buildings", text: "Older commercial and mixed-use buildings near Central Avenue may have flat or low-slope roofs as well as pitched sections. We handle both, including commercial roofing for storefronts." },
      { title: "Damp river-valley lots", text: "Homes in the Meramec valley stay shaded and humid, which can speed up moss, algae streaking and soft decking. We check the wood under the shingles before quoting a replacement." },
    ],
    landmarks: ["Downtown Eureka and Central Avenue", "Route 109", "Interstate 44", "the Meramec River"],
    nearby: ["wildwood-mo", "pacific-mo", "house-springs-mo", "valley-park-mo"],
    faqs: [
      { question: "Do you work on homes in the Jefferson County part of Eureka?", answer: "Yes. Some Eureka neighborhoods, including subdivisions that were annexed from Jefferson County, sit on the south side of the county line. We serve homes on both sides, and our inspection and estimate process is the same either way." },
      { question: "My Eureka home sits near the Meramec. Does that change what roof I should get?", answer: "Flooding itself is a ground-level problem, but low, shaded lots near the river stay damp, which is hard on a roof. Algae-resistant shingles, good attic ventilation and clean, well-pitched gutters help a new roof last in that setting." },
    ],
  },
  {
    slug: "wildwood-mo",
    city: "Wildwood",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63038", "63040", "63011"],
    milesFromOffice: 26,
    region: "West St. Louis County",
    blurb:
      "From wooded acreage near Babler State Park to the town center on Old Manchester Road and homes along Route 109 and Highway 100, we roof, side and repair homes and outbuildings throughout Wildwood.",
    about: [
      "Wildwood is a young city with old roots. Residents incorporated it on September 1, 1995, pulling together historic rural communities such as Grover, Pond and Glencoe that grew up around country post offices and, later, Route 66, which ran along Manchester Road from 1926 to 1933. The city covers roughly 67 square miles, about 35,000 people live here, and its plan keeps most commercial development in a town center along Old Manchester Road.",
      "The rest of Wildwood is largely woods and hills. Dr. Edmund A. Babler Memorial State Park, Rockwoods Reservation and the Al Foster Trail all lie within the city, and many homes sit on large, tree-covered lots at the end of long drives. That means more shade, more falling limbs and leaves, and plenty of barns, detached garages and workshops that need roofs of their own.",
    ],
    notes: [
      { title: "Deep forest canopy", text: "Lots carved out of hardwood forest drop leaves, seed pods and branches on the roof all year. We look closely at valleys and gutters, where debris piles up and holds water against the shingles." },
      { title: "Barns and outbuildings", text: "Acreage properties often have a pole barn, shop or detached garage with a tired roof. Exposed-fastener or standing seam metal roofing is a durable choice for those buildings." },
      { title: "Hilltop and hollow homes", text: "Wildwood's terrain puts some homes on exposed ridges and others down in shaded hollows. Wind uplift is the bigger worry on the ridges, while moss and slow-drying shingles are the bigger worry in the hollows." },
    ],
    landmarks: ["Babler State Park", "Rockwoods Reservation", "the Wildwood Town Center", "Highway 100 and Route 109"],
    alsoServing: ["Grover", "Pond", "Glencoe"],
    nearby: ["eureka-mo", "ellisville-mo", "chesterfield-mo", "pacific-mo"],
    faqs: [
      { question: "Can you put a metal roof on my barn or shop in Wildwood?", answer: "Yes. We install metal roofing, including standing seam, on outbuildings as well as homes. Metal sheds leaves and snow well and holds up under the heavy tree cover common on Wildwood acreage, and we can talk through panel and color options during the free estimate." },
    ],
  },
  {
    slug: "ballwin-mo",
    city: "Ballwin",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63011", "63021"],
    milesFromOffice: 32,
    region: "West St. Louis County",
    blurb:
      "From the established subdivisions off Manchester Road and Holloway Road to the streets around Vlasis Park and The Pointe, we replace roofs, siding and gutters on homes all over Ballwin.",
    about: [
      "Ballwin dates to 1837, when John Ball renamed the town he had laid out along Manchester Road, which became St. Louis County's first official state road in 1839. For more than a century it stayed small: when Ballwin incorporated on December 29, 1950, it had about 750 residents. Today about 31,000 people live here, in more than 12,000 homes spread across neighborhoods on both sides of Manchester Road.",
      "Most of that growth came in subdivisions built after the city incorporated, so many Ballwin homes were built within a few decades of each other. A lot of them are on their second or third roof by now, and some carry more than one layer of shingles. Siding, soffits and gutters from the same era are often due at the same time as the roof.",
    ],
    notes: [
      { title: "Roofs on their second round", text: "Many Ballwin homes have already been reroofed once, sometimes right over the original shingles. We count the layers and check the decking before we price a tear-off." },
      { title: "Siding from the same era", text: "Original siding, trim and soffits on homes this age are often faded, cracked or soft. Pairing new siding with a roof replacement gives the whole exterior a matched look." },
      { title: "Mature yard trees", text: "Decades-old trees now shade many Ballwin yards and fill gutters every fall. We check fascia boards for rot when we replace gutters or a roof." },
    ],
    landmarks: ["Manchester Road", "Vlasis Park", "The Pointe at Ballwin Commons", "Holloway Road"],
    nearby: ["ellisville-mo", "manchester-mo", "clarkson-valley-mo", "valley-park-mo"],
    faqs: [
      { question: "Can new shingles go over the old roof on my Ballwin home?", answer: "Sometimes, but we usually recommend a full tear-off, especially on homes that already have two layers. Removing the old shingles lets us inspect and repair the decking and install new underlayment and flashing, and it is generally the best way to get the full benefit of Owens Corning's manufacturer warranty options." },
    ],
  },
  {
    slug: "ellisville-mo",
    city: "Ellisville",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63011", "63021", "63038"],
    milesFromOffice: 29,
    region: "West St. Louis County",
    blurb:
      "From the shops and offices on Manchester Road to neighborhoods near Bluebird Park and along Clarkson and Kiefer Creek Roads, we handle residential and commercial roofing, siding and gutters in Ellisville.",
    about: [
      "Ellisville was settled before 1837 by Captain James Harvey Ferris, near where Kiefer Creek Road meets Manchester Road today. A post office opened in 1843, the community incorporated as a village in 1932 to create a school district, and voters made it a fourth-class city in 1957. About 10,000 people live here now, with Manchester Road (Route 100) running east to west and Clarkson Road (Route 340) running north to south.",
      "The city's center of gravity is that Manchester Road corridor, lined with restaurants, shops and offices, many of them under flat or low-slope commercial roofs. Behind it are neighborhoods of single-family homes, along with creeks, walking trails and Bluebird Park, which at about 167 acres is the city's largest park.",
    ],
    notes: [
      { title: "Commercial roofs on Route 100", text: "Strip centers and offices along Manchester Road usually have flat or low-slope roofs with their own drainage and flashing issues. We offer commercial roofing alongside our residential work." },
      { title: "Creek-side lots", text: "Homes near the creeks and wooded trails around Bluebird Park get more shade and moisture. That can mean algae streaks and faster wear on north-facing slopes." },
      { title: "Matching an established street", text: "Ellisville neighborhoods have a settled, consistent look. The Owens Corning color visualizer on our shingle roofing page lets you preview colors on a photo of a similar home before you decide." },
    ],
    landmarks: ["Manchester Road", "Bluebird Park", "Clarkson Road", "Kiefer Creek Road"],
    nearby: ["ballwin-mo", "wildwood-mo", "clarkson-valley-mo"],
    faqs: [
      { question: "Do you roof businesses along Manchester Road in Ellisville?", answer: "Yes. We do commercial roofing as well as homes, including the flat and low-slope roofs common on retail and office buildings. We can inspect the existing roof, look for ponding water and failed seams, and lay out repair or replacement options." },
    ],
  },
  {
    slug: "chesterfield-mo",
    city: "Chesterfield",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63017", "63005"],
    milesFromOffice: 34,
    region: "West St. Louis County",
    blurb:
      "From hillside subdivisions off Olive Boulevard and Clarkson Road to the businesses in Chesterfield Valley along I-64, we replace roofs, install siding and handle commercial roofing throughout Chesterfield.",
    about: [
      "Chesterfield is one of the largest cities in St. Louis County, with about 50,000 residents, but it only incorporated in 1988 after several failed votes. The name dates to landowner Justus Post, who arrived in 1815. Interstate 64, still called Highway 40 locally, runs through the city, and Olive Boulevard (Route 340) and Route 141 carry much of the rest of its traffic.",
      "The city has two distinct halves. Chesterfield Valley, once known as Gumbo Flats, sits in the Missouri River floodplain; its levee failed on July 30, 1993, and after higher levees were built it filled in with retail, offices and the Spirit of St. Louis Airport. South of the valley, most homes sit on rolling, wooded hills, many of them large houses with complex rooflines.",
    ],
    notes: [
      { title: "Cut-up rooflines", text: "Large two-story homes here often have multiple gables, dormers and valleys, and every one of those is a place for leaks to start. We pay close attention to valley and wall flashing on these roofs." },
      { title: "Wind across the valley", text: "Storms crossing the wide-open Missouri River bottoms hit the bluffs and hillsides above the valley first. High-wind installation to manufacturer specs keeps shingles and ridge caps secure." },
      { title: "Low-slope commercial roofs", text: "The offices, warehouses and stores in Chesterfield Valley mostly sit under flat roofs. Our commercial roofing work covers inspections, repairs and full replacements." },
    ],
    landmarks: ["Chesterfield Valley", "Faust Park", "Olive Boulevard", "Interstate 64 (Highway 40)"],
    nearby: ["town-and-country-mo", "clarkson-valley-mo", "wildwood-mo", "creve-coeur-mo"],
    faqs: [
      { question: "Do I need my subdivision's approval to change shingle colors in Chesterfield?", answer: "Many Chesterfield subdivisions have trustees or an HOA with rules on exterior materials and colors, so check with yours before you choose. Once you know what's allowed, you can preview Owens Corning colors on a photo of a similar home with the visualizer on our shingle roofing page." },
    ],
  },
  {
    slug: "manchester-mo",
    city: "Manchester",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63011", "63021"],
    milesFromOffice: 35,
    region: "West St. Louis County",
    blurb:
      "From neighborhoods off Manchester Road and Highway 141 to streets near Schroeder Park and Hanna and Baxter Roads, we replace roofs, siding and gutters on homes across Manchester.",
    about: [
      "Manchester began as a settlement around a spring in the early 1800s and was named by an English settler after Manchester, England. It incorporated as a village in 1950 and became a fourth-class city in 1959. City Hall is in the Lyceum Building, which is listed on the National Register of Historic Places. About 18,000 people live here, where Highway 141 crosses Manchester Road.",
      "Manchester is a city of established neighborhoods and busy roads rather than open acreage. Its largest park, Paul A. Schroeder Park, covers 44 acres, and most of the rest is single-family streets with mature trees. Many homes here have reached the stage where the roof, siding and gutters are all aging together, which makes it worth planning the exterior as a whole.",
    ],
    notes: [
      { title: "Roof and siding together", text: "On a lot of Manchester homes, the siding and trim are as old as the shingles. Doing both at once means one crew and one set of flashing details where the roof meets the walls." },
      { title: "Low-slope porches and additions", text: "Back porches, carports and room additions are often built with a flatter pitch than the main roof. Those sections need different materials than standard shingles to stay dry." },
      { title: "Gutters under old trees", text: "Mature trees along Manchester's streets mean clogged, overflowing gutters that can rot fascia boards. New gutters are a natural part of a roof replacement here." },
    ],
    landmarks: ["Manchester Road", "Highway 141", "Paul A. Schroeder Park", "Manchester City Hall in the Lyceum Building"],
    nearby: ["ballwin-mo", "town-and-country-mo", "des-peres-mo", "valley-park-mo"],
    faqs: [
      { question: "Should I replace my siding at the same time as my roof?", answer: "If both are near the end of their life, doing them together is usually simpler and lets the new flashing where the roof meets the walls be tied in properly. If only one needs work, there's no reason to replace both. We'll tell you honestly which one is actually due." },
    ],
  },
  {
    slug: "clarkson-valley-mo",
    city: "Clarkson Valley",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63005"],
    milesFromOffice: 31,
    region: "West St. Louis County",
    blurb:
      "From the wooded lots along Kehrs Mill Road to subdivisions off Clarkson Road and Valley Road, we replace and repair roofs on Clarkson Valley's large homes and handle siding and gutters too.",
    about: [
      "Clarkson Valley is a small, almost entirely residential city of about 2,600 people. It incorporated as a village in 1950 and became a fourth-class city in 1989. Clarkson Road runs along much of its eastern edge and Kehrs Mill Road cuts diagonally across it, and the whole city is made up of fourteen subdivisions, each governed by its own recorded trust indenture and board of trustees.",
      "The city describes itself as rolling hills and valleys under towering trees, with spacious lots. That means big homes, often with large or steep roof areas, set among tall trees that shade the shingles and fill the gutters, with each subdivision keeping its own look.",
    ],
    notes: [
      { title: "Towering trees overhead", text: "Tall trees close to the house shade the roof and drop limbs during storms. We check for impact damage, punctures and soft spots around valleys after a big wind." },
      { title: "Large, steep roof areas", text: "Bigger homes on acre lots often have steep pitches and a lot of square footage. Proper underlayment, ventilation and flashing matter more as the roof gets larger." },
      { title: "Subdivision trust indentures", text: "Every Clarkson Valley subdivision has its own indenture and trustees. Check with yours about any material or color requirements before picking a new roof." },
    ],
    landmarks: ["Kehrs Mill Road", "Clarkson Road", "Forest Hills Country Club", "Marquette High School"],
    nearby: ["chesterfield-mo", "ellisville-mo", "ballwin-mo", "wildwood-mo"],
    faqs: [
      { question: "Do I need my trustees' approval before replacing my roof in Clarkson Valley?", answer: "Clarkson Valley's subdivisions each have a trust indenture and board of trustees, so check with yours before choosing materials and colors. We're happy to give you product names, color samples and specs to share with them." },
    ],
  },
  {
    slug: "town-and-country-mo",
    city: "Town and Country",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63131", "63017"],
    milesFromOffice: 40,
    region: "West St. Louis County",
    blurb:
      "From estate homes on wooded lots near Clayton and Mason Roads to neighborhoods along Route 141 and Interstate 64, we install shingle, metal and specialty roofing throughout Town and Country.",
    about: [
      "Town and Country was a farming area called Altheim as early as 1886. It incorporated as a village in 1950 and re-incorporated as a fourth-class city 25 years later. About 11,600 people live here today. The city is home to Maryville University, Missouri Baptist Medical Center, the Principia's 360-acre campus and Bellerive Country Club, which hosted the 1965 U.S. Open and the 1992 and 2018 PGA Championships.",
      "The city was built around larger residential lots, and much of it still feels that way: big homes set back from Clayton Road, Mason Road and Route 141, often surrounded by trees. These houses tend to have large, complex roofs, and owners here often want premium architectural shingles or metal accents that match the scale and style of the house.",
    ],
    notes: [
      { title: "Multi-level estate roofs", text: "Large homes often have several roof planes, turrets, dormers and wall transitions. Each one needs careful flashing, and we take time to look at all of them before quoting." },
      { title: "Metal accent roofs", text: "Standing seam metal works well over porches, bay windows and entryways on a shingle roof. It adds a finished look and sheds water well on low-slope sections." },
      { title: "Shade on wooded lots", text: "Homes tucked among trees stay shaded much of the day, which slows drying after rain. Algae-resistant shingles and good ventilation help a roof hold its color and last longer." },
    ],
    landmarks: ["Clayton Road", "Route 141", "Interstate 64 and Interstate 270", "Maryville University"],
    nearby: ["chesterfield-mo", "des-peres-mo", "creve-coeur-mo", "manchester-mo"],
    faqs: [
      { question: "Can you add standing seam metal accents to a shingle roof in Town and Country?", answer: "Yes. We install standing seam metal, and it's a popular way to cover porches, bay windows and low-slope sections on homes with shingle roofs. We'll help you pick a metal color that works with your Owens Corning shingles so the two read as one design." },
    ],
  },
  {
    slug: "des-peres-mo",
    city: "Des Peres",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63131", "63122"],
    milesFromOffice: 40,
    region: "West St. Louis County",
    blurb:
      "From established neighborhoods off Manchester Road and Ballas Road to homes near Des Peres Park and West County Center, we replace roofs, siding and gutters across Des Peres.",
    about: [
      "Des Peres takes its name from the River des Peres, French for \"the Fathers,\" a nod to early Jesuit missionaries. German immigrants and families from Virginia and the Carolinas settled the area in the 1800s, and the town was incorporated by a St. Louis County Court order in April 1934. West County Center opened here in 1969 near Interstate 270 and Manchester Road, and about 9,200 people live in the city today.",
      "Des Peres is mostly settled, tree-lined residential streets with homes from many decades, set around six city parks and conservation areas. Mature trees mean gutters that fill fast, and older homes often carry original attic setups that weren't built with modern ventilation in mind. Both are worth fixing when the roof is replaced.",
    ],
    notes: [
      { title: "Gutters that overflow", text: "Heavy leaf fall from mature trees can overwhelm undersized or sagging gutters and send water into fascia and foundations. We replace gutters along with roofs or on their own." },
      { title: "Attic ventilation in older homes", text: "Many older homes have too little intake or exhaust venting, which cooks shingles from underneath. A replacement is the right time to balance the attic ventilation." },
      { title: "Roofs of many vintages", text: "Des Peres streets mix homes built decades apart, so roof shapes and materials vary house to house. We look at decking, flashing and past repairs before quoting each one." },
    ],
    landmarks: ["West County Center", "Manchester Road", "Des Peres Park", "Interstate 270"],
    nearby: ["kirkwood-mo", "town-and-country-mo", "manchester-mo"],
    faqs: [
      { question: "My Des Peres home has big trees and constantly clogged gutters. What should I do?", answer: "Start by making sure the gutters and downspouts are sized and pitched for the amount of water and debris they get. We install gutters and can talk through options that suit heavy tree cover. If the fascia behind the old gutters has rotted, we'll replace that wood before hanging new ones." },
    ],
  },
// stl-south
  {
    slug: "kirkwood-mo",
    city: "Kirkwood",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63122"],
    milesFromOffice: 38,
    region: "West St. Louis County",
    blurb:
      "From the older homes on the tree-lined blocks around Downtown Kirkwood and the train station to postwar streets near I-270 and Manchester Road, we replace, repair and side homes across Kirkwood.",
    about: [
      "Kirkwood was platted in the 1850s along the railroad and is often called the first planned suburb west of the Mississippi River. Its 1893 Kirkwood Station still serves Amtrak, the downtown business district is listed on the National Register of Historic Places, and today about 29,000 people live in the city, which runs from Manchester Road down to I-44.",
      "Kirkwood has been a Tree City USA community for more than 30 years, and the big oaks and maples that make its neighborhoods so pleasant also drop limbs, leaves and shade on roofs. Combine that with homes dating back to the late 1800s and early 1900s, and many Kirkwood roofs need more than new shingles: decking repairs, chimney flashing and gutters that can handle the leaf load.",
    ],
    notes: [
      { title: "Century-old framing", text: "Homes near downtown often have plank decking, old chimneys and several generations of repairs. We inspect the deck and flashing before quoting so the scope is clear up front." },
      { title: "Mature canopy overhead", text: "Large street and yard trees keep roofs shaded and damp, which feeds moss and clogs valleys. Trimming back overhanging limbs and adding good ventilation helps a new roof last." },
      { title: "Additions and mixed rooflines", text: "Many older Kirkwood houses have rear additions or dormers added decades apart. Those transitions are where leaks start, so we rebuild the flashing where old and new roofs meet." },
    ],
    landmarks: ["Downtown Kirkwood", "Kirkwood Station", "Kirkwood Park", "Kirkwood Road and Manchester Road"],
    nearby: ["des-peres-mo", "crestwood-mo", "webster-groves-mo", "sunset-hills-mo"],
    faqs: [
      { question: "Do I need to replace the gutters on my older Kirkwood home when I get a new roof?", answer: "Not always, but it is worth checking at the same time. Heavy leaf drop from mature trees wears gutters out faster, and older gutters are often undersized or pulling away from the fascia. We can look at them during your roof estimate and tell you whether they are worth keeping or whether new seamless gutters and guards make more sense." },
    ],
  },
  {
    slug: "valley-park-mo",
    city: "Valley Park",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63088"],
    milesFromOffice: 32,
    region: "West St. Louis County",
    blurb:
      "Between the Meramec River levee and the hills above Highway 141, we replace, repair and side homes all over Valley Park, from the older streets near Front Street to the Peerless Park area.",
    about: [
      "Valley Park grew up as a railroad town on the north bank of the Meramec River and incorporated in 1917. The river has shaped it ever since: an early-1900s flood took out the main bridge and several factories, and the Meramec Valley levee finished in 2005 has protected most of town during later floods, including the major ones of 2015 and 2017. About 6,900 people live here today.",
      "The ground rises from the river bottom to a central ridge and bluffs along the Meramec, so homes sit at very different elevations and exposures. Housing ranges from 1930s houses near the old town center to 1960s and 1970s ranches in the Peerless Park area, which Valley Park annexed in 2010, plus newer villas and subdivisions. That means everything from steep older roofs to first-time replacements.",
    ],
    notes: [
      { title: "River valley humidity", text: "Homes close to the Meramec stay damp longer after rain and fog. Proper attic ventilation and ice-and-water underlayment in the valleys help keep moisture out of the decking." },
      { title: "Exposed ridge and bluff homes", text: "Houses up on the ridge and bluffs catch more wind than those down in the valley. We install shingles to the manufacturer's high-wind specifications, which matters most on those exposed lots." },
      { title: "Mid-century ranches due", text: "Many ranch homes from the 1960s and 1970s are on their second or third roof. Low-slope sections and old vent boots are common leak points we replace during a tear-off." },
    ],
    landmarks: ["the Meramec River", "Highway 141 and I-44", "Front Street", "Lone Elk Park"],
    nearby: ["manchester-mo", "kirkwood-mo", "fenton-mo", "ballwin-mo"],
    faqs: [
      { question: "My Valley Park home is behind the levee. Does that change anything about my roof?", answer: "The levee protects against river flooding, not the wind, hail and heavy rain that reach a roof. What does matter near the river is moisture: homes in the valley tend to stay damp longer, so good attic ventilation and quality underlayment are worth asking about. We can check both during an estimate." },
    ],
  },
  {
    slug: "fenton-mo",
    city: "Fenton",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63026"],
    milesFromOffice: 35,
    region: "West St. Louis County",
    blurb:
      "From Old Towne Fenton along the Meramec River to the subdivisions off Highway 141 and Gravois Road (Route 30), we replace, repair and side homes all over Fenton.",
    about: [
      "Fenton was founded in 1818 on the Meramec River, but it stayed unincorporated for about 130 years and only became a city in 1948. The original eight-block plat is now Old Towne Fenton. The city of about 4,000 calls itself the City of Parks, and the former Chrysler assembly plants that opened here in 1959 were a major employer until they closed in 2008 and 2009.",
      "Many Fenton subdivisions date from the later decades of the 20th century, which means a lot of homes are on their second roof or due for one. Many of those houses have the complex gables, hip sections and skylights common in 1980s and 1990s construction. The Fenton ZIP code also covers unincorporated neighborhoods around the city, including Murphy across the line in Jefferson County.",
    ],
    notes: [
      { title: "1980s and 1990s rooflines", text: "Homes from that era often have multiple gables, valleys and skylights. Each one is a potential leak point, so we pay close attention to valley metal and skylight flashing on replacements." },
      { title: "Meramec flood memory", text: "The December 2015 flood hit low ground along the river in Fenton hard. If a home near the river took water, a roof and attic check for lingering moisture is a smart step during repairs." },
      { title: "Second-roof subdivisions", text: "Original shingles from the 1990s are now past their typical life. Curling, granule loss and lifted tabs are signs it is time to replace rather than patch." },
    ],
    landmarks: ["Old Towne Fenton", "the Meramec River", "Highway 141 and Gravois Road", "Fenton City Park"],
    alsoServing: ["Murphy"],
    nearby: ["valley-park-mo", "sunset-hills-mo", "high-ridge-mo", "arnold-mo"],
    faqs: [
      { question: "Should I replace the skylights when I replace the roof on my Fenton home?", answer: "If the skylights are original to a 1980s or 1990s house, it is usually worth it. Old skylight seals and flashing often fail before the shingles do, and replacing them during a tear-off avoids cutting into a brand-new roof later. We can look at their condition and give you both options in your estimate." },
    ],
  },
  {
    slug: "sunset-hills-mo",
    city: "Sunset Hills",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63127", "63128"],
    milesFromOffice: 37,
    region: "West St. Louis County",
    blurb:
      "From wooded hills off Gravois Road and Lindbergh Boulevard down to the Meramec River bluffs, we replace, repair and side homes throughout Sunset Hills.",
    about: [
      "Sunset Hills incorporated in 1957 and grew through a series of 1990s annexations that pushed it south of Gravois and west of I-270 all the way to the Meramec River. About 9,200 people live here now, around Laumeier Sculpture Park and the corridors of Lindbergh Boulevard, Watson Road, I-44 and I-270.",
      "The city is hilly and heavily wooded, with 1950s brick ranches on large lots alongside newer estate homes. On December 31, 2010, an EF3 tornado tore through a few blocks around Lindbergh Boulevard, destroying homes and businesses. Big lots and tall trees mean long, exposed roof spans, falling limbs and gutters that fill fast every fall.",
    ],
    notes: [
      { title: "Large, wooded lots", text: "Homes set among tall oaks see more limb damage and debris than typical subdivisions. After a storm, a quick inspection can catch punctured shingles before they leak." },
      { title: "Big estate rooflines", text: "Larger custom homes often have steep pitches, turrets and many valleys. Those roofs reward careful flashing work and are good candidates for designer shingles or standing seam metal accents." },
      { title: "Hillside wind exposure", text: "Houses on ridges and slopes above the Meramec take more wind than sheltered streets. High-wind installation to manufacturer specs helps the shingles stay put." },
    ],
    landmarks: ["Laumeier Sculpture Park", "Lindbergh Boulevard", "Gravois Road and I-270", "the Meramec River"],
    nearby: ["crestwood-mo", "kirkwood-mo", "fenton-mo", "valley-park-mo"],
    faqs: [
      { question: "Is a metal roof a good fit for a large, wooded Sunset Hills property?", answer: "It can be. Standing seam metal sheds leaves and pine needles well and holds up to falling twigs better than most shingles, though a large limb can still dent it. Many homeowners use metal on porches or low sections and architectural shingles on the main roof, and we can price both ways." },
    ],
  },
  {
    slug: "webster-groves-mo",
    city: "Webster Groves",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63119"],
    milesFromOffice: 40,
    region: "West St. Louis County",
    blurb:
      "From Queen Anne homes near Old Webster and Webster Park to the bungalows and ranches off Big Bend Boulevard and Lockwood Avenue, we replace, repair and side homes all over Webster Groves.",
    about: [
      "Webster Groves formed in 1896 when Webster, Old Orchard, Webster Park, Tuxedo Park and Selma merged into one city. Developers in the 1890s promoted it as the Queen of the Suburbs, and the name stuck. Today about 24,000 people live here, home to Webster University, Eden Theological Seminary and several National Register historic districts, including Old Webster, Central Webster and Webster Park.",
      "Webster Groves is known for its tree-lined streets, and its housing runs from 1850s homes to large Victorian and Queen Anne houses to Craftsman bungalows, Tudors and later ranches. Older homes here often have steep, complicated roofs with turrets, dormers and tall chimneys, all under a heavy tree canopy that keeps roofs shaded and gutters full.",
    ],
    notes: [
      { title: "Victorian and Queen Anne roofs", text: "Turrets, dormers and steep intersecting gables need careful hand work and custom flashing. We plan those details before tear-off so the finished roof suits the house." },
      { title: "Tall brick chimneys", text: "Many older homes have chimneys that have been patched for decades. We check the crown and replace step and counter flashing while the roof is open." },
      { title: "Shade, moss and leaves", text: "A dense canopy keeps north-facing slopes damp and loads valleys with leaves. Good ventilation, clear valleys and gutter guards make a real difference here." },
    ],
    landmarks: ["Old Webster", "Webster University", "Big Bend Boulevard", "Lockwood Avenue"],
    alsoServing: ["Affton"],
    nearby: ["kirkwood-mo", "crestwood-mo", "sunset-hills-mo"],
    faqs: [
      { question: "Can I put architectural shingles on a historic Webster Groves home?", answer: "In most cases, yes. Owens Corning makes architectural and designer shingles in colors that work well on Victorian, Tudor and Craftsman homes, and you can preview them on a photo of a similar house with the color visualizer on our shingle roofing page. If your home is in a locally designated historic district, check with the City of Webster Groves about any exterior guidelines before you choose." },
      { question: "What do you do about old box gutters or built-in gutters?", answer: "Some older homes have gutters built into the roof edge, and when they leak they can rot the fascia and soffit. Depending on their condition, we can reline them or convert them to new seamless gutters. We will show you what we find and explain the options in the estimate." },
    ],
  },
  {
    slug: "creve-coeur-mo",
    city: "Creve Coeur",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63141", "63146"],
    milesFromOffice: 43,
    region: "West St. Louis County",
    blurb:
      "From mid-century ranches in Ladue Estates to newer homes off Olive Boulevard and I-270, we replace, repair and side homes all over Creve Coeur.",
    about: [
      "Creve Coeur, French for “heartbreak,” incorporated in 1949 and grew quickly once I-270 and Highway 40 were built. About 19,000 people live here today, along with the Bayer campus, the Donald Danforth Plant Science Center, Missouri Baptist University and Conway Park, which has two cabins more than 200 years old.",
      "Much of Creve Coeur's housing dates to the 1950s and 1960s, including Ladue Estates, a well-known mid-century modern neighborhood. Many of those ranches sit on large, tree-covered lots, and some are being replaced by much larger new homes. That gives Creve Coeur two very different roofing questions: how to re-roof a low, wide mid-century house well, and how to protect a large new one.",
    ],
    notes: [
      { title: "Low-slope mid-century roofs", text: "Mid-century modern homes often have very low pitches or flat sections that standard shingles can't handle. Those areas need a low-slope membrane or standing seam metal instead." },
      { title: "Long ranch rooflines", text: "Wide, single-story ranches have a lot of roof area relative to the house. Balanced intake and exhaust ventilation keeps those long attics cooler and helps shingles last." },
      { title: "Teardown neighbors", text: "When a neighboring lot is rebuilt, construction traffic and new drainage can affect your gutters and roof edges. It is a good time to make sure your own gutters and downspouts are sized right." },
    ],
    landmarks: ["Olive Boulevard", "I-270 and Highway 40", "Conway Park", "the Danforth Plant Science Center"],
    nearby: ["town-and-country-mo", "maryland-heights-mo", "chesterfield-mo", "des-peres-mo"],
    faqs: [
      { question: "How do you roof a mid-century modern home in Creve Coeur with a nearly flat roof?", answer: "Shingles need enough slope to shed water, so very low-pitch or flat sections get a low-slope membrane or standing seam metal, while steeper sections can take shingles. Standing seam also suits the clean lines of many mid-century designs. We will measure the pitch of each section and recommend the right material for each one." },
    ],
  },
  {
    slug: "crestwood-mo",
    city: "Crestwood",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63126"],
    milesFromOffice: 38,
    region: "West St. Louis County",
    blurb:
      "From the postwar ranch streets off Watson Road (old Route 66) to the neighborhoods around Whitecliff Park and Grant's Trail, we replace, repair and side homes all over Crestwood.",
    about: [
      "Crestwood began when homeowners in the Crestwood subdivision incorporated as a village in 1947, and it became a city soon after. Its growth followed Watson Road, which carried Route 66 through town, and the suburban boom of the 1950s and 1960s. About 12,400 people live here today, with Whitecliff Park, Grant's Trail and the historic Sappington Cemetery nearby.",
      "Most Crestwood homes were built from the 1940s through the 1960s, so the city is full of brick ranches, split-levels and a few mid-century modern subdivisions such as Crestwood Hills. Those houses are simple to roof in principle, but many are now on their third or fourth roof, and the original decking, vents and gutters have seen decades of wear.",
    ],
    notes: [
      { title: "Brick ranch re-roofs", text: "Single-story brick ranches are the backbone of Crestwood. A full tear-off lets us check decades-old decking and replace soft spots before new shingles go on." },
      { title: "Old attic ventilation", text: "Postwar homes were often built with only a few small vents. Adding ridge and soffit ventilation during a replacement helps with summer heat and winter moisture." },
      { title: "Carports and porch roofs", text: "Low-pitch carports, patios and porch roofs from the 1950s are common leak spots. They usually need a low-slope material rather than standard shingles." },
    ],
    landmarks: ["Watson Road", "Whitecliff Park", "Grant's Trail", "Sappington Road"],
    alsoServing: ["Sappington"],
    nearby: ["sunset-hills-mo", "webster-groves-mo", "kirkwood-mo"],
    faqs: [
      { question: "My Crestwood ranch has two layers of shingles. Can you roof over them?", answer: "We recommend a full tear-off instead. Removing old layers lets us inspect and repair the decking, install proper underlayment and flashing, and keep the extra weight off the framing. Owens Corning manufacturer warranty options also depend on a correct installation, which starts with a clean deck." },
    ],
  },
  {
    slug: "maryland-heights-mo",
    city: "Maryland Heights",
    state: "MO",
    county: "St. Louis",
    kind: "city",
    zips: ["63043", "63146"],
    milesFromOffice: 47,
    region: "West St. Louis County",
    blurb:
      "From subdivisions off Dorsett Road and McKelvey Road to homes near Creve Coeur Lake and the I-270 and Page Avenue corridor, we replace, repair and side homes across Maryland Heights.",
    about: [
      "Maryland Heights is one of St. Louis County's younger cities, incorporated in 1985, though neighborhoods here were built long before that. About 28,000 people live here today. Dorsett Road serves as the city's main street, and the city is also home to Westport Plaza, the Hollywood Casino Amphitheatre and Creve Coeur Lake Memorial Park, St. Louis County's first park.",
      "Residential Maryland Heights is mostly a network of subdivisions and cul-de-sacs built in the 1960s and 1970s, with ranches, split-levels and colonial-style two-stories, plus many apartment and condo communities. The western side runs down to the Missouri River bottoms and Creve Coeur Lake. On March 14, 2025, an EF-2 tornado tracked from Chesterfield northeast through Maryland Heights, a reminder that storms here can be severe.",
    ],
    notes: [
      { title: "1960s and 1970s two-stories", text: "Colonial-style homes from this era have tall walls and large, simple roof planes that catch the wind. High-wind installation to manufacturer specs helps keep shingles on." },
      { title: "Condo and multi-family roofs", text: "Many communities here are condos or townhomes with shared roofs. We also do commercial roofing, so we can work with an association on larger buildings as well as single homes." },
      { title: "Open river-bottom weather", text: "Storms crossing the flat Missouri River bottoms hit the western side of town with little to slow them down. After a hail or wind event, a HAAG-certified inspection shows whether there is real damage." },
    ],
    landmarks: ["Dorsett Road", "Creve Coeur Lake", "Westport Plaza", "I-270 and Page Avenue"],
    nearby: ["creve-coeur-mo", "chesterfield-mo", "st-charles-mo"],
    faqs: [
      { question: "Can you re-roof a condo or townhome building in Maryland Heights?", answer: "Yes. For shared roofs, the association or its board usually makes the decision and coordinates the work, so we can give the board an estimate for the whole building. If you own a single unit, check with your association first about who is responsible for the roof and any color or material requirements." },
    ],
  },
// jefferson
  {
    slug: "house-springs-mo",
    city: "House Springs",
    state: "MO",
    county: "Jefferson",
    kind: "community",
    zips: ["63051"],
    milesFromOffice: 32,
    region: "Jefferson County",
    blurb:
      "From homes near the Route 30, MM and W crossroads to houses tucked along Head's Creek and the wooded roads around them, we replace, repair and side homes throughout House Springs.",
    about: [
      "House Springs is one of the oldest settlements in northern Jefferson County. It is named for Adam House, who settled near a spring here in the 1790s, and a post office has operated under the House Springs name since 1833. The community never incorporated; it centers on Route 30 where Routes MM and W meet, right next to the city of Byrnes Mill.",
      "Because the area filled in over a long stretch of time, the houses along a single road can be decades apart in age, and each roof has its own history. One may still have its first layer of shingles, while the next has been overlaid once or twice. We look at every House Springs roof on its own terms, from the decking and vents to the flashing, rather than assuming what's up there.",
    ],
    notes: [
      { title: "Neighbors decades apart", text: "Homes of very different ages sit side by side here, so one house may need a simple reroof while the one next door needs new decking. We check before we quote." },
      { title: "Overlays hiding problems", text: "A second layer of shingles can hide soft decking and rusted flashing. A full tear-off lets us see the wood and fix it before the new Owens Corning shingles go on." },
      { title: "Detached garages and shops", text: "Many properties have a separate garage or workshop with its own aging roof. Metal roofing, including standing seam, is a durable option for outbuildings as well as houses." },
    ],
    landmarks: ["Missouri Route 30", "the Route MM and Route W junction", "Head's Creek"],
    nearby: ["byrnes-mill-mo", "high-ridge-mo", "cedar-hill-mo", "eureka-mo"],
    faqs: [
      { question: "Can you roof my detached garage or workshop in House Springs at the same time as the house?", answer: "Yes. Doing both at once means one inspection and one crew visit, and the roofs can match. Some homeowners choose shingles on the house and metal roofing on the outbuilding for durability; we can price both options so you can compare." },
    ],
  },
  {
    slug: "high-ridge-mo",
    city: "High Ridge",
    state: "MO",
    county: "Jefferson",
    kind: "community",
    zips: ["63049"],
    milesFromOffice: 33,
    region: "Jefferson County",
    blurb:
      "Up along High Ridge Boulevard and Route 30, and down the hollows toward Brennan Road and the creeks below, we handle roof replacement, roof repair and siding for High Ridge homes.",
    about: [
      "High Ridge takes its name from its lofty elevation, and a post office has used the name since 1856. The unincorporated community, home to about 4,200 people at the 2020 census, sits on high ground that the Meramec River wraps around to the west, north and east. The ridge is capped with sandstone and is part of the Burlington Escarpment, and creeks such as Antire, Williams and Saline drain off its sides.",
      "That geography splits High Ridge roofs into two groups. Houses near the crest along old Gravois Road take the full force of wind with little in the way to slow it down. Homes down in the wooded hollows are sheltered from wind but stay shaded and damp longer after rain, which is where moss, algae streaks and clogged gutters tend to show up first.",
    ],
    notes: [
      { title: "Exposed ridgetop roofs", text: "Homes on the crest catch strong gusts during spring and summer storms. We install shingles to Owens Corning's high-wind specifications, which matters most on exposed lots like these." },
      { title: "Damp, shaded hollows", text: "Lots below the ridge can stay shaded most of the day, so shingles dry slowly and grow moss or dark streaks. We check for soft spots and talk through shingle options that hold up in shade." },
      { title: "Runoff down steep lots", text: "Water moves fast on hillside properties. Properly sized gutters and downspouts that carry water away from the foundation protect both the roofline and the yard below." },
    ],
    landmarks: ["High Ridge Boulevard (old Gravois Road)", "Missouri Route 30", "Brennan Road", "the Meramec River"],
    nearby: ["house-springs-mo", "byrnes-mill-mo", "fenton-mo", "arnold-mo"],
    faqs: [
      { question: "My house sits right on top of the ridge in High Ridge. Does it need a different kind of roof?", answer: "Not a different roof, but the installation details matter more. Using the manufacturer's high-wind nailing pattern, sealed starter strips and secure ridge caps helps shingles stay put in strong gusts. If you're considering metal, standing seam roofing is another option that handles wind well." },
    ],
  },
  {
    slug: "cedar-hill-mo",
    city: "Cedar Hill",
    state: "MO",
    county: "Jefferson",
    kind: "community",
    zips: ["63016"],
    milesFromOffice: 31,
    region: "Jefferson County",
    blurb:
      "Along the Route 30 four-lane, out Cedar Hill Road past Northwest High School and down to the bends of the Big River, we repair and replace roofs and siding on Cedar Hill homes.",
    about: [
      "Cedar Hill is an unincorporated community in northwest Jefferson County, with about 1,900 residents at the 2020 census. It was named for the cedar trees near its elevated town site, and its post office dates to 1868. The Big River, a northward-flowing tributary of the Meramec, forms the community's southern and western edges, and the site of an old mill and dam still marks the river here.",
      "Evergreens and river air shape the roofs in Cedar Hill. Cedars and pines planted close to a house drop needles that collect in roof valleys and behind chimneys, holding moisture against the shingles all year. Homes on lower ground near the Big River also deal with humid summer air, which makes good attic ventilation important for keeping decking dry and shingles lasting.",
    ],
    notes: [
      { title: "Needles in the valleys", text: "Cedar and pine needles pile up where roof planes meet and around chimneys. Left there, they trap water and wear out shingles early, so we clear and check those spots on every inspection." },
      { title: "Humid air near the river", text: "Moist air from the Big River bottoms can condense in a poorly vented attic. We look at intake and exhaust ventilation when we quote a new roof, not just the shingles." },
      { title: "Branches rubbing the roof", text: "Evergreen limbs that touch the roof scrape granules off in every wind. Trimming them back before a replacement protects the new shingles." },
    ],
    landmarks: ["Missouri Route 30", "Cedar Hill Road", "Northwest High School", "the Big River"],
    nearby: ["house-springs-mo", "byrnes-mill-mo", "high-ridge-mo", "hillsboro-mo"],
    faqs: [
      { question: "Should I trim the cedars around my Cedar Hill home before getting a new roof?", answer: "It's a good idea. Branches that touch or hang over the roof scrape shingles and keep debris on the surface, which shortens a roof's life. We can point out which limbs are a problem during the estimate so you can have them trimmed before installation." },
    ],
  },
  {
    slug: "byrnes-mill-mo",
    city: "Byrnes Mill",
    state: "MO",
    county: "Jefferson",
    kind: "city",
    zips: ["63051"],
    milesFromOffice: 33,
    region: "Jefferson County",
    blurb:
      "From the Big River and the old mill site in Byrnes Mill City Park to the homes along Highway W, we replace and repair roofs and install siding and gutters across Byrnes Mill.",
    about: [
      "Byrnes Mill is a young city with old roots. It incorporated in 1986, but the name goes back to the mill that the family of Patrick C. Byrnes, who came from Ireland in 1849, built on the Big River. The mill no longer stands, though its ruins and the old dam can still be seen in Byrnes Mill City Park. The city covers about five square miles and had about 3,200 residents at the 2020 census.",
      "The houses in Byrnes Mill range from older homes that were here long before the city formed to newer houses built since. Many sit on hilly, tree-lined lots near the river. For homeowners that often means replacing more than shingles: fascia, soffits and siding that have taken years of shade and weather tend to wear out around the same time as the roof.",
    ],
    notes: [
      { title: "Roof and siding together", text: "When the roof and siding are both near the end of their life, replacing them together lets the flashing, trim and drip edge tie in cleanly. It also means one project instead of two." },
      { title: "Worn fascia and soffits", text: "Rotted fascia boards and loose soffit panels let water and animals into the attic. We replace damaged wood before new gutters go back up." },
      { title: "Porch and addition roofs", text: "Lower-slope porch roofs and later additions often leak where they meet the main house. We pay close attention to those joints and use the right materials for low pitches." },
    ],
    landmarks: ["Byrnes Mill City Park", "the Big River", "Highway W"],
    nearby: ["house-springs-mo", "high-ridge-mo", "cedar-hill-mo", "eureka-mo"],
    faqs: [
      { question: "Can you replace the siding on my Byrnes Mill home at the same time as the roof?", answer: "Yes. We do both roofing and siding, and doing them together lets us coordinate the flashing and trim where the wall meets the roof. You can try Owens Corning shingle colors on a photo of a similar house with the visualizer on our shingle roofing page to help pick a combination that works." },
    ],
  },
  {
    slug: "hillsboro-mo",
    city: "Hillsboro",
    state: "MO",
    county: "Jefferson",
    kind: "city",
    zips: ["63050"],
    milesFromOffice: 41,
    region: "Jefferson County",
    blurb:
      "Around the Jefferson County Courthouse, along Business 21 through town and out toward Jefferson College and Raintree Plantation, we replace, repair and side homes in and around Hillsboro.",
    about: [
      "Hillsboro has been Jefferson County's seat since 1839. The town was first called Monticello, after Thomas Jefferson's home, and when the post office rejected that name it became Hillsboro, the English equivalent. It sits at about 770 feet of elevation. Jefferson College's main campus covers more than 400 acres just north of town, and a Route 21 bypass completed in 2008 now carries through traffic south of downtown.",
      "Hillsboro grew from about 2,800 residents in 2010 to about 3,500 in 2020, so it has a clear mix of older and newer homes. Houses near the courthouse and the old Route 21 corridor often have steeper roofs, chimneys and years of repairs. The newer homes on the edges of town are more likely to be on their first roof, which is a good time to start keeping track of its age.",
    ],
    notes: [
      { title: "Older homes near downtown", text: "Houses close to the courthouse may have chimneys, several shingle layers or original board decking. We check what's underneath before we price the job." },
      { title: "Newer homes, first roofs", text: "Homes built in the last couple of decades are starting to show wear on their original builder-grade shingles. A replacement with Owens Corning shingles comes with manufacturer warranty options." },
      { title: "Hilltop exposure", text: "Much of Hillsboro sits on higher ground, so strong storm winds can lift shingle edges. We install to the manufacturer's high-wind specifications." },
    ],
    landmarks: ["the Jefferson County Courthouse", "Jefferson College", "Business Route 21", "the Sandy Creek Covered Bridge"],
    alsoServing: ["Raintree Plantation"],
    nearby: ["de-soto-mo", "cedar-hill-mo", "byrnes-mill-mo", "imperial-mo"],
    faqs: [
      { question: "Do you work outside Hillsboro city limits, like in Raintree Plantation?", answer: "Yes. We serve homes inside the city and in the communities around it, including Raintree Plantation, which is built around a group of lakes northwest of town. If your neighborhood has a homeowners or property owners association, check with it about any color or material requirements before you choose shingles." },
    ],
  },
  {
    slug: "de-soto-mo",
    city: "De Soto",
    state: "MO",
    county: "Jefferson",
    kind: "city",
    zips: ["63020"],
    milesFromOffice: 41,
    region: "Jefferson County",
    blurb:
      "From the older streets around downtown and the Melba Theater to homes along Joachim Creek and out toward Route 21 and Route 110, we repair and replace roofs and siding across De Soto.",
    about: [
      "De Soto is a railroad town. It was platted in 1857, the year the St. Louis and Iron Mountain Railroad reached it, named for explorer Hernando de Soto, and incorporated in 1869. Its many artesian wells earned it the nickname \"Fountain City,\" and its spring water was shipped to the 1904 World's Fair in St. Louis. Today it is home to about 6,400 people along Joachim Creek in southwest Jefferson County.",
      "On May 6, 2003, a tornado struck De Soto, demolishing the junior high gymnasium, damaging homes and snapping trees across town. Many of the roofs replaced after that storm are now more than 20 years old. Add the town's older railroad-era homes, and a lot of De Soto roofs are due for a close look.",
    ],
    notes: [
      { title: "Post-2003 roofs aging out", text: "Roofs replaced after the 2003 tornado are reaching the age where granule loss, cracked seals and brittle shingles show up. An inspection tells you whether you have a few years left or should plan a replacement." },
      { title: "Railroad-era framing", text: "The oldest homes in town often have plank board decking and framing that doesn't match modern sizes. We plan for that during tear-off so the new roof sits flat and nails hold." },
      { title: "Heavy rain along Joachim Creek", text: "Downpours here can be intense, and water needs a clear path off the roof and away from the house. Seamless gutters with well-placed downspouts keep runoff from pooling at the foundation." },
    ],
    landmarks: ["Downtown De Soto", "the Melba Theater", "Joachim Creek", "Missouri Route 21"],
    nearby: ["hillsboro-mo", "cedar-hill-mo", "byrnes-mill-mo"],
    faqs: [
      { question: "My De Soto roof was replaced after the 2003 tornado. Is it time to replace it again?", answer: "It may be. Many shingles installed around that time were rated for roughly 20 to 30 years, and Missouri heat and hail can shorten that. We can inspect the roof and tell you honestly whether it needs repairs, a replacement now, or can wait a few more years." },
    ],
  },
  {
    slug: "arnold-mo",
    city: "Arnold",
    state: "MO",
    county: "Jefferson",
    kind: "city",
    zips: ["63010"],
    milesFromOffice: 43,
    region: "Jefferson County",
    blurb:
      "Between Jeffco Boulevard, Interstate 55 and the Meramec River, from the neighborhoods off Route 141 to the streets around Arnold City Park, we replace, repair and side homes across Arnold.",
    about: [
      "Arnold is Jefferson County's largest city, with about 21,000 residents. It incorporated on September 14, 1972, when six villages, Beck, Flamm City, Maxville, Old Town Arnold, Ten Brook and Wickes, joined into one city. It sits where the Meramec River meets the Mississippi, and Jeffco Boulevard (US 61/67), Interstate 55 and Route 141 carry most of its traffic.",
      "Arnold already had about 19,000 residents by 1980, so a large share of its homes have been around for decades and many are on their second or third roof. The Meramec has also tested the city: it crested at a record 47.26 feet on December 31, 2015, affecting more than 300 homes, and rose to 45.62 feet again in May 2017.",
    ],
    notes: [
      { title: "Second and third roofs", text: "Older Arnold homes often have more than one layer of shingles. We tear off to the decking so we can replace soft wood and install the new roof correctly." },
      { title: "Siding after high water", text: "Homes affected by Meramec flooding can be left with warped or stained siding and damaged trim. We replace siding and check the roofline and gutters at the same time." },
      { title: "Tired attic ventilation", text: "Many older homes were built with too little attic venting, which bakes shingles from below. A new roof is the right time to add balanced intake and ridge ventilation." },
    ],
    landmarks: ["Jeffco Boulevard", "Interstate 55", "Arnold City Park", "the Meramec River"],
    nearby: ["imperial-mo", "fenton-mo", "sunset-hills-mo", "high-ridge-mo"],
    faqs: [
      { question: "Our Arnold home was affected by Meramec River flooding. Can you help with the outside of the house?", answer: "Yes. We replace damaged siding and trim and can inspect the roof and gutters while we're there. Keep in mind that insurers usually treat flood damage differently from wind or hail damage, so check with your agent about which policy applies before work starts." },
    ],
  },
  {
    slug: "imperial-mo",
    city: "Imperial",
    state: "MO",
    county: "Jefferson",
    kind: "community",
    zips: ["63052"],
    milesFromOffice: 47,
    region: "Jefferson County",
    blurb:
      "From Main Street and the Interstate 55 exits to Seckman Road and Mastodon State Historic Site, we repair and replace roofs and siding across Imperial and the area around Kimmswick.",
    about: [
      "Imperial is an unincorporated community in northeastern Jefferson County, originally known as West Kimmswick. It lies between Arnold to the north and Barnhart to the south, with the Mississippi River forming its eastern edge, and it surrounds the small historic city of Kimmswick. Interstate 55 runs through it, and Mastodon State Historic Site on Seckman Road protects the site where scientists found the first solid evidence that people and mastodons lived at the same time in eastern North America.",
      "Living this close to the Mississippi River valley means roofs here face the same spring and summer storms that sweep across the St. Louis area, with strong straight-line winds and hail the biggest threats. For homes in planned subdivisions, there's a second consideration: a new roof and siding should look right next to the neighbors' houses and fit any neighborhood guidelines.",
    ],
    notes: [
      { title: "Straight-line wind gusts", text: "Severe thunderstorms can bring damaging straight-line winds that lift and crease shingles. Installing shingles to Owens Corning's high-wind specifications helps them stay sealed when gusts hit." },
      { title: "Checking after hail", text: "Hail bruises can be hard to spot from the ground. Our HAAG-certified inspector can tell you whether there's real damage before you decide whether to file a claim." },
      { title: "Coordinating exterior colors", text: "Replacing roof and siding at once is a chance to update the whole look. The Owens Corning color visualizer on our shingle roofing page helps you compare shingle and siding combinations." },
    ],
    landmarks: ["Mastodon State Historic Site", "Seckman Road", "Interstate 55", "historic Kimmswick"],
    alsoServing: ["Barnhart"],
    nearby: ["arnold-mo", "fenton-mo", "hillsboro-mo"],
    faqs: [
      { question: "Do I need HOA approval to change my roof color in my Imperial subdivision?", answer: "Many planned subdivisions have exterior guidelines, so check with your homeowners association before you choose. We can give you the exact Owens Corning product and color names to include in your request, and you can preview colors on a photo of a similar house with the visualizer on our shingle roofing page." },
    ],
  },
// st-charles
  {
    slug: "augusta-mo",
    city: "Augusta",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63332"],
    milesFromOffice: 20,
    region: "St. Charles County",
    blurb:
      "On the bluffs above the Missouri River valley along Highway 94, Augusta’s historic homes, winery buildings and shops need roofers who respect old construction. We handle roof replacement, repair, siding and gutters throughout town.",
    about: [
      "Augusta was laid out in 1836 under the name Mount Pleasant and became Augusta in 1842. It started as a Missouri River landing, but in the 1870s the river changed course and left the town without a waterfront. About 270 people live here today, and the surrounding vineyards became the Augusta AVA in 1980, the first American Viticultural Area recognized in the United States.",
      "Many of Augusta’s houses and storefronts date to the 1800s, so roofs here often sit on old framing, with chimneys, dormers and decades of repairs layered on top. Up on the bluffs, wind comes straight off the open river bottoms. A good roof here starts with a close look at the decking and flashing and ends with shingles fastened to the manufacturer’s high-wind specifications.",
    ],
    notes: [
      { title: "Nineteenth-century framing", text: "Old rafters and plank decking aren’t always flat or uniform. We inspect the structure during tear-off and replace soft or damaged boards before the new roof goes on." },
      { title: "Bluff-top wind exposure", text: "Homes on the bluffs face storms rolling across the Missouri River valley with little to slow them down. High-wind installation to Owens Corning specs helps the shingles stay put." },
      { title: "Winery and shop buildings", text: "Tasting rooms, shops and B&Bs often mix shingles with low-slope or metal sections. We handle commercial roofing and standing seam metal as well as residential shingles." },
    ],
    landmarks: ["Highway 94", "the Katy Trail", "the Missouri River bluffs", "Augusta’s wineries"],
    nearby: ["defiance-mo", "new-melle-mo", "marthasville-mo", "washington-mo"],
    faqs: [
      { question: "My older Augusta home has several layers of shingles. Can you roof right over them?", answer: "On an older home we recommend a full tear-off instead. Extra layers add weight to old framing and can hide rotted decking and failing flashing. Stripping the roof down to the boards lets us fix those problems before the new shingles go on." },
    ],
  },
  {
    slug: "defiance-mo",
    city: "Defiance",
    state: "MO",
    county: "St. Charles",
    kind: "community",
    zips: ["63341"],
    milesFromOffice: 27,
    region: "St. Charles County",
    blurb:
      "From homes on the wooded hills above Highway 94 to farmhouses in the Femme Osage Valley, we replace and repair roofs, siding and gutters throughout the Defiance area.",
    about: [
      "Defiance is an unincorporated community in southern St. Charles County, set along the Katy Trail near the Missouri River. It got its name in the late 1800s, when the Katy Railroad arrived and residents won the station over rival Matson. Highway 94 runs west from here past a string of wineries, and the Daniel Boone Home, the frontiersman’s final home, sits in the nearby Femme Osage Valley.",
      "Homes around Defiance are spread out on wooded hillsides and river bottom land, often with a barn or detached garage nearby. Storms here can be serious: an EF3 tornado struck the Defiance area during the December 10–11, 2021 outbreak and damaged dozens of homes in St. Charles County. On properties this exposed, solid fastening and wind resistance matter on every roof.",
    ],
    notes: [
      { title: "Steep, wooded lots", text: "Hillside homes with long driveways take extra planning for material delivery and cleanup. Overhanging trees also mean more clogged gutters and limb damage." },
      { title: "Older farmhouses with additions", text: "Some homes along Highway 94 and in the valley have been added onto over the years. Tying old and new roof sections together cleanly is where most leaks are prevented." },
      { title: "Tornado-country fastening", text: "Since 2021, many homeowners here ask about wind. We install shingles to the manufacturer’s high-wind specifications, using the nailing and starter courses Owens Corning calls for." },
    ],
    landmarks: ["the Katy Trail", "Highway 94", "the Daniel Boone Home", "the Femme Osage Valley"],
    alsoServing: ["Matson"],
    nearby: ["augusta-mo", "new-melle-mo", "weldon-spring-mo", "wildwood-mo"],
    faqs: [
      { question: "What does a high-wind shingle installation involve for a home near Defiance?", answer: "It means following the shingle manufacturer’s instructions for high-wind areas, which typically call for extra nails per shingle and sealed starter strips along the edges. No shingle roof is tornado-proof, but a high-wind installation helps it resist the straight-line winds that are far more common. We’ll walk you through the details during your estimate." },
    ],
  },
  {
    slug: "weldon-spring-mo",
    city: "Weldon Spring",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63304"],
    milesFromOffice: 38,
    region: "St. Charles County",
    blurb:
      "Between Highway 94 and Interstate 64, many Weldon Spring neighborhoods back up to thousands of acres of conservation land. We replace and repair roofs, siding and gutters on wooded lots all over the city.",
    about: [
      "Weldon Spring was platted in 1864 and named for a nearby spring. In 1941 the Army bought about 17,000 acres here for the Weldon Spring Ordnance Works, a World War II explosives plant. Thousands of acres of that land later became the August A. Busch Memorial Conservation Area, and the cleaned-up site now hosts the Weldon Spring Site Interpretive Center on Highway 94. The city has about 5,300 residents.",
      "Because so much of the surrounding land stayed wooded, many Weldon Spring homes sit among mature trees or along the edge of conservation land. That means shade and privacy, but also leaves, twigs and seed pods collecting in valleys and gutters, and roof slopes that stay damp longer after rain. Clean gutters, sound drip edge and good attic ventilation go a long way here.",
    ],
    notes: [
      { title: "Conservation-area tree cover", text: "Homes bordering the Busch and Weldon Spring conservation areas get a steady load of leaves and debris. Gutter guards and well-placed downspouts keep water moving off the roof." },
      { title: "Shaded, damp slopes", text: "Shaded roof slopes dry slowly, which invites moss, algae streaks and softened decking. Algae-resistant shingles and balanced attic ventilation help." },
      { title: "Limb and storm debris", text: "Thunderstorms drop branches on wooded lots. After a big limb comes down, have the roof checked even if nothing leaks yet, since cracked shingles and punctures often leak weeks later." },
    ],
    landmarks: ["Highway 94", "Interstate 64", "the August A. Busch Memorial Conservation Area", "the Weldon Spring Site Interpretive Center"],
    nearby: ["cottleville-mo", "ofallon-mo", "defiance-mo", "chesterfield-mo"],
    faqs: [
      { question: "Are gutter guards worth it for a wooded lot in Weldon Spring?", answer: "Often, yes. When a house is surrounded by trees, open gutters can fill several times each fall, and overflow can rot fascia and soak the foundation. Guards don’t end maintenance completely, but they cut down how often you need to clean, and we can recommend a style that suits your gutters and the trees around your home." },
    ],
  },
  {
    slug: "wentzville-mo",
    city: "Wentzville",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63385"],
    milesFromOffice: 34,
    region: "St. Charles County",
    blurb:
      "Wentzville grew faster than any other Missouri city from 2000 to 2020, with new subdivisions spreading out from historic downtown and the I-70 and I-64 interchange. We handle roof replacement, repair, siding and gutters across the city.",
    about: [
      "Wentzville was laid out in 1855 along the Northern Missouri Railroad and named for its chief engineer, Erasmus Livingston Wentz. It incorporated in 1872 and stayed a small town for most of its history, then grew from about 7,000 residents in 2000 to more than 44,000 in 2020. General Motors’ Wentzville Assembly plant is the city’s major employer, and Interstate 64 begins here at I-70.",
      "That boom means a large share of Wentzville homes were built in the last 25 years, often on open ground with young trees that do little to break the wind. Many of those houses still have their original shingles, and the first replacement is starting to come due. Older homes near downtown along Pearce Boulevard are a different job, with older framing and decades of repairs.",
    ],
    notes: [
      { title: "Wind on young subdivisions", text: "Neighborhoods without mature trees take the full force of spring storms. Lifted or creased shingles are common after high winds, and an inspection catches them before they leak." },
      { title: "Original builder-grade roofs", text: "Entry-level shingles installed during the 2000s building boom are nearing the end of their life. Moving up to Owens Corning architectural shingles adds wind resistance and manufacturer warranty options." },
      { title: "Boom-era vinyl siding", text: "Siding put up quickly during the boom can crack, fade or warp after years of sun and hail. Replacing it along with the roof gives the house a fresh, consistent look." },
    ],
    landmarks: ["Historic Downtown Wentzville", "the I-70 and I-64 interchange", "Wentzville Parkway", "Rotary Park"],
    nearby: ["lake-st-louis-mo", "ofallon-mo", "new-melle-mo", "wright-city-mo"],
    faqs: [
      { question: "My Wentzville house is less than 20 years old. Why does the roof already need work?", answer: "Many newer homes went up with entry-level shingles on lots with little wind protection, so a few hard storms can lift shingles or knock granules loose sooner than you’d expect. That doesn’t always mean you need a new roof. A HAAG-certified inspection will tell you whether a repair will do or whether replacement makes more sense." },
    ],
  },
  {
    slug: "ofallon-mo",
    city: "O'Fallon",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63366", "63368"],
    milesFromOffice: 40,
    region: "St. Charles County",
    blurb:
      "From the planned neighborhoods of WingHaven to established subdivisions near Fort Zumwalt Park and the I-70 corridor, we replace and repair roofs, siding and gutters in neighborhoods across O’Fallon.",
    about: [
      "O’Fallon was founded in 1856 by Nicholas Krekel and named for John O’Fallon, president of the North Missouri Railroad. It incorporated in 1912, then grew enormously in recent decades, from about 18,700 residents in 1990 to more than 91,000 in 2020. That makes it the largest city in St. Charles County, set between Interstate 70 and Interstate 64.",
      "Because so much of that growth came in a short window, a large number of O’Fallon homes went up in the 1990s and 2000s and now have roofs 20 to 30 years old. Many sit in planned subdivisions, including WingHaven, a roughly 1,200-acre development with its own country club. Neighborhoods like these often have an HOA with exterior guidelines, so it pays to check before choosing a shingle color.",
    ],
    notes: [
      { title: "1990s–2000s roofs aging out", text: "Shingles from O’Fallon’s growth spurt are reaching the age when curling, granule loss and leaks around vents start showing up. We’ll tell you honestly whether repair or replacement makes more sense." },
      { title: "Neighborhood-wide hail claims", text: "When hail hits a subdivision, every roof on the street can be damaged at once. Our HAAG-certified inspector documents your roof’s damage and can help you through the insurance claim." },
      { title: "Tract-home attic ventilation", text: "Production-built homes don’t always have balanced intake and exhaust vents, which shortens shingle life. We check attic ventilation as part of every replacement estimate." },
    ],
    landmarks: ["WingHaven", "Fort Zumwalt Park", "Interstate 64", "Interstate 70"],
    nearby: ["st-peters-mo", "lake-st-louis-mo", "cottleville-mo", "wentzville-mo"],
    faqs: [
      { question: "Do I need HOA approval before replacing my roof in an O’Fallon subdivision?", answer: "Check with your HOA before you commit to a color or style, since many subdivisions have exterior guidelines. It helps to bring them a specific Owens Corning shingle name and color, and you can preview options on a photo of a similar house with the visualizer on our shingle roofing page." },
    ],
  },
  {
    slug: "st-charles-mo",
    city: "St. Charles",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63301", "63303", "63304"],
    milesFromOffice: 54,
    region: "St. Charles County",
    blurb:
      "From brick homes in Frenchtown and along historic Main Street to newer neighborhoods off Highway 94 and Route 364, we replace, repair and side homes throughout St. Charles.",
    about: [
      "St. Charles is one of Missouri’s oldest cities, founded around 1769 as Les Petites Côtes by French-Canadian fur trader Louis Blanchette. It served as the state’s first capital from 1821 to 1826, and that building is now the First Missouri State Capitol State Historic Site. Today it’s the St. Charles County seat, home to Lindenwood University and about 70,000 people along the Missouri River.",
      "The city’s housing spans more than two centuries. The St. Charles Historic District along Main Street and the Frenchtown Historic District just north of it are full of 1800s buildings, many of them brick, while newer subdivisions spread out away from the river. Those call for very different work, from careful chimney and wall flashing on an old building to a straightforward tear-off on a newer home.",
    ],
    notes: [
      { title: "Historic brick and flashing", text: "Older buildings near Main Street and in Frenchtown often have chimneys and wall flashing that’s been patched for decades. Re-flashing them properly is what keeps a new roof from leaking." },
      { title: "Mixed-use downtown roofs", text: "Many downtown buildings pair storefronts with apartments above and have flat or low-slope roofs. We handle commercial roofing alongside residential work." },
      { title: "Re-siding older frame homes", text: "Not every older house in St. Charles is brick. Frame homes with worn wood siding can be re-sided to cut down on painting and rot, in a style that suits the house." },
    ],
    landmarks: ["Historic Main Street", "Frenchtown", "Lindenwood University", "the First Missouri State Capitol"],
    nearby: ["st-peters-mo", "cottleville-mo", "weldon-spring-mo", "maryland-heights-mo"],
    faqs: [
      { question: "Can I put architectural shingles on a historic home near Main Street or in Frenchtown?", answer: "Often, yes. If your home is in a historic district, check with the City of St. Charles before choosing materials or colors. Owens Corning architectural shingles come in muted, traditional colors that suit older homes, and you can try them on a photo with the visualizer on our shingle roofing page." },
    ],
  },
  {
    slug: "st-peters-mo",
    city: "St. Peters",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63376", "63303", "63304"],
    milesFromOffice: 45,
    region: "St. Charles County",
    blurb:
      "Around Mid Rivers Mall, 370 Lakeside Park and the neighborhoods along Interstate 70 and Dardenne Creek, we replace and repair roofs, siding and gutters throughout St. Peters.",
    about: [
      "St. Peters takes its name from an early Jesuit mission, and a log church stood near Dardenne Creek by 1815. The town grew up around the railroad in the 1800s, incorporated as a town in 1910 and became a city in 1959. Today it’s home to about 58,000 people, Mid Rivers Mall, the St. Peters Rec-Plex and 370 Lakeside Park with its 140-acre lake.",
      "Water is the big roofing story here. Dardenne Creek runs through the city, and on July 26, 2022, the National Weather Service reported 12.3 inches of rain in St. Peters, considered an unofficial record. Rain like that overwhelms undersized gutters and poorly placed downspouts, pushing water behind fascia and toward foundations. Moving water off the roof and away from the house matters as much as the shingles.",
    ],
    notes: [
      { title: "Gutters sized for downpours", text: "Seamless gutters with larger or additional downspouts carry more water during intense storms. We look at roof area and slope when recommending a gutter size." },
      { title: "Drip edge and fascia", text: "When gutters overflow, water soaks the fascia board and the roof edge. We replace rotted wood and add drip edge so runoff lands in the gutter, not behind it." },
      { title: "Valleys and wall flashing", text: "Heavy rain finds weak spots where roof planes meet or where a roof runs into a wall. Proper valley lining and step flashing keep those areas dry." },
    ],
    landmarks: ["Mid Rivers Mall", "the St. Peters Rec-Plex", "370 Lakeside Park", "Dardenne Creek"],
    nearby: ["st-charles-mo", "ofallon-mo", "cottleville-mo"],
    faqs: [
      { question: "My gutters overflow every time it storms in St. Peters. Do I need bigger gutters?", answer: "Maybe. Standard 5-inch gutters with a few downspouts can fall behind during intense rain on a large roof. Moving up to 6-inch seamless gutters, or adding or enlarging downspouts, often solves it. We’ll also check whether clogs, sagging or poor pitch are part of the problem." },
    ],
  },
  {
    slug: "lake-st-louis-mo",
    city: "Lake St. Louis",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63367"],
    milesFromOffice: 34,
    region: "St. Charles County",
    blurb:
      "From lakefront homes on Lake St. Louis and Lake Ste. Louise to neighborhoods near The Meadows and Hawk Ridge, we replace and repair roofs, siding and gutters throughout the city.",
    about: [
      "Lake St. Louis began in the 1960s as a planned resort community built around two man-made lakes: Lake St. Louis, about 600 acres, whose dam was finished in 1972, and the 85-acre Lake Ste. Louise. The area incorporated as Harbor Town in 1975 and took the name Lake St. Louis in 1977. The city has about 16,700 residents and sits between Interstate 70 and Interstate 64.",
      "The Lake St. Louis Community Association owns both lakes, the marinas and the country club, and many homes also belong to a subdivision HOA. That makes it worth checking exterior guidelines before you pick a shingle color. Homes right on the water face wind that builds across open lake surface, so those roofs need careful attention at the edges and ridges.",
    ],
    notes: [
      { title: "Wind off open water", text: "Lakefront roofs catch gusts with nothing to slow them down. Installing shingles to the manufacturer’s high-wind specs helps keep edges and ridge caps secure." },
      { title: "Early-development homes", text: "Houses from the community’s first decades may have more than one layer of shingles or worn decking underneath. We check before quoting so the price holds up." },
      { title: "Matching the street", text: "In established neighborhoods, a new roof should fit the look of the homes around it. Owens Corning shingles come in a wide range of colors you can preview with our visualizer first." },
    ],
    landmarks: ["Lake St. Louis", "Lake Ste. Louise", "The Meadows at Lake St. Louis", "The Shoppes at Hawk Ridge"],
    nearby: ["wentzville-mo", "ofallon-mo", "weldon-spring-mo", "new-melle-mo"],
    faqs: [
      { question: "Do I need approval before changing my roof color in Lake St. Louis?", answer: "Check with the Lake St. Louis Community Association and any subdivision HOA you belong to before choosing a color or style. Having a specific Owens Corning shingle name and color ready makes the request easier, and you can preview options with the visualizer on our shingle roofing page." },
      { question: "Is roofing a lakefront home different from any other house?", answer: "The materials are the same, but the exposure is higher. Homes facing open water catch stronger gusts, so we pay extra attention to starter strips, ridge caps and nailing, and install to the manufacturer’s high-wind specifications." },
    ],
  },
  {
    slug: "cottleville-mo",
    city: "Cottleville",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63304", "63376"],
    milesFromOffice: 39,
    region: "St. Charles County",
    blurb:
      "From Old Town Cottleville along Highway N to the neighborhoods near St. Charles Community College and Dardenne Creek, we replace and repair roofs, siding and gutters across the city.",
    about: [
      "Cottleville traces back to 1798, when Captain Warren Cottle settled here under a Spanish land grant. In 1839 Lorenzo Cottle laid out the town on land along the Dardenne; before that, the area was known as Dardenne or Pin Hook. Old Town Cottleville sits on Highway N, the historic Boone’s Lick Road that once led west from St. Charles toward central Missouri.",
      "The city nearly doubled in size between 2010 and 2020, from about 3,100 residents to about 5,600, and St. Charles Community College sits within its limits. Roofs here range from older buildings and storefronts in Old Town to newer homes still on their original shingles. That mix means one house may need decking repair and new flashing while the one down the road just needs a clean tear-off.",
    ],
    notes: [
      { title: "Creekside drainage", text: "Homes near Dardenne Creek and its tributaries see heavy runoff in big storms. Properly sized gutters and downspout extensions keep that water away from foundations." },
      { title: "Hidden hail bruising", text: "Light hail can leave bruised shingles you can’t see from the ground. Our HAAG-certified inspector can check a newer roof before small damage shortens its life." },
      { title: "Two eras of housing", text: "Older Old Town buildings and newer subdivisions need different approaches. We look at the decking, flashing and ventilation on each house before recommending what it needs." },
    ],
    landmarks: ["Old Town Cottleville", "Highway N", "St. Charles Community College", "Dardenne Creek"],
    nearby: ["st-peters-mo", "ofallon-mo", "weldon-spring-mo", "st-charles-mo"],
    faqs: [
      { question: "Do you work on commercial buildings in Old Town Cottleville?", answer: "Yes. Along with homes, we do commercial roofing, including the flat and low-slope roofs common on restaurants and storefronts, plus metal roofing and gutters. We’ll inspect the roof and explain what it needs, whether that’s a targeted repair or a full replacement." },
    ],
  },
  {
    slug: "new-melle-mo",
    city: "New Melle",
    state: "MO",
    county: "St. Charles",
    kind: "city",
    zips: ["63365"],
    milesFromOffice: 23,
    region: "St. Charles County",
    blurb:
      "Up on the ridge at the crossroads of Highways D and F, New Melle mixes older German-settled homes with acreage properties, barns and newer houses. We handle roofing, siding and gutters throughout the area.",
    about: [
      "New Melle was settled in 1839 by immigrants from Melle, Germany, and its original center grew up at the crossroads of Highways D and F, with a post office since 1850. St. Paul Lutheran Church, founded in 1844, and the Meier General Store are both on the National Register of Historic Places. The town incorporated as a city in 1978 and has about 540 residents.",
      "St. Paul Lutheran stands right on the ridge dividing the Missouri and Mississippi river watersheds, and that high ground shapes roofs here. Homes and barns on hilltops and open fields take the full force of passing storms, and rural properties often have a shop or outbuilding alongside the house. Wind-rated installation and durable metal roofing come up often in conversations here.",
    ],
    notes: [
      { title: "Exposed hilltop homes", text: "Houses on the ridge see stronger gusts than homes tucked into valleys. Shingles fastened to Owens Corning’s high-wind specifications hold up better through spring storms." },
      { title: "Barns, shops and sheds", text: "Large, simple roofs on outbuildings are a natural fit for metal. We install metal roofing, including standing seam, on barns and shops as well as homes." },
      { title: "Help when storms hit", text: "Rural properties can sit exposed after a storm tears off shingles. Our 24/7 emergency service includes tarping to protect the house until permanent repairs are made." },
    ],
    landmarks: ["the crossroads of Highways D and F", "St. Paul Lutheran Church", "the Meier General Store"],
    alsoServing: ["Femme Osage"],
    nearby: ["augusta-mo", "defiance-mo", "wentzville-mo", "lake-st-louis-mo"],
    faqs: [
      { question: "Is metal roofing a good choice for a barn or shop in New Melle?", answer: "For most barns and shops, yes. Metal panels last far longer than shingles on large, simple roof planes and shed rain and snow quickly. We’ll look at the framing and the way you use the building, then recommend a panel style, from exposed-fastener to standing seam, that fits." },
    ],
  },
// west-south
  {
    slug: "marthasville-mo",
    city: "Marthasville",
    state: "MO",
    county: "Warren",
    kind: "city",
    zips: ["63357"],
    milesFromOffice: 15,
    region: "Warren & Gasconade Counties",
    blurb:
      "Just across the Missouri River from Washington, where Highway 47 meets Highway 94, we replace, repair and side homes in Marthasville and the river-bottom farm country along the Katy Trail.",
    about: [
      "Marthasville is a small Warren County city of about 1,200 people, with a post office dating to 1825. The Katy Trail runs right through town, Daniel Boone's original grave site is nearby, and the town marks one end of the Missouri Weinstrasse wine route. Highways 47 and 94 share a stretch of road through the Missouri River bottomlands here.",
      "The town sits close to the river, and historic markers record major floods in 1844 and 1951. Homes range from older frame houses near the town center to farmhouses, barns and machine sheds on the surrounding bottomland and hills. Open fields mean wind reaches roofs with little to slow it down, and many properties have more than one building that needs a roof.",
    ],
    notes: [
      { title: "Wind across open bottomland", text: "Homes facing the flat river bottoms take the full force of spring storms. We install shingles to Owens Corning's high-wind specifications, including the correct nailing pattern and starter strips at the edges." },
      { title: "Barns and machine sheds", text: "Many Marthasville-area properties have outbuildings with aging metal or patched shingle roofs. We can quote the house and the outbuildings together, including standing seam or other metal roofing." },
      { title: "Damp river-valley air", text: "Moisture from the river bottoms can lead to algae streaks and trapped attic humidity. Proper intake and ridge ventilation help shingles last and keep the decking dry." },
    ],
    landmarks: ["the Katy Trail", "Highway 47 and Highway 94", "the Missouri River bottoms", "the Daniel Boone grave site"],
    alsoServing: ["Dutzow", "Peers", "Treloar"],
    nearby: ["washington-mo", "augusta-mo", "new-haven-mo", "warrenton-mo"],
    faqs: [
      { question: "Can you put a metal roof on my barn and shingles on my house in Marthasville?", answer: "Yes. We install both, so one estimate can cover a shingle roof on the house and a metal roof, including standing seam, on a barn, shed or shop. We'll walk the property with you and explain which option makes sense for each building." },
    ],
  },
  {
    slug: "warrenton-mo",
    city: "Warrenton",
    state: "MO",
    county: "Warren",
    kind: "city",
    zips: ["63383"],
    milesFromOffice: 31,
    region: "Warren & Gasconade Counties",
    blurb:
      "From older homes around the Warren County Courthouse to newer subdivisions on both sides of I-70, we handle roof replacement, repairs, siding and gutters throughout Warrenton.",
    about: [
      "Warrenton is the Warren County seat, laid out in the 1830s as a planned town to hold county government, with a post office since 1836. Today it has about 8,400 residents. Interstate 70 and Highway 47 cross here, and in 2018 the city opened a second I-70 overpass west of the original Highway 47 interchange.",
      "Warrenton's housing reflects both halves of its history. Blocks near the courthouse and the former Central Wesleyan College campus hold older homes with steeper rooflines and years of repairs. Subdivisions built as the city grew along the interstate are newer, and many are still on their first or second set of builder-grade shingles.",
    ],
    notes: [
      { title: "Homes near the courthouse", text: "Older houses in central Warrenton often have chimneys, dormers and more than one layer of shingles. We tear off to the decking so soft or damaged boards can be found and replaced." },
      { title: "Interstate-era subdivisions", text: "Many homes built near I-70 share the same age of roof, so wear tends to show up across a whole street at once. Watch for curling edges, bare spots and granules collecting in the gutters." },
      { title: "Gutters on newer homes", text: "Undersized or poorly pitched gutters are common on newer construction. We can replace them along with the roof so water drains away from the foundation." },
    ],
    landmarks: ["the Warren County Courthouse", "Interstate 70", "Highway 47", "Downtown Warrenton"],
    nearby: ["wright-city-mo", "innsbrook-mo", "marthasville-mo", "wentzville-mo"],
    faqs: [
      { question: "Do I need HOA approval for a new roof in a Warrenton subdivision?", answer: "Many planned subdivisions have rules about shingle style or color, so check with your HOA before you choose. We can give you the exact Owens Corning product and color names to submit, and you can preview colors on a photo of a similar home with the visualizer on our shingle roofing page." },
    ],
  },
  {
    slug: "wright-city-mo",
    city: "Wright City",
    state: "MO",
    county: "Warren",
    kind: "city",
    zips: ["63390"],
    milesFromOffice: 32,
    region: "Warren & Gasconade Counties",
    blurb:
      "Along Interstate 70 at mile marker 200, Wright City has grown fast. We replace and repair roofs, siding and gutters on its newer subdivisions and older homes near the original town.",
    about: [
      "Wright City was laid out in 1857, named for early settler Dr. Henry C. Wright, and incorporated in 1869. For most of its history it was a small town, but it has grown quickly: the population roughly doubled between 2000 and 2010 and reached about 4,900 by the 2020 census.",
      "That growth means many roofs in Wright City are close to the same age, installed by production builders within a few years of each other. Some newer homes have large, open roof planes and minimal tree cover, so they are exposed to wind and hail along the I-70 corridor. Homes in the older part of town are a different job, with older framing and repairs layered over the years.",
    ],
    notes: [
      { title: "Builder-grade shingles aging out", text: "Roofs installed during the 2000s building boom are reaching the age where three-tab and entry-level shingles start to fail. An inspection shows whether a repair will hold or a replacement is the better spend." },
      { title: "Exposed roofs, few trees", text: "Newer lots often have young trees or none, so roofs take hail and wind head-on. Impact-resistant Owens Corning shingle lines are worth asking about when you replace." },
      { title: "Attic ventilation shortcuts", text: "Fast-built homes sometimes have too little intake ventilation at the soffits. Balancing intake and exhaust helps prevent heat buildup and premature shingle wear." },
    ],
    landmarks: ["Interstate 70", "the original Wright City town center", "the Southwestern Bell repeater station"],
    nearby: ["warrenton-mo", "innsbrook-mo", "wentzville-mo", "lake-st-louis-mo"],
    faqs: [
      { question: "My Wright City home is about 15 to 20 years old. Is it time for a new roof?", answer: "It depends on the shingle that was installed and how the roof has weathered, but many builder-grade roofs from that era are near the end of their life. Signs include granules in the gutters, curled or cracked tabs, and shingles that lift in the wind. A free inspection will tell you whether you have years left or should start planning a replacement." },
    ],
  },
  {
    slug: "innsbrook-mo",
    city: "Innsbrook",
    state: "MO",
    county: "Warren",
    kind: "city",
    zips: ["63390"],
    milesFromOffice: 29,
    region: "Warren & Gasconade Counties",
    blurb:
      "Steep A-frame chalets, wooded lakefront lots and full-time homes tucked into Innsbrook's hills all need roofs built for shade, moisture and tough access. We replace, repair and side homes across the village.",
    about: [
      "Innsbrook is a Warren County village incorporated in 1998, home to about 600 residents, and almost entirely made up of Innsbrook Resort, a private gated community. The resort traces its roots to the early 1970s and its signature A-frame chalets, and it now covers thousands of wooded acres with more than 100 lakes, including the 236-acre Alpine Lake.",
      "Roofing here is unlike a typical subdivision. On an A-frame, the roof is most of the exterior wall, so shingle condition is visible and critical. Heavy tree cover keeps roofs shaded and damp, lakeside humidity encourages moss and algae, and many homes are weekend or seasonal places where a storm-damaged roof can go unnoticed for days.",
    ],
    notes: [
      { title: "A-frame roof slopes", text: "Chalet roofs run nearly to the ground at a very steep pitch, which takes proper safety setup and careful flashing where the roof meets decks and gable walls. We plan the tear-off and staging before work begins." },
      { title: "Shade, leaves and moss", text: "Dense hardwoods drop leaves and branches and keep roofs from drying out. Algae-resistant Owens Corning shingles and clear valleys help the roof shed water instead of holding it." },
      { title: "Weekend homes after storms", text: "If you aren't at your Innsbrook place full time, a storm can leave damage that sits for days. We offer 24/7 emergency tarping to keep water out until a permanent repair is made." },
    ],
    landmarks: ["Alpine Lake", "Lake Aspen", "Innsbrook Resort's chalet neighborhoods"],
    nearby: ["wright-city-mo", "warrenton-mo", "marthasville-mo", "new-melle-mo"],
    faqs: [
      { question: "Can you reroof an A-frame chalet at Innsbrook?", answer: "Yes. A-frames are steep, and the roof covers most of the house, so the job takes more staging and careful flashing at decks, skylights and gable ends. Innsbrook Resort has its own community guidelines, so check with the resort about any rules on materials or colors before you choose." },
      { question: "Do I need special gutters for a wooded lake lot?", answer: "Heavy leaf fall clogs standard gutters quickly, and overflow can soak decks and foundations on sloped lots. We can install larger gutters and downspouts and talk through guard options so cleanings are less frequent." },
    ],
  },
  {
    slug: "hermann-mo",
    city: "Hermann",
    state: "MO",
    county: "Gasconade",
    kind: "city",
    zips: ["65041"],
    milesFromOffice: 35,
    region: "Warren & Gasconade Counties",
    blurb:
      "From brick homes built close to the sidewalk in the historic district to houses on the bluffs above the Missouri River, we replace, repair and side homes all over Hermann.",
    about: [
      "Hermann was founded in 1837 by the German Settlement Society of Philadelphia and has been the Gasconade County seat since 1842. It has about 2,200 residents. The Hermann Historic District, listed on the National Register of Historic Places, covers roughly 216 acres and more than 350 contributing buildings dating from about 1838 to 1910. Highway 19 crosses the Missouri River here on the Christopher S. Bond Bridge.",
      "Many of Hermann's oldest homes are brick, built in a Missouri German style close to the street, often with simple gable roofs and brick chimneys. Steep limestone and sandstone bluffs rise along the river, so homes sit at different heights and get different wind exposure. Wineries and older outbuildings around town add a mix of roof types beyond the house itself.",
    ],
    notes: [
      { title: "Brick chimneys and parapets", text: "Older brick homes often have tall chimneys and masonry walls where flashing fails first. We replace step and counter flashing with the roof instead of relying on caulk and tar." },
      { title: "Bluff-top wind exposure", text: "Homes on the high ground above the Missouri River catch storms coming up the valley. Shingles installed to Owens Corning's high-wind specifications hold up better on those exposed lots." },
      { title: "Tight historic lots", text: "Homes built close to the sidewalk and to each other leave little room for dumpsters and staging. We plan material drop-off and cleanup around narrow streets and neighbors." },
    ],
    landmarks: ["the Hermann Historic District", "Stone Hill Winery", "the Highway 19 Missouri River bridge", "Downtown Hermann"],
    alsoServing: ["Swiss"],
    nearby: ["berger-mo", "new-haven-mo", "owensville-mo", "gerald-mo"],
    faqs: [
      { question: "What roofing works on an older brick home in Hermann's historic district?", answer: "Architectural shingles in muted colors suit most 1800s brick homes, and standing seam metal can work on some styles. Because the home is in a historic district, check with the City of Hermann about any exterior design rules before choosing a material or color. We can give you product samples and spec sheets to bring along." },
    ],
  },
  {
    slug: "owensville-mo",
    city: "Owensville",
    state: "MO",
    county: "Gasconade",
    kind: "city",
    zips: ["65066"],
    milesFromOffice: 30,
    region: "Warren & Gasconade Counties",
    blurb:
      "Where Highway 19 meets Highway 28, Owensville mixes railroad-era homes near Main Street with farms and rural houses across the hills. We replace, repair and side homes all around town.",
    about: [
      "Owensville is the largest city in Gasconade County, with about 2,800 residents. Its post office dates to 1856, and the town was formally platted in 1886 when the Chicago, Rock Island and Pacific Railroad arrived. Highways 19 and 28 serve the city, and Interstate 44 is about 22 miles to the south.",
      "Older homes near Main Street date to the railroad era and often carry several generations of roofing. Outside town, the countryside is farm ground with houses, barns and shops spread across rolling hills. Rural homes often sit on open, high ground, so a single storm can damage the house roof, the outbuildings and the gutters all at once.",
    ],
    notes: [
      { title: "Railroad-era houses", text: "Homes from Owensville's early years may have board decking, old chimneys and multiple shingle layers. We check the structure during tear-off and replace damaged boards before new shingles go on." },
      { title: "Shops and pole barns", text: "Rural properties around Owensville often have pole barns and workshops with aging metal panels or leaking screws. A metal roof, including standing seam, can replace worn panels and last for decades." },
      { title: "Ridge-top hail exposure", text: "Houses on open hilltops have nothing to break up hail or wind. Our HAAG-certified inspector checks for bruised shingles and dented metal so you know what to report to your insurer." },
    ],
    landmarks: ["Highway 19 and Highway 28", "Main Street", "Owensville High School"],
    alsoServing: ["Drake"],
    nearby: ["gerald-mo", "hermann-mo", "cuba-mo", "sullivan-mo"],
    faqs: [
      { question: "Is metal roofing a good option for a farmhouse near Owensville?", answer: "Often, yes. Standing seam metal sheds water and snow well, handles wind, and can match the look of nearby barns and outbuildings. We'll compare it with an Owens Corning shingle roof for your home so you can weigh cost, appearance and lifespan." },
    ],
  },
  {
    slug: "bourbon-mo",
    city: "Bourbon",
    state: "MO",
    county: "Crawford",
    kind: "city",
    zips: ["65441"],
    milesFromOffice: 29,
    region: "Crawford County",
    blurb:
      "Off Interstate 44 between Sullivan and Cuba, beneath the old water tower, we replace and repair roofs, siding and gutters on Bourbon's in-town homes and wooded rural properties.",
    about: [
      "Bourbon is a Crawford County city of about 1,600 people, with a post office dating to 1853. It sits on historic Route 66 and is believed to be the only town in the United States named for bourbon whiskey. Interstate 44 runs through the city, and Bourbon's historic water tower, no longer in use, is a familiar landmark to drivers on the interstate.",
      "Homes in town range from older houses near the old highway to newer ranch homes on side streets. Beyond the city limits, houses, manufactured homes and outbuildings sit on wooded hills, often at the end of long driveways. Trees close to the house are common, which means debris on the roof and more chance of limb damage in storms.",
    ],
    notes: [
      { title: "Limb and debris damage", text: "Wooded lots around Bourbon put branches over many roofs. After a storm, even a small limb can crack shingles or puncture decking, so it's worth a look before water gets in." },
      { title: "Manufactured home roofs", text: "Low-slope roofs on manufactured homes often need a different approach than a typical house. We can talk through metal roofing or other options that fit the structure." },
      { title: "Older Route 66 homes", text: "Older homes near the old highway may have years of patched repairs or more than one shingle layer. We inspect the decking and ventilation before quoting so the price reflects what's under the shingles." },
    ],
    landmarks: ["the Bourbon water tower", "Interstate 44", "historic Route 66"],
    nearby: ["sullivan-mo", "leasburg-mo", "cuba-mo", "stanton-mo"],
    faqs: [
      { question: "Should I trim trees before replacing my roof in Bourbon?", answer: "If branches hang over or touch the roof, trimming them first protects the new shingles and keeps leaves out of the gutters. We can point out which limbs are a problem during the estimate. Tree work itself should be done by a tree service before the roofing crew arrives." },
    ],
  },
  {
    slug: "cuba-mo",
    city: "Cuba",
    state: "MO",
    county: "Crawford",
    kind: "city",
    zips: ["65453"],
    milesFromOffice: 40,
    region: "Crawford County",
    blurb:
      "From the brick storefronts of Uptown Cuba and the Route 66 murals to homes off Highway 19 and Interstate 44, we replace, repair and side homes and businesses throughout Cuba.",
    about: [
      "Cuba was platted in 1857 in anticipation of the railroad and named for the island of Cuba. It has about 3,200 residents. Missouri Route 19 runs through town, Interstate 44 passes its north side, and the city sits on historic Route 66. The state legislature named Cuba the Route 66 Mural City for its outdoor murals, and the Wagon Wheel Motel has operated since the 1930s.",
      "The Uptown Cuba Historic District, listed on the National Register in 2013, includes 19 commercial buildings from about 1880 to 1963. Those older storefronts often have flat or low-slope roofs behind parapet walls, a different job than the pitched roofs on homes. Residential streets mix older houses near Uptown with newer homes on the edges of town.",
    ],
    notes: [
      { title: "Flat roofs behind parapets", text: "Many Uptown commercial buildings have low-slope roofs hidden behind brick parapets, where ponding water and failing wall flashing cause leaks. Our commercial roofing work covers these buildings." },
      { title: "Mixed-age neighborhoods", text: "Older and newer homes often sit close together in Cuba, each with very different roof needs. We quote each home on what we actually find, not a one-size estimate." },
      { title: "Siding with the roof", text: "Older homes often need siding work around the same time as the roof. Doing both together lets us tie flashing and trim in properly at the roofline." },
    ],
    landmarks: ["Uptown Cuba", "the Route 66 murals", "the Wagon Wheel Motel", "Highway 19 and Interstate 44"],
    alsoServing: ["Fanning"],
    nearby: ["leasburg-mo", "steelville-mo", "bourbon-mo", "owensville-mo"],
    faqs: [
      { question: "Do you work on commercial buildings in Uptown Cuba?", answer: "Yes. We handle commercial roofing, including low-slope roofs behind parapet walls on older storefronts. Because the buildings are in a National Register historic district, check with the City of Cuba about any rules for exterior changes before work is planned." },
    ],
  },
  {
    slug: "steelville-mo",
    city: "Steelville",
    state: "MO",
    county: "Crawford",
    kind: "city",
    zips: ["65565"],
    milesFromOffice: 47,
    region: "Crawford County",
    blurb:
      "Where Highways 8 and 19 meet near the Meramec River, Steelville's homes, river cabins and wooded hillside properties need roofs that handle shade, moisture and steep lots. We serve them all.",
    about: [
      "Steelville is the Crawford County seat, founded in 1835, named for landowner James Steel and incorporated in 1885. About 1,500 people live there. The town calls itself the Floating Capital of Missouri, with the Meramec River just north and the Huzzah and Courtois creeks nearby. The Census Bureau placed the nation's 1990 center of population in the woods about 10 miles southeast of town.",
      "Housing around Steelville includes older homes in town, cabins and seasonal places near the rivers, and rural houses scattered through the wooded hills, with part of the county in the Mark Twain National Forest. Shade and river humidity are constant, steep driveways make delivery harder, and float-season cabins may sit empty for long stretches.",
    ],
    notes: [
      { title: "River cabins and rentals", text: "Cabins near the Meramec and its creeks take a beating from humidity and overhanging trees, and owners may not notice a leak right away. A roof inspection before float season can catch small problems early." },
      { title: "Steep, wooded driveways", text: "Many rural homes around Steelville sit at the end of narrow, hilly drives. We plan material delivery and debris removal around access before the job starts." },
      { title: "Moss on shaded roofs", text: "Roofs under heavy forest cover stay damp and grow moss, which lifts shingle edges. Algae-resistant shingles and good attic ventilation help the roof dry out." },
    ],
    landmarks: ["the Meramec River", "Highway 8 and Highway 19", "Downtown Steelville", "the Crawford County Courthouse"],
    nearby: ["cuba-mo", "leasburg-mo", "bourbon-mo"],
    faqs: [
      { question: "Is metal roofing a good fit for a cabin near the Meramec?", answer: "It often is. Metal sheds leaves and water well, resists moss, and holds up when a cabin sits empty for weeks. We install standing seam and other metal roofing and can compare the cost with an Owens Corning shingle roof." },
    ],
  },
  {
    slug: "leasburg-mo",
    city: "Leasburg",
    state: "MO",
    county: "Crawford",
    kind: "city",
    zips: ["65535"],
    milesFromOffice: 35,
    region: "Crawford County",
    blurb:
      "Along Route H between Interstate 44 and Onondaga Cave State Park, we replace and repair roofs, siding and gutters on Leasburg homes and the rural properties around the village.",
    about: [
      "Leasburg is a small Crawford County village of about 300 people. It was laid out in 1859, named for pioneer settler Samuel Lea, and incorporated in 1919, with a post office since 1860. Missouri Route H runs through the village, Interstate 44 is about two miles north, and Onondaga Cave State Park is about four miles southeast.",
      "Most homes here are on larger lots, from older houses in the village to farmhouses and newer homes on acreage outside it. Many rural properties have detached garages, sheds and barns along with the house. Wooded hills toward the Meramec valley bring shade and falling limbs, while open pasture leaves other homes fully exposed to wind and hail.",
    ],
    notes: [
      { title: "Several roofs per property", text: "A home, detached garage and barn often wear out at different rates. We can inspect every building on the property and give you separate prices so you can decide what to do now and what can wait." },
      { title: "Wooded lots near the park", text: "Homes in the hills toward Onondaga Cave sit under tall trees that drop leaves and limbs. Clean valleys and properly sized gutters keep water moving off the roof." },
      { title: "Pasture-side wind and hail", text: "Homes surrounded by open fields have no windbreak. Our HAAG-certified inspector can document hail or wind damage so you have clear information before filing a claim." },
    ],
    landmarks: ["Route H", "Onondaga Cave State Park", "Interstate 44"],
    nearby: ["bourbon-mo", "cuba-mo", "steelville-mo", "sullivan-mo"],
    faqs: [
      { question: "Can you replace the roof on my house and detached garage at the same time near Leasburg?", answer: "Yes. Doing them together means one setup and one cleanup, and the shingles and colors will match. We'll give you a price for each building so you can choose whether to do both now." },
    ],
  },
];

export const AREA_REGIONS: { name: AreaRegion; description: string; franklinCounty: boolean }[] = [
  { name: "Missouri River", description: "River towns, bluffs and bottomland along the north edge of the county", franklinCounty: true },
  { name: "US-50 & Central", description: "The county seat and the towns west along US-50", franklinCounty: true },
  { name: "I-44 South", description: "St. Clair, Sullivan and the hills along the Meramec", franklinCounty: true },
  { name: "East County", description: "Pacific, Gray Summit and the communities toward St. Louis County", franklinCounty: true },
  { name: "West St. Louis County", description: "Eureka and Wildwood east through the I-44, Highway 141 and Manchester Road suburbs", franklinCounty: false },
  { name: "Jefferson County", description: "House Springs and High Ridge down to Hillsboro, De Soto and the I-55 towns", franklinCounty: false },
  { name: "St. Charles County", description: "Augusta wine country across the river, plus the I-64 and I-70 suburbs", franklinCounty: false },
  { name: "Warren & Gasconade Counties", description: "Marthasville and Warrenton north of the river, Hermann and Owensville to the west", franklinCounty: false },
  { name: "Crawford County", description: "Bourbon, Cuba, Steelville and Leasburg, southwest along I-44", franklinCounty: false },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return SERVICE_AREAS.find((a) => a.slug === slug);
}
