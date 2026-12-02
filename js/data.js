/* ==========================================================================
   Guggenheim CRE — Shared listing + broker data (prototype)
   --------------------------------------------------------------------------
   One source of truth: property pages, the search map, the homepage and the
   broker profiles all read from this file. Brokers are linked by id, so a
   listing only needs to be updated once.

   DATA STATUS: Details below were transcribed from Guggenheim's own 2026
   brochures, flyers and listing descriptions found in the project folder.
   They have NOT been verified against current availability. Map pin
   positions are approximate (city / corridor level). Every field marked
   `verify: true` must be confirmed before launch.
   In production this file is replaced by a CMS / listings API feed.
   ========================================================================== */

window.GCRE = window.GCRE || {};

/* Team: verified from guggenheiminc.com profiles (Dec 1 2026), contacts cross-checked against the
   Forest Hills brochure 11-12-26. `review` lists items awaiting Guggenheim's confirmation. */
GCRE.brokers = [
 {
  "id": "mike-guggenheim",
  "teams": ["Leasing", "Investment Sales", "Property Management"],
  "name": "Michael Guggenheim",
  "title": "President",
  "group": "leadership",
  "phone": "216.342.3680",
  "email": "mike@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/mikeguggenheimcrespecialist/",
  "photo": "assets/team/mike-guggenheim.jpg",
  "focus": [
   "Tenant representation",
   "Project leasing",
   "Property management",
   "Asset disposition",
   "Court-appointed receiverships"
  ],
  "bio": [
   "Michael Guggenheim develops and implements sound real estate strategies in tenant representation, project leasing, property management, and asset disposition.",
   "He has served as a court-appointed receiver on numerous foreclosure proceedings and has acted on behalf of various special servicers and financial institutions in the management and disposition of distressed real estate.",
   "Michael has been involved in the commercial brokerage and management business for over 29 years, predominantly in the Ohio market. Prior to joining Guggenheim Commercial Real Estate Group, he spent nine years with a distinguished retail brokerage firm, specializing in tenant/landlord representation. Michael also spent five years as a leasing representative with prominent mall developer, The Richard E. Jacobs Group."
  ],
  "credentials": [
   "Indiana University",
   "Site Source Retail Broker Network, President",
   "Jewish Family Service Association",
   "Akron Cleveland Association of Realtors (ACAR)",
   "International Council of Shopping Centers (ICSC)"
  ]
 },
 {
  "id": "armin-guggenheim",
  "teams": ["Property Management"],
  "name": "Armin Guggenheim",
  "title": "Founder",
  "group": "leadership",
  "phone": "216.765.8000",
  "email": "armin@guggenheiminc.com",
  "linkedin": "",
  "photo": "https://guggenheiminc.com/wp-content/uploads/2020/09/aguggenheim-0819-web.png",
  "focus": [
   "Brokerage",
   "Property management",
   "Commercial real estate development"
  ],
  "bio": [
   "Armin Guggenheim has been actively involved in the real estate business since 1954. He started Guggenheim Realty, his residential real estate firm, in 1961.",
   "Guggenheim Realty expanded to five offices and approximately 100 agents after merging with HGM Hilltop Realtors in 1982. Since 1982 and up to today, Armin focuses on brokerage, management, and commercial real estate development.",
   "Armin is actively involved with various realtor associations and committees. Locally, Armin served as president of the Cleveland Area Board of Realtors (CABOR), now known as the Akron Cleveland Association of Realtors (ACAR), in 1980, where he was recognized for his visionary agenda and leadership skills.",
   "He received two very prominent awards. Armin was the second recipient of the Joe Howard Battle Equal Opportunity in Fair Housing Award, recognizing his commitment and work in the field of fair housing, and he was named the Realtor/Broker of the Year, the highest honor in the state, in 1981. In 1987, Armin served as President of the Ohio Association of Realtors. Nationally, Armin has chaired numerous committees for the National Association of Realtors.",
   "Throughout the years, Armin has been a speaker and educator on several real estate topics. Armin’s experience, knowledge, and ethical standards have allowed him to establish many long-lasting relationships within the real estate profession. Armin is a graduate of the University of Michigan."
  ],
  "credentials": [
   "University of Michigan",
   "President, Cleveland Area Board of Realtors (1980)",
   "Realtor/Broker of the Year, Ohio (1981)",
   "President, Ohio Association of Realtors (1987)",
   "Joe Howard Battle Equal Opportunity in Fair Housing Award"
  ]
 },
 {
  "id": "steven-roth",
  "teams": ["Leasing", "Investment Sales", "Property Management"],
  "name": "Steven Roth",
  "title": "Senior Vice President",
  "group": "broker",
  "phone": "216.773.5626",
  "email": "steven@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/steven-roth-6b9ab37a/",
  "photo": "assets/team/steven-roth.jpg",
  "focus": [
   "Lease negotiations",
   "Site selection",
   "Investment sales",
   "Valuations",
   "Market analysis",
   "Property management",
   "Marketing and disposition"
  ],
  "bio": [
   "Steven Roth has over 26 years in the real estate industry. He works with the leasing, management and sale of all asset classes in commercial real estate.",
   "Steven represents landlords and tenants throughout the State of Ohio focusing on lease negotiations, site selection, investment sales, valuations, market analysis, property management, marketing and disposition. Projects cover freestanding buildings, strip centers, office buildings, malls, industrial buildings and land. Steven represented numerous financial institutions, both locally and nationally, in the management and disposition of their real estate.",
   "Before joining Guggenheim Commercial Real Estate Group in 2008, Steven managed a mortgage banking office for Prime Lending and worked as a regional sales manager for Fifth Third Bank and Metropolitan Bank and Trust. Also, his real estate auction background from the S&L crisis days has given him unique perspective in today’s challenging environment.",
   "Steven began his commercial real estate career as a leasing agent with Developers Diversified in 1991."
  ],
  "credentials": [
   "Indiana University",
   "International Council of Shopping Centers (ICSC)"
  ]
 },
 {
  "id": "barry-rothschild",
  "teams": ["Leasing", "Property Management"],
  "name": "Barry Rothschild",
  "title": "Senior Advisor",
  "group": "broker",
  "phone": "216.219.5753",
  "email": "barry@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/barryrothschild/",
  "photo": "assets/team/barry-rothschild.jpg",
  "focus": [
   "Lease negotiations",
   "Site selection",
   "Market analysis",
   "Property management",
   "Marketing"
  ],
  "bio": [
   "Barry Rothschild has over 35 years of consulting and client management experience helping clients strategize and execute business programs designed to glean the most value from portfolio properties. Barry is a big proponent of developing processes that expedite smooth, ongoing property operations.",
   "Rothschild has two dual roles at Guggenheim Commercial Real Estate. He manages day-to-day operations and maintenance of client properties. And, as a leasing agent, he develops tailored strategies to achieve optimal occupancy. He works hand-in-hand with clients to make sure their objectives are met. He has experience managing and leasing retail, office, and apartment complexes.",
   "Barry specializes in lease negotiations, site selection, market analysis, property management, and marketing, among many other projects.",
   "Known for establishing and maintaining long-term relationships with tenants, property owners, and investors. He has worked with clients in every stage of business growth, from boot strapped operations to some of the most well-established companies such as AT&T and Sony. Rothschild joined Guggenheim Commercial Real Estate in 2022."
  ],
  "credentials": []
 },
 {
  "id": "dean-august",
  "teams": ["Leasing", "Investment Sales"],
  "name": "Dean August",
  "title": "Senior Advisor",
  "group": "broker",
  "phone": "440.591.1170",
  "email": "dean@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/dean-august-37831815b/",
  "photo": "assets/team/dean-august.jpg",
  "focus": [
   "Tenant representation",
   "Landlord representation",
   "Market analysis",
   "Acquisitions and dispositions"
  ],
  "bio": [
   "Dean August joined Guggenheim Commercial Real Estate Group in 2022. His responsibilities include tenant and landlord representation, market analysis, and acquisitions/dispositions,",
   "Dean’s interest in commercial real estate began while completing his high school senior project with Passov Real Estate Group. While pursuing his B.S. in Economics and Policy Analysis at The Ohio State University, Dean gained experience in different facets of the business through multiple internships. Dean initially spent a summer with Guggenheim focusing on market research and property valuation. The following summer he went on to work at Monarch Investment and Management Group, one of the 10 largest owners of multifamily real estate in the United States. There, he specialized in asset management and aided in the oversight of more than 2,500 units in the Cleveland and Akron markets. Dean is also a member of the International Counsel of Shopping Centers (ICSC) and Site Source, a national retail broker network."
  ],
  "credentials": [
   "The Ohio State University, B.S. Economics and Policy Analysis",
   "International Council of Shopping Centers (ICSC)",
   "Site Source Retail Broker Network"
  ]
 },
 {
  "id": "steve-hagen",
  "teams": ["Leasing"],
  "name": "Stephen Hagen",
  "title": "Senior Advisor",
  "group": "broker",
  "phone": "216.407.9369",
  "email": "shagen@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/steve-hagen-a1731081/",
  "photo": "assets/team/steve-hagen.jpg",
  "focus": [
   "Lease negotiations",
   "Market research",
   "Property valuation",
   "Tenant and landlord representation"
  ],
  "bio": [
   "Steve joined Guggenheim Commercial Real Estate Group in 2024. His interest in commercial real estate began with his experience as a research analyst with a distinguished national retail brokerage firm.",
   "Steve’s responsibilities encompassed various facets, including but not limited to facilitating market data collection, conducting market analyses, and fostering synergistic relationships with brokers, sales, management, and marketing teams to drive successful pitches and projects. Steve’s current position involves him in lease negotiations, market research, property valuation, and specializing in tenant/landlord representation.",
   "Prior to transitioning to the realm of commercial real estate, Steve distinguished himself with six years of professional baseball experience."
  ],
  "credentials": [
   "The College of Wooster, Mathematics and Business Economics (2014)",
   "Site Source Retail Broker Network"
  ]
 },
 {
  "id": "marissa-namy",
  "teams": ["Property Management", "Operations & Support"],
  "name": "Marissa Namy",
  "title": "COO/Asset Manager",
  "group": "operations",
  "phone": "440.991.7333",
  "email": "marissa@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/marissa-n-535330135/",
  "photo": "https://guggenheiminc.com/wp-content/uploads/2023/10/MARISSA-NAMY_social-media-size-crop-1.png",
  "focus": [
   "Operations",
   "Asset management",
   "Property management",
   "Stakeholder relations"
  ],
  "bio": [
   "Marissa has a deep wealth of property management expertise gained from directing cohesive teams and overseeing multiple properties with tens of units simultaneously.",
   "With over 15 years of experience in the industry, Marissa specializes in streamlining operations, enhancing asset performance, and delivering exceptional value to both tenants and property owners. Known for strategic leadership and operational excellence, Marissa oversees day-to-day management, drives efficiency initiatives, and fosters strong relationships with stakeholders."
  ],
  "credentials": []
 },
 {
  "id": "sara-morrison",
  "teams": ["Property Management", "Operations & Support"],
  "name": "Sara Morrison",
  "title": "Property Management Support",
  "group": "operations",
  "phone": "216.765.8000",
  "email": "sara@guggenheiminc.com",
  "linkedin": "https://www.linkedin.com/in/sara-morrison-7a8bb7249/",
  "photo": "https://guggenheiminc.com/wp-content/uploads/2025/04/Mask-Group-1-1024x1024.png",
  "focus": [
   "Monthly reporting",
   "Invoice processing",
   "Lease administration"
  ],
  "bio": [
   "With years of experience in the real estate industry, Sara provides comprehensive support to property managers.",
   "Her expertise includes preparing detailed monthly reports, handling invoice payments, and efficiently managing lease agreements. Dedicated to ensuring smooth operations, Sara is committed to delivering high-quality, reliable services that help property managers maintain a seamless organization."
  ],
  "credentials": []
 }
];

