/**
 * Local-SEO town pages (/service-areas/[slug]).
 *
 * Each town gets content that is actually about that town — place facts are
 * from public sources (Wikipedia / U.S. Census / USPS), distances are road
 * miles from our office. Keep it that way: Google treats near-identical
 * "swap the town name" pages as doorway pages. Don't add claims about jobs,
 * reviews or response times in a town unless they're real.
 */

export type AreaRegion = "Missouri River" | "US-50 & Central" | "I-44 South" | "East County";

export interface AreaNote {
  title: string;
  text: string;
}

export interface ServiceArea {
  slug: string;
  city: string;
  state: string;
  /** "city" = incorporated (city issues permits); "community" = unincorporated (county does). */
  kind: "city" | "community";
  zips: string[];
  /** Approximate road miles from our office. */
  milesFromOffice: number;
  region: AreaRegion;
  /** Part of the town lies outside Franklin County. */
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
    nearby: ["union-mo", "new-haven-mo", "labadie-mo", "villa-ridge-mo"],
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
    nearby: ["gray-summit-mo", "catawissa-mo", "robertsville-mo", "villa-ridge-mo"],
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
    nearby: ["stanton-mo", "st-clair-mo", "lonedell-mo"],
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
    nearby: ["washington-mo", "berger-mo", "gerald-mo"],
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
    nearby: ["villa-ridge-mo", "labadie-mo", "pacific-mo", "st-albans-mo"],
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
    nearby: ["beaufort-mo", "union-mo", "new-haven-mo"],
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
    nearby: ["labadie-mo", "gray-summit-mo", "washington-mo"],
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
    nearby: ["new-haven-mo", "gerald-mo", "washington-mo"],
    faqs: [
      {
        question: "Do you really come out as far as Berger?",
        answer:
          "Yes. Berger is part of our Franklin County service area. Call or book online and we'll schedule a free inspection.",
      },
    ],
  },
];

export const AREA_REGIONS: { name: AreaRegion; description: string }[] = [
  { name: "Missouri River", description: "River towns, bluffs and bottomland along the north edge of the county" },
  { name: "US-50 & Central", description: "The county seat and the towns west along US-50" },
  { name: "I-44 South", description: "St. Clair, Sullivan and the hills along the Meramec" },
  { name: "East County", description: "Pacific, Gray Summit and the communities toward St. Louis County" },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return SERVICE_AREAS.find((a) => a.slug === slug);
}
