import type { IrelandVisitorProfile } from "./ireland-visitor-profiles";

// Only public, release-checked profiles belong here. Private trials and evidence stay out.
export const verifiedVisitorProfiles: Readonly<Record<number,IrelandVisitorProfile>> = {
  124: {
    county:"derry", jurisdiction:"northern-ireland", routing:"Strand Course", holes:18,
    artwork:{url:"/course-art/ireland-portstewart-strand-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Strand Course at Portstewart with its tall dunes and Atlantic coast",position:"center 43%"},
    ratingsSource:"https://www.portstewartgc.co.uk/the-strand/", ratingsSourceLabel:"Club course ratings.",
    defaultTee:"blue", par:71,
    tees:[
  ["black","men",null,74.7,133,71], // Club rating table and hole-by-hole card list different total lengths.
  ["blue","men",6592,72.5,128,71],
  ["white","men",6109,69.8,117,71],
  ["white","women",6109,76.0,130,73],
  ["gold","women",5627,73.2,125,73],
],
    access:"Restricted visitor tee times",
    visitorHeading:"The Strand Course · 18-hole championship links.",
    visitorAccess:"Visitor tee times start after 2:30pm on Saturday and noon on Sunday. Weekday member blocks vary; check the tee sheet.",
    visitorTerms:"Select the Strand Course, not the Riverside or Old Course, and check in at the pro shop. The club does not publish a numerical visitor handicap limit. Clubhouse visitors must sign in.",
    overview:"The elevated first tee looks over Portstewart Strand towards Donegal. The opening holes play through steep dunes, before the course opens up towards the shore. The Strand hosted the 2017 Irish Open.",
    address:"117 Strand Road, Portstewart, BT55 7PG, Northern Ireland",
    bookingUrl:"https://visitors.brsgolf.com/portstewart#/course/1",
    facilities:[
  "driving_range", "putting_green", "chipping_green", "clubhouse", "restaurant", "bar", "pro_shop",
  "locker_rooms", "bag_storage", "halfway_house", "buggy_hire", "pull_trolley_hire", "electric_trolley",
  "club_hire", "caddies", "forecaddies", "golf_lessons", "indoor_swing_room", "club_repairs",
],
    facilityNotes:{driving_range:"Outdoor practice and driving area.",locker_rooms:"Showers and towels.",bar:"Strand Bar & Lounge and Spike Bar.",restaurant:"Clubhouse dining; check opening hours.",halfway_house:"The Bothan; winter hours vary.",buggy_hire:"Reserve with a medical certificate or doctor’s letter. A club driver is required; no personal buggies.",caddies:"Optional; reserve when booking.",forecaddies:"Optional; reserve when booking.",club_hire:"Available through the pro shop.",golf_lessons:"PGA lessons, including indoors.",indoor_swing_room:"Available to hire.",club_repairs:"Regripping and reshafting through the pro shop."},
    pubRates:{
      source:"https://www.portstewartgc.co.uk/booking-and-rates/",
      seasons:[
        { dateLabel:"April to October · 2027 tariff", coverageNote:"Same bands on weekdays and weekends.", periods:[
          {label:"May to September",windows:[["2027-05-01","2027-09-30"]],weekday:375,weekend:375},
          {label:"April and October",windows:[["2027-04-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekday:205,weekend:205},
        ]},
        { dateLabel:"November to March · mats and possible hole closures", periods:[
          {label:"Weekday and weekend",windows:[["2027-01-01","2027-03-31"],["2027-11-01","2027-12-31"]],weekday:80,weekend:80},
        ]},
      ],
    },
  },
  190:{
    county:"donegal",jurisdiction:"ireland",routing:"Old Tom Morris Links",holes:18,
    artwork:{url:"/course-art/ireland-rosapenna-old-tom-morris-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Old Tom Morris Links with a coastal fairway and Sheephaven Bay",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"blue",par:71,
    tees:[
      ["black","men",null,73.1,126,71],
      ["blue","men",null,71.0,123,71],
      ["white","men",null,69.5,121,71],
      ["red","men",null,65.0,104,71],
      ["white","women",null,76.0,130,72],
      ["red","women",null,70.5,114,72],
    ],
    access:"Visitor tee times",
    visitorHeading:"Old Tom Morris Links · 18-hole championship links.",
    visitorAccess:"Day visitors can book Old Tom Morris separately from Sandy Hills and St Patrick’s. Winter golf continues on Old Tom Morris while the resort hotel is on its winter break.",
    visitorTerms:"Winter play uses mats and winter tees, with no play from fairways and temporary greens in heavy frost. The club does not publish a numerical visitor handicap limit.",
    overview:"The front nine runs through smaller dunes. The back nine brings you into taller dunes edging Sheephaven Bay. Old Tom Morris was Rosapenna’s original links.",
    address:"Rosapenna Hotel & Golf Resort, Sheephaven Bay, Downings, Letterkenny, Co Donegal, F92 PN73, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/rosapenna#/course/1",
    facilities:["driving_range","clubhouse","restaurant","bar","pro_shop","available_buggy_hire","pull_trolley_hire",
      "electric_trolley","club_hire","caddies","accommodation"],
    facilityNotes:{driving_range:"Covered bays and grass tees suitable for all clubs.",restaurant:"Resort hotel dining; check availability during the winter break.",
      bar:"Resort hotel bar; seasonal opening.",available_buggy_hire:"Two-seat drive buggies with GPS.",
      pull_trolley_hire:"Three-wheel push trolleys.",electric_trolley:"GPS electric trolleys.",
      club_hire:"Reserve in advance; left- and right-handed sets available.",caddies:"Request in advance; not guaranteed.",
      accommodation:"Hotel availability follows the resort’s own opening dates."},
    pubRates:{
      source:"https://rosapenna.ie/golf-rates/",
      seasons:[
        {dateLabel:"22 March to 31 October 2027",
          coverageNote:"Irish-resident day visitor: €€€. Each golfer needs a current Irish or Northern Irish driving licence and a current Golf Ireland/iGolf Index. Bring the licence and card for verification at the golf shop.",periods:[
          {label:"Weekday and weekend",windows:[["2027-03-22","2027-10-31"]],weekday:210,weekend:210},
        ]},
        {dateLabel:"Published winter 2026/27 only",
          coverageNote:"Winter mats and tees are used; temporary greens may be in play during heavy frost.",periods:[
          {label:"1–30 November 2026 and 1–21 March 2027",windows:[["2026-11-01","2026-11-30"],["2027-03-01","2027-03-21"]],weekday:60,weekend:60},
          {label:"1 December 2026 to 28 February 2027",windows:[["2026-12-01","2027-02-28"]],weekday:50,weekend:50},
        ]},
      ],
    },
  },
};