/* type: Retail | Office | Industrial | Investment | Mixed-Use
   deal: Lease | Sale
   sfMin / sfMax: available square feet (for Sale = building size) */
/* Active inventory: confirmed against the Guggenheim Crexi dashboard (Dec 1 2026). Single source of truth for
   search, maps, cards, listing pages and structured data. Barrington Town Center shares site "barrington-town-center"
   across its sale and lease records so it counts once as a unique property. */
GCRE.properties = [
 {
  "id": "barrington-town-center-sale",
  "sv": [
   41.316,
   -81.3455
  ],
  "name": "Barrington Town Center",
  "tagline": "Grocery shadow-anchored lifestyle center",
  "address": "70–215 Barrington Town Square Dr",
  "city": "Aurora",
  "state": "OH",
  "zip": "44202",
  "region": "Greater Cleveland",
  "county": "Portage",
  "lat": 41.3152,
  "lng": -81.3462,
  "deal": "Sale",
  "type": "Retail",
  "subtype": "Shopping Center",
  "offering": "Investment",
  "price": "$10,620,247",
  "priceNote": "8.10% cap rate",
  "sfMin": 112663,
  "sfMax": 112663,
  "sfLabel": "112,663 SF",
  "acres": 15.8,
  "cover": "assets/covers/barrington-om.jpg",
  "photos": [
   "assets/photos/barrington-lead-2026.jpg",
   "assets/photos/crexi/barrington-town-center-lease-00.jpg",
   "assets/photos/crexi/barrington-town-center-sale-04.jpg",
   "assets/photos/crexi/barrington-town-center-sale-01.jpg",
   "assets/photos/crexi/barrington-town-center-sale-02.jpg",
   "assets/photos/crexi/barrington-town-center-sale-03.jpg",
   "assets/photos/crexi/barrington-town-center-sale-05.jpg",
   "assets/photos/crexi/barrington-town-center-lease-05.jpg"
  ],
  "sitePlan": "assets/photos/barrington-sitemap-2026.jpg",
  "sitePlanDoc": "assets/docs/barrington-town-center-site-map.pdf",
  "sitePlanBrand": "assets/photos/barrington-siteplan-2026.jpg",
  "brokers": [
   "steven-roth",
   "steve-hagen",
   "dean-august",
   "barry-rothschild"
  ],
  "featured": true,
  "overview": "A 112,663 SF multi-building retail property on 15.8 acres in Aurora, Ohio, positioned at the convergence of SR-43, SR-82 and SR-306. The center is anchored by Atlas Cinemas and shadow-anchored by Heinen's, with a tenant roster that includes Ace Hardware, Dollar Tree, University Hospitals and The UPS Store.",
  "highlights": [
   "Anchored by Atlas Cinemas (10 screens); shadow-anchored by Heinen's",
   "Approximately 1.4M annual visits (Placer.ai, per 2026 marketing)",
   "National, regional and local tenant mix",
   "700+ residential units underway in the surrounding market",
   "Adjacent to the Streetsboro–Aurora industrial corridor"
  ],
  "facts": [
   [
    "Price",
    "$10,620,247"
   ],
   [
    "Cap rate",
    "8.10%"
   ],
   [
    "Building",
    "112,663 SF"
   ],
   [
    "Land",
    "15.8 acres"
   ],
   [
    "Type",
    "Multi-tenant retail"
   ]
  ],
  "docs": [
   {
    "label": "Offering Memorandum",
    "gated": true
   }
  ],
  "demographics": null,
  "verify": true,
  "site": "barrington-town-center"
 },
 {
  "id": "artesian-square",
  "sv": [
   39.410897,
   -86.424625
  ],
  "name": "Artesian Square",
  "tagline": "Kroger-anchored neighborhood center on the I-69 corridor",
  "address": "112-380 E Ruth Rusie Way",
  "city": "Martinsville",
  "state": "IN",
  "zip": "46151",
  "region": "Central Indiana",
  "county": "Morgan",
  "lat": 39.4106,
  "lng": -86.4289,
  "deal": "Sale",
  "type": "Retail",
  "subtype": "Grocery-Anchored Center",
  "offering": "Investment",
  "price": "$10,199,000",
  "priceNote": "6.34% cap rate (in-place, NNN)",
  "sfMin": 105105,
  "sfMax": 105105,
  "sfLabel": "105,105 SF",
  "photos": [
   "assets/photos/crexi/artesian-square-16.jpg",
   "assets/photos/crexi/artesian-square-02.jpg",
   "assets/photos/crexi/artesian-square-09.jpg",
   "assets/photos/crexi/artesian-square-07.jpg",
   "assets/photos/crexi/artesian-square-10.jpg",
   "assets/photos/crexi/artesian-square-04.jpg",
   "assets/photos/crexi/artesian-square-05.jpg",
   "assets/photos/crexi/artesian-square-13.jpg",
   "assets/photos/crexi/artesian-square-01.jpg",
   "assets/photos/crexi/artesian-square-03.jpg"
  ],
  "brokers": [
   "dean-august",
   "steve-hagen",
   "steven-roth"
  ],
  "featured": true,
  "overview": "Artesian Square is a 105,105 SF Kroger-anchored neighborhood shopping center at 112-380 E. Ruth Rusie Way in Martinsville, Indiana, with frontage on South Ohio Street, the city's established daily-needs retail corridor. Martinsville sits on the newly completed I-69 corridor, the southwestern gateway into the Indianapolis metropolitan area.",
  "highlights": [
   "Kroger anchor occupying 56,755 SF (54% of GLA)",
   "98.1% leased",
   "Frontage on South Ohio Street, Martinsville's primary retail corridor",
   "Roughly 31 miles southwest of downtown Indianapolis on the I-69 corridor"
  ],
  "facts": [
   [
    "Price",
    "$10,199,000"
   ],
   [
    "Cap rate",
    "6.34%"
   ],
   [
    "Building",
    "105,105 SF"
   ],
   [
    "Occupancy",
    "98.1% leased"
   ],
   [
    "Anchor",
    "Kroger"
   ]
  ],
  "docs": [
   {
    "label": "Offering Memorandum",
    "gated": true
   },
   {
    "label": "Investment Teaser",
    "file": "assets/docs/artesian-square-teaser.pdf"
   }
  ],
  "cobroker": "Offered with McCrea Property Group (Jason Fried, Indiana Broker of Record, 317.663.8446). Guggenheim Commercial Real Estate Group is licensed in Ohio and is cooperating with McCrea Property Group, a licensed Indiana real estate broker, pursuant to IC 25-34.1-3-11.",
  "demographics": null,
  "verify": true
 },
 {
  "id": "mentor-paige-place",
  "sv": [
   41.721525,
   -81.249355
  ],
  "name": "Mentor Paige Place",
  "tagline": "7-unit apartment building with a development site",
  "address": "205 Mentor Ave",
  "city": "Painesville",
  "state": "OH",
  "zip": "44077",
  "region": "Greater Cleveland",
  "county": "Lake",
  "lat": 41.7238,
  "lng": -81.2523,
  "deal": "Sale",
  "type": "Multifamily",
  "subtype": "Apartment Community",
  "justListedSince": "2026-12-01",
  "offering": "Investment",
  "price": "$695,000",
  "priceNote": "",
  "sfMin": null,
  "sfMax": null,
  "sfLabel": "7 Units + ±0.3 AC",
  "photos": [
   "assets/photos/crexi/mentor-paige-place-01.jpg",
   "assets/photos/crexi/mentor-paige-place-00.jpg",
   "assets/photos/crexi/mentor-paige-place-03.jpg",
   "assets/photos/crexi/mentor-paige-place-02.jpg",
   "assets/photos/crexi/mentor-paige-place-06.jpg",
   "assets/photos/crexi/mentor-paige-place-07.jpg",
   "assets/photos/crexi/mentor-paige-place-04.jpg",
   "assets/photos/crexi/mentor-paige-place-05.jpg"
  ],
  "brokers": [
   "dean-august"
  ],
  "featured": false,
  "overview": "A multifamily and development opportunity in Painesville, Ohio: a 7-unit apartment building plus a ±0.3 acre development site at 205 Mentor Avenue.",
  "highlights": [
   "7-unit apartment building",
   "±0.3 acre development site",
   "Painesville, Lake County"
  ],
  "facts": [
   [
    "Price",
    "$695,000"
   ],
   [
    "Units",
    "7"
   ],
   [
    "Development site",
    "±0.3 acre"
   ]
  ],
  "docs": [],
  "demographics": null,
  "verify": true
 },
 {
  "id": "1751-brittain-rd",
  "sv": [
   41.109974,
   -81.465985
  ],
  "name": "1751 Brittain Road",
  "tagline": "17.37-acre development opportunity at a signalized hard corner",
  "address": "1751 Brittain Rd",
  "city": "Akron",
  "state": "OH",
  "zip": "44310",
  "region": "Akron / Canton",
  "county": "Summit",
  "lat": 41.11,
  "lng": -81.4752,
  "deal": "Sale",
  "type": "Land",
  "subtype": "Development Site",
  "price": "Inquire",
  "priceNote": "",
  "sfMin": null,
  "sfMax": null,
  "sfLabel": "17.37 Acres",
  "acres": 17.37,
  "photos": [
   "assets/photos/crexi/1751-brittain-rd-03.jpg",
   "assets/photos/crexi/1751-brittain-rd-04.jpg",
   "assets/photos/crexi/1751-brittain-rd-05.jpg",
   "assets/photos/crexi/1751-brittain-rd-06.jpg",
   "assets/photos/crexi/1751-brittain-rd-07.jpg"
  ],
  "brokers": [
   "barry-rothschild"
  ],
  "featured": false,
  "overview": "A hard corner land play at the busiest confluence on Brittain. This site abutting Akron and Tallmadge features a very busy signalized intersection that sees over 20,000 vehicles per day pass by it. It is well suited for convenience store, planned single family residential, duplex and senior living.",
  "highlights": [
   "17.37 acres across 5 parcels, first time on the market",
   "1,629 ft of Northwest Ave frontage and 500 ft on Brittain Rd",
   "Signalized three-way confluence of Brittain Rd, Northwest Ave and Howe Ave",
   "Minutes from the Chapel Hill retail corridor"
  ],
  "facts": [
   [
    "Acreage",
    "17.37 AC, 5 parcels"
   ],
   [
    "Frontage",
    "1,629 ft Northwest Ave, 500 ft Brittain Rd"
   ],
   [
    "Traffic",
    "8,660 to 9,526 VPD"
   ],
   [
    "Zoning",
    "Residential, Commercial"
   ]
  ],
  "docs": [
   {
    "label": "Offering Brochure",
    "file": "assets/docs/1751-brittain-rd-brochure.pdf"
   }
  ],
  "demographics": null,
  "verify": true
 },
 {
  "id": "25-s-portage-st",
  "name": "Former PNC Bank",
  "tagline": "Freestanding former bank branch",
  "address": "25 S Portage St",
  "city": "Doylestown",
  "state": "OH",
  "zip": "44230",
  "region": "Akron / Canton",
  "county": "Wayne",
  "lat": 40.9701,
  "lng": -81.6964,
  "deal": "Sale",
  "type": "Retail",
  "subtype": "Freestanding",
  "price": "$195,000",
  "priceNote": "",
  "sfMin": 3034,
  "sfMax": 3034,
  "sfLabel": "3,034 SF",
  "acres": 0.6,
  "cover": "assets/covers/portage.jpg",
  "photos": [
   "assets/photos/listings/25-s-portage-st-00.jpg",
   "assets/photos/listings/25-s-portage-st-01.jpg",
   "assets/photos/listings/25-s-portage-st-02.jpg",
   "assets/photos/listings/25-s-portage-st-03.jpg",
   "assets/photos/listings/25-s-portage-st-04.jpg",
   "assets/photos/listings/25-s-portage-st-05.jpg",
   "assets/photos/listings/25-s-portage-st-06.jpg",
   "assets/photos/listings/25-s-portage-st-07.jpg"
  ],
  "brokers": [
   "steven-roth",
   "dean-august",
   "barry-rothschild",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "A 3,034 SF freestanding former PNC Bank branch on approximately 0.6 acres in Doylestown, offered for sale to an owner-user, with 28 parking spaces, about 125 feet of frontage and dual ingress and egress from S Portage St and Black Dr.",
  "highlights": [
   "Freestanding former bank branch",
   "28 parking spaces; about 125 ft of frontage",
   "Dual ingress and egress",
   "Approx. 0.6-acre lot"
  ],
  "facts": [
   [
    "Price",
    "$195,000"
   ],
   [
    "Building",
    "3,034 SF"
   ],
   [
    "Land",
    "±0.6 acres"
   ],
   [
    "Parking",
    "28 spaces"
   ],
   [
    "Sale Type",
    "Owner-User"
   ]
  ],
  "docs": [
   {
    "label": "Sale Brochure",
    "file": "assets/docs/25-s-portage-brochure.pdf"
   }
  ],
  "demographics": null,
  "verify": true,
  "offering": "Owner-User"
 },
 {
  "id": "forest-hills-shopping-center",
  "sv": [
   41.523183,
   -81.588719
  ],
  "name": "Forest Hills Shopping Center",
  "tagline": "Signalized Euclid & Superior frontage",
  "address": "13520–13620 Euclid Ave",
  "city": "East Cleveland",
  "state": "OH",
  "zip": "44112",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.524,
  "lng": -81.5881,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Neighborhood Center",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 3459,
  "sfMax": 12944,
  "sfLabel": "3,459–12,944 SF",
  "cover": "assets/covers/foresthills.jpg",
  "photos": [
   "assets/photos/crexi/forest-hills-shopping-center-00.jpg",
   "assets/apps/fh-aerial.jpg",
   "assets/apps/fh-storefront.jpg",
   "assets/apps/fh-street-wide.jpg",
   "assets/apps/fh-street.jpg"
  ],
  "brokers": [
   "dean-august",
   "barry-rothschild",
   "steven-roth",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "A 66,515 SF neighborhood retail center at the signalized intersection of Euclid and Superior Avenues. Three spaces totaling 21,007 SF, with 207 parking spaces and more than 303,000 residents within five miles.",
  "highlights": [
   "21,007 SF available across three spaces",
   "Established tenants: Rainbow, Pizza Hut, Metro by T-Mobile, Shoe Time",
   "207 parking spaces; nearby public transit",
   "303,000+ residents and 126,000+ employees within five miles"
  ],
  "suites": [
   [
    "Suite 13544",
    "4,604 SF",
    "Retail"
   ],
   [
    "Suite 13598",
    "12,944 SF",
    "Retail"
   ],
   [
    "Suite 13604",
    "3,459 SF",
    "Retail"
   ]
  ],
  "facts": [
   [
    "Available",
    "3,459 – 12,944 SF"
   ],
   [
    "Total available",
    "21,007 SF"
   ],
   [
    "GLA",
    "66,515 SF"
   ],
   [
    "Parking",
    "207 spaces"
   ]
  ],
  "sitePlan": "assets/photos/foresthills-siteplan.jpg",
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/forest-hills-brochure.pdf"
   },
   {
    "label": "Site Plan",
    "file": "assets/docs/forest-hills-site-plan.pdf"
   }
  ],
  "demographics": {
   "Population": [
    "15,730",
    "147,804",
    "303,279"
   ],
   "Households": [
    "7,579",
    "68,390",
    "136,933"
   ],
   "Median HH income": [
    "$52,005",
    "$77,127",
    "$83,192"
   ],
   "Employees": [
    "3,113",
    "48,653",
    "126,144"
   ]
  },
  "verify": true,
  "site": "forest-hills-shopping-center"
 },
 {
  "id": "forest-hills-shopping-center-sale",
  "sv": [
   41.523183,
   -81.588719
  ],
  "name": "Forest Hills Shopping Center",
  "tagline": "Value-add neighborhood retail center",
  "address": "13520–13620 Euclid Ave",
  "city": "East Cleveland",
  "state": "OH",
  "zip": "44112",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.524,
  "lng": -81.5881,
  "deal": "Sale",
  "type": "Retail",
  "subtype": "Neighborhood Center",
  "price": "Contact for Pricing",
  "priceNote": "",
  "sfMin": 66515,
  "sfMax": 66515,
  "sfLabel": "66,515 SF",
  "cover": "assets/covers/foresthills.jpg",
  "photos": [
   "assets/photos/crexi/forest-hills-shopping-center-00.jpg",
   "assets/apps/fh-aerial.jpg",
   "assets/apps/fh-storefront.jpg",
   "assets/apps/fh-street-wide.jpg",
   "assets/apps/fh-street.jpg"
  ],
  "brokers": [],
  "featured": false,
  "overview": "A 66,515 SF neighborhood retail center on Euclid Avenue offered for sale as a value-add investment, with 21,007 SF of vacant space across three suites. Request the offering materials for pricing and financial details.",
  "highlights": [
   "66,515 SF neighborhood retail center",
   "Value-add opportunity: 21,007 SF available across three suites",
   "Euclid Avenue frontage",
   "Leasing activity continues under the separate lease listing"
  ],
  "facts": [
   [
    "Building",
    "66,515 SF"
   ],
   [
    "Vacant",
    "21,007 SF (three suites)"
   ],
   [
    "Price",
    "Contact for pricing"
   ]
  ],
  "sitePlan": "assets/photos/foresthills-siteplan.jpg",
  "docs": [
   {
    "label": "Offering Materials",
    "gated": true
   }
  ],
  "demographics": {
   "Population": [
    "15,730",
    "147,804",
    "303,279"
   ],
   "Households": [
    "7,579",
    "68,390",
    "136,933"
   ],
   "Median HH income": [
    "$52,005",
    "$77,127",
    "$83,192"
   ],
   "Employees": [
    "3,113",
    "48,653",
    "126,144"
   ]
  },
  "verify": true,
  "offering": "Investment",
  "site": "forest-hills-shopping-center"
 },
 {
  "id": "eastwood-square",
  "sv": [
   41.086254,
   -81.44388
  ],
  "name": "Eastwood Square",
  "tagline": "Grocery-anchored neighborhood center",
  "address": "574–622 South Ave",
  "city": "Tallmadge",
  "state": "OH",
  "zip": "44278",
  "region": "Akron / Canton",
  "county": "Summit",
  "lat": 41.0941,
  "lng": -81.4512,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Neighborhood Center",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 1600,
  "sfMax": 56815,
  "sfLabel": "1,600–56,815 SF",
  "cover": "assets/covers/eastwood.jpg",
  "photos": [
   "assets/photos/crexi/eastwood-square-04.jpg",
   "assets/photos/crexi/eastwood-square-00.jpg",
   "assets/photos/crexi/eastwood-square-01.jpg",
   "assets/photos/crexi/eastwood-square-02.jpg",
   "assets/photos/crexi/eastwood-square-03.jpg",
   "assets/photos/crexi/eastwood-square-05.jpg",
   "assets/photos/crexi/eastwood-square-06.jpg"
  ],
  "sitePlan": "assets/photos/eastwood-siteplan.jpg",
  "brokers": [
   "dean-august",
   "barry-rothschild",
   "steven-roth",
   "steve-hagen"
  ],
  "featured": true,
  "overview": "An established ACME Fresh Market-anchored center at South Avenue (SR 91) and Eastwood Avenue, serving Tallmadge and Akron's Goodyear Heights and Ellet neighborhoods. Inline, end-cap and anchor opportunities.",
  "highlights": [
   "Grocery anchor: ACME Fresh Market (open and operating)",
   "Corner location at South Ave (SR 91) and Eastwood Ave",
   "Entries from both roads; ample surface parking",
   "Inline, end-cap and 56,815 SF anchor opportunities"
  ],
  "suites": [
   [
    "End Cap (Unit 20)",
    "3,000 SF",
    "Retail end cap"
   ],
   [
    "Inline Retail (Unit 7)",
    "1,600 SF",
    "Inline retail"
   ],
   [
    "Inline Space (Unit 6)",
    "3,200 SF",
    "Inline"
   ],
   [
    "ACME Anchor Space (Unit 8)",
    "56,815 SF",
    "Anchor"
   ]
  ],
  "facts": [
   [
    "Available",
    "1,600 – 56,815 SF"
   ],
   [
    "Anchor",
    "ACME Fresh Market"
   ],
   [
    "Corner",
    "SR 91 & Eastwood Ave"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/eastwood-square-brochure.pdf"
   },
   {
    "label": "Site Plan",
    "file": "assets/photos/eastwood-siteplan.jpg",
    "kind": "Image"
   },
   {
    "label": "Drive-Time Map",
    "file": "assets/photos/eastwood-drivetime.jpg",
    "kind": "Image"
   }
  ],
  "demographics": null,
  "verify": true
 },
 {
  "id": "lakeshore-plaza",
  "sv": [
   41.600204,
   -81.539405
  ],
  "name": "Lakeshore Plaza",
  "tagline": "Marc's-anchored retail on Lakeshore Blvd",
  "address": "22800–22840 Lakeshore Blvd",
  "city": "Euclid",
  "state": "OH",
  "zip": "44123",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.6049,
  "lng": -81.5142,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Neighborhood Center",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 1200,
  "sfMax": 4424,
  "sfLabel": "1,200–4,424 SF",
  "cover": "assets/covers/lakeshore.jpg",
  "photos": [
   "assets/photos/crexi/lakeshore-plaza-00.jpg",
   "assets/photos/crexi/lakeshore-plaza-01.jpg",
   "assets/photos/crexi/lakeshore-plaza-02.jpg",
   "assets/photos/crexi/lakeshore-plaza-03.jpg",
   "assets/photos/crexi/lakeshore-plaza-04.jpg",
   "assets/photos/crexi/lakeshore-plaza-05.jpg"
  ],
  "brokers": [
   "dean-august",
   "barry-rothschild",
   "steven-roth",
   "steve-hagen"
  ],
  "featured": true,
  "overview": "An established grocery-anchored center at Lakeshore Boulevard and East 228th Street, anchored by Marc's for 30 years. Inline retail from 1,200 to 4,424 SF, with second-floor office and lower-level space listed separately.",
  "highlights": [
   "Anchored by Marc's Grocery Store",
   "Steps from Shore Center: ALDI, Walgreens, CVS, Burlington",
   "Prominent Lakeshore Boulevard frontage",
   "10,924 SF second-floor office also available"
  ],
  "suites": [
   [
    "Unit 22804",
    "1,200 SF",
    "Retail"
   ],
   [
    "Unit 199",
    "1,616 SF",
    "Retail"
   ],
   [
    "Unit 22810",
    "3,425 SF",
    "Retail"
   ],
   [
    "Unit 201",
    "3,800 SF",
    "Retail"
   ],
   [
    "Unit 203",
    "4,424 SF",
    "Retail"
   ],
   [
    "Second Floor Office",
    "10,924 SF",
    "Office"
   ],
   [
    "Basement Space",
    "30,861 SF",
    "Lower level"
   ]
  ],
  "facts": [
   [
    "Retail Available",
    "1,200–4,424 SF"
   ],
   [
    "Office",
    "10,924 SF (second floor, listed separately)"
   ],
   [
    "Lower Level",
    "30,861 SF (listed separately)"
   ],
   [
    "Anchor",
    "Marc's"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/lakeshore-plaza-brochure.pdf"
   },
   {
    "label": "Drive-Time Map",
    "file": "assets/photos/lakeshore-drivetime.jpg",
    "kind": "Image"
   }
  ],
  "demographics": null,
  "verify": true
 },
 {
  "id": "barrington-town-center-lease",
  "sv": [
   41.316,
   -81.3455
  ],
  "name": "Barrington Town Center",
  "tagline": "Inline & outparcel end-cap retail",
  "address": "55–140 Barrington Town Square Dr",
  "city": "Aurora",
  "state": "OH",
  "zip": "44202",
  "region": "Greater Cleveland",
  "county": "Portage",
  "lat": 41.3166,
  "lng": -81.3441,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Strip Center",
  "price": "Negotiable",
  "priceNote": "",
  "sfMin": 1200,
  "sfMax": 4585,
  "sfLabel": "1,200–4,585 SF",
  "cover": null,
  "photos": [
   "assets/photos/barrington-lead-2026.jpg",
   "assets/photos/crexi/barrington-town-center-lease-00.jpg",
   "assets/photos/crexi/barrington-town-center-lease-05.jpg",
   "assets/photos/crexi/barrington-town-center-sale-04.jpg",
   "assets/photos/crexi/barrington-town-center-sale-01.jpg",
   "assets/photos/crexi/barrington-town-center-sale-03.jpg",
   "assets/photos/crexi/barrington-town-center-lease-04.jpg",
   "assets/photos/crexi/barrington-town-center-lease-03.jpg"
  ],
  "sitePlan": "assets/photos/barrington-sitemap-2026.jpg",
  "sitePlanDoc": "assets/docs/barrington-town-center-site-map.pdf",
  "sitePlanBrand": "assets/photos/barrington-siteplan-2026.jpg",
  "brokers": [
   "steven-roth",
   "dean-august",
   "barry-rothschild",
   "steve-hagen"
  ],
  "featured": true,
  "overview": "Five retail spaces within Aurora's community shopping destination, including inline and outparcel end-cap options. Shadow-anchored by Heinen's and joined by Atlas Cinemas, the only theater within a 10-mile radius.",
  "highlights": [
   "Five available spaces, 1,200–4,585 SF",
   "Shadow-anchored by Heinen's; join Atlas Cinemas",
   "Signalized intersection of SR-43, SR-82 and SR-306",
   "±16,000 VPD along Aurora Road",
   "±1,255 parking spaces"
  ],
  "suites": [
   [
    "Suite 5",
    "1,200 SF",
    "Retail"
   ],
   [
    "Suite 14",
    "2,000 SF",
    "Retail"
   ],
   [
    "Suite 6",
    "2,400 SF",
    "Retail"
   ],
   [
    "Suite 10",
    "2,480 SF",
    "Retail"
   ],
   [
    "Suite 60",
    "4,585 SF",
    "Retail"
   ]
  ],
  "facts": [
   [
    "Available",
    "1,200 – 4,585 SF"
   ],
   [
    "Building",
    "±112,663 SF"
   ],
   [
    "Year built",
    "1996"
   ],
   [
    "Parking",
    "±1,255 spaces"
   ],
   [
    "Lease rate",
    "Negotiable"
   ]
  ],
  "docs": [],
  "demographics": null,
  "verify": true,
  "site": "barrington-town-center"
 },
 {
  "id": "chapel-center",
  "sv": [
   41.113935,
   -81.471489
  ],
  "name": "Chapel Center",
  "tagline": "End-cap retail on the Howe Avenue corridor",
  "address": "1896–1908 Buchholzer Blvd",
  "city": "Cuyahoga Falls",
  "state": "OH",
  "zip": "44310",
  "region": "Akron / Canton",
  "county": "Summit",
  "lat": 41.1028,
  "lng": -81.4893,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Neighborhood Center",
  "price": "Negotiable",
  "priceNote": "",
  "sfMin": 1085,
  "sfMax": 4400,
  "sfLabel": "1,085–4,400 SF",
  "cover": "assets/covers/chapel.jpg",
  "photos": [
   "assets/photos/crexi/chapel-center-00.jpg",
   "assets/photos/crexi/chapel-center-04.jpg",
   "assets/photos/crexi/chapel-center-02.jpg",
   "assets/photos/crexi/chapel-center-07.jpg",
   "assets/photos/crexi/chapel-center-06.jpg",
   "assets/photos/crexi/chapel-center-01.jpg",
   "assets/photos/crexi/chapel-center-08.jpg",
   "assets/photos/crexi/chapel-center-09.jpg",
   "assets/photos/crexi/chapel-center-03.jpg"
  ],
  "sitePlan": "assets/photos/chapel-siteplan.jpg",
  "brokers": [
   "steven-roth",
   "barry-rothschild",
   "dean-august",
   "steve-hagen"
  ],
  "featured": true,
  "overview": "Men's Wearhouse-anchored outparcel center on Buchholzer Blvd within the Howe Avenue retail corridor. A 4,400 SF end-cap with an adjacent 1,600 SF suite offers up to 6,000 contiguous SF; ownership is willing to demise.",
  "highlights": [
   "4,400 SF end-cap; up to 6,000 SF contiguous",
   "Anchored by Men's Wearhouse",
   "Across from Chapel Hill Business Park",
   "Draws from Sam's Club, Tractor Supply and the Howe Ave retail corridor"
  ],
  "suites": [
   [
    "Suite 1896",
    "4,400 SF",
    "End cap"
   ],
   [
    "Suite 1898",
    "1,600 SF",
    "Inline"
   ],
   [
    "Suite 1902",
    "1,085 SF",
    "Inline"
   ]
  ],
  "facts": [
   [
    "Available",
    "1,085 – 4,400 SF"
   ],
   [
    "Building",
    "14,545 SF"
   ],
   [
    "Lease rate",
    "Negotiable"
   ],
   [
    "Anchor",
    "Men's Wearhouse"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/chapel-center-brochure.pdf"
   },
   {
    "label": "Site Plan",
    "file": "assets/photos/chapel-siteplan.jpg",
    "kind": "Image"
   }
  ],
  "demographics": {
   "Population": [
    "8,610",
    "85,572",
    "208,855"
   ],
   "Households": [
    "4,443",
    "38,675",
    "92,254"
   ],
   "Avg. HH income": [
    "$63,383",
    "$79,489",
    "$81,164"
   ],
   "Daytime employees": [
    "6,013",
    "42,577",
    "126,205"
   ]
  },
  "verify": true
 },
 {
  "id": "marketplace-at-avon",
  "sv": [
   41.457985,
   -82.010829
  ],
  "name": "Marketplace at Avon",
  "tagline": "Freestanding restaurant with patio",
  "address": "35546 Detroit Rd",
  "city": "Avon",
  "state": "OH",
  "zip": "44011",
  "region": "Greater Cleveland",
  "county": "Lorain",
  "lat": 41.4562,
  "lng": -82.0215,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Restaurant",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 900,
  "sfMax": 2000,
  "sfLabel": "900–2,000 SF",
  "cover": "assets/covers/avon.jpg",
  "photos": [
   "assets/photos/crexi/marketplace-at-avon-00.jpg",
   "assets/photos/crexi/marketplace-at-avon-01.jpg"
  ],
  "brokers": [
   "mike-guggenheim",
   "steven-roth",
   "dean-august"
  ],
  "featured": false,
  "overview": "A 6,000 SF freestanding restaurant with an additional 1,200+ SF indoor/outdoor patio and garage doors, on Detroit Road adjacent to the 800,000 SF Avon Commons shopping district.",
  "highlights": [
   "6,000 SF + 1,200 SF indoor/outdoor patio",
   "Adjacent to Avon Commons and Costco",
   "Direct I-90 access",
   "Detroit Rd ~12,500 VPD"
  ],
  "facts": [
   [
    "Available",
    "900 – 2,000 SF"
   ],
   [
    "Patio",
    "1,200+ SF"
   ],
   [
    "Year built",
    "2015"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/marketplace-at-avon-brochure.pdf"
   }
  ],
  "demographics": null,
  "verify": true,
  "suites": [
   [
    "35546 Detroit Road",
    "2,000 SF",
    "Retail"
   ],
   [
    "Available Space 2",
    "1,600 SF",
    "Retail"
   ],
   [
    "Available Space 3",
    "900 SF",
    "Retail"
   ]
  ]
 },
 {
  "id": "ten60-bolivar",
  "sv": [
   41.498378,
   -81.683476
  ],
  "name": "Ten60 Bolivar",
  "tagline": "Steps from Playhouse Square, Progressive Field and Rocket Arena",
  "address": "1060 Bolivar Rd",
  "city": "Cleveland",
  "state": "OH",
  "zip": "44115",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.4983,
  "lng": -81.6851,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Street-Level Retail",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 2600,
  "sfMax": 2600,
  "sfLabel": "±2,600 SF",
  "cover": "assets/covers/bolivar.jpg",
  "photos": [
   "assets/photos/bolivar-3.jpg",
   "assets/photos/bolivar-4.jpg",
   "assets/photos/bolivar-5.jpg",
   "assets/photos/bolivar-6.jpg",
   "assets/photos/bolivar-7.jpg",
   "assets/photos/bolivar-2.jpg",
   "assets/photos/bolivar-1.jpg"
  ],
  "brokers": [
   "dean-august",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "Ten60 Bolivar Apartments offers a ±2,600 SF street-level retail opportunity at the base of a new luxury apartment development in downtown Cleveland, along Bolivar Road and steps from Playhouse Square, Progressive Field and Rocket Arena.",
  "highlights": [
   "±2,600 SF of street-level retail",
   "Built-in residential customer base",
   "Surrounded by hotels, restaurants and entertainment anchors",
   "Ideal for café and coffee, fast casual, boutique retail, fitness and wellness or personal services"
  ],
  "facts": [
   [
    "Available",
    "±2,600 SF"
   ],
   [
    "Tenancy",
    "Single tenant"
   ],
   [
    "Setting",
    "Mid-rise mixed-use"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Flyer",
    "file": "assets/docs/ten60-bolivar-flyer.pdf"
   }
  ],
  "demographics": null,
  "verify": true,
  "suites": null
 },
 {
  "id": "6627-engle-rd",
  "sv": [
   41.388183,
   -81.823659
  ],
  "name": "6627 Engle Road",
  "tagline": "Flex / industrial with 12' overhead door",
  "address": "6627 Engle Rd",
  "city": "Middleburg Heights",
  "state": "OH",
  "zip": "44130",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.3912,
  "lng": -81.8186,
  "deal": "Lease",
  "type": "Industrial",
  "subtype": "Flex",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 3400,
  "sfMax": 3400,
  "sfLabel": "3,400 SF",
  "cover": "assets/covers/engle.jpg",
  "photos": [
   "assets/photos/listings/6627-engle-rd-lead.jpg",
   "assets/photos/crexi/6627-engle-rd-08.jpg",
   "assets/photos/crexi/6627-engle-rd-02.jpg",
   "assets/photos/crexi/6627-engle-rd-09.jpg",
   "assets/photos/crexi/6627-engle-rd-03.jpg",
   "assets/photos/crexi/6627-engle-rd-04.jpg",
   "assets/photos/crexi/6627-engle-rd-06.jpg",
   "assets/photos/crexi/6627-engle-rd-10.jpg",
   "assets/photos/crexi/6627-engle-rd-12.jpg",
   "assets/photos/crexi/6627-engle-rd-01.jpg"
  ],
  "brokers": [
   "dean-august",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "A 3,400 SF flex suite with a 12' overhead door in Middleburg Heights, minutes from Cleveland Hopkins International Airport.",
  "highlights": [
   "12' garage door",
   "Flex / light industrial capability",
   "Airport-area location"
  ],
  "facts": [
   [
    "Available",
    "3,400 SF"
   ],
   [
    "Overhead door",
    "12'"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Flyer",
    "file": "assets/docs/engle-rd-flyer.pdf"
   }
  ],
  "demographics": null,
  "verify": true,
  "suites": [
   [
    "Suite 6629",
    "3,400 SF",
    "Flex"
   ]
  ]
 },
 {
  "id": "4461-mayfield-rd",
  "sv": [
   41.520247,
   -81.519162
  ],
  "name": "South Euclid Retail Center",
  "tagline": "KeyBank co-tenancy on Mayfield Road",
  "address": "4461–4475 Mayfield Rd",
  "city": "South Euclid",
  "state": "OH",
  "zip": "44121",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.5203,
  "lng": -81.5281,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Strip Center",
  "price": "Negotiable",
  "priceNote": "Ground lease also available",
  "sfMin": 400,
  "sfMax": 2100,
  "sfLabel": "400–2,100 SF",
  "cover": "assets/covers/mayfield.jpg",
  "photos": [
   "assets/photos/crexi/4461-mayfield-rd-00.jpg",
   "assets/photos/crexi/4461-mayfield-rd-01.jpg"
  ],
  "brokers": [
   "steven-roth",
   "dean-august",
   "barry-rothschild",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "An 8,200 SF retail building on 1.097 acres with KeyBank as co-tenant. 2,100, 900 and 400 SF spaces are combinable to 3,400 SF; a ground lease is also available.",
  "highlights": [
   "Combinable to 3,400 SF",
   "KeyBank co-tenant",
   "Ground lease option",
   "1.097-acre parcel"
  ],
  "suites": [
   [
    "Suite 4469",
    "2,100 SF",
    "Retail"
   ],
   [
    "Suite 4473",
    "900 SF",
    "Retail"
   ],
   [
    "Suite 4475",
    "400 SF",
    "Retail"
   ]
  ],
  "facts": [
   [
    "Available",
    "400 – 2,100 SF"
   ],
   [
    "Building",
    "8,200 SF"
   ],
   [
    "Land",
    "1.097 acres"
   ],
   [
    "Lease rate",
    "Negotiable"
   ]
  ],
  "sitePlan": "assets/photos/mayfield-siteplan.jpg",
  "docs": [
   {
    "label": "Leasing Flyer",
    "file": "assets/docs/mayfield-rd-brochure.pdf"
   },
   {
    "label": "Site Plan",
    "file": "assets/docs/mayfield-rd-site-plan.pdf"
   }
  ],
  "demographics": null,
  "verify": true
 },
 {
  "id": "arbor-court-i",
  "sv": [
   41.387115,
   -81.428727
  ],
  "name": "Arbor Court I",
  "tagline": "Suburban office near US-422",
  "address": "30775 Bainbridge Rd",
  "city": "Solon",
  "state": "OH",
  "zip": "44139",
  "region": "Greater Cleveland",
  "county": "Cuyahoga",
  "lat": 41.3889,
  "lng": -81.4454,
  "deal": "Lease",
  "type": "Office",
  "subtype": "Suburban Office",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 2128,
  "sfMax": 2788,
  "sfLabel": "2,128–2,788 SF",
  "cover": null,
  "photos": [
   "assets/photos/crexi/arbor-court-i-00.jpg",
   "assets/photos/arbor-court-1.jpg",
   "assets/photos/arbor-court-2.jpg",
   "assets/photos/arbor-court-3.jpg",
   "assets/photos/arbor-court-4.jpg",
   "assets/photos/arbor-court-5.jpg",
   "assets/photos/arbor-court-6.jpg",
   "assets/photos/arbor-court-7.jpg"
  ],
  "brokers": [
   "steven-roth"
  ],
  "featured": false,
  "overview": "Two office suites in an approximately 95% occupied professional building on Bainbridge Road, near Nestlé, Swagelok and Cleveland Clinic, with direct access to US-422.",
  "highlights": [
   "~95% occupied building",
   "±180 surface parking spaces",
   "Keypad after-hours access",
   "Elevator served; ADA compliant"
  ],
  "suites": [
   [
    "Suite 220",
    "2,128 SF",
    "Office"
   ],
   [
    "Suite 280",
    "2,788 SF",
    "Office"
   ]
  ],
  "facts": [
   [
    "Available",
    "2,128 – 2,788 SF"
   ],
   [
    "Parking",
    "±180 spaces"
   ],
   [
    "Occupancy",
    "~95%"
   ]
  ],
  "docs": [],
  "demographics": null,
  "verify": true
 },
 {
  "id": "640-e-aurora-rd",
  "sv": [
   41.313813,
   -81.516274
  ],
  "name": "Macedonia Commons",
  "tagline": "Macedonia Commons outparcel · retail / med-tail",
  "address": "640 E Aurora Rd",
  "city": "Macedonia",
  "state": "OH",
  "zip": "44056",
  "region": "Greater Cleveland",
  "county": "Summit",
  "lat": 41.3137,
  "lng": -81.4981,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Retail / Med-Tail",
  "price": "Negotiable",
  "priceNote": "",
  "sfMin": 1687,
  "sfMax": 2238,
  "sfLabel": "1,687–2,238 SF",
  "cover": "assets/covers/aurora640.jpg",
  "photos": [
   "assets/photos/crexi/640-e-aurora-rd-00.jpg",
   "assets/photos/crexi/640-e-aurora-rd-06.jpg",
   "assets/photos/crexi/640-e-aurora-rd-07.jpg",
   "assets/photos/crexi/640-e-aurora-rd-10.jpg",
   "assets/photos/crexi/640-e-aurora-rd-05.jpg",
   "assets/photos/crexi/640-e-aurora-rd-08.jpg",
   "assets/photos/crexi/640-e-aurora-rd-09.jpg",
   "assets/photos/crexi/640-e-aurora-rd-02.jpg",
   "assets/photos/crexi/640-e-aurora-rd-01.jpg"
  ],
  "brokers": [
   "steven-roth",
   "dean-august",
   "barry-rothschild",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "A multi-tenant outparcel of Macedonia Commons, a ±600,000 SF regional center anchored by Walmart, Target, Lowe's, Home Depot, Hobby Lobby, Kohl's, Best Buy, PetSmart and Giant Eagle. Two availabilities: a ±1,687 SF fully plumbed inline suite and a ±2,238 SF endcap, both suited to retail or med-tail use, with direct State Route 82 frontage and immediate access to the I-271 / OH-8 interchange.",
  "highlights": [
   "±1,687 SF inline suite, fully plumbed: seven sinks, x-ray and lab space",
   "±2,238 SF endcap with SR-82 visibility",
   "26,625 VPD on State Route 82; ¼ mile to I-271 / OH-8 (Exit 19)",
   "Co-tenants KeyBank and Physician Hearing Center",
   "Building and pylon signage"
  ],
  "facts": [
   [
    "Available",
    "1,687 – 2,238 SF"
   ],
   [
    "Center",
    "Macedonia Commons Outparcel"
   ],
   [
    "Use",
    "Retail / med-tail"
   ],
   [
    "Traffic",
    "26,625 VPD on SR-82"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/640-e-aurora-brochure.pdf"
   }
  ],
  "demographics": {
   "Population": [
    "3,944",
    "37,736",
    "71,126"
   ],
   "Daytime population": [
    "6,612",
    "35,362",
    "79,239"
   ],
   "Avg. HH income": [
    "$123,266",
    "$117,793",
    "$121,957"
   ]
  },
  "verify": true,
  "suites": [
   [
    "Suite A, End Cap",
    "2,238 SF",
    "End cap"
   ],
   [
    "Suite B, Inline",
    "1,687 SF",
    "Inline"
   ]
  ]
 },
 {
  "id": "former-rite-aid-lima",
  "name": "Former Rite Aid",
  "tagline": "Freestanding pharmacy with drive-thru",
  "address": "3230 W Elm St",
  "city": "Lima",
  "state": "OH",
  "zip": "45807",
  "region": "West Central Ohio",
  "county": "Allen",
  "lat": 40.7428,
  "lng": -84.1518,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "Freestanding",
  "price": "Negotiable",
  "priceNote": "",
  "sfMin": 14565,
  "sfMax": 14565,
  "sfLabel": "14,565 SF",
  "cover": "assets/covers/riteaid.jpg",
  "photos": [
   "assets/photos/listings/former-rite-aid-lima-00.jpg",
   "assets/photos/listings/former-rite-aid-lima-01.jpg",
   "assets/photos/listings/former-rite-aid-lima-02.jpg"
  ],
  "brokers": [
   "dean-august",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "A 14,565 SF freestanding former Rite Aid pharmacy with drive-thru at W Elm St and S Eastown Rd, with 65 parking spaces on 2.06 acres.",
  "highlights": [
   "Freestanding with drive-thru",
   "65 parking spaces",
   "2.06 acres",
   "Corner of W Elm St & S Eastown Rd"
  ],
  "facts": [
   [
    "Available",
    "14,565 SF"
   ],
   [
    "Land",
    "2.06 acres"
   ],
   [
    "Parking",
    "65 spaces"
   ],
   [
    "Zoning",
    "B-2"
   ],
   [
    "Lease Rate",
    "Negotiable"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Brochure",
    "file": "assets/docs/former-rite-aid-brochure.pdf"
   }
  ],
  "demographics": null,
  "verify": true
 }
];

/* ---------- helpers ---------- */
GCRE.getProperty = (id) => GCRE.properties.find((p) => p.id === id);
GCRE.getBroker = (id) => GCRE.brokers.find((b) => b.id === id);
GCRE.listingsFor = (brokerId) => GCRE.properties.filter((p) => p.brokers.includes(brokerId));
GCRE.thumb = (p) => {
  // Revision 5: listings always show an actual property photograph. Brochure
  // and OM covers stay available under Documents on the property page. With
  // no photo on file, coverHTML() draws a branded placeholder flagged
  // internally as "photo pending" (never presented as a property photo).
  return p.photos[0] || null;
};
GCRE.fmt = (n) => n.toLocaleString("en-US");

/* Representative market notes (sample editorial content — not research) */
GCRE.insights = [
  { cat: "Investment Sales", title: "Understanding Net Lease Investment Pricing", dek: "How buyers weigh lease term, tenant credit, rent escalations and location when evaluating single-tenant net lease assets.", need: "cool-toned architectural detail", img: "glass-curve" },
  { cat: "Retail & Leasing", title: "The Evolving Retail Landscape", dek: "How tenant demand, store formats and shopping center co-tenancy are changing across neighborhood retail.", need: "commercial district streetscape", img: "white-stack" },
  { cat: "Industry Perspectives", title: "What Property Owners Should Know About Commercial Leasing", dek: "The terms, timelines and decisions that shape a successful leasing assignment.", need: "abstract architecture", img: "facades" },
  { cat: "Market Trends", title: "Market Trends Shaping Northeast Ohio", dek: "A look at the forces influencing commercial real estate across the region.", need: "urban skyline, cool tone", img: "skyline-day" }
];

/* Public marketplace links: Crexi URLs supplied by Guggenheim from the active dashboard (Dec 1 2026). LoopNet links withheld until verified. */
GCRE.links = {
 "artesian-square": [
  [
   "Crexi",
   "https://www.crexi.com/properties/2725779/indiana-artesian-square"
  ]
 ],
 "1751-brittain-rd": [
  [
   "Crexi",
   "https://www.crexi.com/properties/2707848/ohio-1751-brittain-road"
  ]
 ],
 "mentor-paige-place": [
  [
   "Crexi",
   "https://www.crexi.com/properties/2634517/ohio-mentor-paige-place-apartments"
  ]
 ],
 "barrington-town-center-sale": [
  [
   "Crexi",
   "https://www.crexi.com/properties/2468405/ohio-barrington-town-center"
  ]
 ],
 "forest-hills-shopping-center": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1292215/ohio-forest-hills-shopping-center"
  ]
 ],
 "ten60-bolivar": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1091481/ohio-ten60-bolivar"
  ]
 ],
 "marketplace-at-avon": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/517034/ohio-marketplace-at-avon"
  ]
 ],
 "barrington-town-center-lease": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/283041/ohio-barrington-town-center"
  ]
 ],
 "chapel-center": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/653761/ohio-1896---1908-buchholzer"
  ]
 ],
 "6627-engle-rd": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1057159/ohio-engle-road"
  ]
 ],
 "eastwood-square": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1278587/ohio-eastwood-square"
  ]
 ],
 "lakeshore-plaza": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1278554/ohio-lakeshore-plaza"
  ]
 ],
 "4461-mayfield-rd": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/799401/ohio-4461---4475-may-ield-rd"
  ]
 ],
 "arbor-court-i": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1049296/ohio-arbor-court"
  ]
 ],
 "640-e-aurora-rd": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/1219837/ohio-640-east-aurora-rd"
  ]
 ],
 "forest-hills-shopping-center-sale": [
  [
   "Crexi",
   "https://www.crexi.com/properties/2773727/ohio-forest-hills-shopping-center"
  ]
 ],
 "25-s-portage-st": [
  [
   "Crexi",
   "https://www.crexi.com/properties/1174680/ohio-25-s-portage-st-doylestown-oh-44230-1570"
  ]
 ],
 "former-rite-aid-lima": [
  [
   "Crexi",
   "https://www.crexi.com/lease/properties/866666/ohio-former-rite-aid"
  ]
 ]
};

/* Previously marketed properties: retained for reference, never shown as active. */
GCRE.archive = [
 {
  "id": "marketplace-at-four-corners",
  "name": "Marketplace at Four Corners",
  "tagline": "100% occupied regional power center",
  "address": "7555–7705 Market Place Dr",
  "city": "Aurora",
  "state": "OH",
  "zip": "44202",
  "region": "Greater Cleveland",
  "county": "Portage",
  "lat": 41.2932,
  "lng": -81.3618,
  "deal": "Sale",
  "type": "Investment",
  "subtype": "Power Center",
  "price": "$13,178,600",
  "priceNote": "8.00% cap rate · $119.23 / SF",
  "sfMin": 110532,
  "sfMax": 110532,
  "sfLabel": "110,532 SF",
  "acres": 11.36,
  "cover": "assets/covers/fourcorners.jpg",
  "photos": [
   "assets/photos/hero-fourcorners.jpg",
   "assets/photos/fourcorners-1.jpg",
   "assets/photos/fourcorners-2.jpg"
  ],
  "brokers": [
   "steven-roth"
  ],
  "featured": true,
  "overview": "A 110,532 SF power center on 11.36 acres within the super-regional Marketplace at Four Corners. 100% occupied by national tenants including Barnes & Noble, Ulta Beauty, Old Navy, Gabe's, Torrid and Dick's Going, Going, Gone!",
  "highlights": [
   "Offered at approximately $119.23 / SF, below replacement cost",
   "100% occupied; corporately backed national and regional tenancy",
   "Seven new tenants added during 2024–2025",
   "4M+ annual visits (Placer.ai, per 2026 marketing)",
   "Planned Menards and Meijer development across the street"
  ],
  "facts": [
   [
    "Price",
    "$13,178,600"
   ],
   [
    "Cap rate",
    "8.00%"
   ],
   [
    "NOI",
    "$1,054,288"
   ],
   [
    "Building",
    "110,532 SF"
   ],
   [
    "Land",
    "11.36 acres"
   ]
  ],
  "docs": [
   {
    "label": "Offering Memorandum",
    "gated": true
   }
  ],
  "demographics": null,
  "verify": true,
  "status": "Previously marketed"
 },
 {
  "id": "walgreens-archer-ave",
  "name": "Walgreens Archer Avenue",
  "tagline": "Absolute NNN, corporate-backed",
  "address": "5414 S Archer Ave",
  "city": "Chicago",
  "state": "IL",
  "zip": "60638",
  "region": "Chicago",
  "county": "Cook",
  "lat": 41.7968,
  "lng": -87.7426,
  "deal": "Sale",
  "type": "Investment",
  "subtype": "Single-Tenant Net Lease",
  "price": "$7,665,223",
  "priceNote": "Absolute NNN",
  "sfMin": null,
  "sfMax": null,
  "sfLabel": "0.86 AC · Freestanding",
  "acres": 0.86,
  "cover": "assets/covers/walgreens.jpg",
  "photos": [
   "assets/photos/walgreens-2.jpg",
   "assets/photos/walgreens-3.jpg",
   "assets/photos/walgreens-4.jpg",
   "assets/photos/walgreens-5.jpg",
   "assets/photos/walgreens-1.jpg"
  ],
  "brokers": [
   "mike-guggenheim"
  ],
  "featured": true,
  "overview": "A freestanding Walgreens on a signalized hard corner along S Archer Avenue. Built in 2012 and priced below replacement cost, with a corporate-backed NNN lease and 13 years of remaining term (per teaser).",
  "highlights": [
   "Corporate-backed Walgreens NNN lease",
   "13 years remaining in term",
   "0.86 acres on signalized hard corner",
   "Built 2012; priced below replacement cost"
  ],
  "facts": [
   [
    "Price",
    "$7,665,223"
   ],
   [
    "Lease",
    "Absolute NNN"
   ],
   [
    "Land",
    "0.86 acres"
   ],
   [
    "Year built",
    "2012"
   ]
  ],
  "docs": [
   {
    "label": "Investment Teaser",
    "file": "assets/docs/walgreens-archer-teaser.pdf"
   }
  ],
  "demographics": null,
  "verify": true,
  "status": "Previously marketed"
 },
 {
  "id": "1395-s-arlington-st",
  "name": "Former Hardee's",
  "tagline": "2019-built QSR with drive-thru",
  "address": "1395 S Arlington St",
  "city": "Akron",
  "state": "OH",
  "zip": "44306",
  "region": "Akron / Canton",
  "county": "Summit",
  "lat": 41.0398,
  "lng": -81.4862,
  "deal": "Lease",
  "type": "Retail",
  "subtype": "QSR / Freestanding",
  "price": "Contact for terms",
  "priceNote": "",
  "sfMin": 2968,
  "sfMax": 2968,
  "sfLabel": "2,968 SF",
  "cover": "assets/covers/hardees.jpg",
  "photos": [
   "assets/photos/hardees-1.jpg",
   "assets/photos/hardees-2.jpg"
  ],
  "brokers": [
   "dean-august",
   "steve-hagen"
  ],
  "featured": false,
  "overview": "A 2,968 SF former Hardee's restaurant built in 2019, with high frontage along S Arlington St.",
  "highlights": [
   "Built 2019",
   "Second-generation QSR",
   "High frontage along S Arlington St"
  ],
  "facts": [
   [
    "Available",
    "2,968 SF"
   ],
   [
    "Year built",
    "2019"
   ],
   [
    "Use",
    "Retail / QSR"
   ]
  ],
  "docs": [
   {
    "label": "Leasing Flyer",
    "file": "assets/docs/1395-s-arlington-flyer.pdf"
   }
  ],
  "demographics": null,
  "verify": true,
  "status": "Previously marketed"
 }
];

/* Approved brokerage roster (Revision 11). General brokerage contact points and
   property pages show only these four, in this order. The full staff directory
   stays on the Our Team page. Property records keep every assigned name in
   brokersAll (for example Marketplace at Avon lists Mike Guggenheim on its
   brochure); pages display the roster members only. */
GCRE.roster = ["steven-roth", "barry-rothschild", "dean-august", "steve-hagen"];
GCRE.properties.forEach((p) => { p.brokersAll = (p.brokers || []).slice(); p.brokers = GCRE.roster.filter((id) => p.brokersAll.includes(id)); });
