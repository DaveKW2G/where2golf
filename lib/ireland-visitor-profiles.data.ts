import type { IrelandVisitorProfile } from "./ireland-visitor-profiles";

// Only public, release-checked profiles belong here. Private trials and evidence stay out.
export const verifiedVisitorProfiles: Readonly<Record<number,IrelandVisitorProfile>> = {
  103:{
    county:"cork",jurisdiction:"ireland",routing:"Old Head Golf Links",holes:18,
    artwork:{url:"/course-art/ireland-old-head-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Old Head Golf Links cliffs and lighthouse",position:"center 35%"},
    ratingsSource:"https://www.oldhead.com/uploads/files/Old-Head-Scorecard.pdf",ratingsSourceLabel:"Distances from the club’s scorecard.",
    defaultTee:"white",par:72,
    tees:[["black","men",7150,null,null,72],["blue","men",6912,null,null,72],["white","men",6588,null,null,72],["yellow","men",6045,null,null,72],["red","women",5494,null,null,72]],
    access:"Seasonal visitor access",
    visitorHeading:"Old Head · Cliff-top championship links near Kinsale.",
    visitorAccess:"The 2027 visitor season runs from 14 April to 31 October. Request a tee time through the club’s reservations office.",
    visitorTerms:"Official handicap limits are 24 for men and 36 for women. Request caddies at least 48 hours ahead; reserve carts and rental clubs in advance.",
    overview:"An Atlantic links on the Old Head peninsula, with ocean views across the course and a lighthouse by the 17th.",
    address:"Old Head Golf Links, Kinsale, Co. Cork, P17 CX88",
    bookingUrl:"https://www.oldhead.com/rates-reservations.html",
    bookingLabel:"Reservation enquiry",
    closures:[["2026-11-01","2027-04-13"]],
    facilities:["clubhouse","restaurant","bar","locker_rooms","pro_shop","warm_up_area","putting_green","chipping_area","available_buggy_hire","club_hire","pull_trolley_hire","caddies","forecaddies","on_course_catering","accommodation"],
    facilityNotes:{available_buggy_hire:"Reserve ahead; carts must stay on paths.",caddies:"Request at booking or at least 48 hours ahead.",pull_trolley_hire:"Manual push trolleys only."},
    pubRates:{
      source:"https://www.oldhead.com/rates-reservations.html",
      seasons:[
        {dateLabel:"14 April to 31 October 2027",periods:[
          {label:"14 Apr–10 Oct",windows:[["2027-04-14","2027-10-10"]],weekday:550,weekend:550},
          {label:"11–31 Oct",windows:[["2027-10-11","2027-10-31"]],weekday:275,weekend:275},
        ]},
        {dateLabel:"Closed November to 13 April",periods:[]},
      ],
    },
  },
  110:{
    county:"cork",jurisdiction:"ireland",routing:"Lee Valley Golf & Country Club",holes:18,
    artwork:{url:"/course-art/ireland-lee-valley-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling fairways and water at Lee Valley in Ovens",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and World Handicap System tee distances.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6684,73.2,143,72],["black","men",6390,71.8,139,72],["white","men",6083,70.3,135,72],["red","men",5416,67,123,72],["white","women",6083,76.2,138,73],["red","women",5416,73,130,73]],
    access:"Visitors Everyday",
    visitorHeading:"Lee Valley · Championship parkland near Ovens.",
    visitorAccess:"Visitors can check both starting tees and book online.",
    overview:"Christy O’Connor Jr's parkland course opens from a raised tee above the Lee Valley. Water is in play on seven holes.",
    address:"Lee Valley Golf & Country Club, Clashanure, Ovens, Co. Cork, P31 W082",
    bookingUrl:"https://visitors.brsgolf.com/leevalleygolf#/course/1",
    facilities:["clubhouse","restaurant","bar","accommodation","pro_shop","golf_lessons","available_buggy_hire","car_park"],
    facilityNotes:{accommodation:"Self-catering holiday cottages overlooking the course."},
    pubRates:{
      source:"https://visitors.brsgolf.com/leevalleygolf#/course/1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[
          {label:"18 holes",windows:[["2026-12-16","2027-03-31"]],weekday:50,weekend:50},
        ]},
      ],
    },
  },
  113:{
    county:"galway",jurisdiction:"ireland",routing:"Portumna Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-portumna-v1.webp",width:1536,height:1024,
      alt:"Illustration of the woodland parkland at Portumna Golf Club near Lough Derg",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the full championship routing.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,73.2,127,72],["white","men",null,72.4,125,72],["yellow","men",null,69.2,116,72],["red","men",null,67.4,111,72],["yellow","women",null,75.2,125,74],["red","women",null,73,121,74]],
    access:"Visitors Everyday",
    visitorHeading:"Portumna · Forest parkland on the shore of Lough Derg.",
    visitorAccess:"Call the golf shop for visitor prices and available tee times.",
    visitorTerms:"A shorter winter layout may be in play. Check with the club before travelling.",
    overview:"Tree-lined fairways through Portumna Forest Park open towards Lough Derg.",
    address:"Portumna Golf Club, Ennis Road, Portumna, Co. Galway, H53 Y038",
    bookingUrl:"tel:+353909741059",bookingLabel:"Call to Book",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","driving_range","putting_green","chipping_area","practice_bunker","golf_lessons","available_buggy_hire"],
    facilityNotes:{driving_range:"Covered practice bays."},
    pubRates:{
      source:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=86MI3J-53746-69825",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  117:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Royal Portrush Golf Club · Valley Links",holes:18,
    artwork:{url:"/course-art/northern-ireland-royal-portrush-valley-v1.webp",width:1536,height:1024,
      alt:"Illustration of the sheltered Valley Links winding through the dunes at Royal Portrush",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the current Valley Links routing.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,73.9,130,72],["white","men",null,71.5,122,72],["black","men",null,69,117,72],["purple","men",null,65.6,105,72],["yellow","men",null,62.2,98,72],
      ["red","women",null,73.9,126,72],["purple","women",null,70.7,121,72],["yellow","women",null,66.8,113,72]],
    access:"Visitors Weekdays",
    visitorHeading:"The Valley · Sheltered championship links among the Portrush dunes.",
    visitorAccess:"Weekday visitor times are 8:00–8:50am and after 11:00am, with limited Sunday times after 2:00pm. No Saturday visitor times.",
    visitorTerms:"The club expects visitors to belong to a recognised golf club and may ask for a handicap certificate. Walking only unless a cart is arranged for a medical reason.",
    overview:"An 18-hole championship links in the sheltered War Hollow, with rolling dunes and small greens that reward an accurate approach.",
    address:"Royal Portrush Golf Club, Dunluce Road, Portrush, Co. Antrim, BT56 8JQ",
    bookingUrl:"https://www.royalportrushgolfclub.com/book-tee-time/",
    bookingLabel:"Booking enquiry",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_area","pull_trolley_hire","electric_trolley","club_hire","buggy_hire","caddies","accommodation"],
    facilityNotes:{electric_trolley:"GPS trolleys are available.",buggy_hire:"Medical approval required."},
    pubRates:{
      source:"https://www.royalportrushgolfclub.com/visitors/",
      seasons:[
        {dateLabel:"April to October 2027",periods:[
          {label:"",windows:[["2027-04-01","2027-10-31"]],weekday:225,weekend:225},
        ],golfIreland:{eligibility:"Golf Ireland members",byEnquiry:true}},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  126:{
    county:"dublin",jurisdiction:"ireland",routing:"Malahide Championship — Blue / Red",holes:18,
    artwork:{url:"/course-art/ireland-malahide-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature woodland parkland at Malahide Golf Club",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecards for the Blue / Red championship routing.",
    defaultTee:"white",par:71,
    tees:[["blue","men",5960,72,128,71],["white","men",5756,71,126,71],["green","men",null,69.9,124,71],["red","men",5008,67.1,117,72],["green","women",null,76.2,135,72],["red","women",5008,72.9,129,73]],
    access:"Visitors Weekdays",
    visitorHeading:"Malahide · Championship parkland in north County Dublin.",
    visitorAccess:"Contact the club for weekday visitor tee times.",
    visitorTerms:"Friday is priced separately. The club has three nines; these tee ratings are for the Blue / Red championship routing.",
    overview:"Tree-lined fairways, mature woodland and well-guarded greens at Beechwood.",
    address:"Beechwood, Malahide, Co. Dublin, K36 PX67",
    bookingUrl:"https://www.malahidegolfclub.ie/green-fees",bookingLabel:"Visitor information",
    facilities:["clubhouse","restaurant","bar","driving_range","putting_green","chipping_area","short_game_area","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","caddies"],
    facilityNotes:{short_game_area:"Separate pitching and chipping practice greens.",available_buggy_hire:"Arrange with the pro shop."},
    pubRates:{
      source:"https://www.malahidegolfclub.ie/green-fees",
      seasons:[
        {dateLabel:"",periods:[{label:"Monday to Friday",windows:[],yearUnstated:true,weekday:[150,170]}]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  134:{
    county:"louth",jurisdiction:"ireland",routing:"Seapoint Golf Links",holes:18,
    artwork:{url:"/course-art/ireland-seapoint-v1.webp",width:1536,height:1024,
      alt:"Illustration of the coastal links at Termonfeckin with distant Mourne hills",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club distances for the pre-redevelopment course.",
    defaultTee:"white",par:72,
    tees:[["blue","men",7042,74.5,131,72],["white","men",6680,72.9,128,72],["green","men",6341,71.4,127,72],["red","men",5611,68.2,121,72],["green","women",6341,77.6,136,72],["red","women",5611,73.2,128,72]],
    access:"Visitors Everyday",
    visitorHeading:"Seapoint · Championship links on the County Louth coast.",
    visitorAccess:"The course closes for redevelopment on 4 January 2027. The club is aiming to reopen in spring 2028.",
    visitorTerms:"Before the closure, winter Sunday times are by request. The club asks visitors to bring a handicap certificate; the limit is 54.",
    overview:"An 18-hole links beside Termonfeckin Beach, with sandy hollows and views towards the Cooley and Mourne mountains.",
    address:"Seapoint Golf Links, Newtown, Termonfeckin, Co. Louth, A92 RV08",
    bookingUrl:"https://visitors.brsgolf.com/seapoint#/course/1",
    pendingReopening:{from:"2027-01-04",notice:"Closed for redevelopment. The club is aiming to reopen in spring 2028; no date has been confirmed."},
    facilities:["clubhouse","restaurant","bar","locker_rooms","pro_shop","driving_range","putting_green","chipping_area","practice_bunker","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{driving_range:"A full-length range and short-game facilities are available before the closure."},
    pubRates:{
      source:"https://visitors.brsgolf.com/seapoint#/course/1",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"December 2026",periods:[
          {label:"",windows:[["2026-12-16","2026-12-31"]],weekday:[45,50]},
          {label:"Saturday",windows:[["2026-12-16","2026-12-31"]],weekend:60},
        ]},
      ],
    },
  },
  141:{
    county:"limerick",jurisdiction:"ireland",routing:"Newcastle West Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-newcastle-west-v1.webp",width:1536,height:1024,
      alt:"Illustration of the woodland parkland at Newcastle West in County Limerick",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club hole-by-hole yardages.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6451,71.7,127,71],["white","men",6246,70.8,124,71],["yellow","men",5833,68.9,120,71],["red","men",5201,65.8,112,71],["yellow","women",5833,74.3,130,72],["red","women",5201,71,122,72]],
    access:"Visitors Everyday",
    visitorHeading:"Newcastle West · Woodland parkland outside Ardagh.",
    visitorAccess:"Book visitor tee times online and check availability for your date.",
    overview:"An Arthur Spring parkland layout in West Limerick with tree-lined fairways, streams and guarded greens.",
    address:"Newcastle West Golf Club, Rathgonan, Ardagh, Co. Limerick, V42 AH02",
    bookingUrl:"https://visitors.brsgolf.com/newcastlewest#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","driving_range","putting_green","chipping_area","golf_lessons"],
    facilityNotes:{restaurant:"Annetta’s Restaurant at the clubhouse."},
    pubRates:{
      source:"https://visitors.brsgolf.com/newcastlewest#/course/1",
      seasons:[
        {dateLabel:"22 March to September 2027",periods:[{label:"Standard visitor rates",windows:[["2027-03-22","2027-09-30"]],weekday:[150,200],weekend:[150,200]}]},
        {dateLabel:"Winter and autumn",periods:[
          {label:"December 2026",windows:[["2026-12-16","2026-12-31"]],weekday:40,weekend:45},
          {label:"Jan to 21 Mar and Oct to Nov 2027",windows:[["2027-01-01","2027-03-21"],["2027-10-01","2027-11-30"]],weekday:110,weekend:110},
        ]},
      ],
    },
  },
  156:{
    county:"wicklow",jurisdiction:"ireland",routing:"Rathsallagh Golf Club · Christy O’Connor Course",holes:18,
    artwork:{url:"/course-art/ireland-rathsallagh-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland, pond and mature trees at Rathsallagh Golf Club",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the Christy O’Connor Course.",
    defaultTee:"white",par:72,
    tees:[["black","men",6885,74.2,132,72],["blue","men",6483,72.3,130,72],["white","men",6159,71,126,72],["red","women",5483,72,124,73]],
    access:"Visitors Everyday",
    visitorHeading:"Rathsallagh · Rolling Wicklow parkland.",
    visitorAccess:"Book visitor tee times online.",
    visitorTerms:"Saturday and Sunday prices differ. Call the pro shop to reserve a buggy or electric trolley.",
    overview:"Mature trees and ponds frame this parkland course, designed by Peter McEvoy and Christy O’Connor Jnr.",
    address:"Rathsallagh Golf Club, Dunlavin, Co. Wicklow, W91 NW92",
    bookingUrl:"https://visitors.brsgolf.com/rathsallaghgc#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","available_buggy_hire","electric_trolley","club_hire","accommodation"],
    facilityNotes:{driving_range:"Floodlit practice range."},
    pubRates:{
      source:"https://visitors.brsgolf.com/rathsallaghgc#/course/1",
      seasons:[
        {dateLabel:"March to October 2027",displayPeriods:[
          {label:"March–April and October",weekday:40},
          {label:"Saturday · March–April and October",weekend:75},
          {label:"Sunday · March–April and October",weekend:50},
          {label:"May–September",weekday:45,weekend:[55,85]},
        ],periods:[
          {label:"March–April and October",windows:[["2027-03-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekday:40,weekend:75},
          {label:"Sunday · March–April and October",windows:[["2027-03-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekend:50},
          {label:"May–September",windows:[["2027-05-01","2027-09-30"]],weekday:45,weekend:[55,85]},
        ]},
        {dateLabel:"December–February and November",displayPeriods:[{label:"Off-season",weekday:30,weekend:[40,50]}],periods:[
          {label:"Winter",windows:[["2026-12-16","2027-02-28"]],weekday:30,weekend:[40,50]},
          {label:"November 2027",windows:[["2027-11-01","2027-11-30"]],weekday:35,weekend:[40,50]},
        ]},
      ],
    },
  },
  163:{
    county:"kildare",jurisdiction:"ireland",routing:"Moyvalley Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-moyvalley-v1.webp",width:1536,height:1024,
      alt:"Illustration of the inland links-style fairways at Moyvalley in Kildare",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club-published standard yardage.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,76,131,72],["white","men",6660,72.7,130,72],["yellow","men",null,70.4,125,72],["red","women",null,73.6,125,72]],
    access:"Visitors Everyday",
    visitorHeading:"Moyvalley · Links-style inland golf in County Kildare.",
    visitorAccess:"Visitor tee times are offered seven days a week, subject to availability and daylight.",
    overview:"Darren Clarke’s inland links-style course on the Balyna Estate has sweeping fairways, fescue rough and large contoured greens.",
    address:"Moyvalley Hotel & Golf Resort, Balyna Estate, Moyvalley, Co. Kildare",
    bookingUrl:"https://visitors.brsgolf.com/moyvalleygolf#/course/1",
    facilities:["clubhouse","restaurant","bar","accommodation","pro_shop","golf_lessons","driving_range","putting_green","chipping_area","practice_bunker","available_buggy_hire","electric_trolley","pull_trolley_hire","club_hire"],
    facilityNotes:{driving_range:"Grass teeing area.",putting_green:"Separate greens for putting, chipping and bunker practice."},
    pubRates:{
      source:"https://visitors.brsgolf.com/moyvalleygolf#/course/1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[{label:"18-hole visitor rates",windows:[["2026-12-16","2027-03-31"]],weekday:35,weekend:35}]},
      ],
    },
  },
  170:{
    county:"fermanagh",jurisdiction:"northern-ireland",routing:"The Faldo Course at Lough Erne",holes:18,
    artwork:{url:"/course-art/ireland-lough-erne-faldo-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Emerald Isle green at the Faldo Course on Lower Lough Erne",position:"center 42%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and resort-published championship yardage.",
    defaultTee:"white",par:72,
    tees:[["black","men",7071,74.6,137,72],["blue","men",null,72.4,134,72],["white","men",null,70.1,124,72],["yellow","men",null,67.5,108,72],["red","men",null,64.2,104,72],["yellow","women",null,72.7,128,72],["red","women",null,68.8,115,72]],
    access:"Visitors Everyday",
    visitorHeading:"The Faldo Course · Lakeside championship parkland in Fermanagh.",
    visitorAccess:"Book visitor tee times online and select the Faldo Course.",
    visitorTerms:"Friday is priced at the weekend rate.",
    overview:"Nick Faldo’s par-72 course runs beside Lower Lough Erne, with woodland and a short signature 10th guarded by water on three sides.",
    address:"Belleek Road, Enniskillen, Fermanagh, BT93 7ED",
    bookingUrl:"https://visitors.brsgolf.com/lougherne/#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","short_game_area","golf_lessons","available_buggy_hire"],
    facilityNotes:{driving_range:"Golf Academy with eight covered bays and Toptracer.",restaurant:"Resort dining and refreshments at the halfway house."},
    pubRates:{
      source:"https://visitors.brsgolf.com/lougherne/#/course/1",
      seasons:[
        {dateLabel:"Year-round",periods:[{label:"Visitor green fees",windows:[["2026-12-16","2027-12-31"]],weekday:175,weekend:225}]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  183:{
    county:"cork",jurisdiction:"ireland",routing:"Mallow Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-mallow-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland at Mallow Golf Club in the Blackwater Valley",position:"center 45%"},
    ratingsSource:"https://www.mallowgolfclub.net/course-handicap-tables",ratingsSourceLabel:"Golf Ireland course ratings and club scorecard yardages.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6493,71,129,72],["white","men",6234,69.9,126,72],["yellow","men",6027,69.1,120,72],["red","men",5301,66,112,70],["red","women",5301,71.2,122,72]],
    access:"Visitors Everyday",
    visitorHeading:"Mallow · Blackwater Valley parkland in north Cork.",
    visitorAccess:"Book ahead and check in at the pro shop 15 minutes before play. No handicap is needed for a casual round.",
    visitorTerms:"Tuesday afternoons are reserved for club competitions, and weekend mornings can be restricted. Friday is priced at the weekend rate. Check the tee sheet or pro shop for twilight prices.",
    overview:"Rolling fairways framed by mature trees, with a par-72 layout designed by J. D. Harris.",
    address:"Mallow Golf Club, Ballyellis, Mallow, Co. Cork, P51 FX53",
    bookingUrl:"https://visitors.brsgolf.com/mallow#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","warm_up_area","golf_lessons","available_buggy_hire","club_hire","electric_trolley","pull_trolley_hire","car_park"],
    facilityNotes:{available_buggy_hire:"Arrange in advance. Buggies are not permitted in winter."},
    pubRates:{
      source:"https://visitors.brsgolf.com/mallow#/course/1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[{label:"18 holes from",windows:[["2026-12-16","2027-03-31"]],weekday:27.5,weekend:40}]},
      ],
    },
  },
  185:{
    county:"cork",jurisdiction:"ireland",routing:"Youghal Golf Club · Youghal Bay",holes:18,
    artwork:{url:"/course-art/ireland-youghal-v1.webp",width:1536,height:1024,
      alt:"Illustration of the hilltop parkland at Youghal Golf Club with Youghal Bay in the distance",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the full Youghal Bay layout.",
    defaultTee:"white",par:71,
    tees:[["blue","men",null,71.6,121,71],["white","men",null,70.8,120,71],["yellow","men",null,69.7,117,71],["red","men",null,67.8,115,71],["yellow","women",null,76.2,131,74],["red","women",null,73.4,126,74]],
    access:"Visitors Everyday",
    visitorHeading:"Youghal · Coastal parkland above Youghal Bay.",
    visitorAccess:"Book a visitor tee time online.",
    visitorTerms:"Check the tee sheet for the layout in play after wet weather.",
    overview:"An elevated parkland course with views over Youghal Bay and the Blackwater estuary.",
    address:"Youghal Golf Club, Golf Links Road, Knockaverry, Youghal, Co. Cork, P36 A335",
    bookingUrl:"https://app.flightline.golf/16/clubbooking",
    facilities:["clubhouse","bar"],
    facilityNotes:{},
    pubRates:{
      source:"https://app.flightline.golf/16/clubbooking",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"December to March",periods:[
          {label:"",windows:[["2026-12-16","2027-03-31"]],weekday:25,weekend:30},
        ]},
      ],
    },
  },
  232:{
    county:"dublin",jurisdiction:"ireland",routing:"Milltown Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-milltown-v1.webp",width:1536,height:1024,
      alt:"Illustration of the parkland at Milltown Golf Club in south Dublin",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard lengths.",
    defaultTee:"yellow",par:71,
    tees:[["blue","men",6230,70.6,121,71],["yellow","men",5951,69,119,71],["red","men",5684,67.8,117,71],["blue","women",6230,76.3,132,73],["yellow","women",5951,74.7,129,73],["red","women",5684,73.1,124,73]],
    access:"Limited Visitor Access",
    visitorHeading:"Milltown · Parkland in south Dublin.",
    visitorAccess:"Contact the club’s Events Team or reception to ask about visitor availability and the green fee.",
    overview:"Tree-lined parkland between the Dublin Mountains and the River Dodder, with a clubhouse overlooking the finishing green.",
    address:"Lower Churchtown Road, Milltown, Dublin 14, D14 E528",
    bookingUrl:"https://www.milltowngolfclub.ie/visitors_information",bookingLabel:"Visitor information",
    facilities:["clubhouse","restaurant","bar","putting_green"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.milltowngolfclub.ie/visitors_information",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  233:{
    county:"dublin",jurisdiction:"ireland",routing:"Newlands Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-newlands-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland at Newlands Golf Club in Dublin",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Current R&A course ratings and official White tee yardage.",
    defaultTee:"white",par:71,
    tees:[["blue","men",null,72.1,133,71],["white","men",6282,71,131,71],["red","men",null,68.6,117,71],["white","women",6282,77.2,135,73],["red","women",null,73.7,125,73]],
    access:"Visitors Everyday",
    visitorHeading:"Newlands · Mature parkland at Newlands Cross, Clondalkin.",
    visitorAccess:"Use the visitor tee sheet to check availability for the full 18-hole course.",
    visitorTerms:"Friday is priced separately. Check the club’s course status before travelling in winter.",
    overview:"Established west Dublin parkland framed by mature trees, with reshaped bunkers and two short-game practice greens.",
    address:"Newlands Golf Club, Belgard Road, Clondalkin, Dublin 22, D22 R867",
    bookingUrl:"https://www.newlandsgolfclub.com/visitorbooking/",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","practice_bunker","warm_up_area","golf_lessons"],
    facilityNotes:{warm_up_area:"Target practice area, driving nets and swing studio."},
    pubRates:{
      source:"https://www.newlandsgolfclub.com/visitorbooking/",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[{label:"Monday to Friday",windows:[["2026-12-16","2027-03-31"]],weekday:[55,75]}]},
      ],
    },
  },
  236:{
    county:"dublin",jurisdiction:"ireland",routing:"Rush Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-rush-v1.webp",width:1536,height:1024,
      alt:"Illustration of the coastal links at Rush Golf Club looking towards Lambay Island",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A front-nine ratings and club scorecard distances.",
    defaultTee:"white",par:35,
    tees:[["blue","men",3004,34.8,116,35],["white","men",2924,34.4,113,35],["gold","men",null,32.5,109,35],["red","men",2516,32.6,108,35],["white","women",2924,37.2,134,35],["red","women",2516,34.8,123,35]],
    access:"Visitors Everyday",
    visitorHeading:"Rush · Nine coastal holes with views of Lambay Island.",
    visitorAccess:"Book a visitor tee time online. The 18-hole round uses different tees on the second loop.",
    visitorTerms:"Online booking limits are 28 for men and 36 for women, or an equivalent playing standard.",
    overview:"A nine-hole links in Sandyhills, set above Dublin Bay.",
    address:"Rush Golf Club, Golf Road, Sandyhills, Rush, Co. Dublin, K56 YY76",
    bookingUrl:"https://visitors.brsgolf.com/rush#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/rush#/course/1",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"December to March",periods:[
          {label:"18-hole round",windows:[["2026-12-16","2027-03-31"]],weekday:35,weekend:35},
        ]},
      ],
    },
  },
  238:{
    county:"dublin",jurisdiction:"ireland",routing:"Skerries Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-skerries-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland at Skerries, with the coast beyond",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club-published distances for the 18-hole layout.",
    defaultTee:"yellow",par:73,
    tees:[["white","men",6689,73.4,133,73],["yellow","men",6457,72.2,130,73],["green","men",6251,71.5,128,73],["red","men",5779,69.3,121,73],["red","women",5779,75,131,74]],
    access:"Limited Visitor Access",
    visitorHeading:"Skerries · Rolling parkland with coastal views.",
    visitorAccess:"Book a visitor tee time online outside club competitions.",
    visitorTerms:"Online booking limits are 28 for men and 36 for women, or an equivalent playing standard.",
    overview:"An 18-hole parkland course with mature trees and a coastal outlook from the closing holes.",
    address:"Skerries Golf Club, Hacketstown, Skerries, Co. Dublin, K34 R208",
    bookingUrl:"https://visitors.brsgolf.com/skerries#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","warm_up_area","golf_lessons","available_buggy_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{warm_up_area:"Practice ground and warm-up nets."},
    pubRates:{
      source:"https://visitors.brsgolf.com/skerries#/course/1",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"December to March",periods:[
          {label:"",windows:[["2026-12-16","2027-03-31"]],weekday:45},
          {label:"Afternoon tee times",windows:[["2026-12-16","2027-03-31"]],weekend:35},
          {label:"Weekdays after 1pm",windows:[["2026-12-16","2027-03-31"]],twilight:30},
        ]},
      ],
    },
  },
  242:{
    county:"dublin",jurisdiction:"ireland",routing:"Sutton Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-sutton-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Sutton links alongside Burrow Beach, with Ireland’s Eye in the distance",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A front-nine course ratings for Sutton Golf Club.",
    defaultTee:"white",par:35,
    tees:[["black","men",null,34.3,121,35],["white","men",null,33.5,115,35],["green","men",null,33.1,111,35],["yellow","men",null,30.5,91,31],
      ["white","women",null,36.2,126,35],["green","women",null,35.6,123,35],["yellow","women",null,31.6,102,34]],
    access:"Limited Visitor Access",
    visitorHeading:"Sutton · Nine links holes on Cush Point.",
    visitorAccess:"Book a visitor tee time online, subject to availability. For 18 holes, play two loops.",
    visitorTerms:"The club offers a step-by-step visual guide for visitors.",
    overview:"A compact coastal links alongside Burrow Beach, looking across the water to Ireland’s Eye.",
    address:"Sutton Golf Club, Cush Point, Burrow Road, Sutton, Dublin 13, D13 E1H5",
    bookingUrl:"https://suttongolfclub.org/api/visitor-booking",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons"],
    facilityNotes:{},
    pubRates:{
      source:"https://suttongolfclub.org/visitors/overview",
      seasons:[
        {dateLabel:"All year",displayPeriods:[
          {label:"18 holes · two rounds",weekday:160,weekend:160},
          {label:"9 holes",weekday:100,weekend:100},
        ],periods:[
          {label:"18 holes · two rounds",yearUnstated:true,windows:[],weekday:160,weekend:160},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  309:{
    county:"meath",jurisdiction:"ireland",routing:"Royal Tara Golf Club · Cluide/Tara",holes:18,
    artwork:{url:"/course-art/ireland-royal-tara-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland beside Cluide Wood at Royal Tara Golf Club",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club distances for the main Cluide/Tara layout.",
    defaultTee:"white",par:72,
    tees:[["white","men",6538,72.3,128,72],["green","men",6201,70.7,125,72],["green","women",6201,76.5,136,73],["red","women",5412,72.5,126,72]],
    access:"Visitors Everyday",
    visitorHeading:"Royal Tara · Three parkland nines below the Hill of Tara.",
    visitorAccess:"Book a visitor tee time online. The main 18 combines Cluide and Tara; Bellinter is the third nine.",
    visitorTerms:"Check the nines in play when booking.",
    overview:"A 27-hole parkland club at Bellinter. The Cluide nine winds through mature woodland.",
    address:"Royal Tara Golf Club, Bellinter, Navan, Co. Meath, C15 CFP3",
    bookingUrl:"https://visitors.brsgolf.com/royaltara#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_area","golf_lessons","custom_fitting","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/royaltara#/course/1",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"December to March",periods:[
          {label:"",windows:[["2026-12-16","2027-03-31"]],weekday:50},
        ]},
      ],
    },
  },
  350:{
    county:"down",jurisdiction:"northern-ireland",routing:"Royal Belfast Golf Club",holes:18,
    artwork:{url:"/course-art/northern-ireland-royal-belfast-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Royal Belfast parkland beside Belfast Lough",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecard for the 18-hole layout.",
    defaultTee:"white",par:70,
    tees:[["blue","men",6309,70.8,125,70],["white","men",6185,70.2,124,70],["green","men",5902,69.1,117,70],["red","men",5546,67.1,112,70],
      ["green","women",5902,74.5,127,72],["red","women",5546,72.7,123,72]],
    access:"Visitors Everyday",
    visitorHeading:"Royal Belfast · Harry Colt parkland on Belfast Lough.",
    visitorAccess:"The club asks visitors to belong to a recognised golf club. Handicap certificates may be requested.",
    visitorTerms:"Saturday visitor times start after 3:40pm. Wednesday times start at 3:10pm. Check winter routing and fairway mat rules before booking.",
    overview:"A Harry Colt parkland course with tightly bunkered greens, set beside Belfast Lough at Craigavad.",
    address:"Royal Belfast Golf Club, Station Road, Craigavad, Holywood, Co. Down, BT18 0BP",
    bookingUrl:"https://visitors.brsgolf.com/royalbelfast#/course/1",
    facilities:["clubhouse","restaurant","bar","locker_rooms","pro_shop","putting_green","warm_up_area","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{warm_up_area:"Four-bay short-iron practice range.",caddies:"Arrange at least 48 hours ahead."},
    pubRates:{
      source:"https://visitors.brsgolf.com/royalbelfast#/course/1",
      seasons:[
        {dateLabel:"April to October 2027",periods:[
          {label:"April and October",windows:[["2027-04-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekday:140,weekend:200},
          {label:"May and September",windows:[["2027-05-01","2027-05-31"],["2027-09-01","2027-09-30"]],weekday:170,weekend:250},
          {label:"June–August",windows:[["2027-06-01","2027-08-31"]],weekday:220,weekend:260},
        ],golfIreland:{eligibility:"Golf Ireland members on selected weekdays",rate:[50,80]}},
        {dateLabel:"November to March",periods:[
          {label:"December 2026–March 2027",windows:[["2026-12-16","2027-03-31"]],weekday:70,weekend:90},
          {label:"November 2027–March 2028",windows:[["2027-11-01","2028-03-31"]],weekday:90,weekend:110},
        ]},
      ],
    },
  },
  358:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Malone Championship — Drumbridge / Ballydrain",holes:18,
    artwork:{url:"/course-art/ireland-malone-v1.webp",width:1536,height:1024,
      alt:"Illustration of the lakeside championship parkland at Malone Golf Club",position:"center 45%"},
    ratingsSource:"https://malonegolfclub.co.uk/wp-content/uploads/2022/07/MALONE-GC-SCORE-CARD-V3C.pdf",ratingsSourceLabel:"Malone’s championship scorecard for Drumbridge and Ballydrain.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6780,72.2,128,71],["white","men",6510,71,124,71],["green","men",6163,69.2,118,71],["green","women",6163,75.5,132,73],["red","women",5651,72.5,120,73]],
    access:"Visitors Everyday",
    visitorHeading:"Malone · Lakeside championship parkland near Belfast.",
    visitorAccess:"Choose the Championship Course on the tee sheet. An official handicap is required to book.",
    visitorTerms:"These rates cover the 18-hole Championship Course, not the separate nine-hole Edenderry course.",
    overview:"Drumbridge follows the Lagan valley before Ballydrain brings the lake into play, including the par-three 15th over water.",
    address:"240 Upper Malone Road, Dunmurry, Belfast, BT17 9LB",
    bookingUrl:"https://visitors.brsgolf.com/malone#/course/1",
    facilities:["clubhouse","bar","pro_shop","golf_lessons","putting_green","warm_up_area","car_park"],
    facilityNotes:{pro_shop:"PGA coaching and custom fitting."},
    pubRates:{
      source:"https://visitors.brsgolf.com/malone#/course/1",
      seasons:[
        {dateLabel:"April to October",periods:[
          {label:"April to early May and October",windows:[["2027-04-01","2027-05-09"],["2027-10-01","2027-10-31"]],weekday:75,weekend:75},
          {label:"Mid-May",windows:[["2027-05-10","2027-05-18"]],weekday:[100,125],weekend:105},
          {label:"Late May to September",windows:[["2027-05-19","2027-09-30"]],weekday:[145,165],weekend:[150,175]},
        ]},
        {dateLabel:"December to March",periods:[
          {label:"December to February",windows:[["2026-12-16","2027-02-28"]],weekday:35,weekend:40},
          {label:"March",windows:[["2027-03-01","2027-03-31"]],weekday:50,weekend:50},
        ]},
      ],
    },
  },
  377:{
    county:"laois",jurisdiction:"ireland",routing:"Mountrath Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-mountrath-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland at Mountrath Golf Club in Laois",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the 18-hole course.",
    defaultTee:"white",par:71,
    tees:[["white","men",null,70.4,125,71],["green","men",null,69,123,71],["red","women",null,71.5,124,73]],
    access:"Visitors Everyday",
    visitorHeading:"Mountrath · Parkland at Knockanina in County Laois.",
    visitorAccess:"Choose 18 holes on the club’s visitor tee sheet to check availability.",
    visitorTerms:"Friday is priced at the weekend rate in winter.",
    overview:"Tree-lined parkland at Knockanina, with gently rolling fairways near the Slieve Bloom foothills.",
    address:"Knockanina, Mountrath, Co. Laois, R32 WY97",
    bookingUrl:"https://visitors.brsgolf.com/mountrath#/course/1",
    facilities:["clubhouse"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/mountrath#/course/1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[{label:"18-hole visitor rates",windows:[["2026-12-16","2027-03-31"]],weekday:25,weekend:30}]},
      ],
    },
  },
  388:{
    county:"mayo",jurisdiction:"ireland",routing:"Swinford Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-swinford-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling estate parkland at Swinford Golf Club",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A front-nine course ratings for Swinford.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,34,123,35],["red","women",null,34.6,125,34]],
    access:"Visitors Everyday",
    visitorHeading:"Swinford · Nine parkland holes in Brabazon Park.",
    visitorAccess:"Contact the club for visitor tee times and green fees.",
    visitorTerms:"The 18-hole round is two loops of the nine-hole course.",
    overview:"An estate parkland course with mature trees and sloping greens.",
    address:"Swinford Golf Club, Park Road, Swinford, Co. Mayo, F12 V213",
    bookingUrl:"https://swinfordgolf.com/contact/",
    bookingLabel:"Visitor information",
    facilities:["clubhouse","bar"],
    facilityNotes:{},
    pubRates:{
      source:"https://swinfordgolf.com/coming-soon/",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  395:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Massereene Golf Club — 18 holes",holes:18,
    artwork:{url:"/course-art/ireland-massereene-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Massereene fairways overlooking Lough Neagh",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard yardages.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6860,73.1,124,72],["white","men",6603,71.8,125,72],["green","men",6391,70.8,122,72],["red","men",5652,67.3,111,70],["green","women",6391,77.2,129,73],["red","women",5652,72.9,120,72]],
    access:"Visitors Everyday",
    visitorHeading:"Massereene · Parkland on the shore of Lough Neagh.",
    visitorAccess:"Choose the 18-hole course on the visitor tee sheet to check availability.",
    overview:"Tree-lined opening holes give way to a drier, more undulating back nine, with a view over Lough Neagh from the seventh.",
    address:"51 Lough Road, Antrim, BT41 4DQ",
    bookingUrl:"https://visitors.flightline.golf/1/clubbooking",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons"],
    facilityNotes:{pro_shop:"PGA lessons and custom fitting."},
    pubRates:{
      source:"https://visitors.flightline.golf/1/clubbooking",
      seasons:[
        {dateLabel:"April to September",periods:[{label:"18-hole visitor rates",windows:[["2027-04-01","2027-09-30"]],weekday:45,weekend:75}],golfIreland:{rate:[30,50],eligibility:""}},
        {dateLabel:"December to March",periods:[{label:"18-hole visitor rates",windows:[["2026-12-16","2027-03-31"]],weekday:[30,35],weekend:50}]},
      ],
    },
  },
  398:{
    county:"derry",jurisdiction:"northern-ireland",routing:"Roe Valley Resort Golf Course",holes:18,
    artwork:{url:"/course-art/northern-ireland-roe-valley-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland at Roe Valley Resort near Limavady",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the full 18-hole course.",
    defaultTee:"green",par:70,
    tees:[["blue","men",6180,70.6,123,70],["white","men",5927,69.4,122,70],["green","men",5556,67.4,119,70],["green","women",5556,73.2,121,71],["red","women",5011,70.1,117,71]],
    access:"Visitors Everyday",
    visitorHeading:"Roe Valley · Parkland beside the River Roe.",
    visitorAccess:"Book a visitor tee time online or through the golf shop.",
    visitorTerms:"The winter golf offer covers the holes open on the day. Check with the pro shop before travelling.",
    overview:"An 18-hole course beside Roe Valley Country Park, with mature woodland and views towards Lough Foyle.",
    address:"Roe Valley Resort, 10 Lisnakilly Road, Limavady, Co. Derry, BT49 9FB",
    bookingUrl:"https://visitors.brsgolf.com/roepark#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_area","golf_academy","indoor_swing_room","golf_lessons","custom_fitting","club_repairs","available_buggy_hire","accommodation"],
    facilityNotes:{driving_range:"Floodlit 18-bay range with 10 indoor bays and eight outdoor bays."},
    pubRates:{
      source:"https://visitors.brsgolf.com/roepark#/course/1",
      seasons:[
        {dateLabel:"April to October 2027",periods:[
          {label:"",windows:[["2027-04-01","2027-10-31"]],weekday:52.5,weekend:52.5},
        ],golfIreland:{eligibility:"Golf Ireland cardholders",byEnquiry:true}},
        {dateLabel:"December to March",periods:[
          {label:"",windows:[["2026-12-16","2027-03-31"]],weekday:52.5,weekend:52.5},
        ]},
      ],
    },
  },
  413:{
    county:"tipperary",jurisdiction:"ireland",routing:"Nenagh Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-nenagh-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland at Nenagh Golf Club in Tipperary",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A full-course ratings and club scorecard lengths.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6636,72.4,125,72],["white","men",6427,71.7,123,72],["green","men",6091,70,121,72],["red","women",5588,73.2,132,73]],
    access:"Visitors Everyday",
    visitorHeading:"Nenagh · Mature parkland in north Tipperary.",
    visitorAccess:"Book visitor tee times online and check in with the pro shop.",
    visitorTerms:"Booking terms specify up to 28 for men or 36 for women, or equivalent playing ability.",
    overview:"Tree-lined fairways, rolling greens and guarded approaches at Beechwood.",
    address:"Nenagh Golf Club, Beechwood, Nenagh, Co. Tipperary, E45 HY39",
    bookingUrl:"https://visitors.brsgolf.com/nenagh#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","warm_up_area","available_buggy_hire","electric_trolley","pull_trolley_hire"],
    facilityNotes:{restaurant:"Gihan’s Eatery at the clubhouse."},
    pubRates:{
      source:"https://visitors.brsgolf.com/nenagh#/course/1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[{label:"18-hole visitor rates",windows:[["2026-12-16","2027-03-31"]],weekday:40,weekend:40}]},
      ],
    },
  },
  427:{
    county:"waterford",jurisdiction:"ireland",routing:"Lismore Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-lismore-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Lismore parkland above the Blackwater valley",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the nine-hole layout.",
    defaultTee:"white",par:34,
    tees:[["white","men",null,34.3,123,34],["red","women",null,34.8,112,35]],
    access:"Visitors Everyday",
    visitorHeading:"Lismore · Nine-hole parkland above the Blackwater.",
    visitorAccess:"Call the club to arrange an individual tee time and confirm the green fee.",
    visitorTerms:"The course has nine distinct holes. An 18-hole round plays the course twice.",
    overview:"Mature trees and sloping greens shape the nine holes at Ballyin, with views of the Blackwater valley.",
    address:"Lismore Golf Club, Ballyin, Lismore, Co. Waterford, P51 XN63",
    bookingUrl:"https://www.lismoregolf.com/contact-us",bookingLabel:"Visitor information",
    facilities:["clubhouse","putting_green","warm_up_area","available_buggy_hire","pull_trolley_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.lismoregolf.com/visitors",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  432:{
    county:"westmeath",jurisdiction:"ireland",routing:"Moate Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-moate-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland at Moate Golf Club in Westmeath",position:"center 45%"},
    ratingsSource:"https://moategolfclub.ie/card.php",ratingsSourceLabel:"Club scorecard yardages and WHS ratings.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6523,72.8,135,72],["white","men",6312,71.5,130,72],["yellow","men",6164,71,128,72],["red","women",5436,71.8,123,73]],
    access:"Visitors Everyday",
    visitorHeading:"Moate · Rolling parkland beside the Westmeath Greenway.",
    visitorAccess:"Book a visitor tee time online and check in at the golf shop.",
    visitorTerms:"Booking terms specify up to 28 for men or 36 for women, or equivalent playing ability.",
    overview:"Rolling Midlands parkland beside Moate’s old railway station, with a medieval bull ring and restored lime kiln on the grounds.",
    address:"Moate Golf Club, Moate, Co. Westmeath",
    bookingUrl:"https://www.brsgolf.com/moate/visitor_month.php?course_id=1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire"],
    facilityNotes:{restaurant:"The club lists full bar and restaurant service from April."},
    pubRates:{
      source:"https://www.brsgolf.com/moate/visitor_month.php?course_id=1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[{label:"18-hole visitor rates",windows:[["2026-12-16","2027-03-31"]],weekday:30,weekend:40}]},
      ],
    },
  },
  208:{
    county:"cork",jurisdiction:"ireland",routing:"Clonakilty Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-clonakilty-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Argideen River and a tree-lined green on the Lisselan Estate",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course ratings and club scorecard distances for the 18-hole round.",
    defaultTee:"white",par:69,
    tees:[["blue","men",5413,66.6,120,69],["white","men",5160,65.4,118,69],["red","women",4135,64.2,106,67]],
    access:"Visitors Everyday",
    visitorHeading:"Clonakilty Golf Club · Parkland on the Lisselan Estate.",
    visitorAccess:"Book a visitor tee time online. Select the 18-hole option for a full round.",
    visitorTerms:"The current 18-hole round repeats four of the 14 holes. A full 18-hole layout is planned for summer 2027.",
    overview:"Tree-lined parkland alongside the Argideen River, with views of Lisselan House.",
    address:"Lisselan Estate, Carrig, Clonakilty, Co. Cork, P85 W132",
    bookingUrl:"https://visitors.brsgolf.com/lisselan#/course/1",
    facilities:["clubhouse","available_buggy_hire","club_hire","pull_trolley_hire"],
    facilityNotes:{available_buggy_hire:"Drivers must be over 18."},
    pubRates:{
      source:"https://clonakiltygolfclub.ie/green-fees/",
      seasons:[
        {dateLabel:"2026 rates",periods:[
          {label:"Visitor green fees",windows:[["2026-01-01","2026-12-31"]],weekday:30,weekend:30},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  213:{
    county:"dublin",jurisdiction:"ireland",routing:"Clontarf Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-clontarf-v1.webp",width:1536,height:1024,
      alt:"Illustration of the pond-side approach to the Quarry at Clontarf",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the current 18-hole layout.",
    defaultTee:"green",par:69,
    tees:[["blue","men",null,68.6,118,69],["green","men",null,67.6,113,69],["red","men",null,66.7,114,69],
      ["green","women",null,72.9,126,71],["red","women",null,71.7,123,71]],
    access:"Visitors Everyday",
    visitorHeading:"Clontarf Golf Club · Harry Colt parkland in Dublin 3.",
    visitorAccess:"Call the pro shop to book a visitor round.",
    visitorTerms:"Pay in the pro shop before play, or in the bar if the shop is closed.",
    overview:"A tree-lined parkland course featuring the Quarry, a two-pond approach to the 12th green.",
    address:"Donnycarney House, Malahide Road, Dublin 3, D03 YT44",
    bookingUrl:"tel:+35318331877",
    bookingLabel:"Call to Book",
    facilities:["putting_green","chipping_area","clubhouse","restaurant","bar","pro_shop","locker_rooms"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.clontarfgolfclub.ie/visitors/green-fees/",
      seasons:[
        {dateLabel:"April to October",periods:[
          {label:"Visitor green fees",windows:[["2026-04-01","2026-10-31"],["2027-04-01","2027-10-31"]],weekday:80,weekend:120},
        ]},
        {dateLabel:"November to March",periods:[
          {label:"Visitor green fees",windows:[["2026-11-01","2027-03-31"]],weekday:60,weekend:75},
        ]},
      ],
    },
  },
  248:{
    county:"galway",jurisdiction:"ireland",routing:"Connemara Isles Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-connemara-isles-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rocky Atlantic shoreline and links greens at Connemara Isles",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the nine-hole course.",
    defaultTee:"blue",par:35,
    tees:[["blue","men",null,33.2,108,35],["red","men",null,30.6,93,34],
      ["blue","women",null,35.1,120,35],["red","women",null,32.4,109,34]],
    access:"Visitors Everyday",
    visitorHeading:"Connemara Isles Golf Club · Nine-hole links on Annaghavane Island.",
    visitorAccess:"Book ahead by phone for tee times and green fees.",
    overview:"A nine-hole links on Eanach Mheáin in the Connemara Gaeltacht, with rocky inlets, Atlantic views and a thatched clubhouse.",
    address:"Annaghavane Island, Lettermore, Co. Galway",
    bookingUrl:"tel:+35391572498",
    bookingLabel:"Call to Book",
    facilities:["clubhouse","restaurant","locker_rooms","club_hire","available_buggy_hire","putting_green","chipping_area"],
    facilityNotes:{club_hire:"Ask the club when booking.",available_buggy_hire:"Available on request."},
    pubRates:{
      source:"https://www.discoverireland.ie/galway/connemara-isles-golf-club",
      seasons:[
        {dateLabel:"Call for current rates",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  218:{
    county:"dublin",jurisdiction:"ireland",routing:"River & Meadow",holes:18,
    artwork:{url:"/course-art/ireland-corrstown-v1.webp",width:1536,height:1024,
      alt:"Illustration of the island green at Corrstown framed by mature parkland trees",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the River and Meadow 18-hole combination.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,73.5,137,72],["white","men",null,72.6,133,72],
      ["yellow","men",null,71,129,72],["red","women",null,72.7,128,73]],
    access:"Visitors Everyday",
    visitorHeading:"Corrstown Golf Club · 27-hole parkland near Dublin Airport.",
    visitorAccess:"Book a nine- or 18-hole round and check the combination in play.",
    visitorTerms:"The tee sheet lists separate resident and international visitor prices. iGolf is accepted for casual rounds, not open competitions.",
    overview:"River, Meadow and Orchard are three distinct nines. The River and Meadow ratings below are for that 18-hole combination.",
    address:"Corrstown Golf Club, Kilsallaghan, Swords, Co. Dublin, K67 YH68",
    bookingUrl:"https://visitors.brsgolf.com/corrstown#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","driving_range","available_buggy_hire","club_hire"],
    facilityNotes:{available_buggy_hire:"Available from the pro shop.",club_hire:"Ask the pro shop when booking."},
    pubRates:{
      source:"https://www.corrstowngolfclub.com/green_fees",
      seasons:[
        {dateLabel:"Published visitor rates",periods:[
          {label:"18 holes · Resident",windows:[],yearUnstated:true,weekday:65,weekend:75},
        ],displayPeriods:[
          {label:"18 holes · Resident",weekday:65,weekend:75},
          {label:"9 holes",weekday:35,weekend:40},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  199:{
    county:"kerry",jurisdiction:"ireland",routing:"Ceann Sibéal",holes:18,
    artwork:{url:"/course-art/ireland-dingle-v2.webp",width:1536,height:1024,
      alt:"Illustration of the coastal links and meandering stream on the Dingle Peninsula",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and club scorecard distances.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6651,72.7,137,72],["white","men",6373,71.7,136,72],
      ["yellow","men",5991,69.8,132,72],["red","women",5193,71.3,132,73]],
    access:"Visitors Everyday",
    visitorHeading:"Ceann Sibéal · 18-hole links on the Dingle Peninsula.",
    visitorAccess:"Book a tee time online. Check playing conditions before travelling in winter.",
    visitorTerms:"Spring and October prices can vary by date. Book the same-day second-round offer directly with the club.",
    overview:"An Eddie Hackett links with fescue greens and a stream winding across the fairways, near Ballyferriter.",
    address:"Ceann Sibéal, Ballyferriter, Dingle Peninsula, Co. Kerry, V92 CA44",
    bookingUrl:"https://visitors.brsgolf.com/ceannsibeal#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{restaurant:"Winter opening is weekends only; check hours with the club.",available_buggy_hire:"Reserve when booking.",caddies:"Arrange in advance.",forecaddies:"Available for groups of two to four."},
    pubRates:{
      source:"https://visitors.brsgolf.com/ceannsibeal#/course/1",
      seasons:[
        {dateLabel:"June to September",periods:[
          {label:"2027 visitor green fees",windows:[["2027-06-01","2027-09-30"]],weekday:250,weekend:250},
        ],golfIreland:{byEnquiry:true,eligibility:""}},
        {dateLabel:"November to February",periods:[
          {label:"Winter green fees",windows:[["2026-11-01","2027-02-28"]],weekday:60,weekend:60},
        ]},
      ],
    },
  },
  90:{
    county:"wicklow",jurisdiction:"ireland",routing:"Druids Glen",holes:18,
    artwork:{url:"/course-art/ireland-druids-glen-v1.webp",width:1536,height:1024,
      alt:"Illustration of the 17th island green and wooded valley at Druids Glen",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and Druids Glen scorecard distances.",
    defaultTee:"white",par:72,
    tees:[["gold","men",7214,75.4,139,72],["white","men",6732,73,134,72],["green","men",6195,70.4,127,72],
      ["red","men",5386,66.1,111,72],["red","women",5386,72.2,125,73]],
    access:"Visitors Everyday",
    visitorHeading:"Druids Glen · Championship parkland in County Wicklow.",
    visitorAccess:"Choose Glen Course when booking online.",
    visitorTerms:"Twilight times vary. Check the tee sheet for availability and course conditions.",
    overview:"A Pat Ruddy and Tom Craddock parkland course with wooded fairways, water and the island green at the 17th.",
    address:"Woodstock House, Newtownmountkennedy, Co. Wicklow, A63 K761",
    bookingUrl:"https://visitors.brsgolf.com/druidsglen#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","putting_green","chipping_area","driving_range","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{available_buggy_hire:"Subject to course conditions and availability."},
    pubRates:{
      source:"https://visitors.brsgolf.com/druidsglen#/course/1",
      seasons:[
        {dateLabel:"Check main-season prices on the tee sheet",periods:[],golfIreland:{rate:[105,125],eligibility:""}},
        {dateLabel:"November to March",periods:[
          {label:"Winter visitor rates",windows:[["2026-11-01","2027-03-31"]],weekday:160,weekend:200,twilight:[80,100]},
        ]},
      ],
    },
  },
  91:{
    county:"wicklow",jurisdiction:"ireland",routing:"Druids Heath",holes:18,
    artwork:{url:"/course-art/ireland-druids-heath-v1.webp",width:1536,height:1024,
      alt:"Illustration of the open heathland and distant Irish Sea at Druids Heath",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and Druids Heath scorecard distances.",
    defaultTee:"white",par:71,
    tees:[["white","men",6620,73.4,133,71],["green","men",6049,70.6,129,71],["red","women",5403,72.5,128,72]],
    access:"Visitors Everyday",
    visitorHeading:"Druids Heath · Open heathland in County Wicklow.",
    visitorAccess:"Choose Heath Course when booking online.",
    visitorTerms:"Twilight times vary. Check the tee sheet for availability and course conditions.",
    overview:"An exposed heathland course with old quarries, pot bunkers and views across the Irish Sea.",
    address:"Druids Heath Golf Club, Kilmullin, Newtownmountkennedy, Co. Wicklow, A63 DW08",
    bookingUrl:"https://visitors.brsgolf.com/druidsglen#/course/3",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","putting_green","chipping_area","driving_range","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{available_buggy_hire:"Subject to course conditions and availability."},
    pubRates:{
      source:"https://visitors.brsgolf.com/druidsglen#/course/3",
      seasons:[
        {dateLabel:"Check main-season prices on the tee sheet",periods:[],golfIreland:{rate:70,eligibility:""}},
        {dateLabel:"November to March",periods:[
          {label:"Winter visitor rates",windows:[["2026-11-01","2027-03-31"]],weekday:80,weekend:100,twilight:[40,50]},
        ]},
      ],
    },
  },
  160:{
    county:"dublin",jurisdiction:"ireland",routing:"Middle & Lower",holes:18,
    artwork:{url:"/course-art/ireland-dun-laoghaire-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Ballyman Glen parkland with water and the Sugarloaf in the distance",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and club scorecard distances for Middle and Lower.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6939,75.1,137,72],["white","men",6603,73.6,134,72],["yellow","men",6286,72.1,133,72],
      ["green","men",5931,70.4,127,72],["green","women",5931,75.9,134,73],["red","women",5483,73.1,123,73]],
    access:"Visitors Everyday",
    visitorHeading:"Dún Laoghaire Golf Club · 27-hole parkland in Ballyman Glen.",
    visitorAccess:"Visitors can book online up to seven days ahead, subject to availability.",
    visitorTerms:"Friday is priced at the weekend rate. Check which combination is in play before booking.",
    overview:"Upper, Middle and Lower are three distinct nines near the Dublin–Wicklow border. The ratings below are for Middle and Lower.",
    address:"Ballyman Road, Enniskerry, A98 F653",
    bookingUrl:"https://visitors.brsgolf.com/dunlaoghaire27#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","putting_green","chipping_area","practice_bunker","driving_range","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{driving_range:"13 covered bays and grass practice tees.",available_buggy_hire:"Subject to course conditions and availability."},
    pubRates:{
      source:"https://www.dunlaoghairegolfclub.ie/Visitors/Green_Fees",
      seasons:[
        {dateLabel:"Published summer rates",periods:[
          {label:"18 holes",windows:[],yearUnstated:true,weekday:110,weekend:150},
        ],displayPeriods:[
          {label:"18 holes",weekday:110,weekend:150},
          {label:"9 holes",weekday:50,weekend:70},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  249:{
    county:"galway",jurisdiction:"ireland",routing:"Dunmore Demesne Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-dunmore-demesne-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature trees and parkland at Dunmore Demesne",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the nine-hole layout.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,34.4,119,35],["red","men",null,33.3,109,35],
      ["white","women",null,37.7,128,36],["red","women",null,36.4,126,36]],
    access:"Visitors Everyday",
    visitorHeading:"Dunmore Demesne · Nine-hole parkland in north Galway.",
    visitorAccess:"Call the club for tee times and green fees.",
    overview:"A compact Eddie Hackett parkland with mature trees in the rolling North Galway countryside.",
    address:"The Green, Dunmore, Co. Galway, H54 P860",
    bookingUrl:"tel:+3539338709",
    bookingLabel:"Call to Book",
    facilities:["putting_green","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Ask the club about availability when booking."},
    pubRates:{
      source:"https://www.visitgalway.ie/things-to-do/activities/golfing/dunmore-demesne-golf-club/",
      seasons:[
        {dateLabel:"Call for current rates",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  222:{
    county:"dublin",jurisdiction:"ireland",routing:"Edmondstown Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-edmondstown-v1.webp",width:1536,height:1024,
      alt:"Illustration of the foothill parkland and tree-lined fairways at Edmondstown",position:"center 44%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=22960",
    ratingsSourceLabel:"World Handicap System ratings and distances for Edmondstown.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6392,71.1,131,71],["white","men",6241,70.4,130,71],["yellow","men",5779,68.3,124,71],
      ["red","men",5352,66,115,67],["red","women",5352,72,124,72]],
    access:"Visitors Everyday",
    visitorHeading:"Edmondstown Golf Club · Parkland in the Dublin foothills.",
    visitorAccess:"Check the club’s tee sheet or call the club for visitor rates and availability.",
    overview:"An 18-hole parkland in Rathfarnham, with wooded fairways, the River Glin and views of the Dublin Mountains.",
    address:"Edmondstown Road, Rathfarnham, Dublin 16, D16 N5Y8",
    bookingUrl:"https://visitors.brsgolf.com/edmondstown#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","golf_lessons","available_buggy_hire","club_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/edmondstown#/course/1",
      seasons:[
        {dateLabel:"Check current rates with the club",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  104:{
    county:"cork",jurisdiction:"ireland",routing:"Deerpark Course",holes:18,
    artwork:{url:"/course-art/ireland-fota-18th-green-v1.webp",width:1459,height:1078,
      alt:"Illustration of Fota Island’s Deerpark 18th green from the clubhouse",position:"center 44%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=28289",
    ratingsSourceLabel:"World Handicap System ratings and distances for the Deerpark and Belvelly nines.",
    defaultTee:"white",par:71,
    tees:[["blue","men",7075,75.1,137,71],["white","men",6509,72.5,133,71],["green","men",6119,70.4,129,71],
      ["purple","men",5733,68.6,125,71],["red","men",5509,67.5,121,71],["yellow","men",4209,61.9,106,71],
      ["green","women",6119,76.6,138,72],["purple","women",5733,74.1,133,72],["red","women",5509,72.7,129,72],
      ["yellow","women",4209,65.1,117,72]],
    access:"Visitors Everyday",
    visitorHeading:"Fota Island Golf Resort · Deerpark championship parkland.",
    visitorAccess:"Choose Deerpark and 18 holes for this routing. A WHS handicap is required for all players.",
    visitorTerms:"The public tee sheet opens 60 days ahead.",
    overview:"Deerpark combines the Deerpark and Belvelly nines. Fota has 27 physical holes, with Barryscourt also available as a nine-hole option.",
    address:"Fota Island Golf Club, Fota Island, Co. Cork, T45 HW72",
    bookingUrl:"https://www.chronogolf.com/club/17624/widget?medium=widget&source=club",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","driving_range","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{driving_range:"TrackMan Range at the golf academy.",available_buggy_hire:"Subject to availability and course conditions."},
    pubRates:{
      source:"https://www.chronogolf.com/club/17624/widget?medium=widget&source=club",
      seasons:[
        {dateLabel:"April to November",periods:[],displayPeriods:[{label:"2026 rates",weekday:180,weekend:180}]},
        {dateLabel:"December to March",periods:[
          {label:"Winter visitor rates",windows:[["2026-12-01","2027-03-31"]],weekday:180,weekend:180},
        ]},
      ],
    },
  },
  223:{
    county:"dublin",jurisdiction:"ireland",routing:"Foxrock Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-foxrock-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature trees and a quiet parkland green at Foxrock",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the front nine.",
    defaultTee:"green",par:35,
    tees:[["blue","men",null,35.2,124,35],["green","men",null,34.6,121,35],["red","men",null,33.7,117,35],["red","women",null,36.3,120,35]],
    access:"Limited Visitor Access",
    visitorHeading:"Foxrock Golf Club · Nine-hole Harry Colt parkland.",
    visitorAccess:"Call the pro shop for visitor availability and rates. A full round uses alternate tees.",
    visitorTerms:"The pro shop asks for a handicap certificate. The club lists visitor limits of 28 for men and 36 for women.",
    overview:"An established South Dublin parkland laid out in 1893 and redesigned by Harry Colt in 1914.",
    address:"Torquay Road, Foxrock, Dublin 18, D18 EP66",
    bookingUrl:"tel:+35312893992",
    bookingLabel:"Call to Book",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Ask the pro shop when booking."},
    pubRates:{
      source:"https://www.foxrockgolfclub.com/professional/pro-shop/",
      seasons:[
        {dateLabel:"Call for current rates",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  326:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Castle Championship Course",holes:18,
    artwork:{url:"/course-art/ireland-galgorm-castle-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland of the Galgorm Castle estate",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the Castle Championship Course.",
    defaultTee:"gold (a)",par:72,
    tees:[["navy","men",null,76.3,141,70],["gold (a)","men",null,72.1,131,72],["gold (b)","men",null,70.9,128,72],
      ["silver","men",null,69.1,123,71],["bronze","men",null,67.7,109,72],["silver","women",null,75.2,140,72],["bronze","women",null,72,130,72]],
    access:"Visitors Everyday",
    visitorHeading:"Galgorm Castle · 18-hole championship parkland in Ballymena.",
    visitorAccess:"Book online for the listed bands. The club does not require a handicap certificate for general play.",
    visitorTerms:"Mats are required during winter play. Check October prices and tee-time availability with the club.",
    overview:"A championship parkland course with mature estate woodland and water, beside Galgorm Castle.",
    address:"Galgorm Castle Golf Club, 200 Galgorm Road, Ballymena, Co. Antrim, BT42 1HL",
    bookingUrl:"https://visitors.brsgolf.com/galgorm#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","driving_range","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{driving_range:"Toptracer range at the golf academy.",caddies:"Arrange in advance.",forecaddies:"Arrange in advance."},
    pubRates:{
      source:"https://visitors.brsgolf.com/galgorm#/course/1",
      seasons:[
        {dateLabel:"April to September",periods:[
          {label:"April · Online",windows:[["2027-04-01","2027-04-30"]],weekday:100,weekend:100},
          {label:"May to September · Online",windows:[["2027-05-01","2027-09-30"]],weekday:125,weekend:125},
        ],golfIreland:{byEnquiry:true,eligibility:""}},
        {dateLabel:"December to March",periods:[
          {label:"Online visitor rates",windows:[["2026-12-01","2027-03-31"]],weekday:75,weekend:75},
        ]},
      ],
    },
  },
  250:{
    county:"galway",jurisdiction:"ireland",routing:"Glenlo Abbey Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-glenlo-abbey-v1.webp",width:1536,height:1024,
      alt:"Illustration of the fourth-hole island green and lakeside setting at Glenlo Abbey",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the nine-hole layout.",
    defaultTee:"white",par:36,
    tees:[["blue","men",null,35.9,122,36],["white","men",null,35.1,122,36],["red","women",null,35.8,118,36]],
    access:"Visitors Everyday",
    visitorHeading:"Glenlo Abbey · Nine-hole parkland beside Lough Corrib.",
    visitorAccess:"Visitors can book without staying at the hotel.",
    visitorTerms:"The booking terms give handicap limits of 28 for men and 36 for women, or an equivalent playing standard.",
    overview:"Christy O’Connor Jr's lakeside parkland features the island green on its fourth hole.",
    address:"Glenlo Abbey Golf Club, Bushypark, Galway, H91 XD8K",
    bookingUrl:"https://www.brsgolf.com/glenloabbey/visitor_month.php?course_id=1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","driving_range","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire"],
    facilityNotes:{driving_range:"21-bay indoor and outdoor TrackMan range."},
    pubRates:{
      source:"https://www.brsgolf.com/glenloabbey/visitor_month.php?course_id=1",
      seasons:[
        {dateLabel:"All year · 2027 visitor rates",periods:[
          {label:"2026 visitor rate",windows:[["2026-12-01","2026-12-31"]],weekday:110,weekend:110},
          {label:"Nine holes",windows:[["2027-01-01","2027-12-31"]],weekday:110,weekend:125},
        ],displayPeriods:[{label:"Nine holes",weekday:110,weekend:125}],
          golfIreland:{byEnquiry:true,eligibility:""}},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  251:{
    county:"galway",jurisdiction:"ireland",routing:"Gort Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-gort-golf-club-v1.webp",width:1536,height:1024,
      alt:"Illustration of Gort Golf Club’s parkland on the edge of the Burren",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the 18-hole course.",
    defaultTee:"white",par:71,
    tees:[["blue","men",null,71.5,125,71],["white","men",null,70,121,71],["green","men",null,69.2,118,71],["red","men",null,66,108,71],["green","women",null,75,128,72],["red","women",null,71.3,121,72]],
    access:"Visitors Everyday",
    visitorHeading:"Gort · 18-hole parkland on the edge of the Burren.",
    visitorAccess:"Visitors can book 18 holes online.",
    visitorTerms:"The club does not offer a nine-hole green fee.",
    overview:"Christy O’Connor Jr designed this parkland course near Kilmacduagh, with four par threes and views towards the Burren.",
    address:"Gort Golf Club, Castlequarter, Gort, Co. Galway, H91 TY36",
    bookingUrl:"https://visitors.brsgolf.com/gort#/course/1",
    facilities:["clubhouse","restaurant","pro_shop","putting_green","chipping_area","driving_range","available_buggy_hire"],
    facilityNotes:{restaurant:"Emerald Bites Restaurant."},
    pubRates:{
      source:"https://visitors.brsgolf.com/gort#/course/1",
      seasons:[
        {dateLabel:"April to October",coverageNote:"Check with the club for main-season visitor rates.",periods:[],golfIreland:{rate:[40,50],eligibility:"Summer 2026 rates"}},
        {dateLabel:"December to March",periods:[
          {label:"18 holes",windows:[["2026-12-16","2027-03-31"]],weekday:30,weekend:40},
        ]},
      ],
    },
  },
  166:{
    county:"dublin",jurisdiction:"ireland",routing:"Philip Love Course",holes:18,
    artwork:{url:"/course-art/ireland-grange-golf-club-v1.webp",width:1536,height:1024,
      alt:"Illustration of the woodland parkland at Grange Golf Club in the Dublin foothills",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and club scorecard distances for the Philip Love Course.",
    defaultTee:"white",par:68,
    tees:[["blue","men",6415,69.1,125,68],["white","men",6207,68.2,123,68],["red","men",5855,66.8,116,68],["white","women",6207,74,126,71],["red","women",5854,72.1,124,71]],
    access:"Limited Visitor Access",
    visitorHeading:"Grange · Woodland parkland in the Dublin foothills.",
    visitorAccess:"Call the caddymaster on 01 493 2889 (option 4) for tee times, the layout in play and current green fees.",
    visitorTerms:"The club has 24 holes across several layouts. Booking terms ask for a handicap of 28 or lower for men and 36 or lower for women, or an equivalent standard.",
    overview:"The original Philip Love layout starts with two par threes. The club also plays the Sheahan layout using part of the outer six.",
    address:"Grange Golf Club, Whitechurch Road, Rathfarnham, Dublin 16, D16 X330",
    bookingUrl:"https://www.grangegolfclub.ie/visitor_bookings",bookingLabel:"Request a tee time",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire"],
    facilityNotes:{available_buggy_hire:"Ask the caddymaster about buggy availability."},
    pubRates:{
      source:"https://www.grangegolfclub.ie/visitor_bookings",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  281:{
    county:"donegal",jurisdiction:"ireland",routing:"Greencastle Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-greencastle-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Greencastle links and lighthouse beside Lough Foyle",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and published distances for the full 18-hole layout.",
    defaultTee:"white",par:70,
    tees:[["white","men",6007,69.6,118,70],["green","men",5750,68.6,117,70],["red","men",null,66.3,108,70],["red","women",5267,71.4,124,70]],
    access:"Limited Visitor Access",
    visitorHeading:"Greencastle · Inishowen links beside Lough Foyle.",
    visitorAccess:"Visitors can book online. Advance booking is recommended.",
    visitorTerms:"The club publishes a 15-hole winter layout. Check which layout is in play when booking. The booking site shows the price for your country of residence.",
    overview:"The Eddie Hackett layout follows the shore of Lough Foyle, with a stream crossing the links and a lighthouse by the 12th.",
    address:"Greencastle Golf Club, 11 Ballyboes, Greencastle, Co. Donegal, F93 FH36",
    bookingUrl:"https://greencastle.hub.clubv1.com/Visitors/Booking",
    facilities:["clubhouse","restaurant","pro_shop","putting_green","golf_lessons","available_buggy_hire","pull_trolley_hire","car_park"],
    facilityNotes:{},
    pubRates:{
      source:"https://greencastle.hub.clubv1.com/Visitors/Booking",
      seasons:[
        {dateLabel:"All year · Online visitor rate",periods:[
          {label:"Standard visitor rate",windows:[["2026-12-16","2027-10-31"]],weekday:100,weekend:100},
        ],golfIreland:{rate:[40,50],eligibility:""}},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  279:{
    county:"donegal",jurisdiction:"ireland",routing:"Gweedore Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-gweedore-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Gweedore links, with the Atlantic coast and Errigal",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the 18-hole round.",
    defaultTee:"white",par:71,
    tees:[["white","men",null,69.4,104,71],["red","men",null,64.8,93,68],["white","women",null,75,119,73],["red","women",null,69.4,109,71]],
    access:"Visitors Everyday",
    visitorHeading:"Gweedore · Links golf in the Donegal Gaeltacht.",
    visitorAccess:"Visitors can book online or check tee times with the clubhouse.",
    visitorTerms:"The 18-hole round plays across 14 distinct holes, with four played twice.",
    overview:"A natural links in Gaoth Dobhair, with views of Atlantic islands and Errigal.",
    address:"Gweedore Golf Club, Magheragallon, Derrybeg, Co. Donegal, F92 DY70",
    bookingUrl:"https://visitors.brsgolf.com/gweedore#/course/1",
    facilities:["clubhouse","car_park"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/gweedore#/course/1",
      seasons:[
        {dateLabel:"",coverageNote:"Check with the club for main-season visitor rates.",periods:[]},
        {dateLabel:"December to March",periods:[
          {label:"18 holes",windows:[["2026-12-16","2027-03-31"]],weekday:45,weekend:45},
        ]},
      ],
    },
  },
  164:{
    county:"meath",jurisdiction:"ireland",routing:"Headfort Championship Course",holes:18,
    artwork:{url:"/course-art/ireland-headfort-championship-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Headfort Championship parkland beside the River Blackwater",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and club scorecard distances for the Championship Course.",
    defaultTee:"white",par:72,
    tees:[["blue","men",7091,75.2,137,72],["white","men",6705,73.5,132,72],["yellow","men",6343,72,131,72],["yellow","women",6343,78.1,142,72],["red","women",5442,72,125,72]],
    access:"Visitors Everyday",
    visitorHeading:"Headfort Championship · 18-hole parkland beside the Blackwater.",
    visitorAccess:"Visitors are welcome seven days a week. Book the Championship Course online.",
    visitorTerms:"Friday follows the weekend rate. Early-bird tee times may be available.",
    overview:"Christy O’Connor Jr's Championship Course winds through the wooded Headfort estate, with water in play alongside the Blackwater.",
    address:"Headfort Golf Club, Navan Road, Kells, Co. Meath, A82 E330",
    bookingUrl:"https://visitors.brsgolf.com/headfort#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","driving_range","available_buggy_hire","electric_trolley","pull_trolley_hire","changing_rooms"],
    facilityNotes:{available_buggy_hire:"Pre-book buggies and trolleys with the pro shop."},
    pubRates:{
      source:"https://www.headfortgolfclub.ie/visitors/visitors/",
      seasons:[
        {dateLabel:"April to October",periods:[
          {label:"Standard visitor rate",windows:[["2027-04-01","2027-10-31"]],weekday:75,weekend:100},
          {label:"Twilight",windows:[["2027-04-01","2027-08-31"]],twilight:[45,55]},
        ]},
        {dateLabel:"November to March",periods:[
          {label:"Standard visitor rate",windows:[["2026-11-01","2027-03-31"]],weekday:65,weekend:75},
        ]},
      ],
    },
  },
  165:{
    county:"meath",jurisdiction:"ireland",routing:"Headfort Old Course",holes:18,
    artwork:{url:"/course-art/ireland-headfort-old-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature trees and fairways of Headfort Old",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and club scorecard distances for the Old Course.",
    defaultTee:"white",par:72,
    tees:[["white","men",6492,71.9,126,72],["yellow","men",6286,70.7,124,72],["red","men",null,67.2,114,72],["yellow","women",6286,76.9,132,73],["red","women",null,72.8,124,73]],
    access:"Visitors Everyday",
    visitorHeading:"Headfort Old · Traditional parkland on the Headfort estate.",
    visitorAccess:"Visitors are welcome seven days a week. Book the Old Course online.",
    visitorTerms:"Early-bird tee times may be available. Check Friday prices when booking.",
    overview:"The Old Course's narrow avenues and mature specimen trees give it a different character from its Championship neighbour.",
    address:"Headfort Golf Club, Navan Road, Kells, Co. Meath, A82 E330",
    bookingUrl:"https://visitors.brsgolf.com/headfort#/course/3",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","driving_range","available_buggy_hire","electric_trolley","pull_trolley_hire","changing_rooms"],
    facilityNotes:{available_buggy_hire:"Pre-book buggies and trolleys with the pro shop."},
    pubRates:{
      source:"https://visitors.brsgolf.com/headfort#/course/3",
      seasons:[
        {dateLabel:"April to October",periods:[
          {label:"Standard visitor rate",windows:[["2027-04-01","2027-10-31"]],weekday:50,weekend:60},
          {label:"Twilight",windows:[["2027-04-01","2027-08-31"]],twilight:[35,45]},
        ]},
        {dateLabel:"November to March",periods:[
          {label:"Standard visitor rate",windows:[["2026-11-01","2027-03-31"]],weekday:35,weekend:45},
        ]},
      ],
    },
  },
  189:{
    county:"cork",jurisdiction:"ireland",routing:"Kanturk Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-kanturk-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling North Cork parkland at Kanturk Golf Club",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the 18-hole round.",
    defaultTee:"white",par:71,
    tees:[["white","men",null,70.3,126,71],["green","men",null,69.1,124,71],["red","men",null,65.4,111,70],["yellow","men",null,62.2,106,66],["green","women",null,75,129,71],["red","women",null,69.9,119,70],["yellow","women",null,66,108,66]],
    access:"Visitors Everyday",
    visitorHeading:"Kanturk · 18-hole parkland in North Cork.",
    visitorAccess:"Visitors can book tee times online.",
    overview:"The course sits on Fairy Hill with views towards Mount Hillary. Small greens put a premium on accurate approaches.",
    address:"Kanturk Golf Club, Fairy Hill, Garraveasoge, Kanturk, Co. Cork, P51 E197",
    bookingUrl:"https://visitors.brsgolf.com/kanturk#/course/1",
    facilities:["clubhouse","restaurant","bar","available_buggy_hire","pull_trolley_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/kanturk#/course/1",
      seasons:[
        {dateLabel:"All year · Current visitor rate",periods:[
          {label:"Standard visitor rate",windows:[["2026-12-16","2027-03-31"]],weekday:40,weekend:40},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  345:{
    county:"down",jurisdiction:"northern-ireland",routing:"Kilkeel Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-kilkeel-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Kilkeel parkland below the Mourne Mountains",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the 18-hole course.",
    defaultTee:"white",par:72,
    tees:[["white","men",null,72.5,124,72],["green","men",null,70.9,122,72],["red","men",null,68.6,121,72],["green","women",null,76.8,130,75],["red","women",null,74.5,125,74]],
    access:"Visitors Everyday",
    visitorHeading:"Kilkeel · 18-hole parkland in Mourne Park.",
    visitorAccess:"Visitors can book online around club fixtures.",
    visitorTerms:"The club’s published twilight rate starts three hours before sunset. The winter layout can be shorter.",
    overview:"Eddie Hackett’s parkland course sits beneath the Mourne Mountains, with mature trees and glimpses of Carlingford Lough.",
    address:"Kilkeel Golf Club, Mourne Park, Kilkeel, Co. Down, BT34 4LB",
    bookingUrl:"https://visitors.brsgolf.com/kilkeel#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","golf_lessons","available_buggy_hire","changing_rooms"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/kilkeel#/course/1",
      seasons:[
        {dateLabel:"Published visitor rates · 2024",periods:[
          {label:"Standard visitor rate",windows:[],yearUnstated:true,weekday:35,weekend:50},
          {label:"Twilight",windows:[],yearUnstated:true,twilight:[25,35]},
        ],golfIreland:{byEnquiry:true,eligibility:""}},
        {dateLabel:"December to March",periods:[
          {label:"18 holes",windows:[["2026-12-16","2027-03-31"]],weekday:30,weekend:35},
        ]},
      ],
    },
  },
  308:{
    county:"meath",jurisdiction:"ireland",routing:"Killeen Castle Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-killeen-castle-v1.webp",width:1536,height:1024,
      alt:"Illustration of the parkland course and castle at Killeen Castle in Dunsany",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and World Handicap System tee distances.",
    defaultTee:"white",par:72,
    tees:[["black","men",7677,78.3,141,72],["blue","men",7142,75.6,136,72],["white","men",6535,72.5,132,72],["green","men",null,70.5,126,72],["green","women",null,75.9,133,72],["red","women",5392,71.7,125,72],["red","men",null,66.5,119,69]],
    access:"Visitors Everyday",
    visitorHeading:"Killeen Castle · Jack Nicklaus parkland in Dunsany.",
    visitorAccess:"Visitors can reserve tee times online. Advance booking is recommended.",
    visitorTerms:"Online prices vary by tee time. Visitor access to the course is for the booked day of play.",
    overview:"The Nicklaus Signature course winds through the wooded estate with broad bunkering and water hazards. It hosted the 2011 Solheim Cup.",
    address:"Killeen Castle Golf Club, Dunsany, Co. Meath, C15 FH39",
    bookingUrl:"https://myclubaccount.co.uk/killeencastle/TeeSheet",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","driving_range","available_buggy_hire","club_hire","electric_trolley","pull_trolley_hire","accommodation"],
    facilityNotes:{},
    pubRates:{
      source:"https://myclubaccount.co.uk/killeencastle/TeeSheet",
      seasons:[
        {dateLabel:"April to September",periods:[
          {label:"Standard visitor rate",windows:[["2027-04-01","2027-09-30"]],weekday:[80,180],weekend:[150,205]},
        ],golfIreland:{byEnquiry:true,eligibility:""}},
        {dateLabel:"October to March",periods:[
          {label:"Standard visitor rate",windows:[["2027-01-03","2027-03-31"],["2027-10-01","2027-10-31"]],weekend:90},
        ]},
      ],
    },
  },
  230:{
    county:"dublin",jurisdiction:"ireland",routing:"Kilmashogue Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-kilmashogue-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Kilmashogue parkland in the Dublin foothills",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings for the nine-hole layout.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,34.8,124,35],["red","men",null,33.1,115,35],["red","women",null,35.5,125,36]],
    access:"Limited Visitor Access",
    visitorHeading:"Kilmashogue · Nine-hole parkland in the Dublin Mountains foothills.",
    visitorAccess:"The club welcomes members and their guests. Contact the club office before travelling if you are not playing with a member.",
    overview:"A nine-hole parkland course in the grounds of St Columba’s College, with views towards the hills and Dublin.",
    address:"Kilmashogue Golf Club, St Columba’s College, Whitechurch, Dublin 16, D16 CH92",
    bookingUrl:"https://www.kilmashoguegc.ie/contact.html",bookingLabel:"Visitor information",
    facilities:["clubhouse","driving_net","putting_green","practice_bunker","chipping_area","changing_rooms"],
    facilityNotes:{chipping_area:"Separate pitching and chipping green."},
    pubRates:{
      source:"https://www.kilmashoguegc.ie/details-of-membership.html",
      seasons:[
        {dateLabel:"",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  277:{
    county:"clare",jurisdiction:"ireland",routing:"Kilrush Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-kilrush-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling Kilrush parkland in West Clare",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A ratings and club scorecard distances.",
    defaultTee:"white",par:70,
    tees:[["white","men",6075,69.4,125,70],["yellow","men",5829,68.5,119,70],["gold","men",null,68.1,118,70],["red","women",5030,70.1,115,70]],
    access:"Visitors Everyday",
    visitorHeading:"Kilrush · 18-hole parkland in West Clare.",
    visitorAccess:"Visitors can check availability and book online.",
    overview:"Arthur Spring extended the original nine into an 18-hole course. Trees, water and gentle undulations shape the parkland layout.",
    address:"Kilrush Golf Club, Ennis Road, Parknamoney, Kilrush, Co. Clare, V15 W025",
    bookingUrl:"https://visitors.brsgolf.com/kilrush#/course/1",
    facilities:["clubhouse","restaurant","bar","available_buggy_hire","pull_trolley_hire"],
    facilityNotes:{restaurant:"Golfers Bistro."},
    pubRates:{
      source:"https://visitors.brsgolf.com/kilrush#/course/1",
      seasons:[
        {dateLabel:"April to December · 2027",periods:[
          {label:"Standard visitor rate",windows:[["2027-04-01","2027-12-31"]],weekday:40,weekend:40},
        ]},
        {dateLabel:"December 2026 to March 2027",periods:[
          {label:"Standard visitor rate",windows:[["2026-12-16","2027-03-31"]],weekday:25,weekend:25},
        ]},
      ],
    },
  },
  327:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Gracehill Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-gracehill-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Fushia Island par three and woodland at Gracehill Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club course guide yardages.",
    defaultTee:"white",par:72,tees:[["blue","men",6565,72,124,72],["yellow","men",6129,70.1,117,72],["white","men",5440,66,109,72],["yellow","women",6129,75.5,135,73],["white","women",5440,70.8,126,73]],
    access:"Visitor tee times",
    visitorHeading:"Gracehill Golf Club · 18-hole parkland in County Antrim.",
    visitorAccess:"Independent visitors can book online, subject to availability.",
    visitorTerms:"The club’s booking terms do not require a handicap certificate for casual play. A card is required for open competitions. Early-bird rates are available on Mondays and Tuesdays.",
    overview:"Woodland parkland near the Dark Hedges, with water in play at the Fushia Island par three.",
    address:"141 Ballinlea Road, Stranocum, Ballymoney, Co. Antrim, BT53 8PX",
    bookingUrl:"https://visitors.brsgolf.com/gracehill",
    facilities:["clubhouse","restaurant","bar","available_buggy_hire","pull_trolley_hire","club_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://gracehillgolfclub.com/green-fees-membership/",
      seasons:[
        {dateLabel:"All year · 18 holes · 2027 rates",periods:[
          {label:"Published visitor rates",windows:[["2027-01-01","2027-12-31"]],weekday:40,weekend:45},
          {label:"Mondays and Tuesdays",windows:[["2027-01-01","2027-12-31"]],twilight:25},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  115:{
    county:"galway",jurisdiction:"ireland",routing:"Galway Bay Golf Resort",holes:18,
    artwork:{url:"/course-art/ireland-galway-bay-hawthorn-v1.webp",width:1536,height:1024,
      alt:"Illustration of the coastal parkland fairways beside Galway Bay and Renville Woods",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Galway Bay Golf Club.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,76.3,130,72],["white","men",null,73.7,124,72],["yellow","men",null,71.4,121,72],["red","men",null,67.5,110,72],["yellow","women",null,78,134,74],["red","women",null,73.4,122,74]],
    access:"Visitor tee times",
    visitorHeading:"Galway Bay Golf Resort · Golf at The Hawthorn.",
    visitorAccess:"Independent visitors can book online. Advance booking is recommended.",
    overview:"Christy O’Connor Jr’s parkland course looks across Galway Bay towards the Clare hills, with Renville Woods along the course.",
    address:"The Hawthorn by Galway Bay, Renville Point, Oranmore, County Galway, H91 YXR7",
    bookingUrl:"https://www.chronogolf.com/club/the-hawthorn-by-galway-bay",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","pull_trolley_hire","electric_trolley","club_hire","caddies","accommodation"],
    facilityNotes:{caddies:"Caddies and forecaddies are available; arrange in advance.",restaurant:"The 2 Iron Bar & Restaurant."},
    pubRates:{
      source:"https://www.thehawthornhotel.ie/golf/green-fees/",
      seasons:[
        {dateLabel:"May to September · Shoulder: April and October",periods:[
          {label:"May–September",windows:[["2027-05-01","2027-09-30"]],weekday:250,weekend:300},
          {label:"April and October",windows:[["2027-04-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekday:200,weekend:225},
        ]},
        {dateLabel:"November to March",periods:[
          {label:"Published visitor rates",windows:[["2026-11-01","2027-03-31"]],weekday:125,weekend:150},
        ]},
      ],
    },
  },
  97:{
    county:"clare",jurisdiction:"ireland",routing:"Lahinch Old Course",holes:18,
    artwork:{url:"/course-art/ireland-lahinch-old-v1.webp",width:1536,height:1024,
      alt:"Illustration of the sheltered green and tall natural dunes of Lahinch’s Old Course",position:"center 43%"},
    ratingsSource:"https://lahinchgolf.com/old-course/",ratingsSourceLabel:"Club tee ratings and Old Course scorecard distances.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",7066,74.7,138,72],
      ["white","men",6613,73.2,132,72],
      ["green","men",6315,71.8,130,72],
      ["red","women",5502,73.9,131,74],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Lahinch Old Course · 18-hole championship links.",
    visitorAccess:"The Old Course reopens to visitors on 26 April 2027. At least one caddie is required per visiting group.",
    visitorTerms:"The visitor handicap limits are 24 for men and 36 for women. Handicap certificates may be requested, and groups may be paired to make a fourball. This is a walking course; no buggies are available.",
    overview:"High dunes shape the classic Lahinch links, including the blind Klondyke and the sheltered Dell green.",
    address:"Lahinch Golf Club, Lahinch, Co Clare, Ireland",
    bookingUrl:"https://brsgolf.com/lahinch/visitor_month.php?course_id=1",
    closures:[["2026-12-15","2027-04-25"]],
    facilities:["warm_up_area","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop","visitor_parking",
      "club_hire","electric_trolley","pull_trolley_hire","caddies","forecaddies","golf_lessons","custom_fitting","indoor_swing_room","club_repairs","golf_academy"],
    facilityNotes:{warm_up_area:"Short-game academy near the first tee.",chipping_area:"Dedicated practice greens and target greens.",
      caddies:"At least one caddie is mandatory per visiting group.",forecaddies:"Usually at least a forecaddie is arranged if no other caddie type is booked.",
      golf_lessons:"PGA lessons through the academy.",indoor_swing_room:"Indoor Performance Centre with TrackMan and putting analysis.",
      club_hire:"Arrange rental clubs with the golf shop.",electric_trolley:"Reserve a battery trolley ahead.",pull_trolley_hire:"Arrange with the golf shop."},
    pubRates:{
      source:"https://lahinchgolf.com/green-fees/",
      seasons:[
        {dateLabel:"2026 rates",periods:[],displayPeriods:[{label:"Published visitor rates",weekday:450,weekend:450}]},
        {dateLabel:"Closed to visitors until 26 April 2027",periods:[]},
      ],
    },
  },
  106:{
    county:"galway",jurisdiction:"ireland",routing:"Galway Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-galway-salthill-v1.webp",width:1536,height:1024,
      alt:"Illustration of the elevated Salthill parkland and views across Galway Bay towards the Burren",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Galway Golf Club in Salthill.",
    defaultTee:"white",par:69,
    tees:[["blue","men",null,71.7,125,69],["white","men",null,70.5,124,69],["green","men",null,69.2,120,69],["red","men",null,66.9,117,69],["green","women",null,75.7,130,72],["red","women",null,73.2,123,73]],
    access:"Restricted visitor tee times",
    visitorHeading:"Galway Golf Club · 18-hole parkland in Salthill.",
    visitorAccess:"Request a tee time with the club. Visitors can play on Mondays, Wednesdays, Thursdays and Friday mornings.",
    visitorTerms:"The winter round may be shortened to 14 holes. Check in at the club office before playing.",
    overview:"Elevated parkland overlooking Galway Bay, with views towards the Burren and the Aran Islands.",
    address:"Galway Golf Club, Blackrock, Salthill, Galway H91 D8NW",
    bookingUrl:"https://www.galwaygolf.com/galway-golf-course-contact-details.php",bookingLabel:"Booking Enquiry",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_area","driving_range","available_buggy_hire","club_hire","electric_trolley","pull_trolley_hire","golf_lessons"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.galwaygolf.com/uploadedfiles/pagepics/Green%20Fee%20rates%202026%285%29.pdf",
      seasons:[
        {dateLabel:"May to September · Shoulder: April and October · 2027 rates",periods:[
          {label:"May–September",windows:[["2027-05-01","2027-09-30"]],weekday:200},
          {label:"April and October",windows:[["2027-04-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekday:150},
        ],golfIreland:{rate:[80,110],eligibility:"Golf Ireland member tariffs: €110 May–September, €80 April and October."}},
        {dateLabel:"November to March · 2027 rates",coverageNote:"The club may operate a 14-hole winter layout.",periods:[],
          displayPeriods:[{label:"Published visitor rates",weekday:120}],
          golfIreland:{rate:70,eligibility:"2027 Golf Ireland member winter tariff."}},
      ],
    },
  },
  329:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Hilton Templepatrick GC",holes:18,
    artwork:{url:"/course-art/ireland-templepatrick-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland fairway and water at Templepatrick on Kingfisher Country Estate",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the Kingfisher course at Templepatrick.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,74.3,127,72],["white","men",null,72.4,122,72],["green","men",null,70.6,117,72],["red","men",null,66.8,113,72],["green","women",null,76.5,131,72],["red","women",null,72.1,123,72]],
    access:"Visitor tee times",
    visitorHeading:"Templepatrick Golf Club · 18-hole parkland at Kingfisher Country Estate.",
    visitorAccess:"Visitors can book online. Weekend visitor times start after 2:30 pm on Saturdays and 11:30 am on Sundays.",
    visitorTerms:"The Wednesday members’ slot is 9:30–10:30 am.",
    overview:"David Jones and David Feherty’s parkland course winds around mature oaks, lakes and woodland.",
    address:"Templepatrick Golf Club, Kingfisher Country Estate, Castle Upton Estate, Templepatrick, Co. Antrim, BT39 0DD",
    bookingUrl:"https://visitors.brsgolf.com/hiltontemplepatrick",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","practice_bunker","driving_range","available_buggy_hire","pull_trolley_hire","club_hire","accommodation"],
    facilityNotes:{available_buggy_hire:"Drivers must be over 18."},
    pubRates:{
      source:"https://www.kingfishercountryestate.com/attachment/_e70c8895b30e22c0_en_2026_membership_green_fee_rates_at_templepatrick_golf_club.pdf",
      seasons:[
        {dateLabel:"April to September · 2026 rates",periods:[],displayPeriods:[{label:"Published visitor rates",weekday:85,weekend:95}]},
        {dateLabel:"October to March",periods:[{label:"Published visitor rates",windows:[["2026-10-01","2027-03-31"]],weekday:65,weekend:75}]},
      ],
    },
  },
  137:{
    county:"down",jurisdiction:"northern-ireland",routing:"Holywood Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-holywood-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Holywood Hills parkland course with a distant view of Belfast Lough",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Holywood Golf Club.",
    defaultTee:"white",par:70,
    tees:[["white","men",null,70,128,70],["green","men",null,68.8,122,70],["red","men",null,65.7,114,70],["green","women",null,74.1,131,71],["red","women",null,70.8,123,71]],
    access:"Visitor tee times",
    visitorHeading:"Holywood Golf Club · 18-hole hillside parkland in County Down.",
    visitorAccess:"Independent visitors can book online, subject to tee-time availability.",
    overview:"Tree-lined, rising parkland overlooking Belfast Lough, where Rory McIlroy learned the game.",
    address:"Holywood Golf Club, Nuns Walk, Holywood, County Down, BT18 9LE",
    bookingUrl:"https://visitors.brsgolf.com/holywood#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","custom_fitting","indoor_swing_room"],
    facilityNotes:{indoor_swing_room:"Golf simulators are available to book."},
    pubRates:{
      source:"https://www.holywoodgolfclub.co.uk/the-course/green-fees/",
      seasons:[
        {dateLabel:"Published visitor rates",periods:[
          {label:"Published visitor rates",windows:[],yearUnstated:true,weekday:60,weekend:60},
        ],golfIreland:{rate:[40,45],eligibility:"Golf Ireland member 18-hole rates: £40 Monday–Thursday, £45 Friday–Sunday and bank holidays."}},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  226:{
    county:"dublin",jurisdiction:"ireland",routing:"Hollywood Lakes Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-hollywood-lakes-v1.webp",width:1536,height:1024,
      alt:"Illustration of the woodland fairway and lakes at Hollywood Lakes Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:72,
    tees:[["white","men",6707,72.8,130,72],["yellow","men",6391,71.2,125,72],["green","men",6100,69.8,123,72],["red","men",null,67.1,116,69],["green","women",null,75.9,130,73],["red","women",5602,73.4,125,74]],
    access:"Visitor tee times",
    visitorHeading:"Hollywood Lakes Golf Club · 18-hole parkland in north County Dublin.",
    visitorAccess:"Visitors can book online, whether or not they are Golf Ireland members.",
    visitorTerms:"The club offers early-bird and twilight tee times. Check the tee sheet or ask the club about times and prices.",
    overview:"Mel Flanagan’s woodland parkland has natural lakes and views towards Dublin and Lambay Island.",
    address:"Hollywood Lakes Golf Estate, Ballyboughal, Co. Dublin, A41 P308, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/hollywoodlakesgc",
    facilities:["clubhouse","restaurant","bar","locker_rooms","pro_shop","putting_green","chipping_area","driving_range","golf_lessons","available_buggy_hire","pull_trolley_hire","electric_trolley","club_hire"],
    facilityNotes:{chipping_area:"Three chipping greens."},
    pubRates:{
      source:"https://hollywoodlakesgolfclub.com/visitors/",
      seasons:[
        {dateLabel:"April to September",periods:[{label:"Published visitor rates",windows:[["2027-04-01","2027-09-30"]],weekday:100,weekend:150}],
          golfIreland:{rate:[50,70],eligibility:"Golf Ireland member rates in the main season."}},
        {dateLabel:"October to March",periods:[{label:"Published visitor rates",windows:[["2026-10-01","2027-03-31"]],weekday:75,weekend:100}],
          golfIreland:{rate:[40,50],eligibility:"Golf Ireland member rates in the off-season."}},
      ],
    },
  },
  234:{
    county:"dublin",jurisdiction:"ireland",routing:"Rathfarnham Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-rathfarnham-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland at Rathfarnham in the foothills of the Dublin Mountains",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club course guide distances.",
    defaultTee:"white",par:69,
    tees:[["white","men",5866,68.9,122,69],["yellow","men",5654,67.8,118,69],["green","men",null,66,114,69],["red","women",5154,70.3,123,71],["yellow","women",null,73,128,71]],
    access:"Visitor tee times",
    visitorHeading:"Rathfarnham Golf Club · 18-hole parkland in the Dublin foothills.",
    visitorAccess:"Visitors can book online or contact the pro shop. Friday is priced at the weekend rate.",
    visitorTerms:"The booking terms accept an equivalent playing standard without a formal handicap: 28 for men or 36 for women. Check the tee sheet for sunset rates after 5:30 pm.",
    overview:"Mature parkland with lakes and streams in the foothills of the Dublin Mountains, looking towards the city and Dublin Bay.",
    address:"Rathfarnham Golf Club, Stocking Lane, Rathfarnham, Dublin 16, D16 C677",
    bookingUrl:"https://visitors.brsgolf.com/rathfarnham",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Limited availability; book ahead."},
    pubRates:{
      source:"https://www.rathfarnhamgolfclub.ie/green-fees",
      seasons:[
        {dateLabel:"Published visitor rates",periods:[
          {label:"Published visitor rates",windows:[],yearUnstated:true,weekday:50,weekend:60,twilight:[30,40]},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  139:{
    county:"down",jurisdiction:"northern-ireland",routing:"Rockmount Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-rockmount-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland fairway and water at Rockmount Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:72,
    tees:[["white","men",6410,70.9,125,72],["yellow","men",6079,69.4,121,72],["red","men",null,66.9,113,71],["red","women",5524,72.2,122,73]],
    access:"Restricted visitor tee times",
    visitorHeading:"Rockmount Golf Club · 18-hole parkland near Carryduff.",
    visitorAccess:"The club lists winter visitor rates Monday to Friday and on Sundays, excluding bank holidays. Check the tee sheet for availability.",
    overview:"Shaped from rolling farmland, with tree-lined fairways, water and open County Down views.",
    address:"28 Drumalig Road, Carryduff, County Down, BT8 8EQ",
    bookingUrl:"https://visitors.brsgolf.com/rockmount",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","available_buggy_hire","pull_trolley_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://rockmountgolfclub.com/visitor-information/",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"October to March",periods:[{label:"Published visitor rates",windows:[["2026-10-01","2027-03-31"]],weekday:35}],
          displayPeriods:[{label:"Published visitor rates",weekday:35},{label:"Starting band on Sundays",weekend:40}]},
      ],
    },
  },
  186:{
    county:"cork",jurisdiction:"ireland",routing:"Bantry Bay Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-bantry-bay-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling Donemark parkland course with Bantry Bay and the Beara hills beyond",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Bantry Bay Golf Club.",
    defaultTee:"white",par:71,
    tees:[["blue","men",null,73.5,134,71],["white","men",null,72.1,131,71],["green","men",null,70.7,131,71],["red","women",null,71.9,128,73]],
    access:"Visitor tee times",
    visitorHeading:"Bantry Bay Golf Club · 18-hole coastal parkland in West Cork.",
    visitorAccess:"Visitors can book on the club’s tee sheet. Prices and times vary by date.",
    visitorTerms:"The club accepts an equivalent playing standard without a formal handicap.",
    overview:"Designed by Christy O’Connor Jr and Eddie Hackett, the course follows rolling parkland above Bantry Bay with views towards the Beara Peninsula.",
    address:"Bantry Bay Golf Club, Donemark, Bantry, West Cork, P75 DT68",
    bookingUrl:"https://visitors.brsgolf.com/bantrybay#/course/1",
    facilities:["clubhouse","restaurant","bar","available_buggy_hire","club_hire","pull_trolley_hire"],
    facilityNotes:{available_buggy_hire:"Ask the club about electric and petrol buggies."},
    pubRates:{
      source:"https://visitors.brsgolf.com/bantrybay#/course/1",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Starting band",weekday:60,weekend:60}],
          golfIreland:{rate:30,eligibility:"Golf Ireland off-season starting rate; home club and Golf Ireland number or proof at check-in."}},
      ],
    },
  },
  149:{
    county:"cork",jurisdiction:"ireland",routing:"Cobh Golf Club · Marino Point",holes:18,
    artwork:{url:"/course-art/ireland-cobh-golf-club-v1.webp",width:1536,height:1024,
      alt:"Illustration of the elevated parkland and island green above Cork Harbour at Cobh",position:"center 48%"},
    ratingsSource:"https://cobhgolfclub.ie/course-2/",ratingsSourceLabel:"Club scorecard and Golf Ireland rating certificate.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6651,73.7,133,72],["white","men",6267,72.0,130,72],["yellow","men",6007,70.7,127,72],["red","women",5339,72.3,127,73]],
    access:"Visitor tee times",
    visitorHeading:"Cobh Golf Club · 18-hole parkland above Cork Harbour.",
    visitorAccess:"Visitors can book on the club’s tee sheet. Weekend times are often in the afternoon.",
    visitorTerms:"The club currently lists 12 holes in play. Check the tee sheet for the day’s routing and buggy rules.",
    overview:"The current course at Marino Point opened in 2009. Rolling fairways overlook Cork Harbour, with an island green at the par-three 10th.",
    address:"Cobh Golf Club, Marino Point, Cobh, Co. Cork, P24 Y226",
    bookingUrl:"https://visitors.brsgolf.com/cobh#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Book in advance. Access is subject to course conditions."},
    pubRates:{
      source:"https://visitors.brsgolf.com/cobh#/course/1",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Starting band",weekday:25,weekend:30}]},
      ],
    },
  },
  337:{
    county:"down",jurisdiction:"northern-ireland",routing:"Carnalea Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-carnalea-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling parkland above Belfast Lough at Carnalea",position:"center 47%"},
    ratingsSource:"https://carnaleagolfclub.co.uk/pages/course",ratingsSourceLabel:"Carnalea’s published back, mid and forward tee scorecards.",
    defaultTee:"green",par:70,
    tees:[["white","men",5720,68.4,123,70],["green","men",5361,67.0,116,70],["red","men",5117,66.0,109,70],
      ["white","women",5720,74.5,127,70],["green","women",5361,72.5,122,70],["red","women",5117,70.9,119,70]],
    access:"Visitor tee times",
    visitorHeading:"Carnalea Golf Club · 18-hole coastal parkland beside Belfast Lough.",
    visitorAccess:"Visitors can book on the club’s tee sheet. Saturday access can be limited.",
    visitorTerms:"The club currently lists 13 holes in play. Check the course status for mats, routing and buggy restrictions.",
    overview:"A coastal parkland course with views across Belfast Lough to the Antrim hills. The Belfast–Bangor railway divides the two nines.",
    address:"Carnalea Golf Club, Station Road, Bangor, County Down, BT19 1EZ",
    bookingUrl:"https://visitors.brsgolf.com/carnalea#/course/1",
    facilities:["clubhouse","restaurant","bar","locker_rooms","pro_shop","putting_green","short_game_area","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire"],
    facilityNotes:{locker_rooms:"Changing rooms and showers.",available_buggy_hire:"Book in advance. Access is subject to course conditions and the club’s buggy policy.",short_game_area:"Practice ground is subject to course conditions."},
    pubRates:{
      source:"https://visitors.brsgolf.com/carnalea#/course/1",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Starting band",weekday:27,weekend:27}]},
      ],
    },
  },
  275:{
    county:"louth",jurisdiction:"ireland",routing:"Ardee Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-ardee-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature tree-lined parkland at Ardee Golf Club in County Louth",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Current R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6449,71.6,127,71],["white","men",6205,70.8,125,71],["green","men",5973,69.3,122,71],["red","men",5476,66.8,115,71],["green","women",5973,75.0,129,73],["red","women",5476,72.0,124,73]],
    access:"Visitor tee times",
    visitorHeading:"Ardee Golf Club · 18-hole parkland in County Louth.",
    visitorAccess:"Book casual visitor rounds on the club’s tee sheet. Open competitions have separate entry requirements.",
    overview:"Mature parkland with tight par fives and a mix of short and long par fours. The practice facilities include a full-length range.",
    address:"Ardee Golf Club, Townparks, Ardee, Co. Louth, A92 WK88",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=DPXS0Q-44830-17607",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","caddies"],
    facilityNotes:{caddies:"Availability on request.",available_buggy_hire:"Check availability with the pro shop."},
    pubRates:{
      source:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=DPXS0Q-44830-17607",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Tee-sheet band",weekday:40,weekend:[40,60]}]},
      ],
    },
  },
  390:{
    county:"meath",jurisdiction:"ireland",routing:"Ashbourne Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-ashbourne-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland fairways and water at Ashbourne Golf Club",position:"center 48%"},
    ratingsSource:"https://www.ashbournegolfclub.ie/scorecard.html",ratingsSourceLabel:"Club scorecard and R&A course ratings.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6404,71.4,126,71],["white","men",6214,70.5,125,71],["gold","men",5547,67.4,113,71],
      ["white","women",6214,76.3,129,72],["gold","women",5547,72.4,123,72]],
    access:"Visitor tee times",
    visitorHeading:"Ashbourne Golf Club · 18-hole parkland in County Meath.",
    visitorAccess:"Call the pro shop on 01 835 2005 to book a visitor round. Online casual booking is currently closed.",
    visitorTerms:"Open competitions have separate entry terms. Non-metal spikes only.",
    overview:"Designed by Des Smyth and DBD Design, the parkland course is known for its sand-based greens and a demanding stretch of holes from the 11th to the 14th.",
    address:"Ashbourne Golf Club, Archerstown, Ashbourne, Co. Meath, A84 R528",
    facilities:["driving_range","putting_green","chipping_area","clubhouse","restaurant","bar","pro_shop"],
    facilityNotes:{driving_range:"Covered, all-weather practice range near the clubhouse.",restaurant:"Bistro 19."},
    pubRates:{
      source:"https://www.ashbournegolfclub.ie/visitor-booking.html",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  96:{
    county:"kerry",jurisdiction:"ireland",routing:"Watson Cashen Course",holes:18,
    artwork:{url:"/course-art/ireland-ballybunion-cashen-v1.webp",width:1536,height:1024,
      alt:"Illustration of the high dunes and rolling links along the Cashen estuary at Ballybunion",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Watson Cashen R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6290,72.3,130,72],["white","men",5917,70.8,127,72],["green","men",5615,69.1,121,72],["red","women",5027,72.3,133,72]],
    access:"Weekday visitor tee times",
    visitorHeading:"Watson Cashen Course · 18-hole links at Ballybunion.",
    visitorAccess:"Visitors play on weekday afternoons except bank holiday Mondays. Weekends are members only. Select Watson Cashen Course when checking tee times.",
    visitorTerms:"Bring a handicap certificate: maximum 24 for men and 36 for women. Advance payment is required.",
    overview:"Designed by Robert Trent Jones Sr, Watson Cashen follows steep dunes, deep valleys and contoured greens beside the Cashen estuary.",
    address:"Ballybunion Golf Club, Sandhill Road, Ballybunion, Co. Kerry, V31 RX37",
    bookingUrl:"https://ballybuniongolfclub.blue2.co.uk/",
    bookingLabel:"Check tee times",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop","locker_rooms","available_buggy_hire","electric_trolley","club_hire","caddies","forecaddies"],
    facilityNotes:{available_buggy_hire:"Buggies are allowed on Watson Cashen only. Reserve ahead with the club.",restaurant:"Clubhouse refreshments accessible after nine holes.",electric_trolley:"Reserve through the club office."},
    pubRates:{
      source:"https://ballybuniongolfclub.blue2.co.uk/",
      seasons:[
        {dateLabel:"April to September · 2027",
          periods:[
            {label:"12 to 30 April",windows:[["2027-04-12","2027-04-30"]],weekday:250},
            {label:"May to September",windows:[["2027-05-01","2027-05-02"],["2027-05-04","2027-06-06"],["2027-06-08","2027-08-01"],["2027-08-03","2027-09-29"]],weekday:300},
          ],
          displayPeriods:[{label:"12 to 30 April",weekday:250},{label:"May to September",weekday:300}]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  313:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Ballyclare Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-ballyclare-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland fairway and water at Ballyclare in the Antrim Hills",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the Ballyclare 18-hole course.",
    defaultTee:"green",par:71,
    tees:[["white","men",null,70.9,117,71],["green","men",null,69.5,115,71],["blue","men",null,65.6,107,72],["green","women",null,75.2,130,72],["blue","women",null,70.7,122,72]],
    access:"Visitor tee times",
    visitorHeading:"Ballyclare Golf Club · 18-hole parkland in County Antrim.",
    visitorAccess:"Visitors can check live tee times online. Prices depend on the date and time.",
    overview:"Mature, tree-lined parkland in the Antrim Hills, with the Islekelly River and water features shaping the round.",
    address:"Ballyclare Golf Club, 25 Springvale Road, Ballyclare, County Antrim, BT39 9JW",
    bookingUrl:"https://tee-time.uk/courses/ballyclare-golf-club",
    facilities:["driving_range","putting_green","indoor_swing_room","golf_lessons","pro_shop","club_hire","clubhouse"],
    facilityNotes:{driving_range:"Eight covered, floodlit bays.",indoor_swing_room:"Private teaching studio."},
    pubRates:{
      source:"https://tee-time.uk/courses/ballyclare-golf-club",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Tee-sheet band",weekday:20,weekend:[20,25]}]},
      ],
    },
  },
  168:{
    county:"down",jurisdiction:"northern-ireland",routing:"Bangor Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-bangor-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature tree-lined parkland at Bangor Golf Club with the coast in the distance",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:71,
    tees:[["white","men",6423,71.6,128,71],["yellow","men",6052,69.8,121,70],["green","men",5618,67.4,116,69],["red","men",null,67.5,115,72],
      ["yellow","women",null,75.9,130,73],["green","women",null,73.8,127,71],["red","women",5632,73.4,128,72]],
    access:"Visitor tee times",
    visitorHeading:"Bangor Golf Club · 18-hole parkland in County Down.",
    visitorAccess:"Visitors can check the club’s tee sheet or ask the pro shop about available times.",
    visitorTerms:"The club may require fairway mats in winter. Check the course notice before playing.",
    overview:"A James Braid parkland course with tree-lined fairways. The high ground opens to views over Belfast Lough and the Antrim Hills.",
    address:"Bangor Golf Club, Broadway, Bangor, County Down, BT20 4RH",
    bookingUrl:"https://visitors.brsgolf.com/bangor#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],
    facilityNotes:{restaurant:"Broadway Catering in the clubhouse.",available_buggy_hire:"Request from the pro shop; subject to the club’s buggy policy."},
    pubRates:{
      source:"https://visitors.brsgolf.com/bangor#/course/1",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Tee-sheet band",weekday:[20,25],weekend:25}]},
      ],
    },
  },
  114:{
    county:"galway",jurisdiction:"ireland",routing:"Bearna Golf & Country Club",holes:18,
    artwork:{url:"/course-art/ireland-bearna-v1.webp",width:1536,height:1024,
      alt:"Illustration of the granite, heather and open moorland above Galway Bay at Bearna",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Bearna course ratings and official scorecard yardages.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6858,72.9,127,72],["white","men",6251,71.7,123,72],["yellow","men",5747,68.6,114,72],["red","men",5355,66.1,111,72],["yellow","women",5747,74.1,129,72],["red","women",5355,72.4,126,72]],
    access:"Visitor tee times",
    visitorHeading:"Bearna Golf & Country Club · 18-hole Connemara moorland.",
    visitorAccess:"Visitors can book via the club’s tee sheet. Prices can vary within the day.",
    overview:"Bobby Browne’s course was carved from granite, bog and heather, with views toward Galway Bay, the Burren and the Aran Islands.",
    address:"Bearna Golf & Country Club, Corboley, Co. Galway, H91 TN99",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=TLPKEA-72655-73329",
    facilities:["clubhouse","restaurant","bar","locker_rooms","pro_shop","golf_lessons","available_buggy_hire","club_hire","pull_trolley_hire"],
    facilityNotes:{locker_rooms:"Visitor changing rooms with showers and bag storage."},
    pubRates:{
      source:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=TLPKEA-72655-73329",
      seasons:[
        {dateLabel:"From 12 April",
          periods:[{label:"Tee-sheet band",windows:[["2027-04-12","2027-06-14"]],weekday:[100,140],weekend:[100,140]}]},
        {dateLabel:"Winter and early spring",
          periods:[
            {label:"December to February",windows:[["2026-12-16","2027-02-28"]],weekday:70,weekend:70},
            {label:"March to 11 April",windows:[["2027-03-01","2027-04-11"]],weekday:[80,100],weekend:[80,100]},
          ]},
      ],
    },
  },
  214:{
    county:"dublin",jurisdiction:"ireland",routing:"Beech Park Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-beech-park-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature beech woodland and water at Beech Park in Rathcoole",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the Beech Park 18-hole course.",
    defaultTee:"white",par:72,
    tees:[["white","men",null,71.7,127,72],["yellow","men",null,70.5,125,72],["yellow","women",null,76.8,141,73],["red","women",null,72.8,130,73]],
    access:"Restricted visitor tee times",
    visitorHeading:"Beech Park Golf Club · 18-hole estate parkland in Rathcoole.",
    visitorAccess:"Visitor tee times are limited. Browse club availability online or ask the pro shop about weekends.",
    visitorTerms:"The tee sheet may list a different Friday price.",
    overview:"An Eddie Hackett parkland on the Johnstown Kennedy Estate. Ancient beech woodland and the boating lake frame the course’s own Amen Corner.",
    address:"Beech Park Golf Club, Johnstown, Kilteel Road, Rathcoole, Co. Dublin, D24 N928",
    bookingUrl:"https://visitors.brsgolf.com/beechpark#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Ask the club about availability and the current hire rate."},
    pubRates:{
      source:"https://visitors.brsgolf.com/beechpark#/course/1",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Tee-sheet band",weekday:[40,50]}]},
      ],
    },
  },
  129:{
    county:"meath",jurisdiction:"ireland",routing:"Black Bush Golf Club · A + B combination",holes:18,
    artwork:{url:"/course-art/ireland-black-bush-v1.webp",width:1536,height:1024,
      alt:"Illustration of the tree-lined parkland and water at Black Bush near Dunshaughlin",position:"center 46%"},
    ratingsSource:"https://www.blackbushgolfclub.ie/course-scorecards",ratingsSourceLabel:"Club-published scorecard and ratings for the A + B combination.",
    defaultTee:"white",par:73,
    tees:[["blue","men",6828,74.0,136,73],["white","men",6584,72.9,133,73],["green","men",6293,71.7,130,73],["red","women",5455,72.9,129,73]],
    access:"Visitor tee times",
    visitorHeading:"Black Bush Golf Club · Three nine-hole loops in Dunshaughlin.",
    visitorAccess:"Book a nine- or 18-hole round through the club. The weekend rate also applies on bank holidays.",
    overview:"The parkland has three rotating nines: Black Bush (A), Thomastown (B) and Lagore (C). The ratings shown are for A + B; check which two nines you’ll play when booking.",
    address:"Black Bush Golf Club, Thomastown, Dunshaughlin, Co. Meath, A85 RK22",
    bookingUrl:"https://visitors.brsgolf.com/blackbush#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_area","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Ask the pro shop about availability and the current course policy."},
    pubRates:{
      source:"https://www.blackbushgolfclub.ie/green-fees",
      seasons:[
        {dateLabel:"Published visitor rates",periods:[
          {label:"18-hole visitor green fees",windows:[],yearUnstated:true,weekday:45,weekend:55},
        ]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Weekday starting band",weekday:40}]},
      ],
    },
  },
  334:{
    county:"down",jurisdiction:"northern-ireland",routing:"Blackwood Golf Centre · Hamilton Course",holes:18,
    artwork:{url:"/course-art/ireland-blackwood-hamilton-v1.webp",width:1536,height:1024,
      alt:"Illustration of the woodland par-three over water on Blackwood’s Hamilton Course",position:"center 46%"},
    ratingsSource:"https://blackwoodmaheegolfclub.co.uk/courses/",ratingsSourceLabel:"Hamilton club scorecard and R&A ratings.",
    defaultTee:"white",par:71,
    tees:[["white","men",6392,70.7,123,71],["yellow","men",6148,69.5,121,71],["red","men",5323,65.6,105,71],["red","women",5323,71.0,123,73],["yellow","women",6148,75.4,128,72]],
    access:"Visitor tee times",
    visitorHeading:"Blackwood Golf Centre · Hamilton’s 18-hole parkland course.",
    visitorAccess:"Visitors can book without a handicap certificate. Select Hamilton, not the shorter par-three Temple course, on the booking sheet.",
    overview:"Simon Gidman’s championship course follows the woodland and water of the Clandeboye Estate. The par-three 12th plays over water.",
    address:"Blackwood Golf Centre, 150 Crawfordsburn Road, Bangor, County Down, BT19 1GB",
    bookingUrl:"https://visitors.brsgolf.com/blackwood#/course/1",
    facilities:["driving_range","putting_green","short_game_area","pro_shop","golf_lessons","available_buggy_hire","club_hire","restaurant"],
    facilityNotes:{driving_range:"32-bay Toptracer range.",restaurant:"19 Coffee House."},
    pubRates:{
      source:"https://visitors.brsgolf.com/blackwood#/course/1",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Starting band",weekday:25,weekend:25}]},
      ],
    },
  },
  196:{
    county:"mayo",jurisdiction:"ireland",routing:"Carne Golf Links · Original Hackett Course",holes:18,
    artwork:{url:"/course-art/ireland-carne-hackett-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling links and Atlantic coastline on Carne’s original Hackett course",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Hackett R&A ratings and Carne’s Hackett scorecard.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6702,72.6,124,72],["white","men",6358,71.2,120,72],["yellow","men",5873,68.4,116,72],["red","women",5206,72.0,121,73]],
    access:"Restricted visitor tee times",
    visitorHeading:"Carne Golf Links · Original Hackett Course, Belmullet.",
    visitorAccess:"The two 18-hole routings run on different days. Select Hackett on the tee sheet; weekdays and weekends are available on selected dates.",
    visitorTerms:"No handicap certificate is needed for general play. Advance payment is required. Fairway mats may be in use in winter.",
    overview:"Eddie Hackett’s original 18 begins on gentler links ground before climbing into the high dunes of the Mullet Peninsula.",
    address:"Carne Golf Links, Belmullet, Co. Mayo, F26 TY03",
    bookingUrl:"https://www.brsgolf.com/carne/visitor_month.php?course_id=1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","electric_trolley","caddies"],
    facilityNotes:{available_buggy_hire:"Reserve in advance, subject to availability.",electric_trolley:"Book in advance.",caddies:"Book in advance."},
    pubRates:{
      source:"https://www.brsgolf.com/carne/visitor_month.php?course_id=1",
      seasons:[
        {dateLabel:"April to October · 2027",
          periods:[{label:"Current tee sheet",windows:[["2027-04-01","2027-10-30"]],weekday:225,weekend:225}]},
        {dateLabel:"Winter and early spring",
          periods:[{label:"December",windows:[["2026-12-19","2026-12-31"]],weekday:95,weekend:95},{label:"January to March",windows:[["2027-01-01","2027-03-31"]],weekday:100,weekend:100},{label:"Early November",windows:[["2027-11-01","2027-11-07"]],weekday:100,weekend:100}]},
      ],
    },
  },
  197:{
    county:"mayo",jurisdiction:"ireland",routing:"Carne Golf Links · Wild Atlantic Dunes",holes:18,
    artwork:{url:"/course-art/ireland-carne-wild-atlantic-dunes-v1.webp",width:1536,height:1024,
      alt:"Illustration of the high dunes and valley fairways of Carne’s Wild Atlantic Dunes course",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Wild Atlantic Dunes R&A ratings and Carne’s scorecard.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6685,72.4,124,72],["white","men",6287,70.7,116,72],["yellow","men",5827,68.4,114,72],["red","women",5067,70.7,117,73]],
    access:"Restricted visitor tee times",
    visitorHeading:"Carne Golf Links · Wild Atlantic Dunes, Belmullet.",
    visitorAccess:"The two 18-hole routings run on different days. Select Wild Atlantic Dunes on the tee sheet. During the Dunes nine’s winter closure, only Hackett is in play.",
    visitorTerms:"No handicap certificate is needed for general play. Advance payment is required.",
    overview:"This routing combines holes from Eddie Hackett’s original course with the Kilmore nine by Ally McIntosh and Jim Engh, threading through the highest dunes at Carne.",
    address:"Carne Golf Links, Belmullet, Co. Mayo, F26 TY03",
    bookingUrl:"https://www.brsgolf.com/carne/visitor_month.php?course_id=3",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","electric_trolley","caddies"],
    facilityNotes:{available_buggy_hire:"Reserve in advance, subject to availability.",electric_trolley:"Book in advance.",caddies:"Book in advance."},
    pubRates:{
      source:"https://www.brsgolf.com/carne/visitor_month.php?course_id=3",
      seasons:[
        {dateLabel:"April to October · 2027",
          periods:[{label:"Current tee sheet",windows:[["2027-04-02","2027-10-31"]],weekday:225,weekend:225}]},
        {dateLabel:"Spring and autumn",
          periods:[{label:"March",windows:[["2027-03-17","2027-03-31"]],weekday:100,weekend:100},
            {label:"Early November",windows:[["2027-11-06","2027-11-08"]],weekday:100,weekend:100}]},
      ],
    },
  },
  317:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Carrickfergus Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-carrickfergus-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature parkland above Belfast Lough at Carrickfergus",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the Carrickfergus 18-hole course.",
    defaultTee:"white",par:68,
    tees:[["white","men",null,67.5,117,68],["yellow","men",null,66.7,114,68],["red","men",null,65.3,110,68],["red","women",null,70.7,121,70],["yellow","women",null,72.6,127,70]],
    access:"Visitor tee times",
    visitorHeading:"Carrickfergus Golf Club · 18-hole parkland overlooking Belfast Lough.",
    visitorAccess:"Visitors can book without a handicap certificate. Check the tee sheet for weekend availability.",
    overview:"A compact par-68 parkland course with water features and greens remodelled by David Jones.",
    address:"Carrickfergus Golf Club, 35 North Road, Carrickfergus, County Antrim, BT38 8LP",
    bookingUrl:"https://visitors.brsgolf.com/carrick#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green"],
    facilityNotes:{},
    pubRates:{
      source:"https://carrickfergusgolfclub.co.uk/",
      seasons:[
        {dateLabel:"Published visitor rates",periods:[
          {label:"18-hole visitor green fees",windows:[],yearUnstated:true,weekday:31,weekend:37},
        ]},
        {dateLabel:"Current tee sheet",periods:[],
          displayPeriods:[{label:"Starting band",weekday:[18,23],weekend:28}]},
      ],
    },
  },
  216:{
    county:"dublin",jurisdiction:"ireland",routing:"Carrickmines Golf Club · first nine",holes:9,
    artwork:{url:"/course-art/ireland-carrickmines-v1.webp",width:1536,height:1024,
      alt:"Illustration of the hilly Carrickmines heathland above Dublin Bay",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A first-nine ratings and Carrickmines scorecard yardages.",
    defaultTee:"white",par:36,
    tees:[["white","men",3058,35.0,121,36],["green","men",2871,34.0,119,36],["red","men",null,33.3,117,36],
      ["red","women",2750,36.1,123,36],["yellow","women",null,35.7,122,36],["green","women",null,37.0,129,36]],
    access:"Weekday visitor tee times",
    visitorHeading:"Carrickmines Golf Club · Nine holes with 18 tee boxes.",
    visitorAccess:"Independent visitors can play Monday, Tuesday, Thursday and Friday, excluding bank holidays. Call the club on 01 295 5972 for rates and availability.",
    visitorTerms:"Sign in at the clubhouse before playing.",
    overview:"An elevated Dublin course with original heathland turf, hawthorn and gorse. The second loop uses alternate tees; the ratings shown are for the first nine.",
    address:"Carrickmines Golf Club, Golf Lane, Carrickmines, Dublin 18, D18 F443",
    bookingUrl:"tel:+35312955972",bookingLabel:"Call to Book",
    facilities:["clubhouse","bar","putting_green","pull_trolley_hire"],
    facilityNotes:{bar:"Bar menu available in the clubhouse."},
    pubRates:{
      source:"https://carrickminesgolfclub.ie/visitors/",
      seasons:[
        {dateLabel:"Main-season rate not published",periods:[]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  93:{
    county:"kildare",jurisdiction:"ireland",routing:"Carton House · Montgomerie",holes:18,
    artwork:{url:"/course-art/ireland-carton-montgomerie-v1.webp",width:1536,height:1024,
      alt:"Illustration of the open fairways and deep pot bunkers on Carton House’s Montgomerie course",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Montgomerie R&A ratings and published championship yardage.",
    defaultTee:"green",par:72,
    tees:[["blue","men",7301,75.1,134,72],["white","men",null,73.0,129,72],["green","men",null,70.8,125,72],["red","men",null,68.2,119,72],["green","women",null,77.1,131,72],["red","women",null,73.2,123,72]],
    access:"Visitor tee times",
    visitorHeading:"Carton House · Montgomerie championship course.",
    visitorAccess:"Book the Montgomerie on the resort tee sheet. Prices can vary within the day.",
    overview:"Colin Montgomerie’s inland links-style course pairs open fairways with deep pot bunkers and rolling greens on the Carton estate.",
    address:"Carton House Golf, Carton Demesne, Maynooth, County Kildare, W23 TD98",
    bookingUrl:"https://visitors.brsgolf.com/cartonhouse#/course/3",
    facilities:["driving_range","putting_green","pro_shop","golf_lessons","clubhouse","restaurant","bar","locker_rooms","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{restaurant:"The Carriage House.",available_buggy_hire:"The resort restricts buggies from mid-October through April."},
    pubRates:{
      source:"https://visitors.brsgolf.com/cartonhouse#/course/3",
      seasons:[
        {dateLabel:"April to October · 2027",periods:[
          {label:"Current tee sheet",windows:[["2027-04-01","2027-10-16"]],weekday:[160,180],weekend:[160,250]},
        ]},
        {dateLabel:"December to March",periods:[
          {label:"Current tee sheet",windows:[["2026-12-16","2027-03-31"]],weekday:[75,110],weekend:[75,130]},
        ]},
      ],
    },
  },
  92:{
    county:"kildare",jurisdiction:"ireland",routing:"Carton House · O’Meara",holes:18,
    artwork:{url:"/course-art/ireland-carton-omeara-v1.webp",width:1536,height:1024,
      alt:"Illustration of ancient estate trees and the River Rye beside Carton House’s O’Meara course",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"O’Meara R&A ratings and published championship yardage.",
    defaultTee:"green",par:73,
    tees:[["blue","men",7165,74.7,134,73],["white","men",null,73.4,130,73],["green","men",null,71.4,126,73],["red","men",null,68.3,117,73],["green","women",null,77.9,139,74],["red","women",null,73.2,126,74]],
    access:"Visitor tee times",
    visitorHeading:"Carton House · O’Meara championship parkland course.",
    visitorAccess:"Book the O’Meara on the resort tee sheet. Prices can vary within the day.",
    overview:"Mark O’Meara’s parkland course winds through ancient woodland and alongside the River Rye on the Carton estate.",
    address:"Carton House Golf, Carton Demesne, Maynooth, County Kildare, W23 TD98",
    bookingUrl:"https://visitors.brsgolf.com/cartonhouse#/course/1",
    facilities:["driving_range","putting_green","pro_shop","golf_lessons","clubhouse","restaurant","bar","locker_rooms","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{restaurant:"The Carriage House.",available_buggy_hire:"The resort restricts buggies from mid-October through April."},
    pubRates:{
      source:"https://visitors.brsgolf.com/cartonhouse#/course/1",
      seasons:[
        {dateLabel:"April to October · 2027",periods:[
          {label:"Current tee sheet",windows:[["2027-04-01","2027-10-16"]],weekday:[160,180],weekend:[160,250]},
        ]},
        {dateLabel:"December to March",periods:[
          {label:"Current tee sheet",windows:[["2026-12-16","2027-03-31"]],weekday:[75,110],weekend:[75,130]},
        ]},
      ],
    },
  },
  331:{
    county:"derry",jurisdiction:"northern-ireland",routing:"Castlerock Golf Club · Bann first nine",holes:9,
    artwork:{url:"/course-art/ireland-castlerock-bann-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Bann links beside the River Bann estuary looking towards Donegal",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Bann first-nine WHS ratings and club scorecard yardages.",
    defaultTee:"white",par:34,
    tees:[["white","men",2446,32.7,108,34],["red","women",2233,33.9,121,34]],
    access:"Visitor tee times",
    visitorHeading:"Castlerock Golf Club · Bann nine-hole links.",
    visitorAccess:"Visitors can play without a handicap certificate. The online rates below are for two loops; ask the club about a single nine.",
    overview:"A separate nine-hole links beside the River Bann, with low dunes and views towards Donegal. The ratings shown cover one loop.",
    address:"Castlerock Golf Club, 65 Circular Road, Castlerock, BT51 4TJ",
    bookingUrl:"https://www.castlerockgc.co.uk/visitorbooking/?course=2",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{available_buggy_hire:"Reserve in advance, subject to availability.",caddies:"Arrange with the club in advance."},
    pubRates:{
      source:"https://www.castlerockgc.co.uk/visitorbooking/?course=2",
      seasons:[
        {dateLabel:"April to October · 2027",periods:[],
          displayPeriods:[{label:"18 holes (two loops)",weekday:70,weekend:70}]},
        {dateLabel:"December to March",periods:[],
          displayPeriods:[{label:"18 holes (two loops)",weekday:35,weekend:35}]},
      ],
    },
  },
  136:{
    county:"derry",jurisdiction:"northern-ireland",routing:"Castlerock Golf Club · Mussenden",holes:18,
    artwork:{url:"/course-art/ireland-castlerock-mussenden-v1.webp",width:1536,height:1024,
      alt:"Illustration of Castlerock’s Mussenden links winding across dunes on the north coast",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Mussenden 18-hole WHS ratings and club scorecard yardages.",
    defaultTee:"white",par:73,
    tees:[["blue","men",6780,73.4,131,73],["white","men",6481,72.0,128,73],["red","men",5854,68.9,117,73],["white","women",6481,78.5,138,75],["red","women",5873,74.5,125,75]],
    access:"Visitor tee times",
    visitorHeading:"Castlerock Golf Club · Mussenden championship links.",
    visitorAccess:"Visitors can book Mussenden online. Weekend availability can be limited, particularly in winter.",
    visitorTerms:"Bring a handicap certificate for Mussenden. The Bann’s visitor requirements are different.",
    overview:"A north-coast championship links through natural dunes, reshaped in part by Martin Hawtree. The longer Mussenden routing is separate from the nine-hole Bann.",
    address:"Castlerock Golf Club, 65 Circular Road, Castlerock, BT51 4TJ",
    bookingUrl:"https://www.castlerockgc.co.uk/visitorbooking/?course=1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{available_buggy_hire:"Reserve in advance, subject to availability.",caddies:"Arrange with the club in advance."},
    pubRates:{
      source:"https://www.castlerockgc.co.uk/visitorbooking/?course=1",
      seasons:[
        {dateLabel:"April to October · 2027",periods:[
          {label:"April and October",windows:[["2027-04-01","2027-04-30"],["2027-10-01","2027-10-31"]],weekday:200,weekend:200},
          {label:"May to September",windows:[["2027-05-01","2027-09-30"]],weekday:290,weekend:290},
        ]},
        {dateLabel:"December to March",periods:[
          {label:"Winter rates",windows:[["2026-12-16","2027-03-31"]],weekday:68,weekend:68},
        ]},
      ],
    },
  },
  119:{
    county:"dublin",jurisdiction:"ireland",routing:"St Anne’s Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-st-annes-v1.webp",width:1536,height:1024,
      alt:"Illustration of St Anne’s links on Bull Island, with sandy grasses and Dublin Bay",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard distances.",
    defaultTee:"white",par:71,
    tees:[
      ["blue","men",6717,73.1,131,71],
      ["white","men",6526,72.2,128,71],
      ["yellow","men",6264,70.9,124,71],
      ["red","men",5755,68.5,119,71],
      ["red","women",5755,74.4,127,72],
      ["yellow","women",6264,77.4,132,72],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"St Anne’s Golf Club · 18-hole links on North Bull Island.",
    visitorAccess:"The club lists visitor times all day Monday, Thursday and Friday, and from 3:30 pm on Saturdays, Sundays and bank holidays in high season only. Check the tee sheet for your date.",
    visitorTerms:"The club lists maximum visitor handicaps of 28 for men and 36 for women.",
    overview:"A Dollymount links on North Bull Island, with dunes and long views across Dublin Bay.",
    address:"St Anne’s Golf Club, North Bull Island, Dollymount, Dublin 5, D05 V061, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/saintannes",
    facilities:["putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop","available_buggy_hire","pull_trolley_hire","electric_trolley","club_hire","caddies"],
    facilityNotes:{chipping_area:"Short-game practice range with a full-sized green.",restaurant:"Seaview restaurant and bar.",
      pro_shop:"Golf Centre and pro shop.",available_buggy_hire:"Request in advance.",caddies:"Arrange in advance."},
    pubRates:{
      source:"https://www.stanneslinksgolf.com/Visitors",
      seasons:[
        {dateLabel:"2026 rates",
          periods:[{label:"Visitor green fees",windows:[["2026-01-01","2026-12-31"]],weekday:150}],
          displayPeriods:[{label:"Visitor green fees",weekday:150,weekend:200}],
          golfIreland:{rate:[90,100],eligibility:"Golf Ireland members only: €90 weekdays and €100 at weekends and on bank holidays."}},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  138:{
    county:"down",jurisdiction:"northern-ireland",routing:"Shandon Park Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-shandon-park-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling parkland at Shandon Park Golf Club",position:"center 48%"},
    ratingsSource:"https://www.shandonpark.net/card-of-the-course",ratingsSourceLabel:"Club-published full-course rating, slope and scorecard yardages.",
    defaultTee:"white",par:70,tees:[["white","men",6280,70.6,125,70],["green","men",6051,69.3,120,70],["red","women",5617,72.7,124,72]],
    access:"Visitor tee times",visitorHeading:"Shandon Park Golf Club · 18-hole parkland in east Belfast.",
    visitorAccess:"Visitors can book online. Saturday visitor tee times are after 3 pm.",
    overview:"Mature parkland with rolling fairways in east Belfast.",
    address:"73 Shandon Park, Belfast, BT5 6NY",
    bookingUrl:"https://visitors.brsgolf.com/shandonpark",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","available_buggy_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.shandonpark.net/Page/CustomPage?pageId=5361",
      seasons:[
        {dateLabel:"1 April to 30 September 2027",periods:[
          {label:"Summer visitor green fees",windows:[["2027-04-01","2027-09-30"]],weekday:90,weekend:90},
        ],golfIreland:{rate:65,eligibility:"Golf Ireland members: contact the pro shop."}},
        {dateLabel:"1 October 2026 to 31 March 2027",coverageNote:"£40 Monday to Friday and Saturdays after 3 pm; £45 Sunday.",periods:[
          {label:"Winter visitor green fees",windows:[["2026-10-01","2027-03-31"]],weekday:40,weekend:[40,45]},
        ]},
      ],
    },
  },
  346:{
    county:"down",jurisdiction:"northern-ireland",routing:"Knock Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-knock-v1.webp",width:876,height:584,
      alt:"Illustration of mature parkland fairways at Knock Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A rating and slope, with yardage from the club.",
    defaultTee:"white",par:70,tees:[["white","men",6428,71.2,127,70]],
    access:"Visitor tee times",visitorHeading:"Knock Golf Club · 18-hole parkland near east Belfast.",
    visitorAccess:"Visitors can book online. Winter Saturday visitor tee times are after 3 pm.",
    overview:"Mature parkland with tree-lined fairways.",
    address:"Knock Golf Club, Dundonald, Belfast",
    bookingUrl:"https://visitors.brsgolf.com/knock",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","available_buggy_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.knockgolfclub.co.uk/prices/",
      seasons:[
        {dateLabel:"No main-season tariff confirmed",periods:[]},
        {dateLabel:"1 October 2026 to 31 March 2027",coverageNote:"£85 Monday to Friday and Saturday after 3 pm; £90 Sunday.",periods:[
          {label:"Winter visitor green fees",windows:[["2026-10-01","2027-03-31"]],weekday:85,weekend:[85,90]},
        ],golfIreland:{rate:60,eligibility:"Golf Ireland members: contact the pro shop."}},
      ],
    },
  },
  351:{
    county:"down",jurisdiction:"northern-ireland",routing:"Scrabo Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-scrabo-v1.webp",width:876,height:584,
      alt:"Illustration of Scrabo Golf Club and the tower above Strangford Lough",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A rating and slope, with yardage from the club’s hole-by-hole scorecard.",
    defaultTee:"white",par:71,tees:[["white","men",6270,71.8,127,71]],
    access:"Visitor tee times",visitorHeading:"Scrabo Golf Club · 18 holes above Strangford Lough.",
    visitorAccess:"Check the club’s tee sheet for visitor availability.",
    overview:"A hillside course overlooking Strangford Lough, with Scrabo Tower above the fairways.",
    address:"233 Scrabo Road, Newtownards, BT23 4SL",
    bookingUrl:"https://visitors.brsgolf.com/scrabo?iframe=1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.scrabogolfclubni.com/green-fees/",
      seasons:[
        {dateLabel:"Summer 2026 rates",coverageNote:"UK and Ireland residents: £36 weekday, £40 weekend.",periods:[],displayPeriods:[
          {label:"European and international visitor rates",weekday:68,weekend:90},
        ],golfIreland:{rate:[31,35],eligibility:"Golf Ireland or another qualifying golf union cardholder."}},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  354:{
    county:"down",jurisdiction:"northern-ireland",routing:"Warrenpoint Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-warrenpoint-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling parkland above Carlingford Lough at Warrenpoint",position:"center 48%"},
    ratingsSource:"https://www.warrenpointgolf.com/",ratingsSourceLabel:"Club-published WHS White-tee rating and updated scorecard distance.",
    defaultTee:"white",par:71,tees:[["white","men",6178,69.9,119,71]],
    access:"Visitor tee times",visitorHeading:"Warrenpoint Golf Club · 18-hole parkland in County Down.",
    visitorAccess:"Visitors can check the club’s tee sheet and book online.",
    overview:"Parkland in the Hall Estate above Carlingford Lough.",
    address:"Lower Dromore Road, Warrenpoint, BT34 3LN",
    bookingUrl:"https://visitors.brsgolf.com/warrenpoint#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.warrenpointgolf.com/green-fees/",
      seasons:[
        {dateLabel:"Published visitor rates",coverageNote:"Online green fees: £36 weekday, £42 weekend.",periods:[
          {label:"Visitor green fees",windows:[],yearUnstated:true,weekday:38,weekend:45},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  167:{
    county:"down",jurisdiction:"northern-ireland",routing:"Belvoir Park Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-belvoir-park-v1.webp",width:876,height:584,
      alt:"Illustration of Belvoir Park’s mature woodland and rolling parkland",position:"center 48%"},
    ratingsSource:"https://www.belvoirparkgolfclub.com/downloads",ratingsSourceLabel:"Club’s Golf Ireland certified course and slope rating document.",
    defaultTee:"white",par:71,tees:[["white","men",6595,71.2,123,71]],
    access:"Visitor tee times",visitorHeading:"Belvoir Park Golf Club · 18-hole woodland parkland in south Belfast.",
    visitorAccess:"Regular weekend visitor times are after 4 pm Saturday and 2 pm Sunday. The winter weekend rate starts after noon.",
    overview:"Mature woodland frames the rolling fairways at Newtownbreda.",
    address:"73–75 Church Road, Newtownbreda, Belfast, BT8 7AN",
    bookingUrl:"https://visitors.brsgolf.com/belvoir",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://belvoirparkgolfclub.com/Page/CustomPage?pageId=1538",
      seasons:[
        {dateLabel:"2026/27 rates",periods:[
          {label:"Standard visitor green fees",windows:[],yearUnstated:true,weekday:200,weekend:200},
        ],golfIreland:{rate:[80,90],eligibility:"Golf Ireland members: £80 weekday, £90 weekend."}},
        {dateLabel:"1 November 2026 to 31 March 2027",periods:[
          {label:"Winter visitor green fees",windows:[["2026-11-01","2027-03-31"]],weekday:65,weekend:75},
        ],golfIreland:{rate:[40,50],eligibility:"Golf Ireland members: £40 weekday, £50 weekend."}},
      ],
    },
  },
  347:{
    county:"down",jurisdiction:"northern-ireland",routing:"Lisburn Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-lisburn-v1.webp",width:876,height:584,
      alt:"Illustration of the tree-lined Lisburn Golf Club parkland",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:72,tees:[["white","men",6622,72.1,127,72],["yellow","men",6249,70.3,124,72]],
    access:"Visitor tee times",visitorHeading:"Lisburn Golf Club · 18-hole parkland near Lisburn.",
    visitorAccess:"Visitors can check the club’s tee sheet and book online.",
    overview:"Mature parkland at Blaris Lodge.",
    address:"Blaris Lodge, 68 Eglantine Road, Lisburn, BT27 5RQ",
    bookingUrl:"https://visitors.brsgolf.com/lisburn#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop"],
    facilityNotes:{},
    pubRates:{
      source:"https://lisburngolfclub.com/greenfees",
      seasons:[
        {dateLabel:"No main-season tariff confirmed",periods:[]},
        {dateLabel:"1 October 2026 to 31 March 2027",coverageNote:"The weekend price also applies on bank holidays.",periods:[
          {label:"Winter visitor green fees",windows:[["2026-10-01","2027-03-31"]],weekday:30,weekend:45},
        ]},
      ],
    },
  },
  298:{
    county:"kildare",jurisdiction:"ireland",routing:"Craddockstown Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-craddockstown-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling parkland and lakes at Craddockstown Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A rating and official scorecard for White tees.",
    defaultTee:"white",par:72,tees:[["white","men",6311,70.4,125,72]],
    access:"Visitor tee times",visitorHeading:"Craddockstown Golf Club · 18-hole parkland near Naas.",
    visitorAccess:"Visitors can book online. If you have no official handicap, the club requires an equivalent standard of play.",
    overview:"Undulating parkland on the edge of Naas with a series of small lakes.",
    address:"Blessington Road, Naas, Co. Kildare, W91 YY00",
    bookingUrl:"https://www.brsgolf.com/craddockstown/visitor_home.php",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","short_game_area","driving_range","golf_lessons","available_buggy_hire","pull_trolley_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.craddockstown.com/green-fees---societies",
      seasons:[
        {dateLabel:"Published visitor rates",coverageNote:"The weekend price also applies on Fridays.",periods:[
          {label:"Visitor green fees",windows:[],yearUnstated:true,weekday:45,weekend:50},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  221:{
    county:"dublin",jurisdiction:"ireland",routing:"Donabate Golf Club · Blue and Yellow combination",holes:18,
    artwork:{url:"/course-art/ireland-donabate-v1.webp",width:876,height:584,
      alt:"Illustration of the mature parkland at Donabate Golf Club",position:"center 48%"},
    ratingsSource:"https://donabategolfclub.com/handicap-calculator/",ratingsSourceLabel:"Official WHS ratings for the Blue and Yellow combination.",
    defaultTee:"yellow",par:72,tees:[["white","men",null,71.7,127,72],["yellow","men",6168,70.8,124,72],["yellow","women",6168,76.6,132,72],["red","women",null,73.4,126,72]],
    access:"Visitor tee times",visitorHeading:"Donabate Golf Club · Three nine-hole loops in north County Dublin.",
    visitorAccess:"No official handicap is needed for casual golf. Open competitions require an official Golf Ireland handicap.",
    overview:"Visitors play two of three rotating nines. Tee ratings shown here are for the Blue and Yellow combination.",
    address:"Balcarrick, Donabate, Co. Dublin",
    bookingUrl:"https://www.brsgolf.com/donabate/visitor_home.php",
    facilities:["clubhouse","restaurant","bar","putting_green","short_game_area","practice_nets","available_buggy_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{},
    pubRates:{
      source:"https://donabategolfclub.com/booking-tee-times/",
      seasons:[
        {dateLabel:"Published visitor rates",coverageNote:"€32 before 9 am Monday to Friday. The weekend rate also applies on bank holidays.",periods:[
          {label:"18-hole visitor green fees",windows:[],yearUnstated:true,weekday:38,weekend:50},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  154:{
    county:"wicklow",jurisdiction:"ireland",routing:"Arklow Golf Links",holes:18,
    artwork:{url:"/course-art/ireland-arklow-v4.webp",width:1200,height:800,
      alt:"Daylight illustration of the fairway, coastal dunes and Irish Sea at Arklow Golf Links",position:"center 53%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A rating and official scorecard for White tees.",
    defaultTee:"white",par:70,tees:[["white","men",6157,70.7,123,70]],
    access:"Visitor tee times",visitorHeading:"Arklow Golf Links · 18-hole links on the Wicklow coast.",
    visitorAccess:"Visitors can book online. No handicap certificate is required for general play.",
    overview:"Traditional links between the dunes on the Irish Sea coast.",
    address:"Arklow, Co. Wicklow, Y14 HW61",
    bookingUrl:"https://brsgolf.com/arklow/visitor_home.php",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://brsgolf.com/arklow/visitor_home.php",
      seasons:[
        {dateLabel:"Published visitor rates",coverageNote:"The weekend price also applies on Fridays.",periods:[
          {label:"December 2026",windows:[["2026-12-01","2026-12-31"]],weekday:75,weekend:85},
          {label:"2027",windows:[["2027-01-01","2027-12-31"]],weekday:95,weekend:105},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  359:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Whitehead Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-whitehead-v1.webp",width:876,height:584,
      alt:"Illustration of the high coastal parkland and Belfast Lough near Whitehead Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A full-round White-tee rating and slope. Confirm the current tee yardage with the club.",
    defaultTee:"white",par:70,tees:[["white","men",null,69,116,70]],
    access:"Visitor tee times",visitorHeading:"Whitehead Golf Club · 18-hole parkland above Belfast Lough.",
    visitorAccess:"Check the club’s tee sheet for visitor availability.",
    overview:"Elevated parkland on the Islandmagee side of Whitehead, with views of Belfast Lough.",
    address:"McCraes Brae, Whitehead, Co. Antrim, BT38 9NZ",
    bookingUrl:"https://visitors.brsgolf.com/whitehead",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons"],
    facilityNotes:{},
    pubRates:{
      source:"https://whiteheadgolfclub.com/membership-and-green-fees/",
      seasons:[
        {dateLabel:"2026 rates",periods:[
          {label:"Visitor green fees",windows:[["2026-01-01","2026-12-31"]],weekday:40,weekend:48},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  364:{
    county:"armagh",jurisdiction:"northern-ireland",routing:"Portadown Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-portadown-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling parkland fairways at Portadown Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings and club scorecard yardages.",
    defaultTee:"white",par:70,
    tees:[["white","men",6118,69.9,121,70],["green","men",5786,68.7,116,70],["red","men",5618,67.6,112,70],["red","women",5618,72.8,122,72],["green","women",5786,73.9,128,72]],
    access:"Visitor tee times",visitorHeading:"Portadown Golf Club · 18-hole parkland in County Armagh.",
    visitorAccess:"Visitors can check the club’s tee sheet and book online.",
    overview:"Parkland near the River Bann with mature trees and a clubhouse overlooking the course.",
    address:"192 Gilford Road, Portadown, Co. Armagh, BT63 5LF",
    bookingUrl:"https://visitors.brsgolf.com/portadown",
    facilities:["clubhouse","restaurant","bar","pro_shop"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.portadowngolfclub.co.uk/green-fees/",
      seasons:[
        {dateLabel:"Published visitor rates",coverageNote:"Twilight: £25 after 6 pm. The club does not specify how many holes are included.",periods:[
          {label:"Visitor green fees",windows:[],yearUnstated:true,weekday:35,weekend:45},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  184:{
    county:"cork",jurisdiction:"ireland",routing:"Fermoy Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-fermoy-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling heathland at Fermoy Golf Club",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A White-tee rating and club-published distance, converted to yards.",
    defaultTee:"white",par:70,tees:[["white","men",6089,70.3,135,70]],
    access:"Visitor tee times",visitorHeading:"Fermoy Golf Club · 18-hole heathland above the Blackwater Valley.",
    visitorAccess:"Visitors can book online. A formal handicap is not required if you play to the equivalent standard: 28 for men or 36 for women.",
    overview:"Heathland on Corrin Hill, with pines, gorse and rising approaches.",
    address:"Corrin Hill, Cullenagh, Fermoy, Co. Cork",
    bookingUrl:"https://www.brsgolf.com/fermoy/visitor_home.php",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green"],
    facilityNotes:{},
    pubRates:{
      source:"https://fermoygolfclub.ie/green-fees/",
      seasons:[
        {dateLabel:"2026 rates",coverageNote:"The club lists €80 for overseas visitors who are not Golf Ireland members.",periods:[
          {label:"2026 visitor green fees",windows:[["2026-01-01","2026-12-31"]],weekday:30,weekend:40},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  332:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Balmoral Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-balmoral-v1.webp",width:876,height:584,
      alt:"Illustration of tree-lined fairways at Balmoral Golf Club in south Belfast",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"WHS rating and slope, with yardage from the club scorecard.",
    defaultTee:"white",par:69,tees:[["white","men",6227,70.5,120,69]],
    access:"Visitor tee times",visitorHeading:"Balmoral Golf Club · 18-hole parkland in south Belfast.",
    visitorAccess:"Check the club’s tee sheet for visitor availability.",
    overview:"Leafy suburban parkland in south Belfast.",
    address:"518 Lisburn Road, Belfast, BT9 6GX",
    bookingUrl:"https://visitors.brsgolf.com/balmoral",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","club_hire","pull_trolley_hire","available_buggy_hire"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.balmoralgolf.com/visitors/green-fees/",
      seasons:[
        {dateLabel:"Summer",coverageNote:"The club lists a Monday offer from £30.",periods:[
          {label:"Tue–Fri and Sat–Sun",windows:[],yearUnstated:true,weekday:40,weekend:50},
        ]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  324:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Dunmurry Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-dunmurry-v1.webp",width:876,height:584,
      alt:"Illustration of the tree-lined parkland at Dunmurry Golf Club",position:"center 48%"},
    ratingsSource:"https://www.dunmurrygolfclub.com/the-course",ratingsSourceLabel:"Club-published course ratings, slopes and scorecard distances.",
    defaultTee:"white",par:70,tees:[["white","men",6035,69.7,125,70],["green","men",5723,68.6,123,70],["red","women",5429,71.9,125,71],["green","women",5723,74.1,128,71]],
    access:"Visitor tee times",visitorHeading:"Dunmurry Golf Club · 18-hole parkland southwest of Belfast.",
    visitorAccess:"Check the club’s tee sheet for visitor availability.",
    overview:"Parkland with tree-lined fairways and well-protected greens.",
    address:"91 Dunmurry Lane, Dunmurry, Belfast, BT17 9JS",
    bookingUrl:"https://visitors.brsgolf.com/dunmurry",
    facilities:["clubhouse","restaurant","bar"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.dunmurrygolfclub.com/greenfees",
      seasons:[
        {dateLabel:"2026 rates",periods:[],displayPeriods:[{label:"2026 summer visitor rates",weekday:80,weekend:[80,90]}]},
        {dateLabel:"1 November 2026 to 31 March 2027",coverageNote:"Saturday visitors from 3 pm. Winter twilight: £25 Mon–Fri and £30 Sun.",periods:[
          {label:"Winter visitor rates",windows:[["2026-11-01","2027-03-31"]],weekday:35,weekend:[35,40],twilight:[25,30]},
        ]},
      ],
    },
  },
  419:{
    county:"tyrone",jurisdiction:"northern-ireland",routing:"Fintona Golf Club",holes:9,
    artwork:{url:"/course-art/ireland-fintona-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling parkland fairways framed by trees at Fintona",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the first nine and club hole-by-hole distances.",
    defaultTee:"white",par:36,
    tees:[["white","men",3233,35.5,123,36],["red","women",null,35.3,119,36]],
    access:"Visitor tee times",
    visitorHeading:"Fintona Golf Club · Nine-hole parkland in County Tyrone.",
    visitorAccess:"Visitors can check the club’s tee sheet and book online.",
    overview:"Mature parkland at the edge of Fintona. An 18-hole round plays the same nine holes twice, with different tee boxes on several holes.",
    address:"Ecclesville Demesne, 1 Kiln Street, Fintona, Co. Tyrone, BT78 2BJ",
    bookingUrl:"https://visitors.brsgolf.com/fintona#/course/1",
    facilities:["clubhouse","restaurant","bar"],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/fintona#/course/1",
      seasons:[
        {dateLabel:"Current tee sheet",
          coverageNote:"£30 on 16, 19, 20 and 22 December 2026. Check the tee sheet for your date and round length.",
          periods:[]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  181:{
    county:"cork",jurisdiction:"ireland",routing:"Muskerry Golf Club · MacKenzie course",holes:18,
    artwork:{url:"/course-art/ireland-muskerry-v1.webp",width:876,height:584,
      alt:"Illustration of the rolling parkland and Lee valley near Muskerry Golf Club",position:"center 48%"},
    ratingsSource:"https://www.muskerrygolfclub.com/scorecards.html",ratingsSourceLabel:"MacKenzie scorecard distances and R&A course and slope ratings.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6342,72.4,130,71],["white","men",6024,70.8,128,71],
      ["red","men",5519,68.7,126,71],["white","women",5897,76.1,136,75],["red","women",5519,74.1,133,75]],
    access:"Visitor tee times",
    visitorHeading:"Muskerry Golf Club · 18-hole parkland in the Lee Valley.",
    visitorAccess:"Check the club’s tee sheet for visitor availability and the routing in play.",
    overview:"Parkland near Carrigrohane with rolling fairways overlooking the Lee Valley. Tee ratings shown are for the MacKenzie course; the club also uses the Bruen routing.",
    address:"Dromasmole, Carrigrohane, Co. Cork, T12 CH50",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=D4YLBF-42613-42579",
    facilities:["clubhouse","restaurant","bar","pro_shop","golf_lessons","short_game_area"],
    facilityNotes:{short_game_area:"The club lists a wedge zone and MacKenzie short-game zone."},
    pubRates:{
      source:"https://www.muskerrygolfclub.com/green-fees.html",
      seasons:[
        {dateLabel:"2026/27 rates",periods:[
          {label:"Summer visitor green fees",windows:[],yearUnstated:true,weekday:63,weekend:78},
        ]},
        {dateLabel:"2026/27 rates",periods:[
          {label:"Winter visitor green fees",windows:[],yearUnstated:true,weekday:48,weekend:58},
        ]},
      ],
    },
  },
  414:{
    county:"tipperary",jurisdiction:"ireland",routing:"Roscrea Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-roscrea-v1.webp",width:876,height:584,
      alt:"Illustration of the mature parkland fairways and distant hills at Roscrea",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the full 18-hole layout, not the shorter winter combinations.",
    defaultTee:"white",par:71,
    tees:[["white","men",null,71.1,123,71],["green","men",null,69.7,121,71],
      ["red","men",null,65.9,113,71],["green","women",null,75.1,127,72],["red","women",null,71.5,124,72]],
    access:"Visitor tee times",
    visitorHeading:"Roscrea Golf Club · 18-hole parkland in north Tipperary.",
    visitorAccess:"Book a visitor tee time online and check the routing in play.",
    overview:"A mature parkland course at Derryvale, on the western side of the Slieve Bloom Mountains.",
    address:"Derryvale, Roscrea, Co. Tipperary, E53 ED65",
    bookingUrl:"https://visitors.brsgolf.com/roscrea#/course/1",
    facilities:["clubhouse","restaurant","bar","locker_rooms","putting_green"],
    facilityNotes:{},
    pubRates:{
      source:"https://tipperary.com/see-and-do-listing/roscrea-golf-club/",
      standard:{year:2026,weekday:35,weekend:40},
    },
  },
  105:{
    county:"galway",jurisdiction:"ireland",routing:"Championship Links",holes:18,
    artwork:{url:"/course-art/ireland-connemara-championship-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Connemara Championship Links above the Atlantic with rocky coastal ground and distant mountains",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A Championship Course A ratings and matching club scorecard distances.",
    defaultTee:"yellow",par:72,
    tees:[
      ["blue","men",6999,75.1,130,72],
      ["white","men",6728,73.6,131,72],
      ["yellow","men",6338,71.8,124,72],
      ["green","men",5514,67.3,115,72],
      ["red","women",5514,72.8,123,72],
      ["yellow","women",6338,77.4,132,72],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor access",
    visitorAccess:"Choose the 18-hole Championship Links when booking. The C9 is a separate nine-hole option.",
    visitorTerms:"The listed rack rate is the same on weekdays and weekends. Check the tee sheet for current rates. No separate twilight rate is published.",
    overview:"The championship links runs across rocky coastal ground beside the Atlantic at Ballyconneely, with exposed holes and mountain views.",
    address:"Connemara Golf Links, Ballyconneely, Co Galway, H71 N243, Ireland",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=V4S9Q5-52732-41600",
    facilities:["driving_range","putting_green","clubhouse","restaurant","bar","pro_shop","available_buggy_hire","electric_trolley","pull_trolley_hire","club_hire","caddies","forecaddies","golf_lessons"],
    facilityNotes:{caddies:"Optional; request in advance.",forecaddies:"By arrangement."},
    pubRates:{
      source:"https://www.connemaragolflinks.com/green-fees.html",
      seasons:[
        {dateLabel:"April to October · 2026 rates",
          periods:[{label:"Championship Links · 18 holes",windows:[["2026-04-01","2026-10-31"]],weekday:220,weekend:220}],
          golfIreland:{byEnquiry:true,eligibility:"Irish golf club membership and a Golf Ireland handicap are required. Enter your club number when booking."}},
        {dateLabel:"November to March · 2025/26 rates",
          periods:[{label:"Championship Links · 18 holes",windows:[["2026-01-01","2026-03-31"]],weekday:160,weekend:160}]},
      ],
    },
  },
  325:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Fortwilliam Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-fortwilliam-v1.webp",width:1536,height:1024,
      alt:"Illustration of the hilly Fortwilliam parkland beneath Cave Hill in North Belfast",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard lengths.",
    defaultTee:"white",par:70,
    tees:[
      ["white","men",6030,69.3,117,70],["green","men",5692,68.6,113,70],
      ["red","men",5537,67.3,109,70],["blue","men",null,58.6,85,55],
      ["green","women",5692,73.9,125,74],["red","women",5537,72.6,124,74],
      ["blue","women",null,60.2,89,71],
    ],
    access:"Seasonal visitor access",
    visitorHeading:"Fortwilliam Golf Club · 18-hole parkland beneath Cave Hill.",
    visitorAccess:"Visitor tee times are available from 1 April to 31 October. No visitor tee times from November to March.",
    visitorTerms:"No handicap is required for a visitor round. The club advertises summer twilight from 6 pm; check the tee sheet for the rate and round length. Standard 2027 rates have not been published.",
    overview:"A hilly, tree-lined parkland course with views across Belfast Lough from North Belfast.",
    address:"Fortwilliam Golf Club, 8A Downview Avenue, Belfast, BT15 4EZ, Northern Ireland",
    bookingUrl:"https://fortwilliam.hub.clubv1.com/visitors/booking",
    closures:[["2026-11-01","2027-03-31"]],
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Call the pro shop in advance, subject to ground conditions."},
    pubRates:{
      source:"https://fortwilliamgc.co.uk/green-fees-and-buggies",
      seasons:[
        {dateLabel:"1 April to 31 October · 2026 rates",periods:[],
          displayPeriods:[{label:"Visitor green fees",weekday:54,weekend:68}]},
        {dateLabel:"No visitor tee times from November to March",periods:[]},
      ],
    },
  },
  426:{
    county:"waterford",jurisdiction:"ireland",routing:"Gold Coast Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-gold-coast-v1.webp",width:1536,height:1024,
      alt:"Illustration of the coastal parkland at Gold Coast overlooking Dungarvan Bay",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",null,71.1,121,72],["white","men",null,70.2,120,72],
      ["yellow","men",null,69.2,117,72],["red","men",null,65.3,109,72],
      ["yellow","women",null,76.1,131,73],["red","women",null,71.9,121,73],
    ],
    access:"Visitor tee times",
    visitorHeading:"Gold Coast Golf Club · 18-hole coastal parkland.",
    visitorAccess:"Book a visitor tee time online and check in at the pro shop before your round.",
    visitorTerms:"Handicap certificates aren’t required for general play. Winter conditions can change the number of holes open.",
    overview:"A tree-lined parkland course at Ballinacourty, with views across Dungarvan Bay towards Helvick Head.",
    address:"Gold Coast Golf Club, Ballinacourty, Dungarvan, County Waterford, X35 P868, Ireland",
    bookingUrl:"https://www.brsgolf.com/goldcoast/visitor_home.php",
    facilities:["clubhouse","pro_shop","available_buggy_hire","accommodation"],
    facilityNotes:{available_buggy_hire:"Call the club to confirm availability."},
    pubRates:{
      source:"https://www.goldcoastgolfclub.com/green-fees/",
      seasons:[
        {dateLabel:"March to October · 2026 rates",coverageNote:"Weekday is Monday to Friday; public holidays use the weekend rate.",periods:[
          {label:"Visitor green fees",windows:[["2026-04-01","2026-10-31"]],weekday:37,weekend:48},
        ]},
        {dateLabel:"November to February · 2026 rates",coverageNote:"Check winter course conditions before travel. No 2027 tariff confirmed.",periods:[
          {label:"Visitor green fees",windows:[["2026-11-01","2026-12-31"]],weekday:32,weekend:43},
        ]},
      ],
    },
  },
  260:{
    county:"kerry",jurisdiction:"ireland",routing:"Kenmare Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-kenmare-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Kenmare Bay parkland and distant Caha Mountains",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard lengths.",
    defaultTee:"white",par:70,
    tees:[
      ["blue","men",6086,71.1,138,71],["white","men",5689,68.9,135,70],
      ["yellow","men",5453,67.9,133,70],["red","men",4975,65.9,122,70],
      ["yellow","women",5453,73.4,133,71],["red","women",4975,70.9,124,71],
    ],
    access:"Visitor tee times",
    visitorHeading:"Kenmare Golf Club · 18-hole parkland by Kenmare Bay.",
    visitorAccess:"Visitors can book a round online. Check the tee sheet for the date you want to play.",
    visitorTerms:"The listed rates cover 18 holes. The club lists a separate 9-hole rate. A 2027 tariff has not been published on the club’s visitor rate page.",
    overview:"A parkland course between Kenmare Bay and the Caha Mountains, a short walk from the town centre.",
    address:"Kenmare Golf Club, Killowen Road, Kenmare, County Kerry, V93 XW8E, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/kenmare",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire"],
    facilityNotes:{available_buggy_hire:"Check availability with the club.",club_hire:"Check availability with the club."},
    pubRates:{
      source:"https://kenmaregolfclub.com/visitors/green-fee-rates/",
      seasons:[
        {dateLabel:"1 May to 31 October · 2026 rates",periods:[
          {label:"Visitor green fees",windows:[["2026-05-01","2026-10-31"]],weekday:75,weekend:80},
        ]},
        {dateLabel:"1 January to 30 April and 1 November to 31 December · 2026 rates",periods:[
          {label:"Visitor green fees",windows:[["2026-01-01","2026-04-30"],["2026-11-01","2026-12-31"]],weekday:55,weekend:60},
        ]},
      ],
    },
  },
  420:{
    county:"tyrone",jurisdiction:"northern-ireland",routing:"Killymoon Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-killymoon-v1.webp",width:1536,height:1024,
      alt:"Illustration of the mature Killymoon parkland estate near Cookstown",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard lengths.",
    defaultTee:"white",par:70,
    tees:[
      ["white","men",6071,69.3,117,70],["yellow","men",5729,67.7,114,70],
      ["blue","men",null,58,81,70],["red","women",5427,71.7,126,71],
      ["blue","women",null,60.1,95,70],
    ],
    access:"Visitor tee times",
    visitorHeading:"Killymoon Golf Club · 18-hole parkland.",
    visitorAccess:"Visitors can book a tee time online. Visiting juniors must play with a member.",
    visitorTerms:"The club does not publish a numerical visitor handicap limit.",
    overview:"Mature parkland on the Killymoon estate near Cookstown. The club was established in 1889.",
    address:"Killymoon Golf Club, 200 Killymoon Road, Cookstown, County Tyrone, BT80 8TW, Northern Ireland",
    bookingUrl:"https://visitors.brsgolf.com/killymoon",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Ask the club about availability when booking."},
    pubRates:{
      source:"https://www.killymoongolfclub.com/greenfees",
      seasons:[
        {dateLabel:"Published visitor rates",coverageNote:"Friday is priced at the weekend rate.",periods:[
          {label:"Visitor green fees",windows:[],yearUnstated:true,weekday:40,weekend:45},
        ]},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
  340:{
    county:"down",jurisdiction:"northern-ireland",routing:"Dufferin Championship Course",holes:18,
    artwork:{url:"/course-art/ireland-clandeboye-dufferin-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling Dufferin heathland course with Belfast Lough in the distance",position:"center 48%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard lengths.",
    defaultTee:"white",par:71,
    tees:[
      ["blue","men",6750,72.7,132,71],["white","men",6558,71.7,128,71],
      ["green","men",6299,70.5,126,71],["red","men",5753,67.6,118,71],["yellow","men",5612,66.8,115,71],
      ["green","women",null,76.6,134,73],["red","women",null,73.6,127,73],["yellow","women",null,72.7,126,73],
    ],
    access:"Visitor tee times",
    visitorHeading:"Dufferin Championship Course · 18-hole heathland.",
    visitorAccess:"Choose Dufferin Championship Course, not Ava, in the club’s tee sheet.",
    visitorTerms:"The club does not publish a numerical visitor handicap limit. Public holidays use the weekend rate.",
    overview:"An elevated heathland course on the Clandeboye estate, with fairways bordered by gorse and bracken and views from the first tee across Belfast Lough.",
    address:"Clandeboye Golf Club, Tower Road, Conlig, County Down, BT23 7PN, Northern Ireland",
    bookingUrl:"https://www.cgc-ni.com/visitor_tee_booking",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Availability on Dufferin depends on ground conditions. Check when booking."},
    pubRates:{
      source:"https://www.cgc-ni.com/green_fees",
      seasons:[
        {dateLabel:"Published visitor rates",periods:[
          {label:"Visitor green fees",windows:[],yearUnstated:true,weekday:90,weekend:100},
        ],golfIreland:{rate:[45,50],eligibility:"Golf Ireland members receive 50% off the advertised visitor rate. Call the club to book."}},
        {dateLabel:"No separate season published",periods:[]},
      ],
    },
  },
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
          golfIreland:{rate:110,eligibility:"22 March to 31 October 2027. Irish-resident day visitor tariff. Each golfer needs a current Irish or Northern Irish driving licence and a current Golf Ireland/iGolf Index. Bring both for verification at the golf shop."},periods:[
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
  192:{
    county:"donegal",jurisdiction:"ireland",routing:"Sandy Hills Links",holes:18,
    artwork:{url:"/course-art/ireland-rosapenna-sandy-hills-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Sandy Hills Links fairway between steep dunes",position:"center 47%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"blue",par:72,
    tees:[
      ["black","men",null,73.2,127,72],
      ["blue","men",null,71.0,121,72],
      ["white","men",null,68.9,117,72],
      ["red","women",null,69.3,119,71],
    ],
    access:"Seasonal visitor access",
    visitorHeading:"Sandy Hills Links · 18-hole championship links.",
    visitorAccess:"Reopens for visitors on 19 March 2027. The main season begins on 22 March; Sandy Hills is booked separately from Old Tom Morris and St Patrick’s.",
    visitorTerms:"The 19–21 March winter tariff uses mats and winter tees. Temporary greens may be in play during heavy frost. The club does not publish a numerical visitor handicap limit.",
    overview:"Designed by Pat Ruddy, Sandy Hills threads between tall dunes. The 10th turns towards the water, a break from the enclosed dune corridors.",
    address:"Rosapenna Hotel & Golf Resort, Sheephaven Bay, Downings, Letterkenny, Co Donegal, F92 PN73, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/rosapenna#/course/3",
    closures:[["2026-12-01","2027-03-18"]],
    facilities:["driving_range","clubhouse","restaurant","bar","pro_shop","available_buggy_hire","pull_trolley_hire",
      "electric_trolley","club_hire","caddies","accommodation"],
    facilityNotes:{driving_range:"Resort practice grounds with covered bays and grass tees.",
      restaurant:"Resort hotel dining; check availability during the winter break.",bar:"Resort hotel bar; seasonal opening.",
      available_buggy_hire:"Two-seat drive buggies with GPS.",pull_trolley_hire:"Three-wheel push trolleys.",
      electric_trolley:"GPS electric trolleys.",club_hire:"Reserve in advance.",caddies:"Request in advance; not guaranteed.",
      accommodation:"Hotel availability follows the resort’s own opening dates."},
    pubRates:{
      source:"https://rosapenna.ie/golf-rates/",
      seasons:[
        {dateLabel:"22 March to 31 October 2027",golfIreland:{rate:110,eligibility:"22 March to 31 October 2027. Irish-resident day visitor tariff. Each golfer needs a current Irish or Northern Irish driving licence and a current Golf Ireland/iGolf Index. Bring both for verification at the golf shop."},periods:[
          {label:"Weekday and weekend",windows:[["2027-03-22","2027-10-31"]],weekday:270,weekend:270},
        ]},
        {dateLabel:"Published winter 2026/27 only",coverageNote:"Closed for winter until 18 March 2027. The March winter tariff applies only from 19 to 21 March.",periods:[
          {label:"November 2026 until the seasonal closure; 19–21 March 2027",windows:[["2026-11-01","2026-11-29"],["2027-03-19","2027-03-21"]],weekday:60,weekend:60},
        ]},
      ],
    },
  },
  191:{
    county:"donegal",jurisdiction:"ireland",routing:"St Patrick’s Links",holes:18,
    artwork:{url:"/course-art/ireland-rosapenna-st-patricks-v1.webp",width:1536,height:1024,
      alt:"Illustration of St Patrick’s Links with dunes and sandy blowouts beside Sheephaven Bay",position:"center 46%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"slate",par:71,
    tees:[
      ["sandstone","men",null,73.2,128,71],
      ["slate","men",null,71.0,125,71],
      ["granite","men",null,68.7,121,71],
      ["claret","men",null,64.6,104,71],
      ["granite","women",null,74.3,129,72],
      ["claret","women",null,70.1,119,72],
    ],
    access:"Seasonal · walking only",
    visitorHeading:"St Patrick’s Links · 18 holes, walking only.",
    visitorAccess:"No buggies, including with a medical certificate. Go directly to the course in Carrigart, 5 km from the resort hotel. A vehicle is needed; there is no shuttle.",
    visitorTerms:"The 2027 visitor season is 9 April to 17 October. The club does not publish a numerical visitor handicap limit. Use the St Patrick’s Links course shop, not the golf pavilion at the hotel.",
    overview:"Tom Doak’s routing winds through tall dunes above Sheephaven Bay, with sandy blowouts breaking up the broad fairways.",
    address:"St Patrick’s Links, Sheephaven Bay, Carrigart, Co Donegal, Ireland",
    directionsPlaceId:"ChIJee-7ErX0X0gR-emQN2Yut9Q",
    bookingUrl:"https://visitors.brsgolf.com/stpatrickslinks#/course/1",
    closures:[["2026-10-18","2027-04-08"]],
    facilities:["pro_shop","club_hire","caddies"],
    facilityNotes:{pro_shop:"A separate shop at St Patrick’s Links.",club_hire:"Reserve through the resort in advance; confirm collection when you book.",caddies:"Request in advance; not guaranteed."},
    pubRates:{
      source:"https://rosapenna.ie/golf-rates/",
      seasons:[
        {dateLabel:"9 April to 17 October 2027",
          golfIreland:{rate:180,eligibility:"9 April to 17 October 2027. Irish-resident day visitor tariff. Each golfer needs a current Irish or Northern Irish driving licence and a current Golf Ireland/iGolf Index. Bring both for verification at the golf shop."},periods:[
          {label:"Weekday and weekend",windows:[["2027-04-09","2027-10-17"]],weekday:380,weekend:380},
        ]},
        {dateLabel:"No winter play",coverageNote:"Closed for winter through 8 April 2027; no winter tariff.",periods:[]},
      ],
    },
  },
  120:{
    county:"derry", jurisdiction:"northern-ireland", routing:"Riverside Course", holes:18,
    artwork:{url:"/course-art/ireland-portstewart-riverside-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Riverside Course alongside the River Bann at Portstewart",position:"center 44%"},
    ratingsSource:"https://www.portstewartgc.co.uk/the-riverside/",ratingsSourceLabel:"Club course ratings.",
    defaultTee:"white",par:69,
    tees:[
      ["blue","men",5751,68.3,112,69],
      ["white","men",5481,67.4,108,69],
      ["white","women",5481,72.4,124,70],
      ["red","women",4987,69.7,118,70],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"The Riverside Course · 18-hole links.",
    visitorAccess:"Visitor tee times start after 12:30pm on Saturday and 10am on Sunday. Weekday member blocks vary; check the tee sheet.",
    visitorTerms:"Member times run until 11am on Monday, Wednesday and Friday, and from 10:30am to 3pm on Thursday. Select Riverside, not the Strand or Old Course. The club does not publish a numerical visitor handicap limit. Clubhouse visitors must sign in.",
    overview:"The Riverside is a separate links course alongside the River Bann. It shares the Strand Road clubhouse with the Strand Course but has its own tee sheet and visitor rates.",
    address:"117 Strand Road, Portstewart, BT55 7PG, Northern Ireland",
    bookingUrl:"https://visitors.brsgolf.com/portstewart#/course/3",
    facilities:["driving_range","putting_green","chipping_green","clubhouse","restaurant","bar","pro_shop",
      "locker_rooms","bag_storage","buggy_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies",
      "golf_lessons","indoor_swing_room"],
    facilityNotes:{driving_range:"Outdoor practice and driving area.",locker_rooms:"Showers and towels.",
      bar:"Strand Road clubhouse.",restaurant:"Clubhouse dining; check opening hours.",
      buggy_hire:"Reserve with a medical certificate or doctor’s letter; no personal buggies.",
      caddies:"Optional; reserve when booking.",forecaddies:"Optional; reserve when booking.",
      golf_lessons:"PGA lessons, including indoors.",indoor_swing_room:"Available to hire."},
    pubRates:{
      source:"https://www.portstewartgc.co.uk/booking-and-rates/",
      standard:{year:2027,weekday:55,weekend:60},
    },
  },
  135:{
    county:"down",jurisdiction:"northern-ireland",routing:"Ardglass Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-ardglass-v1.webp",width:1536,height:1024,
      alt:"Illustration of Ardglass Golf Club’s cliffside links above the rocky County Down coast",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",par:71,
    tees:[
      ["white","men",null,70.6,118,71],
      ["green","men",null,68.6,114,71],
      ["red","men",null,66.2,106,71],
      ["green","women",null,73.9,123,72],
      ["red","women",null,71.1,118,71],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Ardglass Golf Club · 18-hole coastal links.",
    visitorAccess:"Visitor tee times start after 2pm on Saturday and 11:30am on Sunday. On weekdays, check the tee sheet for times outside reserved member slots.",
    visitorTerms:"Soft-spiked or spikeless golf shoes are required.",
    overview:"Ardglass begins beside its historic clubhouse at Castle Place and follows the rocky County Down coastline. Several opening holes play directly above the sea.",
    address:"Ardglass Golf Club, Castle Place, Ardglass, County Down, BT30 7TP, Northern Ireland",
    bookingUrl:"https://visitors.brsgolf.com/ardglass",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","pull_trolley_hire","electric_trolley",
      "club_hire","caddies","forecaddies","golf_lessons"],
    facilityNotes:{clubhouse:"Historic clubhouse at Castle Place.",restaurant:"Restaurant 1405.",bar:"Club bar and lounge.",
      available_buggy_hire:"Two-seat carts. Request at least seven days before play; subject to availability.",
      club_hire:"Ask the pro shop about availability.",caddies:"Request at least seven days before play; subject to availability.",
      forecaddies:"Optional; arrange in advance through the pro shop.",golf_lessons:"PGA professional tuition by arrangement."},
    pubRates:{
      source:"https://ardglassgolfclub.com/green-fees/",
      seasons:[
        {dateLabel:"April to October · 2027 tariff",coverageNote:"Same bands on weekdays and weekends.",golfIreland:{byEnquiry:true,eligibility:"Ask the pro shop about eligible times. Bring a current Golf Ireland membership card; photo ID may also be requested."},periods:[
          {label:"May to October",windows:[["2027-05-01","2027-10-31"]],weekday:[265,275],weekend:[265,275]},
          {label:"April",windows:[["2027-04-01","2027-04-30"]],weekday:135,weekend:135},
        ]},
        {dateLabel:"February to March and November · ask the pro shop",
          coverageNote:"The club does not publish an off-season price band or state December or January access in its tariff.",periods:[]},
      ],
    },
  },
  95:{
    county:"kerry",jurisdiction:"ireland",routing:"Ballybunion Old Course",holes:18,
    artwork:{url:"/course-art/ireland-ballybunion-old-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Old Course at Ballybunion with links dunes looking across the Shannon Estuary",position:"center 45%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings; current club distances where published by tee.",
    defaultTee:"white",par:71,
    tees:[
      ["blue","men",6739,74.3,142,71],
      ["white","men",6385,72.5,134,71],
      ["green","men",6051,71.0,129,71],
      ["red","men",null,68.0,116,71],
      ["red","women",null,73.5,131,73],
      ["green","women",6051,76.6,144,73],
    ],
    access:"Weekday mornings only",
    visitorHeading:"Ballybunion Old Course · 18-hole championship links.",
    visitorAccess:"Visitors play Monday to Friday mornings, excluding bank holiday Mondays. Weekends are members only. Select Old Course, not Watson Cashen, when checking tee times.",
    visitorTerms:"Bring a handicap certificate to the first tee: maximum 24 for men and 36 for women. Visiting juniors must be aged 14–18, have a playing handicap of 16 or lower and play with an adult golfer. Each group needs at least one club caddie or forecaddie. No buggies on the Old Course. Advance payment is required.",
    overview:"Ballybunion’s Old Course threads through dunes above the Atlantic on the north Kerry coast. The seventh plays towards a cliff-edge green. The Old Course and Watson Cashen are separate routings.",
    address:"Ballybunion Golf Club, Sandhill Road, Ballybunion, Co Kerry, V31 RX37, Ireland",
    bookingUrl:"https://ballybuniongolfclub.blue2.co.uk/",
    bookingLabel:"Check tee times",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop",
      "locker_rooms","halfway_house","electric_trolley","club_hire","caddies","forecaddies"],
    facilityNotes:{driving_range:"Visitors may use the practice facilities before their tee time.",
      putting_green:"Two greens beside the clubhouse.",chipping_area:"Chipping green with practice bunkers.",
      restaurant:"Restaurant and lounge overlook the first tee.",bar:"Spikes Bar beside the practice putting green.",
      locker_rooms:"Clubhouse changing facilities.",halfway_house:"Front-nine tuck shop; refreshments at the 6th and 9th tees.",
      electric_trolley:"Reserve through the club office.",club_hire:"Reserve through the club office.",
      caddies:"Every group needs a club caddie or forecaddie. Request in advance.",forecaddies:"Request through the club office."},
    pubRates:{
      source:"https://www.ballybuniongolfclub.com/visitors/",
      seasons:[
        {dateLabel:"Published 2027 weekday morning rates",
          coverageNote:"Both published periods are in the same band. Weekends and bank holiday Mondays are not visitor tee times.",periods:[
          {label:"12 to 30 April 2027",windows:[["2027-04-12","2027-04-30"]],weekday:400},
          {label:"1 May to 29 September 2027",windows:[["2027-05-01","2027-09-29"]],weekday:500},
        ]},
        {dateLabel:"No published off-season visitor tariff",periods:[]},
      ],
    },
  },
  86:{
    county:"dublin",jurisdiction:"ireland",routing:"Championship · Red and Blue nines",holes:18,
    artwork:{url:"/course-art/ireland-portmarnock-v1.webp",width:1536,height:1024,
      alt:"Illustration of the coastal links at Portmarnock Golf Club, with dunes and a view towards the Irish Sea",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings; club scorecard distances.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",7466,77.1,143,72],
      ["white","men",6926,74.7,137,72],
      ["green","men",6701,73.6,135,72],
      ["yellow","men",5851,69.5,125,72],
      ["green","women",6701,79.9,147,73],
      ["yellow","women",5851,74.9,136,72],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Portmarnock Golf Club · Red and Blue championship nines.",
    visitorAccess:"Visitor tee times are on Monday, Tuesday, Thursday and Sunday. Wednesdays, Fridays, Saturdays and bank holidays are members only. This is a walking course; no buggies for visitors.",
    visitorTerms:"The club lists Mondays 10am–2pm, Tuesdays 8:30am–2pm, Thursdays 8:30am–noon and 1:30–4pm, and Sundays 1–4pm in April or noon–3pm May to September. Check the tee sheet and follow the club’s golf and clubhouse dress code.",
    overview:"The championship course combines the Red and Blue nines on the exposed links between Baldoyle Bay and the Irish Sea. This is Portmarnock Golf Club, not the separate Jameson Golf Links.",
    address:"Portmarnock Golf Club, Golf Links Road, Portmarnock, Dublin, D13 KD96, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/portmarnock",
    closures:[["2027-10-01","2028-03-31"]],
    facilities:["driving_range","putting_green","chipping_area","clubhouse","restaurant","halfway_house","pro_shop",
      "locker_rooms","club_hire","pull_trolley_hire","electric_trolley","caddies","forecaddies"],
    facilityNotes:{driving_range:"Warm-up range.",restaurant:"The Presidents Room offers meals before or after a round.",
      halfway_house:"Refreshments after nine holes.",locker_rooms:"Separate changing facilities.",
      club_hire:"Reserve hire clubs through the pro shop.",pull_trolley_hire:"Available through the pro shop.",
      electric_trolley:"Reserve through the pro shop.",caddies:"Request in advance.",
      forecaddies:"The club’s linked visitor guide lists a forecaddie for groups of three or more; confirm when booking."},
    pubRates:{
      source:"https://www.portmarnockgolfclub.ie/visitors",
      seasons:[
        {dateLabel:"1 April to 30 September 2027",
          coverageNote:"Championship round includes lunch. Weekday band applies to eligible days only; the weekend band is for Sunday visitor slots.",periods:[
          {label:"Monday, Tuesday, Thursday and Sunday",windows:[["2027-04-01","2027-09-30"]],weekday:530,weekend:530},
        ]},
        {dateLabel:"Closed to visitors 1 October 2027 to 31 March 2028",
          coverageNote:"No off-season visitor tariff is published for this closure.",periods:[]},
      ],
    },
  },

  195:{
    county:"sligo",jurisdiction:"ireland",routing:"Colt Championship Links",holes:18,
    artwork:{url:"/course-art/ireland-county-sligo-colt-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Colt Championship Links at Rosses Point with Benbulben and the offshore lighthouse",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",par:71,
    tees:[
      ["black","men",7157,75.9,135,71],
      ["white","men",6574,72.6,129,71],
      ["gold","men",6375,71.5,128,71],
      ["green","men",null,69.8,123,71],
      ["gold","women",6375,78.5,142,75],
      ["green","women",null,75.6,137,74],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Colt Championship Links · 18-hole links at Rosses Point.",
    visitorAccess:"The 2027 tariff covers 15 March to 15 November. Saturday and Sunday visitor tee times are from 1pm; check the tee sheet for weekday times.",
    visitorTerms:"Select The Championship Links, not Bomore Nine Hole.",
    overview:"Harry Colt’s championship links at Rosses Point plays across coastal dunes with views towards Benbulben, Knocknarea and Sligo Bay.",
    address:"County Sligo Golf Club, Rosses Point, Sligo, F91 Y974, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/countysligo#/course/1",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop",
      "club_hire","electric_trolley","available_buggy_hire","caddies"],
    facilityNotes:{driving_range:"Outdoor range and six enclosed floodlit TrackMan bays.",
      putting_green:"Two putting greens.",chipping_area:"Separate short-game practice areas.",
      practice_bunker:"Short-game practice bunkers.",caddies:"Request at least five days in advance; subject to availability."},
    pubRates:{
      source:"https://countysligogolfclub.ie/visitors/green-fees/",
      seasons:[
        {dateLabel:"15 March to 15 November 2027",golfIreland:{byEnquiry:true,eligibility:"The club offers Golf Ireland member rates by enquiry and does not publish a price band."},periods:[
          {label:"Weekday and weekend",windows:[["2027-03-15","2027-11-15"]],weekday:[370,395],weekend:[395,400]},
        ]},
        {dateLabel:"No published off-season fee for the Colt Links",periods:[]},
      ],
    },
  },
  206:{
    county:"donegal",jurisdiction:"ireland",routing:"Donegal Golf Club · Murvagh",holes:18,
    artwork:{url:"/course-art/ireland-donegal-murvagh-v1.webp",width:1536,height:1024,
      alt:"Illustration of the links at Murvagh with rounded dunes and a wide fairway",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings; club scorecard distances.",
    defaultTee:"white",par:73,
    tees:[
      ["blue","men",7456,76.0,128,73],
      ["white","men",6924,74.1,128,73],
      ["orange","men",6767,73.2,125,73],
      ["green","men",6498,71.7,123,73],
      ["red","men",5792,68.4,116,72],
      ["green","women",6498,78.7,135,74],
      ["red","women",5792,74.0,124,73],
    ],
    access:"Visitor tee times",
    visitorHeading:"Donegal Golf Club · 18-hole championship links at Murvagh.",
    visitorAccess:"Book the 1st Tee for the full 18-hole round and check in at the golf shop. The club lists winter mats from 1 November 2026 to 31 March 2027.",
    visitorTerms:"The club requires recognised golf attire. Caddies are separately arranged and only offered May to September; request at least 48 hours before play. The club does not publish a numerical visitor handicap limit.",
    overview:"The links runs in outer and inner loops across the Murvagh Peninsula, with dunes, Donegal Bay and views to the Bluestack Mountains.",
    address:"Donegal Golf Club, Murvagh, Laghey, Co Donegal, F94 H725, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/donegal#/course/1",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","three_hole_practice_loop",
      "clubhouse","restaurant","bar","pro_shop","locker_rooms","available_buggy_hire","trolley_hire","club_hire","caddies","golf_lessons"],
    facilityNotes:{driving_range:"Daylight operation with a ball dispenser.",putting_green:"Dedicated nine-hole practice putting area.",
      chipping_area:"Chipping and pitching practice.",three_hole_practice_loop:"Short par-3 warm-up holes beside the practice area.",
      restaurant:"Murvagh Links View Restaurant.",bar:"First-floor clubhouse bar.",locker_rooms:"Separate visitor changing rooms with showers and day lockers.",
      available_buggy_hire:"Reserve through the golf shop; buggy hire is for ages 21 and over.",trolley_hire:"Arrange with the golf shop.",
      club_hire:"Arrange with the golf shop.",caddies:"May to September only; request at least 48 hours before play.",
      golf_lessons:"PGA professional tuition by arrangement."},
    pubRates:{
      source:"https://donegalgolfclub.ie/green-fees/",
      seasons:[
        {dateLabel:"April to October · club tariff, year not stated",
          golfIreland:{rate:[90,100],eligibility:"April to October, weekdays and weekends. Bring proof of Golf Ireland club membership."},periods:[
          {label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:280,weekend:280},
        ]},
        {dateLabel:"November to March · club tariff, year not stated",
          coverageNote:"The club does not list a standing Golf Ireland winter rate.",periods:[
          {label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:100,weekend:100},
        ]},
      ],
    },
  },

  87:{
    county:"dublin",jurisdiction:"ireland",routing:"The Island Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-the-island-v1.webp",width:1536,height:1024,
      alt:"Illustration of the high dunes and estuary beside The Island Golf Club at Donabate",position:"center 43%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=30251",ratingsSourceLabel:"R&A tee ratings and USGA-rated tee distances.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",7257,74.7,132,72],
      ["white","men",7058,74.0,129,72],
      ["green","men",6689,72.1,127,72],
      ["red","men",5953,68.6,120,71],
      ["yellow","men",5301,65.4,112,68],
      ["red","women",5953,75.7,129,75],
      ["yellow","women",5301,71.3,119,73],
    ],
    access:"Visitor tee times",
    visitorHeading:"The Island Golf Club · 18-hole championship links at Donabate.",
    visitorAccess:"The club publishes the same 2027 visitor tariff Monday to Sunday from 1 April to 31 October. Check the tee sheet for actual availability.",
    visitorTerms:"Payment in full and email confirmation are required. Refunds are available up to 90 days before play. The approach has a 3.19 m clearance and is unsuitable for coaches.",
    overview:"A classic links laid among tall dunes beside the Malahide and Donabate estuary. On the back nine, the Broadmeadow par 3 and the narrow Old Clubhouse hole play beside the water.",
    address:"The Island Golf Club, Corballis, Donabate, Co Dublin, K36 V993, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/theisland",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop",
      "locker_rooms","buggy_hire","club_hire","electric_trolley","pull_trolley_hire","caddies","forecaddies","golf_lessons"],
    facilityNotes:{driving_range:"Separate long- and short-game practice areas. Complimentary warm-up balls.",
      putting_green:"Putting green.",chipping_area:"Chipping green and short-game practice.",
      locker_rooms:"Showers and complimentary towels.",
      buggy_hire:"Reserve in advance. A medical certificate is required for visitors and members.",
      club_hire:"Ping and Mizuno sets; book in advance.",
      electric_trolley:"Book in advance.",pull_trolley_hire:"Book in advance.",
      caddies:"Single- and double-bag caddies by advance request.",
      forecaddies:"Minimum of three golfers; request in advance.",golf_lessons:"PGA tuition and custom fitting through the pro shop."},
    pubRates:{
      source:"https://www.theislandgolfclub.com/visitors.html",
      seasons:[
        {dateLabel:"1 April to 31 October 2027",periods:[
          {label:"Weekday and weekend",windows:[["2027-04-01","2027-10-31"]],weekday:375,weekend:375},
        ]},
        {dateLabel:"No off-season visitor tariff published",periods:[]},
      ],
    },
  },

  121:{
    county:"derry",jurisdiction:"northern-ireland",routing:"Portstewart Old Course",holes:18,
    artwork:{url:"/course-art/ireland-portstewart-old-v1.webp",width:1536,height:1024,
      alt:"Illustration of the historic Old Course at Portstewart with fairways beside its rocky shore",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Current R&A course ratings and confirmed club scorecard distance.",
    defaultTee:"white",par:65,
    tees:[
      ["white","men",null,62.1,94,65],
      ["red","men",null,60.8,89,65],
      ["red","women",4395,63.7,99,66],
      ["white","women",null,65.8,104,66],
    ],
    access:"Visitor times from 9am",
    visitorHeading:"Portstewart Golf Club · historic Old Course on Portmore Road.",
    visitorAccess:"Tee times from sunrise to 9am are reserved for members every day. Select Old Course, not Strand or Riverside; the Old Course has a separate entrance in Portstewart town.",
    visitorTerms:"The club’s published standard fee is for adults; the tee sheet lists a separate junior rate, with proof of age required at check-in.",
    overview:"The opening eight holes follow the rocky shoreline east of Portstewart; the final ten turn inland.",
    address:"Portstewart Golf Club, Old Course, Portmore Road, Portstewart, BT55 7BE, Northern Ireland",
    bookingUrl:"https://visitors.brsgolf.com/portstewart#/course/5",
    facilities:["restaurant"],
    facilityNotes:{restaurant:"Amici is beside the Old Course. Clubhouse food and drinks are separately available on Strand Road, not at the Old Course entrance."},
    pubRates:{
      source:"https://www.portstewartgc.co.uk/booking-and-rates/",
      standard:{year:2027,weekday:20,weekend:25},
    },
  },

  132:{
    county:"louth",jurisdiction:"ireland",routing:"Championship Links",holes:18,
    artwork:{url:"/course-art/ireland-baltray-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling fairways, marram dunes and Boyne estuary at Baltray",position:"center 43%"},
    ratingsSource:"https://countylouthgolfclub.com/the-course/",ratingsSourceLabel:"Club WHS tee ratings and scorecard distances.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",7031,74.4,131,72],
      ["white","men",6716,72.9,128,72],
      ["green","men",6338,71.3,125,72],
      ["gold","men",5479,67.3,115,72],
      ["red","women",5873,73.9,125,75],
      ["gold","women",5479,71.7,120,75],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"A forecaddie is added to each booking. Request a single caddie instead if preferred.",
    overview:"Dune links beside the Boyne estuary, and a past Irish Open venue.",
    address:"County Louth Golf Club, Baltray, Drogheda, Co Louth, A92 HK03, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/baltray",
    facilities:["putting_green","clubhouse","restaurant","bar","pro_shop","club_hire","electric_trolley","pull_trolley_hire",
      "caddies","forecaddies","golf_lessons"],
    facilityNotes:{electric_trolley:"GPS electric trolley; book ahead.",golf_lessons:"PGA coaching and custom fitting."},
    pubRates:{
      source:"https://countylouthgolfclub.com/visitors/",
      seasons:[
        {dateLabel:"Published visitor tariff · year and season dates not stated",
          golfIreland:{byEnquiry:true,eligibility:"Golf Ireland members: April to October, subject to availability."},
          periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:365,weekend:365}],
        },
        {dateLabel:"No standing off-season tariff confirmed",periods:[]},
      ],
    },
  },

  205:{
    county:"sligo",jurisdiction:"ireland",routing:"Strandhill Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-strandhill-v1.webp",width:1536,height:1024,
      alt:"Illustration of Strandhill Golf Club with Knocknarea and its summit cairn beyond the links",position:"center 36%"},
    ratingsSource:"https://strandhillgolfclub.com/course-information/",ratingsSourceLabel:"Club handicap table and official scorecard distances.",
    defaultTee:"white",par:70,
    tees:[
      ["white","men",6187,70.7,125,70],
      ["green","men",5786,68.7,119,70],
      ["red","women",5388,71.7,126,72],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"The published weekend schedule starts at noon. Check the tee sheet for your date.",
    overview:"Atlantic links below Knocknarea and its summit cairn.",
    address:"Strandhill Golf Club, Golf Course Road, Strandhill, Co Sligo, F91 FKN7, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/strandhill",
    facilities:["warm_up_area","clubhouse","restaurant","pro_shop","available_buggy_hire","electric_trolley","pull_trolley_hire","club_hire","caddies","golf_lessons"],
    facilityNotes:{restaurant:"Montees Restaurant.",available_buggy_hire:"Valid driving licence; two per buggy.",caddies:"Optional; arrange in advance."},
    pubRates:{
      source:"https://strandhillgolfclub.com/visitors/",
      seasons:[
        {dateLabel:"15 March to 31 October · 2026 rates",
          coverageNote:"Weekday and weekend €€€. 2027 not confirmed.",
          golfIreland:{byEnquiry:true,eligibility:"For permanent residents of the island of Ireland with valid Golf Ireland membership through an affiliated club."},
          periods:[]},
        {dateLabel:"1 November 2026 to 14 March 2027",
          coverageNote:"Winter holes in play may vary.",
          periods:[{label:"Weekday and weekend",windows:[["2026-11-01","2027-03-14"]],weekday:100,weekend:100}]},
      ],
    },
  },

  198:{
    county:"sligo",jurisdiction:"ireland",routing:"The Dunes Championship Links",holes:18,
    artwork:{url:"/course-art/ireland-enniscrone-dunes-v1.webp",width:1536,height:1024,
      alt:"Illustration of Enniscrone’s Dunes Championship Links on Killala Bay, with high coastal dunes",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings; current official lengths for these tees not confirmed.",
    defaultTee:"white",par:73,
    tees:[
      ["black","men",null,74.8,140,73],
      ["blue","men",null,73.5,134,73],
      ["white","men",null,72.3,128,73],
      ["green","men",null,70.5,118,73],
      ["red","men",null,69.3,110,73],
      ["green","women",null,76.2,134,73],
      ["red","women",null,74.3,126,73],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose the Dunes when booking, not the separate nine-hole Scurmore.",
    overview:"High dunes and wind-cut valleys above Killala Bay.",
    address:"Enniscrone Golf Club, Bartragh, Enniscrone, Co Sligo, F26 PY54, Ireland",
    bookingUrl:"https://brsgolf.com/enniscrone/visitor_month.php?course_id=1",
    facilities:["driving_range","putting_green","chipping_area","clubhouse","restaurant","bar","pro_shop","available_buggy_hire","electric_trolley","club_hire","caddies","forecaddies"],
    facilityNotes:{driving_range:"Floodlit six-bay range near the clubhouse.",restaurant:"Bartragh Restaurant.",
      caddies:"Optional; request in advance."},
    pubRates:{
      source:"https://brsgolf.com/enniscrone/visitor_home.php",
      seasons:[
        {dateLabel:"April to October 2027",
          coverageNote:"March changeover pricing varies. Check the tee sheet from 17 March.",
          golfIreland:{byEnquiry:true,eligibility:"Irish residents with a valid Golf Ireland handicap and Irish driving licence. Limited availability."},
          periods:[{label:"Weekday and weekend",windows:[["2027-04-01","2027-10-31"]],weekday:290,weekend:290}]},
        {dateLabel:"1 November 2026 to 16 March 2027",
          coverageNote:"Winter mats are used. Holes in play may vary.",
          periods:[{label:"Weekday and weekend",windows:[["2026-11-01","2027-03-16"]],weekday:185,weekend:185}]},
      ],
    },
  },

  193:{
    county:"donegal",jurisdiction:"ireland",routing:"The Old Links",holes:18,
    artwork:{url:"/course-art/ireland-ballyliffin-old-links-v1.webp",width:1536,height:1024,
      alt:"Illustration of the rolling traditional Old Links fairways at Ballyliffin on the Inishowen coast",position:"center 43%"},
    ratingsSource:"https://ballyliffingolfclub.com/golf/handicap/",ratingsSourceLabel:"Club WHS tee ratings and latest named scorecard distances.",
    defaultTee:"white",par:71,
    tees:[
      ["blue","men",6937,73.7,130,71],
      ["white","men",6445,71.2,124,71],
      ["yellow","men",6223,70.1,122,71],
      ["red","men",5455,66.2,110,71],
      ["yellow","women",6223,76.4,133,73],
      ["red","women",5455,72.2,124,71],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book and pay in advance. Choose The Old Links, not Glashedy Links or Pollan.",
    overview:"Traditional links over rolling dunes on the Inishowen coast.",
    address:"Ballyliffin Golf Club, Ballyliffin, Co Donegal, F93 C573, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/ballyliffin#/course/1",
    facilities:["driving_range","putting_green","chipping_area","clubhouse","restaurant","bar","pro_shop","club_hire",
      "electric_trolley","pull_trolley_hire","available_buggy_hire","caddies","forecaddies","golf_lessons","ev_charging","on_course_toilets"],
    facilityNotes:{driving_range:"Range tokens from the pro shop.",restaurant:"Glashedy View Restaurant.",on_course_toilets:"After the 12th hole."},
    pubRates:{
      source:"https://ballyliffingolfclub.com/plan-your-visit/green-fees/",
      seasons:[
        {dateLabel:"2027 rates",
          displayStandard:{year:2027,rate:320,seasonal:true},
          golfIreland:{byEnquiry:true,eligibility:"Permanent residents of the island of Ireland with valid Golf Ireland membership through an affiliated club."},
          periods:[],
        },
        {dateLabel:"December 2026",displayStandard:{year:2026,rate:70,seasonal:true,label:"December 2026",expires:"2026-12-31"},periods:[]},
      ],
    },
  },

  194:{
    county:"donegal",jurisdiction:"ireland",routing:"Glashedy Links",holes:18,
    artwork:{url:"/course-art/ireland-ballyliffin-glashedy-v1.webp",width:1536,height:1024,
      alt:"Illustration of the exposed Glashedy Links with tall dunes on the Inishowen coast",position:"center 43%"},
    ratingsSource:"https://ballyliffingolfclub.com/golf/handicap/",ratingsSourceLabel:"Club WHS tee ratings and latest named scorecard distances.",
    defaultTee:"white",par:72,
    tees:[
      ["black","men",7542,77.4,136,72],
      ["black/gold","men",null,75.4,131,72],
      ["gold","men",6847,73.6,127,72],
      ["hybrid_gold","men",null,72.6,126,72],
      ["white","men",6356,71.3,123,72],
      ["red","men",5608,67.4,110,72],
      ["white","women",6356,78.1,134,74],
      ["red","women",5608,74.0,126,72],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book and pay in advance. Choose Glashedy Links, not the Old Links or Pollan.",
    overview:"High dunes and exposed fairways on the Inishowen coast.",
    address:"Ballyliffin Golf Club, Ballyliffin, Co Donegal, F93 C573, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/ballyliffin#/course/3",
    facilities:["driving_range","putting_green","chipping_area","clubhouse","restaurant","bar","pro_shop","club_hire",
      "electric_trolley","pull_trolley_hire","available_buggy_hire","caddies","forecaddies","golf_lessons","ev_charging"],
    facilityNotes:{driving_range:"Range tokens from the pro shop.",restaurant:"Glashedy View Restaurant."},
    pubRates:{
      source:"https://ballyliffingolfclub.com/plan-your-visit/green-fees/",
      seasons:[
        {dateLabel:"2027 rates",
          displayStandard:{year:2027,rate:350,seasonal:true},
          golfIreland:{byEnquiry:true,eligibility:"Permanent residents of the island of Ireland with valid Golf Ireland membership through an affiliated club."},
          periods:[],
        },
        {dateLabel:"December 2026",displayStandard:{year:2026,rate:80,seasonal:true,label:"December 2026",expires:"2026-12-31"},periods:[]},
      ],
    },
  },
  292:{
    county:"dublin",jurisdiction:"ireland",routing:"Jameson Golf Links",holes:18,
    artwork:{url:"/course-art/ireland-jameson-v1.webp",width:1536,height:1024,
      alt:"Illustration of Jameson Golf Links beside the Velvet Strand, with seaside dunes and revetted bunkers",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard distances.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",7223,75.8,133,72],
      ["white","men",6747,73.5,130,72],
      ["green","men",6299,71.1,125,72],
      ["gold","men",null,67.3,118,72],
      ["green","women",6299,77.1,137,72],
      ["gold","women",null,72.7,126,72],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book Jameson Golf Links, not the nearby Portmarnock Golf Club. The tee sheet can offer both 18-hole and shortened rounds; check the route before booking.",
    overview:"Seaside links along the Velvet Strand, with coastal dunes and revetted bunkers on the resort grounds.",
    address:"Jameson Golf Links, Strand Road, Portmarnock, Dublin, D13 V2X7, Ireland",
    bookingUrl:"https://www.portmarnock.com/book-a-tee-time-portmarnock/",
    facilities:["warm_up_area","pro_shop","restaurant","bar","halfway_house","available_buggy_hire","club_hire","caddies","forecaddies"],
    facilityNotes:{bar:"The Snug Bar is beside the golf shop; the resort also has a separate bar.",halfway_house:"JJ’s Halfway House.",
      available_buggy_hire:"Winter restrictions apply; check availability and any medical exception with the club.",
      club_hire:"Check availability when booking.",caddies:"Request in advance, subject to availability.",
      forecaddies:"Request in advance, subject to availability."},
    pubRates:{
      source:"https://www.portmarnock.com/golf/rates/",
      seasons:[
        {dateLabel:"1 April to 31 October · 2026 rates",
          periods:[{label:"18 holes",windows:[["2026-04-01","2026-10-31"]],weekday:320,weekend:320}]},
        {dateLabel:"January to March and November to December · 2026 rates",
          periods:[{label:"18 holes",windows:[["2026-01-01","2026-03-31"],["2026-11-01","2026-12-31"]],weekday:150,weekend:150}]},
      ],
    },
  },
  116:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Dunluce Links",holes:18,
    artwork:{url:"/course-art/ireland-royal-portrush-dunluce-v1.webp",width:1536,height:1024,
      alt:"Illustration of a raised green and deep rough on the exposed Dunluce Links at Royal Portrush",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings; current official lengths for these tees not confirmed.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",null,76.2,140,72],
      ["white","men",null,72.4,131,72],
      ["green","men",null,70.7,127,72],
      ["black","men",null,68.8,123,72],
      ["black_short","men",null,68.6,120,72],
      ["green","women",null,77.8,139,73],
      ["black","women",null,75.3,136,73],
      ["black_short","women",null,75.6,138,73],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"There are no Wednesday visitor bookings. Saturday visitor times start at 3pm and Sunday at 1pm. Select Dunluce Links when enquiring.",
    visitorTerms:"Published visitor times: Monday 11am–2:48pm; Tuesday and Thursday 9:40am–12:28pm and after 2pm; Friday 9:40am–11:52am. Visitors are expected to belong to a recognised golf club and may be asked for a current handicap certificate. Independent 2028 reservations open by phone only at 9am on 2 February 2027.",
    overview:"The championship Dunluce Links crosses high dunes and exposed ground, including the Calamity Corner ravine. It is separate from the Valley Links.",
    address:"Royal Portrush Golf Club, Dunluce Road, Portrush, County Antrim, BT56 8JQ, Northern Ireland",
    bookingLabel:"Request a tee time",
    bookingUrl:"https://www.royalportrushgolfclub.com/book-tee-time/",
    facilities:["clubhouse","restaurant","bar","pro_shop","buggy_hire","pull_trolley_hire","electric_trolley","club_hire","caddies"],
    facilityNotes:{buggy_hire:"This is a walking course. Medical or disability exceptions are subject to terrain, conditions and club approval.",
      electric_trolley:"GPS electric trolleys.",club_hire:"Arrange with the golf shop.",caddies:"Optional; request in advance."},
    pubRates:{
      source:"https://www.royalportrushgolfclub.com/visitors/",
      seasons:[
        {dateLabel:"1 April to 31 October 2027",
          coverageNote:"The same band covers permitted weekday and weekend visitor times; no Wednesday visitor play. The club reports limited 2027 availability.",
          golfIreland:{byEnquiry:true,eligibility:"Available by enquiry to Golf Ireland members in groups of four, subject to availability."},
          periods:[{label:"Permitted weekday and weekend tee times",windows:[["2027-04-01","2027-10-31"]],weekday:475,weekend:475}]},
        {dateLabel:"No separate off-season visitor tariff confirmed",periods:[]},
      ],
    },
  },
  118:{
    county:"dublin",jurisdiction:"ireland",routing:"Corballis Links Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-corballis-v1.webp",width:1536,height:1024,
      alt:"Illustration of a short coastal links hole threading through natural dunes at Corballis",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course ratings and club scorecard distances.",
    defaultTee:"white",par:66,
    tees:[
      ["blue","men",null,65.7,114,66],
      ["white","men",null,64.4,110,66],
      ["red","men",null,63.3,104,66],
      ["white","women",null,68.1,117,66],
      ["red","women",null,66.0,109,66],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book the 18-hole public course at Donabate. The club recommends booking ahead, especially at weekends and during its April to September busy period.",
    visitorTerms:"Wear golf shoes and suitable golf attire. The club may require a recognised handicap or a playing standard for certain rates, events or booking types.",
    overview:"A compact links on the Donabate Peninsula, with natural dunes, coastal views and short holes that reward accurate play.",
    address:"Corballis Links Golf Club, Corballis, Donabate, Co Dublin, K36 PP28, Ireland",
    bookingUrl:"https://www.chronogolf.com/en/club/17613/widget?medium=widget&source=club",
    facilities:["warm_up_area","putting_green","clubhouse","pro_shop","locker_rooms","available_buggy_hire","pull_trolley_hire","electric_trolley","club_hire"],
    facilityNotes:{clubhouse:"Clubhouse café serves coffee and light food. Visitor parking is beside the clubhouse and golf shop.",
      locker_rooms:"Visitor changing facilities.",club_hire:"Request when booking."},
    pubRates:{
      source:"https://www.corballislinks.com/book-a-tee-time/",
      seasons:[
        {dateLabel:"Advertised visitor starting bands · year not stated",
          coverageNote:"Weekday from € · Weekend from €. These are the club’s lowest advertised bands, not a price cap; check the tee sheet for your date.",periods:[]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  257:{
    county:"kerry",jurisdiction:"ireland",routing:"Castlegregory Golf Links",holes:9,
    artwork:{url:"/course-art/ireland-castlegregory-v1.webp",width:1536,height:1024,
      alt:"Illustration of Castlegregory’s links between Lough Gill and Brandon Bay, beneath Mount Brandon",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A nine-hole ratings and club scorecard distances.",
    defaultTee:"white",par:34,
    tees:[
      ["blue","men",2876,34.0,122,34],
      ["white","men",2766,33.6,119,34],
      ["green","men",2622,32.9,117,34],
      ["red","women",2329,34.1,118,35],
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"This profile shows a single nine-hole round. An 18-hole booking is two laps and is a separate price; check the tee sheet for your round.",
    visitorTerms:"Pay in full to reserve a tee time. Check in at the clubhouse before play, or call in after your round if it is closed.",
    overview:"A compact links between Lough Gill and Brandon Bay, with Mount Brandon across the water.",
    address:"Castlegregory Golf Links, Stradbally, Castlegregory, Co Kerry, V92 VC59, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/castlegregory",
    facilities:["warm_up_area","putting_green","clubhouse","pro_shop","locker_rooms","club_hire","available_buggy_hire"],
    facilityNotes:{warm_up_area:"Practice area and putting green.",clubhouse:"Coffee and tea are available.",
      locker_rooms:"Hot showers and lockers.",club_hire:"Arrange in advance.",available_buggy_hire:"Two-seat buggies by advance booking."},
    pubRates:{
      source:"https://www.castlegregorygolflinks.com/golf-green-fees-competitive-prices.html",
      seasons:[
        {dateLabel:"Published nine-hole tariff · year not stated",
          golfIreland:{rate:[35,45],eligibility:"Single nine-hole round for Golf Ireland members. The same band applies in the club’s May–September, April/October and November–March tariffs; confirm eligibility and booking with the club."},
          periods:[
            {label:"May to September · nine holes",windows:[],yearUnstated:true,weekday:70,weekend:70},
            {label:"April and October · nine holes",windows:[],yearUnstated:true,weekday:50,weekend:50},
          ],
        },
        {dateLabel:"November to March · nine-hole club tariff, year not stated",
          periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:40,weekend:40}]},
      ],
    },
  },
  200:{
    county:"kerry",jurisdiction:"ireland",routing:"Tralee Main Course",holes:18,
    artwork:{url:"/course-art/ireland-tralee-v1.webp",width:1536,height:1024,
      alt:"Illustration of Tralee’s Atlantic-facing links and dune ground at Barrow in County Kerry",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A WHS ratings for Tralee’s regular 18-hole tees.",
    defaultTee:"white",par:72,
    tees:[
      ["blue","men",null,75.1,136,72],
      ["black","men",null,75.0,136,72],
      ["white","men",null,73.4,133,72],
      ["green","men",null,71.3,128,72],
      ["red","men",null,67.0,119,72],
      ["green","women",null,77.3,144,72],
      ["red","women",null,73.4,130,72],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Published visitor days are Monday, Tuesday, Thursday and Friday; check exact times when booking. Maximum visitor handicap: 28 for men and 36 for women.",
    visitorTerms:"Select Main on the tee sheet, not the separate academy par 3. Tralee is a walking course; buggies are for medical needs only. The club requires a 50% non-refundable deposit and the balance 90 days before play.",
    overview:"Arnold Palmer’s links plays over natural dunes on the Atlantic coast at Barrow. The main course is separate from the six-hole academy practice course.",
    address:"Tralee Golf Club, West Barrow, Ardfert, Co Kerry, V92 A406, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/tralee#/course/1",
    facilities:["driving_range","putting_green","clubhouse","restaurant","bar","pro_shop","club_hire","electric_trolley",
      "pull_trolley_hire","buggy_hire","caddies","forecaddies","golf_lessons","custom_fitting","golf_academy"],
    facilityNotes:{driving_range:"Five covered bays and grass tees.",club_hire:"Reserve before playing.",
      buggy_hire:"Medical needs only; request in advance.",caddies:"Single- and double-bag caddies by advance request.",
      forecaddies:"Request before play.",golf_lessons:"PGA lessons and TrackMan studio.",
      golf_academy:"Separate six-hole practice course used for tuition."},
    pubRates:{
      source:"https://traleegolfclub.com/fees-charges.html",
      seasons:[
        {dateLabel:"2026 rates · no 2027 tariff confirmed",
          coverageNote:"Published 2026 visitor bands: 1 to 10 April €€€€; 13 April to 9 October €€€€€. Confirm the full fee with the club for your date.",
          periods:[],
        },
        {dateLabel:"No standing off-season tariff confirmed",periods:[]},
      ],
    },
  },

  266:{
    county:"dublin",jurisdiction:"ireland",routing:"Royal Dublin championship links",holes:18,
    artwork:{url:"/course-art/ireland-royal-dublin-v1.webp",width:1536,height:1024,
      alt:"Original illustration of Royal Dublin’s Garden finishing green, clubhouse and tidal lagoon on North Bull Island",position:"center 47%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A WHS ratings for the full championship routing; current corresponding tee lengths are not confirmed.",
    defaultTee:"white",par:72,
    tees:[
      ["black","men",null,76.2,139,72],
      ["white","men",null,74.6,134,72],
      ["shamrock_a","men",null,73.6,131,72],
      ["blue","men",null,72.4,131,72],
      ["green","men",null,67.7,122,72],
      ["gold","men",null,62.6,101,72],
      ["red","women",null,75.9,136,74],
      ["green","women",null,73.5,128,73],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"No Wednesday visitor times are published. Saturday visitor times start at 3:30pm and Sunday at 11:10am. Check the tee sheet for weekday times.",
    visitorTerms:"The club requires soft-spike golf shoes.",
    overview:"Harry Colt’s coastal links on North Bull Island finishes at the Garden green beside a tidal lagoon and the clubhouse.",
    address:"The Royal Dublin Golf Club, North Bull Island, Dollymount, Dublin 3, Ireland",
    bookingUrl:"https://royaldublin.intelligentgolf.co.uk/visitorbooking/",
    facilities:["driving_range","chipping_area","practice_bunker","putting_green","clubhouse","pro_shop","restaurant","bar","custom_fitting"],
    facilityNotes:{driving_range:"Use of the practice area is included in the green fee.",custom_fitting:"Indoor TrackMan 4 swing and custom-fitting studio."},
    pubRates:{
      source:"https://www.theroyaldublingolfclub.com/green_fees",
      seasons:[
        {dateLabel:"18 March to 31 October 2027",periods:[
          {label:"Weekday and weekend · 18 holes",windows:[["2027-03-18","2027-10-31"]],weekday:375,weekend:375},
        ]},
        {dateLabel:"1 November 2026 to 17 March 2027",
          coverageNote:"The published winter band is €€€€ for 12 or 14 holes only. No 18-hole winter tariff is published.",periods:[]},
      ],
    },
  },

  443:{
    county:"sligo",jurisdiction:"ireland",routing:"Bomore Nine Hole",holes:9,
    artwork:{url:"/course-art/ireland-county-sligo-bomore-v1.webp",width:1536,height:1024,
      alt:"Original illustration of Bomore’s flat nine-hole links, gorse and a water hazard at Rosses Point",position:"center 50%"},
    ratingsSource:"https://countysligogolfclub.ie/wp-content/uploads/2022/10/Co-Sligo-Golf-Club-Bomore-Score-Card-2022.pdf",
    ratingsSourceLabel:"Club’s current linked Bomore scorecard; it labels the tees by group, not colour.",
    defaultTee:"standard",par:35,
    tees:[["standard","men",3046,35,124,35],["standard","women",2842,36.9,129,35]],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"The club offers nine-hole visitor bookings year-round. Select Bomore Nine Hole, not the Colt Championship Links.",
    overview:"Jonathan Tucker’s shorter links is laid out on the flat sandy bed of an ancient inlet, with water hazards and gorse-lined boundaries.",
    address:"County Sligo Golf Club, Rosses Point, County Sligo, F91 Y974, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/countysligo#/course/3",
    facilities:["driving_range","putting_green","chipping_area","practice_bunker","clubhouse","restaurant","bar","pro_shop","club_hire","electric_trolley","custom_fitting"],
    facilityNotes:{clubhouse:"Shared County Sligo Golf Club facilities.",restaurant:"The View Restaurant.",bar:"Colt Bar."},
    pubRates:{
      source:"https://countysligogolfclub.ie/visitors/green-fees/",
      seasons:[
        {dateLabel:"Year-round · nine holes",
          periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:80,weekend:80}]},
        {dateLabel:"No separate off-season band",coverageNote:"The same nine-hole band is advertised year-round.",periods:[]},
      ],
    },
  },

  263:{
    county:"clare",jurisdiction:"ireland",routing:"Spanish Point nine-hole links",holes:9,
    artwork:{url:"/course-art/ireland-spanish-point-v1.webp",width:1536,height:1024,
      alt:"Original painting of a small green, sandy bunkers and rolling Clare links above Malbay",position:"center 49%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A front-nine ratings and club scorecard lengths for the same tees.",
    defaultTee:"blue",par:34,
    tees:[["blue","men",2674,33.6,109,34],["green","men",2603,33.2,109,34],["red","women",2321,34,114,35]],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Nine distinct holes. For 18 holes, the club asks visitors to book the second circuit two hours after the first.",
    overview:"A short Clare links above Malbay, with rolling fairways, sandy bunkers and open Atlantic views.",
    address:"Spanish Point Golf Club, Spanish Point, Miltown Malbay, Co. Clare, V95 RP28, Ireland",
    bookingUrl:"https://spanishpoint.hub.clubv1.com/visitors/booking",
    facilities:["clubhouse","bar","locker_rooms","club_hire","pull_trolley_hire","available_buggy_hire","caddies","warm_up_area"],
    facilityNotes:{club_hire:"Book ahead. Clubs for men, women and juniors.",available_buggy_hire:"Electric buggies subject to course conditions.",caddies:"Arrange with the club in advance.",warm_up_area:"Indoor TrackMan practice studio available to visitors by booking."},
    pubRates:{
      source:"https://www.spanishpointgolfing.com/green-fees",
      seasons:[
        {dateLabel:"May to September · 2026 rates",
          coverageNote:"Same adult visitor band for nine or 18 holes. No 2027 main-season tariff confirmed.",
          periods:[{label:"Weekday and weekend",windows:[["2026-05-01","2026-09-30"]],weekday:60,weekend:60}]},
        {dateLabel:"November 2026 to April 2027",
          coverageNote:"Same adult visitor band for nine or 18 holes. Fairway mats may be in use.",
          periods:[{label:"Weekday and weekend",windows:[["2026-11-01","2027-04-30"]],weekday:40,weekend:40}]},
      ],
    },
  },

  315:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Bushfoot nine-hole course",holes:9,
    artwork:{url:"/course-art/ireland-bushfoot-v1.webp",width:1536,height:1024,
      alt:"Original illustration of Bushfoot’s narrow golf fairway and green winding along the River Bush",position:"center 50%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A front-nine course ratings and club scorecard lengths.",
    defaultTee:"yellow",par:35,
    tees:[["white","men",2975,34.4,125,35],["yellow","men",2869,33.9,118,35],["red","women",2679,35.9,123,35]],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Nine distinct holes. For 18 holes, play two circuits using different tees. Check the visitor tee sheet for availability.",
    overview:"A coastal mix of links and parkland at Portballintrae, with narrow fairways alongside the River Bush.",
    address:"Bushfoot Golf Club, 50 Bushfoot Road, Portballintrae, BT57 8RR, Northern Ireland",
    bookingUrl:"https://visitors.brsgolf.com/bushfoot",
    facilities:["putting_green","clubhouse","restaurant","pro_shop","club_hire","pull_trolley_hire","electric_trolley","golf_lessons"],
    facilityNotes:{club_hire:"Ask the club to arrange hire.",golf_lessons:"PGA coaching by appointment."},
    pubRates:{
      source:"https://bushfootgolfclub.co.uk/fees/",
      seasons:[
        {dateLabel:"Summer · 2026 rates",
          coverageNote:"Published adult bands apply to nine holes. The club lists a separate 18-hole price and a GB and Ireland visitor rate. No 2027 tariff confirmed.",
          periods:[{label:"Weekday and weekend · nine holes",windows:[],weekday:40,weekend:40}]},
        {dateLabel:"No standing off-season tariff confirmed",periods:[]},
      ],
    },
  },

  237: {
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Silloge Park",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-silloge-park-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Silloge Park above the Santry River",
      "position": "center 43%"
    },
    "ratingsSource": "https://sillogeparkgolfclub.com/golf-course/",
    "ratingsSourceLabel": "Club course details.",
    "defaultTee": "white",
    "par": 71,
    "tees": [],
    "access": "Visitor tee times",
    "visitorHeading": "Visitor notes",
    "visitorAccess": "Nine-hole rates are separate.",
    "overview": "Municipal parkland with the Santry River in play.",
    "address": "Ballymun Road, Swords, Co. Dublin, K67 X6Y4",
    "bookingUrl": "https://visitors.brsgolf.com/sillogepark",
    "facilities": [
      "club_hire",
      "pull_trolley_hire",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://sillogeparkgolfclub.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "Published 18-hole rates",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "weekday": 20,
              "weekend": 30,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "",
          "periods": []
        }
      ]
    }
  },

  244: {
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Westmanstown",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-westmanstown-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of the water-framed Westmanstown parkland finishing green",
      "position": "center 43%"
    },
    "ratingsSource": "https://westmanstowngolfclub.ie/golf-course/",
    "ratingsSourceLabel": "Club course details.",
    "defaultTee": "white",
    "par": 71,
    "tees": [],
    "access": "Visitor tee times",
    "visitorHeading": "Visitor notes",
    "visitorAccess": "The published visitor tariff applies Monday, Thursday and Friday.",
    "overview": "Parkland near Clonsilla with a water-framed finishing green.",
    "address": "Lucan Road, Clonsilla, Dublin 15, D15 Y2DH",
    "bookingUrl": "https://visitors.brsgolf.com/westmanstown",
    "facilities": [
      "golf_lessons",
      "putting_green",
      "chipping_green",
      "pull_trolley_hire",
      "available_buggy_hire"
    ],
    "facilityNotes": {
      "chipping_green": "Practice nets also available."
    },
    "pubRates": {
      "source": "https://westmanstowngolfclub.ie/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to October",
          "periods": [
            {
              "label": "Monday, Thursday and Friday",
              "windows": [],
              "weekday": 40,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "November to March",
          "periods": [
            {
              "label": "Monday, Thursday and Friday",
              "windows": [],
              "weekday": 35,
              "yearUnstated": true
            }
          ]
        }
      ]
    }
  },

  375: {
    "county": "kilkenny",
    "jurisdiction": "ireland",
    "routing": "Callan",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-callan-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of a stream running through Callan parkland",
      "position": "center 43%"
    },
    "ratingsSource": "https://www.callangolfclub.ie/the-club/scorecard/",
    "ratingsSourceLabel": "Club course details.",
    "defaultTee": "white",
    "par": 71,
    "tees": [],
    "access": "Visitor tee times",
    "visitorHeading": "Visitor notes",
    "visitorAccess": "Bank holidays use the weekend rate. Book buggies ahead.",
    "overview": "Parkland crossed by a small stream near Callan.",
    "address": "Geraldine, Callan, Co. Kilkenny, R95 PR62",
    "bookingUrl": "https://visitors.brsgolf.com/callan",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pull_trolley_hire",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.callangolfclub.ie/visitors-societies/",
      "seasons": [
        {
          "dateLabel": "Published visitor rates",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "weekday": 30,
              "weekend": 35,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "",
          "periods": []
        }
      ]
    }
  },

  342: {
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Donaghadee",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-donaghadee-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Donaghadee’s parkland above the Copeland Islands",
      "position": "center 43%"
    },
    "ratingsSource": "https://www.donaghadeegolfclub.com/course-details-rules/scorecard-course-layout/",
    "ratingsSourceLabel": "Club course details.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "white",
        "men",
        null,
        70.5,
        117,
        71
      ],
      [
        "yellow",
        "men",
        null,
        69.5,
        113,
        71
      ],
      [
        "red",
        "women",
        null,
        74.0,
        130,
        74
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Visitor notes",
    "visitorAccess": "Bank holidays use the weekend rate. The club lists a separate nine-hole rate.",
    "overview": "Seaside parkland looking across the Irish Sea to the Copeland Islands.",
    "address": "84 Warren Road, Donaghadee, Co. Down, BT21 0PQ",
    "bookingUrl": "https://visitors.brsgolf.com/donaghadee?iframe=1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "golf_lessons",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.donaghadeegolfclub.com/green-fees-buggy-hire/",
      "seasons": [
        {
          "dateLabel": "",
          "periods": []
        },
        {
          "dateLabel": "November to March",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "weekday": 29,
              "weekend": 35,
              "yearUnstated": true
            }
          ]
        }
      ]
    }
  },

  384:{
    county:"mayo",jurisdiction:"ireland",routing:"Ballina Golf Club Championship Parkland",holes:18,
    artwork:{url:"/course-art/ireland-ballina-v1.webp",width:1536,height:1024,alt:"Original illustration of Ballina’s rolling Mossgrove parkland in the Moy valley",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"R&A full-round tee ratings; separate nine-hole routing excluded.",
    defaultTee:"white",par:71,
    tees:[["white","men",null,70.7,123,71],["green","men",null,68.2,121,71],["red","men",null,65.9,112,71],
      ["green","women",null,74.4,126,72],["red","women",null,71.2,119,72]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Twilight is listed after 6:30pm from May to September. Bank holidays use the weekend band.",
    overview:"Eddie Hackett’s 18-hole parkland in Mossgrove, in the Moy valley.",
    address:"Ballina Golf Club, Mossgrove, Ballina, Co. Mayo, F26 W5P7, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/ballina#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],facilityNotes:{},
    pubRates:{source:"https://www.ballina-golf.com/aboutus/rates/",seasons:[
      {dateLabel:"1 May to 30 September · 2026/27 tariff",
        periods:[{label:"Weekday, weekend and twilight",windows:[["2027-05-01","2027-09-30"]],weekday:50,weekend:70,twilight:[25,35]}]},
      {dateLabel:"October to April · 2026/27 tariff",
        periods:[
          {label:"October, March and April",windows:[["2026-10-01","2026-10-31"],["2027-03-01","2027-04-30"]],weekday:30,weekend:40},
          {label:"1 November to 28 February",windows:[["2026-11-01","2027-02-28"]],weekday:20,weekend:25},
        ]},
    ]},
  },

  407:{
    county:"roscommon",jurisdiction:"ireland",routing:"Boyle Golf Club · nine-hole parkland",holes:9,
    artwork:{url:"/course-art/ireland-boyle-v1.webp",width:1536,height:1024,alt:"Original illustration of Boyle’s nine-hole parkland and softly rolling Roscommon countryside",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A front-nine tee ratings; club single-loop pars.",
    defaultTee:"white",par:34,
    tees:[["white","men",null,34.3,112,34],["red","men",null,33.5,112,34],["white","women",null,36.4,123,35],["red","women",null,35.6,118,35]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"The same day rate covers one or two circuits. On arrival, sign the visitor book and attach a green-fee tag before play.",
    overview:"A nine-hole parkland just outside Boyle.",
    address:"Boyle Golf Club, Knockadoobrusna, Boyle, Co. Roscommon, F52 RH96, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/boyle#/course/1",
    facilities:["clubhouse","bar"],facilityNotes:{},
    pubRates:{source:"https://www.boylegolfclub.com/visitors/green-fees/",seasons:[
      {dateLabel:"Published daily rate · one or two circuits",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:15,weekend:15}]},
      {dateLabel:"Same published daily band year-round",periods:[]},
    ]},
  },

  383:{
    county:"mayo",jurisdiction:"ireland",routing:"Achill Island nine-hole links",holes:9,
    artwork:{url:"/course-art/ireland-achill-island-v1.webp",width:1536,height:1024,
      alt:"Original illustration of Achill Island’s links overlooking Keel Strand and the Minaun cliffs",position:"center 49%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A front-nine WHS ratings; current named tee lengths not verified.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,34.1,105,35],["red","men",null,31.4,97,35],["white","women",null,37.1,121,35],["red","women",null,34,108,35]],
    access:"Visitor pay and play",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can pay at the clubhouse. If reception is unattended, follow the club’s envelope instructions. Ask the club about availability before travelling.",
    visitorTerms:"The club says golfers under 14 must play with an adult member.",
    overview:"Nine links holes beside a river and Keel Strand, with views of the Minaun Cliffs.",
    address:"Achill Island Golf Club, The Sandybanks, Keel, Achill Island, Westport, County Mayo, F28 CX62, Ireland",
    bookingLabel:"Visitor information",
    bookingUrl:"https://achillgolf.com/membership-fees/",
    facilities:["clubhouse","club_hire","pull_trolley_hire"],
    facilityNotes:{club_hire:"Available as a round-and-hire option."},
    pubRates:{
      source:"https://achillgolf.com/membership-fees/",
      seasons:[
        {dateLabel:"May to September · 2026 rates",
          periods:[{label:"Weekday and weekend · nine holes",windows:[["2026-05-01","2026-09-30"]],weekday:20,weekend:20}],
          displayPeriods:[{label:"Weekday and weekend · 9 or 18 holes",weekday:[20,30],weekend:[20,30]}]},
        {dateLabel:"October to April · 2026 rates",periods:[],
          displayPeriods:[{label:"Weekday and weekend · 9 or 18 holes",weekday:[15,20],weekend:[15,20]}]},
      ],
    },
  },

  146:{
    county:"galway",jurisdiction:"ireland",routing:"Athenry Golf Club · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-athenry-v1.webp",width:1536,height:1024,alt:"Original illustration of Athenry’s limestone-based, forest-framed golf course",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A 18-hole tee ratings.",
    defaultTee:"white",par:70,
    tees:[["white","men",null,71.1,123,70],["green","men",null,69.1,115,70],["red","men",null,66.7,109,70],["green","women",null,75,129,72],["red","women",null,72,121,72]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Friday uses the weekend band. Book online or through the club.",
    overview:"Parkland and heathland on a natural limestone base, framed by mature woodland.",
    address:"Athenry Golf Club, Palmerstown, Oranmore, Co. Galway, H91 HH5T, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/athenry#/course/1",
    facilities:["clubhouse","bar","restaurant","pro_shop","driving_range","putting_green","chipping_area","practice_bunker","available_buggy_hire","electric_trolley","pull_trolley_hire","club_hire","golf_lessons","custom_fitting"],
    facilityNotes:{},
    pubRates:{source:"https://visitors.brsgolf.com/athenry",seasons:[
      {dateLabel:"March to October · club tariff, year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:45,weekend:50}]},
      {dateLabel:"November to February · club tariff, year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:35,weekend:35}]},
    ]},
  },

  406:{
    county:"roscommon",jurisdiction:"ireland",routing:"Athlone Golf Club · Lough Ree Challenge Course",holes:18,
    artwork:{url:"/course-art/ireland-athlone-v1.webp",width:1536,height:1024,alt:"Original illustration of Athlone Golf Club’s parkland on the shore of Lough Ree",position:"center 47%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A 18-hole ratings; excludes the shorter routing.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,72.2,126,72],["white","men",null,71.5,124,72],["yellow","men",null,68.8,119,71],["red","men",null,67.6,114,72],
      ["yellow","women",null,75,130,74],["red","women",null,73.8,123,75]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Book through the visitor tee sheet. The club lists a separate 12-hole rate.",
    overview:"Eighteen parkland holes beside Lough Ree. The 16th plays by the water at Hodson Bay.",
    address:"Athlone Golf Club, Hodson Bay, Athlone, Co. Roscommon, N37 AX07, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/athlone",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","available_buggy_hire","electric_trolley"],
    facilityNotes:{electric_trolley:"GPS trolleys available to hire."},
    pubRates:{source:"https://www.athlonegolfclub.ie/visitors/green-fees/",seasons:[
      {dateLabel:"1 April to 31 October · club tariff, year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:40,weekend:50}]},
      {dateLabel:"1 November to 31 March · club tariff, year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:30,weekend:35}]},
    ]},
  },

  385:{
    county:"mayo",jurisdiction:"ireland",routing:"Ballinrobe Championship Parkland",holes:18,
    artwork:{url:"/course-art/ireland-ballinrobe-v1.webp",width:1536,height:1024,alt:"Original illustration of a River Robe green framed by mature parkland",position:"center 48%"},
    ratingsSource:"https://ballinrobegolfclub.com/handicapping/",ratingsSourceLabel:"Official club WHS rating tables in effect from October 2025.",
    defaultTee:"white",par:73,
    tees:[["blue","men",null,73.1,125,73],["white","men",null,72.1,122,73],["green","men",null,70.6,120,73],["red","men",null,66.9,113,73],["red","women",null,73.1,131,74]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Public visitor tee times are online. Golf Ireland and iGolf cardholders book the club rate directly and bring their valid card on the day.",
    overview:"Eddie Hackett’s parkland on the Cloonacastle Estate follows the River Robe through mature trees.",
    address:"Ballinrobe Golf Club, Cloonacastle, Ballinrobe, Co. Mayo, F31 YP27, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/ballinrobe",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_area","available_buggy_hire","electric_trolley","club_hire","golf_lessons"],
    facilityNotes:{driving_range:"Twelve bays, floodlit in winter.",chipping_area:"Dedicated chipping and pitching areas."},
    pubRates:{source:"https://ballinrobegolfclub.com/visitor-prices/",seasons:[
      {dateLabel:"1 March to October · 2026 rates",
        golfIreland:{byEnquiry:true,eligibility:"The club confirms Golf Ireland and iGolf rates; contact the club and show your valid card on the day."},
        periods:[{label:"Weekday and weekend",windows:[["2026-03-01","2026-10-31"]],weekday:[50,70],weekend:[80,100]}]},
      {dateLabel:"No confirmed off-season tariff",periods:[]},
    ]},
  },

  408:{
    county:"roscommon",jurisdiction:"ireland",routing:"Carrick-on-Shannon Golf Club 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-carrick-on-shannon-v1.webp",width:1536,height:1024,alt:"Original illustration of Carrick-on-Shannon’s inland golf course by the winding river",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A full-round tee ratings; separate nine-hole routing excluded.",
    defaultTee:"white",par:70,
    tees:[["blue","men",null,71.4,124,70],["white","men",null,69.9,125,70],["green","men",null,68,119,70],["red","men",null,66.2,112,69],
      ["green","women",null,73.4,129,71],["red","women",null,71.6,127,71]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Book a tee time before buying a green-fee voucher. The club’s weekend rate starts on Friday and includes bank holidays.",
    overview:"Eighteen parkland holes beside the River Shannon near Woodbrook.",
    address:"Carrick-on-Shannon Golf Club, Usna, Woodbrook, Carrick-on-Shannon, Co. Roscommon, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/carrickonshannon#/course/1",
    facilities:["clubhouse","restaurant","bar","available_buggy_hire"],
    facilityNotes:{},
    pubRates:{source:"https://carrickgolf.ie/product-category/green-fees/",seasons:[
      {dateLabel:"Published club rate · year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:30,weekend:40}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  307:{
    county:"mayo",jurisdiction:"ireland",routing:"Castlebar Golf Club 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-castlebar-v1.webp",width:1536,height:1024,alt:"Original illustration of Castlebar’s rolling tree-lined parkland at Rocklands",position:"center 47%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A full-round ratings and club scorecard distances.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6440,71.4,126,72],["white","men",6022,69.7,120,72],["yellow","men",5699,68.1,115,69],["red","women",5454,71.7,122,72]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Book through the club’s visitor tee sheet. The club also offers a separate nine-hole rate and has a practice area.",
    overview:"Eighteen holes through mature trees and gently rolling parkland at Rocklands.",
    address:"Castlebar Golf Club, Rocklands, Castlebar, Co. Mayo, F23 AD92, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/castlebar",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","putting_green","chipping_area","available_buggy_hire","electric_trolley","pull_trolley_hire","club_hire","golf_lessons"],
    facilityNotes:{golf_lessons:"PGA lessons and custom club fitting at the pro shop."},
    pubRates:{source:"https://castlebargolfclub.ie/visitors/",seasons:[
      {dateLabel:"1 April to 30 September · club tariff, year not stated",
        golfIreland:{byEnquiry:true,eligibility:"Ask the pro shop for Golf Ireland member rates."},
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:50,weekend:60}]},
      {dateLabel:"1 October to 31 March · club tariff, year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:40,weekend:50}]},
    ]},
  },

  145:{
    county:"galway",jurisdiction:"ireland",routing:"Cregmore Park Golf Club · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-cregmore-park-v1.webp",width:1536,height:1024,alt:"Original illustration of Cregmore Park’s stone-edged pond and parkland green",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A full-round tee ratings.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,72.5,116,72],["white","men",null,70.4,114,72],["yellow","men",null,69.5,111,72],["red","women",null,72.1,124,72]],
    access:"Call for visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Visitors book by phone. Friday uses the weekend band; weekend mornings can be busy with competitions. Call ahead in winter to check which holes are open.",
    visitorTerms:"Juniors aged 15 and under need an adult playing alongside them or supervising on the course.",
    overview:"Eighteen parkland holes near Claregalway, with stone-edged water hazards.",
    address:"Cregmore Park Golf Club, Cregmore, Claregalway, Co. Galway, H91 EE38, Ireland",
    bookingUrl:"https://www.cregmorepark.com/visitor-information/",bookingLabel:"Request a tee time",
    facilities:["clubhouse","driving_range","putting_green"],facilityNotes:{},
    pubRates:{source:"https://www.cregmorepark.com/green-fee-prices/",seasons:[
      {dateLabel:"April to September · 2026 rates",
        periods:[{label:"Weekday and weekend",windows:[["2026-04-01","2026-09-30"]],weekday:35,weekend:40}]},
      {dateLabel:"January to March · 2026 rates",
        coverageNote:"The club may use a shorter winter layout. A separate nine-hole rate is listed after 1pm, subject to availability.",
        periods:[{label:"Weekday and weekend",windows:[["2026-01-01","2026-03-31"]],weekday:25,weekend:30}]},
    ]},
  },

  252:{
    county:"galway",jurisdiction:"ireland",routing:"Loughrea Golf Club · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-loughrea-v1.webp",width:1536,height:1024,alt:"Original illustration of Loughrea’s wooded parkland",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A 18-hole ratings; Blue length from the club’s course guide.",
    defaultTee:"green",par:71,
    tees:[["blue","men",6370,71.2,127,71],["green","men",null,70.4,123,71],["yellow","men",null,67.8,115,71],["red","men",null,66.8,114,71],
      ["yellow","women",null,73.6,127,72],["red","women",null,72.5,123,72]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Friday and bank holidays use the weekend band. Twilight is listed from 6:30pm Monday to Friday and 5pm on Saturday and Sunday.",
    overview:"Eighteen naturally draining parkland holes near Loughrea.",
    address:"Loughrea Golf Club, Graigue, Loughrea, Co. Galway, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/loughrea#/course/1",
    facilities:["clubhouse","bar","restaurant"],facilityNotes:{restaurant:"Overlooks the 18th green."},
    pubRates:{source:"https://www.loughreagolfclub.com/membership/green-fees-and-society-offers/",seasons:[
      {dateLabel:"Published visitor rate · year not stated",
        periods:[{label:"Weekday, weekend and twilight",windows:[],yearUnstated:true,weekday:45,weekend:50,twilight:25}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  253:{
    county:"galway",jurisdiction:"ireland",routing:"Mountbellew Golf Club · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-mountbellew-v1.webp",width:1536,height:1024,alt:"Original illustration of Mountbellew’s narrow, mature wooded parkland",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A 18-hole ratings; White length from the club.",
    defaultTee:"white",par:71,
    tees:[["blue","men",null,69.5,123,71],["white","men",5644,67.7,113,71],["red","women",null,70,121,71]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Visitors are welcome daily, subject to the tee sheet.",
    overview:"Compact parkland with tight fairways and testing par threes.",
    address:"Mountbellew Golf Club, Shankill, Mountbellew, Co. Galway, H53 FX33, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/mountbellew/#/course/1",
    facilities:["clubhouse","bar"],facilityNotes:{bar:"Weekend opening and Tuesday to Friday evenings in summer."},
    pubRates:{source:"https://mountbellewgolfclub.ie/",seasons:[
      {dateLabel:"Published daily rate · year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:25,weekend:25}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  387:{
    county:"mayo",jurisdiction:"ireland",routing:"Mulranny nine-hole links",holes:9,
    artwork:{url:"/course-art/ireland-mulranny-v1.webp",width:1536,height:1024,
      alt:"Original illustration of Mulranny’s links beside Clew Bay, looking towards Croagh Patrick",position:"center 49%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",
    ratingsSourceLabel:"R&A front-nine WHS ratings. The club scorecard confirms men’s White and women’s Red par.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,35.2,116,35],["red","women",null,35.6,114,36]],
    access:"Visitors welcome",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book online and sign in at the clubhouse before play.",
    overview:"Nine natural links holes on Clew Bay with views of Croagh Patrick.",
    address:"Mulranny Golf Club, Mulranny, County Mayo, F28 WA09, Ireland",
    bookingUrl:"https://www.masterscoreboard.co.uk/bookgen/ClubBookings.php?CWID=4285",
    facilities:["clubhouse","pull_trolley_hire","club_hire"],
    facilityNotes:{clubhouse:"Tea and coffee facilities."},
    pubRates:{
      source:"https://www.mulrannygolfclub.com/visitors",
      seasons:[
        {dateLabel:"1 April to 31 October · 2026 rates",
          periods:[{label:"Weekday and weekend",windows:[["2026-04-01","2026-10-31"]],weekday:30,weekend:30}]},
        {dateLabel:"1 November to 31 March · 2026 rates",
          coverageNote:"Published winter band €. No 2027 tariff confirmed.",
          periods:[{label:"Weekday and weekend",windows:[["2026-01-01","2026-03-31"],["2026-11-01","2026-12-31"]],weekday:25,weekend:25}]},
      ],
    },
  },

  409:{
    county:"roscommon",jurisdiction:"ireland",routing:"Roscommon Golf Club · Mote Park Estate",holes:18,
    artwork:{url:"/course-art/ireland-roscommon-v1.webp",width:1536,height:1024,alt:"Original illustration of Roscommon Golf Club’s mature Mote Park estate landscape",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A full-round tee ratings.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,72.6,129,72],["white","men",null,71.4,127,72],["green","men",null,70.5,124,72],["red","men",null,67.3,115,72],
      ["green","women",null,76.8,136,73],["red","women",null,73.1,127,73]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Visitors are welcome year-round, subject to the tee sheet.",
    overview:"Eighteen holes through mature woodland and open parkland on the Mote Park Estate.",
    address:"Roscommon Golf Club, Golf Links Road, Roscommon, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/roscommon",
    facilities:["clubhouse","restaurant","bar","chipping_area"],facilityNotes:{chipping_area:"Dedicated short-game practice area."},
    pubRates:{source:"https://www.roscommongolfclub.ie/",seasons:[
      {dateLabel:"Published club rate · year not stated",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:40,weekend:50}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  410:{
    county:"roscommon",jurisdiction:"ireland",routing:"Strokestown Golf Club · nine-hole parkland",holes:9,
    artwork:{url:"/course-art/ireland-strokestown-v1.webp",width:1536,height:1024,alt:"Original illustration of Strokestown’s green beside a small pond in rolling Roscommon parkland",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A front-nine ratings.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,34,112,35],["red","men",null,32.4,101,35],["white","women",null,37,131,36],["red","women",null,35.5,121,36]],
    access:"Call for visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Contact the club to arrange play and check round length. The club lists a reduced Thursday rate in the same band.",
    overview:"Nine parkland holes near Strokestown, with a gully and pond guarding the fourth approach.",
    address:"Strokestown Golf Club, Bumlin, Strokestown, Co. Roscommon, Ireland",
    bookingUrl:"https://www.strokestowngolfclub.com/contacts.html",bookingLabel:"Request a tee time",
    facilities:["warm_up_area"],facilityNotes:{warm_up_area:"Practice ground beside the second hole."},
    pubRates:{source:"https://www.strokestowngolfclub.com/",seasons:[
      {dateLabel:"Published visitor rate · year not stated",
        periods:[{label:"Weekday and weekend",windows:[],weekday:[15,20],weekend:20}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  411:{
    county:"sligo",jurisdiction:"ireland",routing:"Tubbercurry Golf Club · nine-hole parkland",holes:9,
    artwork:{url:"/course-art/ireland-tubbercurry-v1.webp",width:1536,height:1024,alt:"Original illustration of Tubbercurry’s parkland near the Ox Mountains",position:"center 48%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A front-nine WHS ratings and club scorecard distances.",
    defaultTee:"white",par:36,
    tees:[["white","men",3046,34.5,114,36],["red","women",2646,35.3,115,36]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Nine distinct holes. The published rate is for an 18-hole round: two circuits. Select the round length in the tee sheet.",
    overview:"Eddie Hackett’s nine-hole parkland at the foot of the Ox Mountains.",
    address:"Tubbercurry Golf Club, Ballymote Road, Tubbercurry, Co. Sligo, F91 XT35, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/tubbercurrygc#/course/1",
    facilities:["clubhouse","restaurant","putting_green","practice_nets","available_buggy_hire","pull_trolley_hire"],
    facilityNotes:{pull_trolley_hire:"Coin-operated."},
    pubRates:{source:"https://www.tubbercurrygolfclub.ie/green-fees/",seasons:[
      {dateLabel:"Published 18-hole round · two circuits",
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:25,weekend:30}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  389:{
    county:"mayo",jurisdiction:"ireland",routing:"Westport Championship Course",holes:18,
    artwork:{url:"/course-art/ireland-westport-v1.webp",width:1536,height:1024,alt:"Original illustration of Westport’s Roman Island hole looking across Clew Bay",position:"center 47%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"Official R&A 18-hole tee ratings.",
    defaultTee:"white",par:73,
    tees:[["blue","men",null,74.9,135,73],["white","men",null,73.6,134,73],["yellow","men",null,71.0,130,73],
      ["orange","men",null,70.3,124,72],["red","men",null,68.7,116,72],["yellow","women",null,77.4,138,74],["red","women",null,74.5,129,74]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"The summer weekend band applies from Friday; the winter weekend band starts on Saturday. Bank and public holidays use the weekend band.",
    overview:"Fred Hawtree’s 18-hole parkland runs above Clew Bay, below Croagh Patrick.",
    address:"Westport Golf Club, Golf Course Road, Carrowholly, Westport, Co Mayo, F28 VY07, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/westport#/course/1",
    facilities:["clubhouse","restaurant","bar","driving_range","putting_green","chipping_area","practice_bunker","available_buggy_hire","electric_trolley","pull_trolley_hire","club_hire","golf_lessons"],
    facilityNotes:{driving_range:"Nine covered bays and outdoor bays.",chipping_area:"Bunkered short-game green.",golf_lessons:"PGA tuition through the golf academy."},
    pubRates:{source:"https://westportgolfclub.ie/visitors/",seasons:[
      {dateLabel:"1 April to 31 October · club tariff, year not stated",
        golfIreland:{rate:[60,80],eligibility:"Golf Ireland rates are published for weekdays and weekends in both seasons. Ask the club how to claim the rate."},
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:120,weekend:140}]},
      {dateLabel:"1 November to 31 March · club tariff, year not stated",
        golfIreland:{rate:[40,60],eligibility:"Golf Ireland rates are published for weekdays and weekends in both seasons. Ask the club how to claim the rate."},
        periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:60,weekend:80}]},
    ]},
  },

  362:{
    county:"armagh",jurisdiction:"northern-ireland",routing:"Loughgall Country Park · 18 holes",holes:18,
    artwork:{url:"/course-art/ireland-loughgall-v1.webp",width:1536,height:1024,alt:"Original illustration of Loughgall’s parkland fairway and country park lake",position:"center 46%"},
    ratingsSource:"https://getactiveabc.com/facility/loughgall-golf-course/",ratingsSourceLabel:"Council course information.",defaultTee:"white",par:72,tees:[],
    access:"Public pay and play",visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book daily, subject to tee times and course conditions.",
    overview:"Council-run parkland with sloping fairways and water hazards.",address:"Loughgall Country Park, 11–14 Main Street, Loughgall, Co. Armagh, BT61 8HZ",bookingUrl:"https://www.brsgolf.com/loughgall/visitor_home.php",
    facilities:["club_hire","pull_trolley_hire","available_buggy_hire"],facilityNotes:{},
    pubRates:{source:"https://getactiveabc.com/facility/loughgall-golf-course/",seasons:[
      {dateLabel:"April 2026 to March 2027",periods:[{label:"Published 18-hole tariff",windows:[["2026-04-01","2027-03-31"]],weekday:21.5,weekend:24.5,twilight:[13.3,16.9]}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  365:{
    county:"armagh",jurisdiction:"northern-ireland",routing:"Silverwood · main 18 holes",holes:18,
    artwork:{url:"/course-art/ireland-silverwood-v1.webp",width:1536,height:1024,alt:"Original illustration of the wooded Silverwood parkland in Craigavon",position:"center 45%"},
    ratingsSource:"https://getactiveabc.com/activities/golf/",ratingsSourceLabel:"Council course information.",defaultTee:"white",par:72,tees:[],
    access:"Public pay and play",visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book daily, subject to tee times and course conditions.",
    overview:"Wooded parkland. This listing is for the main 18-hole course, not the separate par-3 course.",address:"Craigavon Golf and Ski Centre, Turmoyra Lane, Lurgan, Co. Armagh, BT66 6NG",bookingUrl:"https://abcb.council.bookingbug.com/home/46964-Silverwood-Golf-Course",
    facilities:["clubhouse","restaurant","putting_green","pull_trolley_hire","available_buggy_hire"],facilityNotes:{},
    pubRates:{source:"https://getactiveabc.com/activities/golf/",seasons:[
      {dateLabel:"April 2026 to March 2027",periods:[{label:"Published 18-hole tariff",windows:[["2026-04-01","2027-03-31"]],weekday:21.5,weekend:24.5,twilight:[13.3,16.9]}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  255:{
    county:"kerry",jurisdiction:"ireland",routing:"Ballyheigue Castle · nine-hole parkland",holes:9,
    artwork:{url:"/course-art/ireland-ballyheigue-castle-v1.webp",width:1536,height:1024,alt:"Original illustration of Ballyheigue Castle’s woodland golf course near the bay",position:"center 44%"},
    ratingsSource:"https://www.ballyheiguecastlegolfclub.com/scorecard.php",ratingsSourceLabel:"Official scorecard confirms nine distinct holes.",defaultTee:"white",par:36,tees:[],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Play nine holes or repeat the same course for 18. Ring the club to arrange a tee time.",
    overview:"Mature woodland around the castle ruins, with sea views from the fourth green and fifth hole.",
    address:"Ballyheigue Castle Golf Club, Ballyheigue, Co. Kerry, V92 X761",
    bookingUrl:"https://www.ballyheiguecastlegolfclub.com/visitors.php",bookingLabel:"Request a tee time",
    facilities:["clubhouse"],facilityNotes:{},
    pubRates:{source:"https://www.ballyheiguecastlegolfclub.com/visitors.php",seasons:[
      {dateLabel:"Published visitor rates",periods:[{label:"Nine-hole round",windows:[],weekday:25,weekend:25},{label:"18 holes · two circuits",windows:[],yearUnstated:true,weekday:40,weekend:40}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  258:{
    county:"kerry",jurisdiction:"ireland",routing:"Castlerosse · nine-hole parkland",holes:9,
    artwork:{url:"/course-art/ireland-castlerosse-v1.webp",width:1536,height:1024,alt:"Original illustration of Castlerosse overlooking Lough Leane and the MacGillycuddy’s Reeks",position:"center 43%"},
    ratingsSource:"https://www.castlerosse.ie/course-and-slope-rating.html",ratingsSourceLabel:"Club’s published front-nine World Handicap ratings.",defaultTee:"white",par:36,
    tees:[["white","men",2952,34.6,119,36],["green","men",2849,34.1,117,36],["red","women",2614,35.4,126,36]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Book ahead. Play the nine-hole layout once or twice.",
    overview:"Parkland beside Killarney National Park, overlooking Lough Leane and the MacGillycuddy’s Reeks.",
    address:"Castlerosse Park Resort, Lakes of Killarney, Co. Kerry, V93 VN5P",
    bookingUrl:"https://visitors.brsgolf.com/castlerosse",
    facilities:["locker_rooms","club_hire","pull_trolley_hire","available_buggy_hire"],facilityNotes:{},
    pubRates:{source:"https://www.castlerosse.ie/Castlerosse-Golf-Club-Killarney.html",seasons:[
      {dateLabel:"Published non-resident rates · 2026 rates",periods:[{label:"Nine-hole round",windows:[],weekday:30,weekend:30},{label:"18 holes · two circuits",windows:[],weekday:48,weekend:48}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  240:{
    county:"dublin",jurisdiction:"ireland",routing:"St Margaret’s · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-st-margarets-v1.webp",width:1536,height:1024,alt:"Original illustration of St Margaret’s parkland fairway and water hazards",position:"center 43%"},
    ratingsSource:"https://stmargaretsgolf.com/golf-course/",ratingsSourceLabel:"Official 18-hole course guide.",defaultTee:"white",par:73,tees:[],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Visitor tee times are bookable online. Golf Ireland members should choose the applicable rate.",
    overview:"Parkland near Dublin Airport, with a lake carry on the par-five 8th.",
    address:"St Margaret’s Golf & Country Club, St Margaret’s, Co. Dublin, K67 K339",
    bookingUrl:"https://visitors.brsgolf.com/stmargarets/",
    facilities:["clubhouse","restaurant","driving_range","chipping_area","putting_green","golf_lessons","available_buggy_hire","pull_trolley_hire","electric_trolley","club_hire","pro_shop"],facilityNotes:{},
    pubRates:{source:"https://stmargaretsgolf.com/green-fees/",seasons:[
      {dateLabel:"Published 18-hole international rate · 2027",periods:[{label:"Weekday and weekend",windows:[],weekday:90,weekend:90}],golfIreland:{rate:[50,70],eligibility:"Golf Ireland members. Rates vary by day."}},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  422:{
    county:"tyrone",jurisdiction:"northern-ireland",routing:"Strabane · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-strabane-v1.webp",width:1536,height:1024,alt:"Original illustration of Strabane’s parkland in the Mourne valley",position:"center 46%"},
    ratingsSource:"https://discovernorthernireland.com/listing/strabane-golf-club/74293101/",ratingsSourceLabel:"Tourism Northern Ireland course details.",defaultTee:"white",par:69,tees:[],
    access:"Visitor tee times",visitorHeading:"Visitor notes",
    visitorAccess:"Book and pay online. If you play without a handicap, check the club’s equivalent playing-standard requirement.",
    overview:"Rolling parkland in the Sperrin foothills. The River Mourne comes into play on the 6th.",
    address:"33 Ballycolman Road, Strabane, Co. Tyrone, BT82 9PH",
    bookingUrl:"https://visitors.brsgolf.com/strabane",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","pull_trolley_hire","electric_trolley","available_buggy_hire"],
    facilityNotes:{restaurant:"Parkland 33."},
    pubRates:{source:"https://www.strabanegolfclub.co.uk/green-fees",seasons:[
      {dateLabel: "Published visitor rate · 2026 rates",periods:[{label:"Weekday and weekend",windows:[],weekday:25,weekend:30}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  243:{
    county:"dublin",jurisdiction:"ireland",routing:"Swords Open · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-swords-open-v1.webp",width:1536,height:1024,alt:"Original illustration of the low-lying Swords Open parkland",position:"center 43%"},
    ratingsSource:"https://www.fingal.ie/ga/node/3250",ratingsSourceLabel:"Fingal County Council course information.",defaultTee:"white",par:71,tees:[],
    access:"Pay and play",visitorHeading:"Visitor notes",visitorAccess:"Book Swords Open for this course, not the separate Roganstown Championship course.",
    overview:"Flat parkland beside the Broadmeadow River.",
    address:"Swords Open Golf Course, Naul Road, Roganstown, Swords, Co. Dublin, K67 P2E4",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=2FVXXM-59501-70883",
    facilities:["clubhouse","putting_green","chipping_area","warm_up_area","club_hire","pull_trolley_hire","electric_trolley","available_buggy_hire"],facilityNotes:{warm_up_area:"Practice nets."},
    pubRates:{source:"https://www.golf-ireland.ie/green-fees",seasons:[
      {dateLabel:"Published 18-hole visitor rate",periods:[{label:"Weekday and weekend",yearUnstated:true,windows:[],weekday:30,weekend:35}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  172:{
    county:"kerry",
    jurisdiction:"ireland",
    routing:"Killeen",
    holes:18,
    artwork:{
      url:"/course-art/ireland-killarney-killeen-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Killeen’s opening fairway beside Lough Leane",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "red",
        "women",
        null,
        74.3,
        134,
        74
      ],
      [
        "red",
        "men",
        null,
        68.3,
        125,
        72
      ],
      [
        "green",
        "women",
        null,
        77.5,
        141,
        74
      ],
      [
        "blue",
        "men",
        null,
        76.6,
        136,
        72
      ],
      [
        "white",
        "men",
        null,
        74.1,
        134,
        72
      ],
      [
        "green",
        "men",
        null,
        71.3,
        128,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose Killeen on the club’s tee sheet. Advance booking recommended.",
    overview:"Lakeside championship parkland with water in play throughout the round.",
    address:"Mahony’s Point, Killarney, Co. Kerry, V93 PR62, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/killarney",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "golf_lessons",
      "custom_fitting",
      "club_repairs",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "caddies",
      "forecaddies"
    ],
    facilityNotes:{
      driving_range:"Floodlit indoor and outdoor bays.",
      available_buggy_hire:"Reserve when booking.",
      caddies:"Book ahead.",
      forecaddies:"Book ahead."
    },
    pubRates:{
      source:"https://www.killarneygolfclub.ie/visitors/",
      seasons:[
        {
          dateLabel:"1 April to 30 September 2027",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2027-04-01",
                  "2027-09-30"
                ]
              ],
              weekday:250,
              weekend:250
            }
          ],
          golfIreland:{
            rate:[
              85,
              100
            ],
            eligibility:"Golf Ireland members only. Mon–Thu and Fri–Sun have different member rates."
          }
        },
        {
          dateLabel:"1 November 2026 to 31 March 2027",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2026-11-01",
                  "2027-03-31"
                ]
              ],
              weekday:150,
              weekend:150
            }
          ],
          golfIreland:{
            rate:[
              65,
              80
            ],
            eligibility:"Golf Ireland members only. Mon–Thu and Fri–Sun have different member rates."
          }
        }
      ]
    }
  },

  173:{
    county:"kerry",
    jurisdiction:"ireland",
    routing:"Mahony’s Point",
    holes:18,
    artwork:{
      url:"/course-art/ireland-killarney-mahonys-point-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Mahony’s Point looking towards Lough Leane and the MacGillycuddy’s Reeks",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "red",
        "women",
        null,
        72.9,
        133,
        74
      ],
      [
        "blue",
        "men",
        null,
        73.2,
        129,
        72
      ],
      [
        "white",
        "men",
        null,
        71.4,
        130,
        72
      ],
      [
        "red",
        "men",
        null,
        67.4,
        116,
        72
      ],
      [
        "green",
        "women",
        null,
        75.7,
        139,
        74
      ],
      [
        "green",
        "men",
        null,
        69.4,
        124,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose Mahony’s Point on the club’s tee sheet. Advance booking recommended.",
    overview:"Lakeside parkland with the final three holes playing towards Lough Leane.",
    address:"Mahony’s Point, Killarney, Co. Kerry, V93 PR62, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/killarney",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "golf_lessons",
      "custom_fitting",
      "club_repairs",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "caddies",
      "forecaddies"
    ],
    facilityNotes:{
      driving_range:"Floodlit indoor and outdoor bays.",
      available_buggy_hire:"Reserve when booking.",
      caddies:"Book ahead.",
      forecaddies:"Book ahead."
    },
    pubRates:{
      source:"https://www.killarneygolfclub.ie/visitors/",
      seasons:[
        {
          dateLabel:"1 April to 30 September 2027",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2027-04-01",
                  "2027-09-30"
                ]
              ],
              weekday:175,
              weekend:175
            }
          ],
          golfIreland:{
            rate:[
              70,
              80
            ],
            eligibility:"Golf Ireland members only. Mon–Thu and Fri–Sun have different member rates."
          }
        },
        {
          dateLabel:"1 November 2026 to 31 March 2027",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2026-11-01",
                  "2027-03-31"
                ]
              ],
              weekday:100,
              weekend:100
            }
          ],
          golfIreland:{
            rate:[
              55,
              70
            ],
            eligibility:"Golf Ireland members only. Mon–Thu and Fri–Sun have different member rates."
          }
        }
      ]
    }
  },

  423:{
    county:"waterford",jurisdiction:"ireland",routing:"Carrick-on-Suir · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-carrick-on-suir-v1.webp",width:1536,height:1024,alt:"Original illustration of Carrick-on-Suir’s parkland above the Suir Valley",position:"center 43%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"R&A World Handicap tee ratings.",defaultTee:"white",par:72,
    tees:[["white","men",null,71,124,72],["white","women",null,77.4,129,73]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Casual visitor rounds play from the white tees.",
    overview:"Parkland with views across the Suir Valley to the Comeragh Mountains.",
    address:"Carrick-on-Suir Golf Club, Garravoone, Co. Waterford, E32 KH32",
    bookingUrl:"https://visitors.brsgolf.com/carrickonsuir",
    facilities:["clubhouse","available_buggy_hire"],facilityNotes:{},
    pubRates:{source:"https://carrickgolfclub.net/club-information/",seasons:[
      {dateLabel:"Published 18-hole visitor rate",periods:[{label:"Weekday and weekend",yearUnstated:true,windows:[],weekday:40,weekend:40}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  440:{
    county:"kilkenny",jurisdiction:"ireland",routing:"New Ross · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-new-ross-v1.webp",width:1536,height:1024,alt:"Original illustration of New Ross’s downhill green and Blackstairs Mountains views",position:"center 43%"},
    ratingsSource:"https://www.newrossgolfclub.ie/the-course-overview/",ratingsSourceLabel:"Club course information.",defaultTee:"white",par:70,tees:[],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Visitor tee times can be booked online year-round. Check bank holiday availability.",
    overview:"Parkland with a downhill par-three 11th and views towards the Blackstairs Mountains.",
    address:"New Ross Golf Club, Tinneranny, New Ross",
    bookingUrl:"https://visitors.brsgolf.com/newross/",
    facilities:["clubhouse","restaurant","pro_shop","club_hire","available_buggy_hire","golf_lessons","warm_up_area","putting_green","chipping_area","locker_rooms"],facilityNotes:{warm_up_area:"Practice ground and nets."},
    pubRates:{source:"https://www.newrossgolfclub.ie/green-fees/",seasons:[
      {dateLabel:"April to September · 2026 rates",periods:[{label:"Weekday and weekend",windows:[],weekday:35,weekend:45}]},
      {dateLabel:"October to March · 2026 rates",periods:[{label:"Weekday and weekend",windows:[],weekday:30,weekend:35}]},
    ]},
  },

  273:{
    county:"kildare",jurisdiction:"ireland",routing:"Palmerstown House Estate · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-palmerstown-estate-v1.webp",width:1536,height:1024,alt:"Original illustration of the Palmerstown House Estate island green",position:"center 42%"},
    ratingsSource:"https://www.pga.info/discover/latest/news/irish-pga-championship-set-palmerstown-house-return-august/",ratingsSourceLabel:"PGA course information.",defaultTee:"white",par:72,tees:[],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Open year-round, subject to tee times and course conditions.",
    overview:"Estate parkland with an island green on the 10th.",
    address:"Palmerstown House Estate, Johnstown, Co. Kildare, W91 PX67",
    bookingUrl:"https://visitors.brsgolf.com/palmerstownhouse",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","driving_range","golf_lessons"],facilityNotes:{driving_range:"TrackMan range."},
    pubRates:{source:"https://www.palmerstownhouse.ie/green-fees.html",seasons:[
      {dateLabel:"Published non-Golf Ireland rate",periods:[{label:"Weekday and weekend",yearUnstated:true,windows:[],weekday:150,weekend:175}]},
      {dateLabel:"No separate rate confirmed for non-members",periods:[]},
    ]},
  },

  239:{
    county:"dublin",jurisdiction:"ireland",routing:"Slade Valley · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-slade-valley-v1.webp",width:1536,height:1024,alt:"Original illustration of Slade Valley’s elevated green in the Dublin Hills",position:"center 43%"},
    ratingsSource:"https://www.discoverireland.ie/dublin/slade-valley-golf-club",ratingsSourceLabel:"Fáilte Ireland course information.",defaultTee:"white",par:70,tees:[],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Book online and check course conditions before arrival.",
    overview:"Hillside parkland with elevated greens and views over Dublin.",
    address:"Slade Valley Golf Club, Brittas, Co. Dublin, D24 Y294",
    bookingUrl:"https://visitors.brsgolf.com/sladevalley",
    facilities:["clubhouse","bar","restaurant","pro_shop","available_buggy_hire"],facilityNotes:{available_buggy_hire:"Subject to course conditions."},
    pubRates:{source:"https://www.sladevalleygolfclub.ie/golf/green-fees",seasons:[
      {dateLabel:"Published standard visitor rate",periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:30,weekend:40}]},
      {dateLabel:"November to March · year not stated",periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:25,weekend:35}]},
    ]},
  },

  429:{
    county:"kilkenny",jurisdiction:"ireland",routing:"Waterford Golf Club · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-waterford-v1.webp",width:1536,height:1024,alt:"Original illustration of Waterford Golf Club’s elevated parkland above the city and the River Suir",position:"center 44%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"R&A World Handicap tee ratings.",defaultTee:"white",par:71,tees:[["red","women",null,72.5,125,74],["blue","men",null,71.2,127,71],["white","men",null,70.4,125,71]],
    access:"Visitor tee times",visitorHeading:"Visitor notes",visitorAccess:"Book online for Waterford Golf Club at Newrath, not at Williamstown.",
    overview:"Elevated parkland with views across the River Suir towards Waterford city.",
    address:"Mount Sion Road, Newrath, Co. Kilkenny, X91 P768",
    bookingUrl:"https://visitors.brsgolf.com/waterford",facilities:["clubhouse","restaurant","bar","driving_range","putting_green","chipping_area","practice_bunker"],facilityNotes:{},
    pubRates:{source:"https://www.waterfordgolfclub.com/greenfees",seasons:[
      {dateLabel:"April to October · year not stated",periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:45,weekend:50}]},
      {dateLabel:"November to March · year not stated",periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:40,weekend:45}]},
    ]},
  },

  431:{
    county:"waterford",jurisdiction:"ireland",routing:"Williamstown · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-williamstown-v1.webp",width:1536,height:1024,alt:"Original illustration of Williamstown’s rolling municipal parkland",position:"center 43%"},
    ratingsSource:"https://www.randa.org/course-handicap-calculator",ratingsSourceLabel:"R&A World Handicap tee ratings.",defaultTee:"yellow",par:72,tees:[["red","women",null,69.8,116,72],["blue","men",null,71.6,126,72],["yellow","men",null,69.2,121,72]],
    access:"Public pay and play",visitorHeading:"Visitor notes",
    visitorAccess:"Open daily subject to course conditions. Tee times can be booked up to one week ahead.",
    overview:"An Eddie Hackett-designed municipal course on rolling parkland.",
    address:"Williamstown, Outer Ring Road, Waterford, Co. Waterford",
    bookingUrl:"https://visitors.brsgolf.com/williamstown",
    facilities:[],facilityNotes:{},
    pubRates:{source:"https://williamstowngolfcourse.ie/pricing",seasons:[
      {dateLabel:"Published adult visitor rate · 2027",periods:[{label:"Weekday and weekend",windows:[["2027-01-01","2027-12-31"]],weekday:26,weekend:26}]},
      {dateLabel:"No separate off-season rate published",periods:[]},
    ]},
  },

  371:{
    county:"derry",
    jurisdiction:"northern-ireland",
    routing:"Prehen · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-city-of-derry-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Prehen’s tree-lined parkland above the River Foyle",
      position:"center 44%"
    },
    ratingsSource:"https://www.cityofderrygolfclub.com/viewround.php?roundid=61316",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"yellow",
    par:70,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Contact the club for visitor tee times on Prehen. The academy course is separate.",
    overview:"Wooded parkland overlooking the River Foyle. Par shown is from the yellow tees.",
    address:"City of Derry Golf Club, 49 Victoria Road, Prehen, BT47 2PU",
    bookingUrl:"https://www.cityofderrygolfclub.com/contact_us",
    bookingLabel:"Request a tee time",
    facilities:[
      "clubhouse",
      "pro_shop",
      "available_buggy_hire",
      "golf_lessons"
    ],
    facilityNotes:{
      available_buggy_hire:"Reserve with the pro shop."
    },
    pubRates:{
      source:"https://www.cityofderrygolfclub.com/green_fees",
      seasons:[
        {
          dateLabel:"March to October · year not stated",
          periods:[
            {
              label:"Twilight weekends after 2:30 pm",
              windows:[],
              weekday:50,
              weekend:70,
              yearUnstated:true,
              twilight:20
            }
          ],
          golfIreland:{
            rate:[
              30,
              35
            ],
            eligibility:"The club publishes this rate for local or Golf Ireland member visitors."
          }
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  284:{
    county:"cavan",
    jurisdiction:"ireland",
    routing:"Farnham Estate · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-farnham-estate-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Farnham Estate’s wooded parkland in Cavan",
      position:"center 44%"
    },
    ratingsSource:"https://www.discoverireland.ie/cavan/farnham-estate-golf-club",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Non-residents can book a round without staying at the resort.",
    overview:"Rolling meadows on the front nine and denser woodland on the back nine.",
    address:"Farnham Estate, Co. Cavan, H12 H6Y8",
    bookingUrl:"https://visitors.brsgolf.com/farnhamestate#/course/1",
    facilities:[
      "clubhouse",
      "pro_shop",
      "available_buggy_hire",
      "trolley_hire",
      "club_hire",
      "golf_lessons"
    ],
    facilityNotes:{
      clubhouse:"Light snacks and drinks."
    },
    pubRates:{
      source:"https://www.farnhamestate.ie/golf/rates/",
      seasons:[
        {
          dateLabel:"Published non-resident rates · 2027",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:65,
              weekend:75
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  111:{
    county:"cork",
    jurisdiction:"ireland",
    routing:"Kinsale · Farrangalway",
    holes:18,
    artwork:{
      url:"/course-art/ireland-kinsale-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Kinsale Golf Club’s inland parkland at Farrangalway",
      position:"center 44%"
    },
    ratingsSource:"https://www.discoverireland.ie/cork/kinsale-golf-club",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book online or through the pro shop.",
    overview:"Two loops through the rolling Cork countryside.",
    address:"Kinsale Golf Club, Farrangalway, Kinsale, Co. Cork, P17 FD73",
    bookingUrl:"https://visitors.brsgolf.com/kinsale",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "driving_range",
      "chipping_area",
      "putting_green",
      "pro_shop",
      "golf_lessons",
      "available_buggy_hire",
      "trolley_hire",
      "custom_fitting"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.kinsalegolf.ie/visitors",
      seasons:[
        {
          dateLabel:"Published non-Golf Ireland rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:70,
              weekend:80,
              yearUnstated:true
            }
          ],
          golfIreland:{
            rate:[
              50,
              60
            ],
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  142:{
    county:"cork",
    jurisdiction:"ireland",
    routing:"Macroom · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-macroom-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Macroom’s parkland along the River Sullane",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:71,
    tees:[
      [
        "white",
        "men",
        null,
        70.5,
        128,
        71
      ],
      [
        "green",
        "men",
        null,
        69.3,
        126,
        71
      ],
      [
        "yellow",
        "men",
        null,
        66.3,
        118,
        71
      ],
      [
        "red",
        "women",
        null,
        70.7,
        128,
        72
      ],
      [
        "green",
        "women",
        null,
        75.4,
        136,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book through the club’s public tee sheet.",
    overview:"The Sullane comes into play on the first five holes of the back nine.",
    address:"Macroom Golf Club, Lackaduve, Macroom, Co. Cork, P12 WK06",
    bookingUrl:"https://visitors.brsgolf.com/macroomgc",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "available_buggy_hire",
      "putting_green",
      "chipping_area",
      "warm_up_area"
    ],
    facilityNotes:{
      warm_up_area:"Practice net."
    },
    pubRates:{
      source:"https://macroomgolfclub.com/visitors/green-fees/",
      seasons:[
        {
          dateLabel:"Published 18-hole visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:40,
              weekend:50,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  261:{
    county:"kerry",
    jurisdiction:"ireland",
    routing:"Maine Valley · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-maine-valley-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Maine Valley parkland beneath the Kerry mountains",
      position:"center 44%"
    },
    ratingsSource:"https://mainevalleygolfclub.com/course/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book year-round, subject to tee times.",
    overview:"Tree-lined parkland in the hills above the lower Maine Valley.",
    address:"Maine Valley Members Golf Club, Stealroe, Killorglin, Co. Kerry, V93 H220",
    bookingUrl:"https://visitors.brsgolf.com/mainevalleymembers",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "locker_rooms",
      "putting_green",
      "club_hire",
      "pro_shop",
      "available_buggy_hire",
      "trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://mainevalleygolfclub.com/visitors/",
      seasons:[
        {
          dateLabel:"Published non-Golf Ireland rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:60,
              weekend:60,
              yearUnstated:true,
              twilight:50
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  280:{
    county:"donegal",
    jurisdiction:"ireland",
    routing:"North West · 18-hole links",
    holes:18,
    artwork:{
      url:"/course-art/ireland-north-west-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of North West Golf Club’s links beside Lough Swilly",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:70,
    tees:[
      [
        "white",
        "men",
        null,
        70.8,
        122,
        70
      ],
      [
        "green",
        "men",
        null,
        69.4,
        119,
        70
      ],
      [
        "yellow",
        "men",
        null,
        70.2,
        119,
        70
      ],
      [
        "red",
        "women",
        null,
        73.2,
        123,
        72
      ],
      [
        "red",
        "men",
        null,
        67.2,
        113,
        70
      ],
      [
        "green",
        "women",
        null,
        75.8,
        131,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor times can be booked online. Reserve caddies in advance.",
    overview:"Low coastal links on the shore of Lough Swilly.",
    address:"North West Golf Club, Lisfannon, Fahan, Co. Donegal, F93 W0VC",
    bookingUrl:"https://visitors.brsgolf.com/northwest",
    facilities:[
      "clubhouse",
      "bar",
      "pro_shop",
      "caddies",
      "forecaddies",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.northwestgolfclub.com/visitors-greenfees",
      seasons:[
        {
          dateLabel:"April to September · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:175,
              weekend:175,
              yearUnstated:true
            }
          ],
          golfIreland:{
            rate:[
              50,
              60
            ],
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        },
        {
          dateLabel:"October to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:90,
              weekend:90,
              yearUnstated:true
            }
          ],
          golfIreland:{
            rate:[
              50,
              60
            ],
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        }
      ]
    }
  },

  421:{
    county:"tyrone",
    jurisdiction:"northern-ireland",
    routing:"Omagh · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-omagh-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Omagh parkland in the Drumragh valley",
      position:"center 44%"
    },
    ratingsSource:"https://www.omaghgolfclub.co.uk/hole-by-hole",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:71,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book through the public tee sheet and reserve buggies in advance if needed.",
    overview:"Parkland on both sides of the Dublin Road; the 11th follows the River Drumragh.",
    address:"Omagh Golf Club, 83a Dublin Road, Omagh, Co. Tyrone, BT78 1HQ",
    bookingUrl:"https://visitors.brsgolf.com/omagh",
    facilities:[
      "clubhouse",
      "restaurant",
      "locker_rooms",
      "putting_green",
      "pro_shop",
      "available_buggy_hire",
      "trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://omaghgolfclub.co.uk/greenfees",
      seasons:[
        {
          dateLabel:"April to October · 2026 rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:40
            }
          ]
        },
        {
          dateLabel:"Winter · 2026 rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:25,
              weekend:30
            }
          ]
        }
      ]
    }
  },

  405:{
    county:"offaly",
    jurisdiction:"ireland",
    routing:"Tullamore · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-tullamore-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Tullamore’s parkland fairway at Brookfield",
      position:"center 44%"
    },
    ratingsSource:"https://www.tullamoregolfclub.ie/wp-content/uploads/2024/05/Tullamore-GC-Score-Card-2024-NEW.pdf",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:70,
    tees:[
      [
        "blue",
        "men",
        6467,
        71.8,
        131,
        70
      ],
      [
        "white",
        "men",
        6243,
        70.9,
        129,
        70
      ],
      [
        "red",
        "women",
        5460,
        72.7,
        129,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book online. Winter routing can vary; check which holes are open.",
    overview:"Midlands parkland with tree-lined fairways.",
    address:"Tullamore Golf Club, Brookfield, Tullamore, Co. Offaly, R35 YF62",
    bookingUrl:"https://visitors.brsgolf.com/tullamore",
    facilities:[
      "clubhouse"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.tullamoregolfclub.ie/green-fees/",
      seasons:[
        {
          dateLabel:"April to October · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:50,
              weekend:60,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"November to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:40,
              weekend:45
            }
          ]
        }
      ]
    }
  },

  108:{
    county:"cork",
    jurisdiction:"ireland",
    routing:"Cork Golf Club",
    holes:18,
    artwork:{
      url:"/course-art/ireland-cork-golf-club-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Cork Golf Club’s limestone quarry and Cork Harbour",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "blue",
        "men",
        null,
        73,
        135,
        72
      ],
      [
        "white",
        "men",
        null,
        71.8,
        133,
        72
      ],
      [
        "green",
        "men",
        null,
        70.4,
        132,
        72
      ],
      [
        "red",
        "women",
        null,
        73.2,
        129,
        74
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Individual bookings require full payment. Published 2026 bands only.",
    overview:"MacKenzie parkland through limestone quarries on the edge of Cork Harbour.",
    address:"Wallingstown, Little Island, Co. Cork, T45 YT26",
    bookingUrl:"https://visitors.brsgolf.com/cork",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "caddies",
      "forecaddies"
    ],
    facilityNotes:{
      available_buggy_hire:"Limited. Book ahead.",
      caddies:"Request before arrival; availability varies.",
      forecaddies:"Request before arrival; availability varies."
    },
    pubRates:{
      source:"https://www.corkgolfclub.ie/green-fees",
      seasons:[
        {
          dateLabel:"2026 rates",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              weekday:195,
              weekend:195
            }
          ],
          golfIreland:{
            rate:115,
            eligibility:"Golf Ireland members only."
          }
        },
        {
          dateLabel:"",
          periods:[]
        }
      ]
    }
  },

  109:{
    county:"cork",
    jurisdiction:"ireland",
    routing:"Castlemartyr Resort",
    holes:18,
    artwork:{
      url:"/course-art/ireland-castlemartyr-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of the Castlemartyr inland course and old estate",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "blue",
        "men",
        null,
        73,
        131,
        72
      ],
      [
        "white",
        "men",
        null,
        69.9,
        126,
        72
      ],
      [
        "red",
        "women",
        null,
        72.2,
        129,
        73
      ],
      [
        "red",
        "men",
        null,
        67.5,
        110,
        72
      ],
      [
        "white",
        "women",
        null,
        75.7,
        137,
        73
      ],
      [
        "green",
        "men",
        null,
        71.7,
        132,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Published 2026 international band. Hire items must be booked ahead.",
    overview:"Open, rolling fairways on an old East Cork manor estate.",
    address:"Castlemartyr Resort, Co. Cork, P25 X300",
    bookingUrl:"https://www.chronogolf.ie/club/castlemartyr-resort",
    facilities:[
      "clubhouse",
      "pro_shop",
      "driving_range",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "available_buggy_hire",
      "accommodation"
    ],
    facilityNotes:{
      available_buggy_hire:"April to September only. Book ahead.",
      driving_range:"Public resort practice bays."
    },
    pubRates:{
      source:"https://www.castlemartyrresort.ie/golf/green-fees/",
      seasons:[
        {
          dateLabel:"2026 rates",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              weekday:180,
              weekend:180
            }
          ]
        },
        {
          dateLabel:"",
          periods:[]
        }
      ]
    }
  },

  428:{
    county:"waterford",
    jurisdiction:"ireland",
    routing:"Old Course",
    holes:18,
    artwork:{
      url:"/course-art/ireland-tramore-old-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Tramore Old Course’s parkland fairway and stream",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "blue",
        "men",
        6658,
        73.3,
        132,
        72
      ],
      [
        "white",
        "men",
        6368,
        71.9,
        129,
        72
      ],
      [
        "green",
        "men",
        6126,
        70.7,
        127,
        72
      ],
      [
        "red",
        "men",
        null,
        68.7,
        122,
        72
      ],
      [
        "red",
        "women",
        5715,
        74.4,
        127,
        75
      ],
      [
        "green",
        "women",
        null,
        76.3,
        134,
        75
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose the Old Course, not Newtown. Published 2026 bands.",
    overview:"Mature parkland with a stream crossing the par-5 second.",
    address:"Newtown Hill, Tramore, Co. Waterford",
    bookingUrl:"https://brsgolf.com/tramore/visitor_month.php?course_id=1",
    facilities:[
      "clubhouse",
      "restaurant",
      "pro_shop",
      "putting_green",
      "practice_bunker",
      "warm_up_area",
      "golf_lessons",
      "indoor_swing_room",
      "available_buggy_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    facilityNotes:{
      warm_up_area:"Practice nets available.",
      available_buggy_hire:"Electric buggies; book ahead."
    },
    pubRates:{
      source:"https://tramoregolfclub.com/home/green-fees/",
      seasons:[
        {
          dateLabel:"April to October · 2026 rates",
          periods:[
            {
              label:"Mon–Thu and Fri–Sun",
              windows:[
                [
                  "2026-05-01",
                  "2026-10-31"
                ]
              ],
              weekday:70,
              weekend:90
            }
          ]
        },
        {
          dateLabel:"November to March · 2026 rates",
          periods:[
            {
              label:"Mon–Thu and Fri–Sun",
              windows:[
                [
                  "2026-11-01",
                  "2026-12-31"
                ]
              ],
              weekday:55,
              weekend:70
            }
          ]
        }
      ]
    }
  },

  444:{
    county:"waterford",
    jurisdiction:"ireland",
    routing:"Newtown Nine",
    holes:9,
    artwork:{
      url:"/course-art/ireland-tramore-newtown-nine-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Newtown Nine’s lake guarding the fourth green",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:35,
    tees:[
      [
        "blue",
        "men",
        3152,
        35.8,
        128,
        35
      ],
      [
        "white",
        "men",
        3021,
        35.2,
        124,
        35
      ],
      [
        "green",
        "men",
        2861,
        34.4,
        123,
        35
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Nine distinct holes. The 18-hole booking is two laps. Published 2026 bands.",
    overview:"The fourth green is protected by a lake. A stream crosses the line into the ninth green.",
    address:"Newtown Hill, Tramore, Co. Waterford",
    bookingUrl:"https://brsgolf.com/tramore/visitor_month.php?course_id=3",
    facilities:[
      "clubhouse",
      "restaurant",
      "pro_shop",
      "putting_green",
      "practice_bunker",
      "warm_up_area",
      "golf_lessons",
      "indoor_swing_room"
    ],
    facilityNotes:{
      warm_up_area:"Practice nets available."
    },
    pubRates:{
      source:"https://tramoregolfclub.com/home/green-fees/",
      seasons:[
        {
          dateLabel:"April to October · 2026 rates",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2026-05-01",
                  "2026-10-31"
                ]
              ],
              weekday:30,
              weekend:30
            }
          ]
        },
        {
          dateLabel:"November to March · 2026 rates",
          periods:[
            {
              label:"Same band all week",
              windows:[
                [
                  "2026-11-01",
                  "2026-12-31"
                ]
              ],
              weekday:30,
              weekend:30
            }
          ]
        }
      ]
    }
  },

  392:{
    county:"meath",
    jurisdiction:"ireland",
    routing:"County Meath · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-county-meath-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of County Meath’s mature parkland near Trim",
      position:"center 44%"
    },
    ratingsSource:"https://www.countymeathgolfclubtrim.ie/course-scorecard",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:73,
    tees:[
      [
        "white",
        "men",
        6702,
        73.5,
        136,
        73
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book online or check in with the pro shop.",
    overview:"An Eddie Hackett-designed parkland course outside Trim.",
    address:"County Meath Golf Club, Newtownmoynagh, Trim, Co. Meath, C15 X212",
    bookingUrl:"https://visitors.brsgolf.com/comeath",
    facilities:[
      "clubhouse",
      "restaurant",
      "pro_shop",
      "driving_range"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.countymeathgolfclubtrim.ie/greenfees",
      seasons:[
        {
          dateLabel:"April to September · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:45,
              weekend:55,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"October to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:45,
              yearUnstated:true
            }
          ]
        }
      ]
    }
  },

  161:{
    county:"dublin",
    jurisdiction:"ireland",
    routing:"Deer Park · main 18 holes",
    holes:18,
    artwork:{
      url:"/course-art/ireland-deer-park-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Deer Park’s elevated parkland on the Howth peninsula",
      position:"center 44%"
    },
    ratingsSource:"https://www.fingal.ie/directory/amenities/golf/deer-park-hotel-golf-courses",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose the 18-hole Deer Park course rather than St Fintan’s or pitch and putt.",
    overview:"Upland parkland above Howth, with views towards Ireland’s Eye and Dublin Bay.",
    address:"Howth Castle, Howth, Dublin, D13 T8K1",
    bookingUrl:"https://www.chronogolf.ie/club/deer-park-hotel-golf-clubs",
    facilities:[
      "pro_shop",
      "club_hire",
      "available_buggy_hire",
      "trolley_hire",
      "golf_lessons"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://deerparkgolf.ie/golf/club-hire-and-buggies/",
      seasons:[
        {
          dateLabel:"Published 18-hole visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:40,
              weekend:40,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  293:{
    county:"kerry",
    jurisdiction:"ireland",
    routing:"Parknasilla · nine-hole parkland",
    holes:9,
    artwork:{
      url:"/course-art/ireland-parknasilla-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of the Parknasilla green by the shore of Kenmare Bay",
      position:"center 44%"
    },
    ratingsSource:"https://parknasillagolfclub.ie/golf-course/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:36,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Independent visitors can play nine holes or repeat the layout for 18.",
    overview:"Wooded estate fairways and a signature 8th green on the sheltered bay.",
    address:"Parknasilla Golf Club, Sneem, Co. Kerry, V93 EK71",
    bookingUrl:"https://parknasilla.teetimes4you.com",
    facilities:[
      "pro_shop",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://parknasillagolfclub.ie/green-fees/",
      seasons:[
        {
          dateLabel:"Published visitor rates · 2026 rates",
          periods:[
            {
              label:"Nine-hole round",
              windows:[],
              weekday:35,
              weekend:35
            },
            {
              label:"18 holes · two circuits",
              windows:[],
              weekday:55,
              weekend:55
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  294:{
    county:"kerry",
    jurisdiction:"ireland",
    routing:"Ross · Killarney Racecourse nine",
    holes:9,
    artwork:{
      url:"/course-art/ireland-ross-killarney-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Ross Golf Course in the Killarney Racecourse grounds",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:36,
    tees:[
      [
        "blue",
        "men",
        null,
        36.0,
        129,
        36
      ],
      [
        "white",
        "men",
        null,
        35.5,
        124,
        36
      ],
      [
        "green",
        "men",
        null,
        35.0,
        128,
        36
      ],
      [
        "red",
        "women",
        null,
        36.0,
        120,
        36
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"The 18-hole price covers two laps. Winter layout can differ.",
    overview:"Parkland laid out in and around Killarney Racecourse.",
    address:"Ross Golf Course, Ross Road, Killarney, Co. Kerry",
    bookingUrl:"https://visitors.brsgolf.com/rossgc",
    facilities:[
      "clubhouse",
      "locker_rooms",
      "club_hire",
      "available_buggy_hire"
    ],
    facilityNotes:{
      clubhouse:"Racecourse Café."
    },
    pubRates:{
      source:"https://rossgolfcourse.ie/green-fees/",
      seasons:[
        {
          dateLabel:"April to October · 2026 rates",
          periods:[
            {
              label:"Nine-hole round",
              windows:[],
              weekday:40,
              weekend:40
            },
            {
              label:"18 holes · two circuits",
              windows:[],
              weekday:60,
              weekend:60
            }
          ]
        },
        {
          dateLabel:"November to March · 2026 rates",
          periods:[
            {
              label:"Nine-hole round",
              windows:[],
              weekday:20,
              weekend:20
            },
            {
              label:"18 holes · two circuits",
              windows:[],
              weekday:30,
              weekend:30
            }
          ]
        }
      ]
    }
  },

  303:{
    county:"laois",
    jurisdiction:"ireland",
    routing:"Abbeyleix · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-abbeyleix-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Abbeyleix’s mature parkland fairway",
      position:"center 44%"
    },
    ratingsSource:"https://www.discoverireland.ie/laois/abbeyleix-golf-club",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book a round year-round, subject to availability.",
    overview:"Wooded Laois parkland, with water guarding the dogleg 11th green.",
    address:"Abbeyleix Golf Club, Rathmoyle, Abbeyleix, Co. Laois, R32 V583",
    bookingUrl:"https://visitors.brsgolf.com/abbeyleix",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar"
    ],
    facilityNotes:{
      restaurant:"Roots Bar & Restaurant."
    },
    pubRates:{
      source:"https://abbeyleixgolfclub.ie/",
      seasons:[
        {
          dateLabel:"Published visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:25,
              weekend:30,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  311:{
    county:"antrim",
    jurisdiction:"northern-ireland",
    routing:"Allen Park · public 18 holes",
    holes:18,
    artwork:{
      url:"/course-art/ireland-allen-park-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Allen Park’s gentle fairways and lakes in Antrim",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "white",
        "men",
        null,
        71.2,
        124,
        72
      ],
      [
        "yellow",
        "men",
        null,
        69.9,
        122,
        72
      ],
      [
        "red",
        "women",
        null,
        72.4,
        127,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book up to seven days ahead from 6 pm. Club membership is not required.",
    overview:"Parkland with three lakes. This is the council’s public course used by Antrim Golf Club.",
    address:"Allen Park, 45 Castle Road, Antrim, BT41 4NA",
    bookingUrl:"https://visitors.brsgolf.com/allenpark",
    facilities:[
      "clubhouse",
      "restaurant",
      "driving_range",
      "chipping_area",
      "practice_bunker",
      "available_buggy_hire",
      "warm_up_area"
    ],
    facilityNotes:{
      restaurant:"Mulligan’s.",
      warm_up_area:"Indoor simulator and synthetic practice area.",
      available_buggy_hire:"Weather permitting."
    },
    pubRates:{
      source:"https://antrimandnewtownabbey.gov.uk/leisure-centres/book-online/book-golf/",
      seasons:[
        {
          dateLabel:"Published 18-hole pay-and-play rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:23.81,
              weekend:26.91,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  330:{
    county:"armagh",
    jurisdiction:"northern-ireland",
    routing:"Ashfield · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-ashfield-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Ashfield’s rolling South Armagh parkland",
      position:"center 44%"
    },
    ratingsSource:"https://www.ashfieldgolfcourse.com/course",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:69,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book online or check availability with the course.",
    overview:"Parkland with mature trees and water hazards.",
    address:"Ashfield Golf Club, Cregganduff Road, Cullyhanna, Co. Armagh, BT35 0NA",
    bookingUrl:"https://visitors.brsgolf.com/ashfield",
    facilities:[
      "clubhouse"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.ashfieldgolfcourse.com/visitors",
      seasons:[
        {
          dateLabel:"Published indicative visitor rate",
          periods:[
            {
              label:"Mon–Thu and Fri–Sun",
              windows:[],
              weekday:20,
              weekend:25
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  333:{
    county:"down",
    jurisdiction:"northern-ireland",
    routing:"Banbridge · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-banbridge-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Banbridge fairways winding through County Down’s drumlins",
      position:"center 44%"
    },
    ratingsSource:"https://discovernorthernireland.com/listing/banbridge-golf-club/74728101/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:69,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Use the public tee sheet and ring the pro shop if your preferred time is not shown.",
    overview:"Rolling parkland with tree-lined fairways.",
    address:"Banbridge Golf Club, 116 Huntly Road, Banbridge, Co. Down, BT32 3UR",
    bookingUrl:"https://visitors.brsgolf.com/banbridge",
    facilities:[
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://banbridgegolfclub.com/green-fees-society-rates/",
      seasons:[
        {
          dateLabel:"Published ordinary visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:35,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  336:{
    county:"down",
    jurisdiction:"northern-ireland",
    routing:"Bright Castle · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-bright-castle-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Bright Castle’s parkland with the distant Mournes",
      position:"center 44%"
    },
    ratingsSource:"https://visitors.brsgolf.com/brightcastle",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:73,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Non-members can book directly through the public tee sheet.",
    overview:"Rolling parkland near Downpatrick.",
    address:"Bright Castle Golf Club, 14 Coniamstown Road, Bright, Downpatrick, BT30 8LU",
    bookingUrl:"https://visitors.brsgolf.com/brightcastle#/course/1",
    facilities:[
      "clubhouse",
      "available_buggy_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/brightcastle",
      seasons:[
        {
          dateLabel:"Published visitor band",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:20,
              weekend:26
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  274:{
    county:"kilkenny",
    jurisdiction:"ireland",
    routing:"Castlecomer · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-castlecomer-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of parkland on the Castlecomer Plateau",
      position:"center 44%"
    },
    ratingsSource:"https://castlecomergolf.ie/wp-content/uploads/2020/06/Score-card-Castlecomer.pdf",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor times are bookable seven days a week, subject to availability.",
    overview:"Upland parkland with mature cedars and oaks framing the ninth green.",
    address:"Castlecomer Golf Club, Drumgoole, Castlecomer, Co. Kilkenny",
    bookingUrl:"https://visitors.brsgolf.com/castlecomer",
    facilities:[
      "clubhouse",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://castlecomergolf.ie/green-fees-societies/",
      seasons:[
        {
          dateLabel:"Published adult visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:40,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  338:{
    county:"down",
    jurisdiction:"northern-ireland",
    routing:"Castlereagh Hills · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-castlereagh-hills-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Castlereagh Hills parkland with distant Strangford Lough",
      position:"center 44%"
    },
    ratingsSource:"https://www.castlereaghhills.com/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:69,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Twilight starts at 5:30 pm weekdays and 3 pm on Saturdays and Sundays.",
    overview:"Elevated parkland with views towards Strangford Lough.",
    address:"Castlereagh Hills Golf Course, Upper Braniel Road, Belfast, BT5 7TX",
    bookingUrl:"https://visitors.brsgolf.com/castlereaghhills",
    facilities:[
      "clubhouse",
      "available_buggy_hire",
      "trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.castlereaghhills.com/visitors/visitor-rates/",
      seasons:[
        {
          dateLabel:"Published visitor tariff · 2026–27",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:25,
              weekend:32,
              yearUnstated:true,
              twilight:[
                17,
                20
              ]
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  360:{
    county:"armagh",
    jurisdiction:"northern-ireland",
    routing:"Cloverhill · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-cloverhill-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Cloverhill’s finishing green below the Ring of Gullion hills",
      position:"center 44%"
    },
    ratingsSource:"https://discovernorthernireland.com/listing/cloverhill-golf-club/74717101/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:70,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor bookings are available through the club’s tee sheet.",
    overview:"Elevated South Armagh parkland. The final approach plays over water.",
    address:"Cloverhill Golf Club, Lough Road, Mullaghbawn, Co. Armagh, BT35 9XP",
    bookingUrl:"https://visitors.brsgolf.com/cloverhill",
    facilities:[
      "clubhouse"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.cloverhillgolfclub.co.uk/visitors/green-fees/",
      seasons:[
        {
          dateLabel:"Published visitor band · 2026 rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:35
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  361:{
    county:"armagh",
    jurisdiction:"northern-ireland",
    routing:"County Armagh · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-county-armagh-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of County Armagh’s parkland in the Palace Demesne",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:69,
    tees:[
      [
        "white",
        "men",
        null,
        68.9,
        118,
        69
      ],
      [
        "green",
        "men",
        null,
        67.5,
        116,
        69
      ],
      [
        "red",
        "men",
        null,
        64.6,
        106,
        69
      ],
      [
        "red",
        "women",
        null,
        68.9,
        113,
        70
      ],
      [
        "green",
        "women",
        null,
        73,
        119,
        70
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor tee times are available year-round, subject to course conditions.",
    overview:"Mature parkland in the Palace Demesne with views over Armagh.",
    address:"County Armagh Golf Club, The Palace Demesne, Armagh, BT60 1EN",
    bookingUrl:"https://visitors.brsgolf.com/countyarmagh",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.golfarmagh.co.uk/index.php/information/societies-and-green-fees",
      seasons:[
        {
          dateLabel:"Published 18-hole visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:40,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  306:{
    county:"longford",
    jurisdiction:"ireland",
    routing:"County Longford · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-county-longford-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of the rolling parkland at County Longford Golf Club",
      position:"center 44%"
    },
    ratingsSource:"https://www.countylongfordgolfclub.com/the-course/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor tee times are bookable online.",
    overview:"Midlands parkland with a pitch over water to the final green.",
    address:"County Longford Golf Club, Leader Park, Glack, Longford, Co. Longford, N39 E8Y1",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=TI55AT-15855-59204",
    facilities:[
      "clubhouse",
      "club_hire",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.countylongfordgolfclub.com/visitors/",
      seasons:[
        {
          dateLabel:"April to October · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:45,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"November to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:40,
              yearUnstated:true
            }
          ]
        }
      ]
    }
  },

  328:{
    county:"antrim",
    jurisdiction:"northern-ireland",
    routing:"Greenacres · main 18 holes",
    holes:18,
    artwork:{
      url:"/course-art/ireland-greenacres-main-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Greenacres’ parkland and lakes in Ballyrobert",
      position:"center 44%"
    },
    ratingsSource:"https://www.greenacresgolfcentre.co.uk/18-hole-course/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:70,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose the 18-hole course when booking, not the Lislea short course.",
    overview:"Low rolling parkland with six lakes. This listing is for the main course.",
    address:"Greenacres Golf Centre, 155 Ballyrobert Road, Ballyclare, Co. Antrim, BT39 9RT",
    bookingUrl:"https://visitors.brsgolf.com/greenacres",
    facilities:[
      "driving_range",
      "putting_green",
      "chipping_area",
      "golf_lessons",
      "available_buggy_hire",
      "trolley_hire",
      "club_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.greenacresgolfcentre.co.uk/18-hole-course/",
      seasons:[
        {
          dateLabel:"Published single-player visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:38,
              weekend:40,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  299:{
    county:"kildare",
    jurisdiction:"ireland",
    routing:"Highfield · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-highfield-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Highfield’s gentle Kildare parkland",
      position:"center 44%"
    },
    ratingsSource:"https://www.discoverireland.ie/kildare/highfield-golf-course",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:70,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Advance tee times are available online.",
    overview:"Rolling parkland near Carbury. The opening tee is on the clubhouse roof.",
    address:"Highfield Golf and Country Club, Highfield, Carbury, Co. Kildare, W91 H24W",
    bookingUrl:"https://visitors.brsgolf.com/highfield",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "driving_range",
      "pull_trolley_hire",
      "available_buggy_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://visithighfield.ie/green-fees/",
      seasons:[
        {
          dateLabel:"Published 18-hole visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:35,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  270:{
    county:"kildare",
    jurisdiction:"ireland",
    routing:"Killeen, Kildare · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-killeen-kildare-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Killeen’s parkland and water hazards in County Kildare",
      position:"center 44%"
    },
    ratingsSource:"https://www.killeengolf.com/scorecard/",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "blue",
        "men",
        6743,
        73.2,
        131,
        72
      ],
      [
        "white",
        "men",
        6468,
        71.8,
        130,
        72
      ],
      [
        "green",
        "men",
        6193,
        70.4,
        125,
        72
      ],
      [
        "red",
        "women",
        5374,
        71.2,
        128,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book at Killeen, County Kildare, not Killeen in Killarney.",
    overview:"Tree-lined parkland in Kildare with water in play.",
    address:"Killeen Golf Club, Killeenmore, Naas, Co. Kildare, W91 Y579",
    bookingUrl:"https://visitors.brsgolf.com/killeen",
    facilities:[
      "clubhouse",
      "warm_up_area",
      "putting_green",
      "chipping_area"
    ],
    facilityNotes:{
      warm_up_area:"Long practice area and nets."
    },
    pubRates:{
      source:"https://www.killeengolf.com/green-fees/",
      seasons:[
        {
          dateLabel:"April to September · 2026 rates",
          periods:[
            {
              label:"Twilight from 5 pm",
              windows:[],
              weekday:45,
              weekend:55,
              twilight:[
                25,
                35
              ]
            }
          ]
        },
        {
          dateLabel:"October to March · 2026 rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:40,
              weekend:50
            }
          ]
        }
      ]
    }
  },

  235:{
    county:"dublin",
    jurisdiction:"ireland",
    routing:"Roganstown Championship · 18 holes",
    holes:18,
    artwork:{
      url:"/course-art/ireland-roganstown-championship-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of the Roganstown Championship parkland and lake",
      position:"center 44%"
    },
    ratingsSource:"https://www.discoverireland.ie/dublin/roganstown-golf-country-club",
    ratingsSourceLabel:"Official course information and published tee ratings where available.",
    defaultTee:"white",
    par:71,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Choose Roganstown Championship when booking this course.",
    overview:"Rolling resort parkland with water hazards. The Swords Open course is separate.",
    address:"Roganstown Hotel & Country Club, Naul Road, Swords, Co. Dublin, K67 P2E4",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=A1C256-000001-UFGSF",
    facilities:[
      "clubhouse",
      "pro_shop",
      "restaurant",
      "bar",
      "warm_up_area",
      "golf_lessons"
    ],
    facilityNotes:{
      warm_up_area:"Practice facilities and indoor simulator."
    },
    pubRates:{
      source:"https://www.golf-ireland.ie/green-fees",
      seasons:[
        {
          dateLabel:"April to October · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:60,
              weekend:70,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"November to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:45,
              weekend:55,
              yearUnstated:true
            }
          ]
        }
      ]
    }
  },

  178:{
    county:"tipperary",
    jurisdiction:"ireland",
    routing:"Cahir Park",
    holes:18,
    artwork:{
      url:"/course-art/ireland-cahir-park-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Cahir Park by the River Suir",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:71,
    tees:[
      [
        "blue",
        "men",
        null,
        71.9,
        127,
        71
      ],
      [
        "green",
        "men",
        null,
        69.6,
        122,
        71
      ],
      [
        "white",
        "men",
        null,
        70,
        120,
        71
      ],
      [
        "red",
        "women",
        null,
        71.4,
        115,
        73
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Weekday twilight starts at 6pm. Winter layouts vary; shorter rounds have separate rates.",
    overview:"Parkland on the River Suir with mountain views across the Golden Vale.",
    address:"Kilcommon, Cahir, Co. Tipperary",
    bookingUrl:"https://visitors.brsgolf.com/cahirpark",
    facilities:[
      "clubhouse",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_area",
      "available_buggy_hire"
    ],
    facilityNotes:{
      driving_range:"Covered bays beside the first hole."
    },
    pubRates:{
      source:"https://cahirgolfclub.com/green-fees-societies/",
      seasons:[
        {
          dateLabel:"2026 rates",
          periods:[
            {
              label:"Regular visitor rates",
              windows:[],
              weekday:35,
              weekend:[
                40,
                50
              ],
              twilight:[
                20,
                25
              ]
            }
          ]
        },
        {
          dateLabel:"Winter · 2026 rates",
          periods:[
            {
              label:"18-hole visitor rates",
              windows:[],
              weekday:30,
              weekend:35
            }
          ]
        }
      ]
    }
  },

  179:{
    county:"tipperary",
    jurisdiction:"ireland",
    routing:"Thurles",
    holes:18,
    artwork:{
      url:"/course-art/ireland-thurles-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of a stone bridge across a Thurles parkland water feature",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "white",
        "men",
        null,
        71.3,
        130,
        72
      ],
      [
        "yellow",
        "men",
        null,
        70.5,
        127,
        72
      ],
      [
        "blue",
        "men",
        null,
        72.3,
        133,
        72
      ],
      [
        "red",
        "women",
        null,
        73.1,
        124,
        73
      ]
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book designated visitor tee times. Thursday opens are separate.",
    overview:"Parkland with stone bridges across water features on the front nine.",
    address:"Thurles, Co. Tipperary",
    bookingUrl:"https://visitors.brsgolf.com/thurles",
    facilities:[
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    facilityNotes:{
      available_buggy_hire:"Reserve ahead.",
      club_hire:"Reserve ahead.",
      electric_trolley:"Reserve ahead."
    },
    pubRates:{
      source:"https://thurlesgolfclub.ie/visitors-green-fees/",
      seasons:[
        {
          dateLabel:"Published visitor range",
          periods:[
            {
              label:"Published visitor band",
              windows:[],
              weekday:[
                35,
                45
              ],
              weekend:[
                35,
                45
              ],
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"",
          periods:[]
        }
      ]
    }
  },

  412:{
    county:"tipperary",
    jurisdiction:"ireland",
    routing:"Dundrum",
    holes:18,
    artwork:{
      url:"/course-art/ireland-co-tipperary-dundrum-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Dundrum’s estate parkland and the Multeen River",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "green",
        "men",
        null,
        70.7,
        132,
        72
      ],
      [
        "blue",
        "men",
        null,
        75.2,
        140,
        72
      ],
      [
        "red",
        "women",
        null,
        69.9,
        129,
        72
      ],
      [
        "white",
        "men",
        null,
        72.4,
        135,
        72
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book the green-fee tee sheet, not Open Singles. Clubhouse tea and coffee only; bar and restaurant not operating.",
    overview:"Reopened estate parkland with the Multeen River and water hazards.",
    address:"Dundrum, Co. Tipperary",
    bookingUrl:"https://visitors.brsgolf.com/dundrumhousegolf",
    facilities:[
      "clubhouse",
      "driving_range",
      "warm_up_area"
    ],
    facilityNotes:{
      driving_range:"Trackman driving range."
    },
    pubRates:{
      source:"https://cotipperarygolfclub.ie/",
      seasons:[{dateLabel:"Published visitor rates · 2027",periods:[{label:"Mon–Thu and Fri–Sun",windows:[],weekday:35,weekend:40}]},{dateLabel:"",periods:[]}]
    }
  },

  424:{
    county:"waterford",
    jurisdiction:"ireland",
    routing:"Dungarvan",
    holes:18,
    artwork:{
      url:"/course-art/ireland-dungarvan-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Dungarvan parkland facing the bay and Comeragh Mountains",
      position:"center 43%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course handicap tables.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "green",
        "men",
        null,
        70.7,
        122,
        72
      ],
      [
        "red",
        "women",
        null,
        72.3,
        120,
        74
      ],
      [
        "blue",
        "men",
        null,
        72.9,
        123,
        72
      ],
      [
        "white",
        "men",
        null,
        71.9,
        120,
        72
      ],
      [
        "red",
        "men",
        null,
        66.6,
        112,
        72
      ],
      [
        "green",
        "women",
        null,
        76.3,
        129,
        74
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Separate nine-hole rates. Private buggies need third-party insurance.",
    overview:"Parkland beside Dungarvan Bay and the Waterford Greenway, with Comeragh views.",
    address:"Knocknagranagh, Dungarvan, Co. Waterford, X35 A275",
    bookingUrl:"https://visitors.brsgolf.com/dungarvan",
    facilities:[
      "clubhouse",
      "bar",
      "restaurant",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    facilityNotes:{
      electric_trolley:"GPS trolleys also available."
    },
    pubRates:{
      source:"https://www.dungarvangolfclub.com/green-fees/",
      seasons:[
        {
          dateLabel:"Published 18-hole rates",
          periods:[
            {
              label:"Weekdays and weekends",
              windows:[],
              weekday:40,
              weekend:45,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"",
          periods:[]
        }
      ]
    }
  },

  366:{
    county:"armagh",
    jurisdiction:"northern-ireland",
    routing:"Tandragee · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-tandragee-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Tandragee",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:71,
    tees:[
      [
        "white",
        "men",
        null,
        69.3,
        122,
        71
      ],
      [
        "yellow",
        "men",
        null,
        68.2,
        121,
        71
      ],
      [
        "red",
        "women",
        null,
        72.4,
        119,
        73
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book through the casual visitor tee sheet. Winter ground conditions may affect buggy access.",
    overview:"Estate parkland in the hills of County Armagh.",
    address:"11 Markethill Road, Tandragee, Co. Armagh, BT62 2ER",
    bookingUrl:"https://tandragee.hub.clubv1.com/visitors/booking",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "available_buggy_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://tandragee.co.uk/Page/CustomPage?pageId=3028",
      seasons:[
        {
          dateLabel:"Published visitor rates · 2026 rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:40
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  127:{
    county:"dublin",
    jurisdiction:"ireland",
    routing:"Castleknock · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-castleknock-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Castleknock",
      position:"center 44%"
    },
    ratingsSource:"https://www.visitdublin.com/castleknock-golf-club",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor tee times are available year-round. Check the tee sheet for the payable price.",
    overview:"Two closing approaches share a green over water.",
    address:"Porterstown Road, Diswellstown, Dublin 15, D15 E20R",
    bookingUrl:"https://www.chronogolf.com/en/club/17608/widget?medium=widget&source=club",
    facilities:[
      "clubhouse",
      "restaurant",
      "locker_rooms",
      "pro_shop",
      "custom_fitting",
      "golf_lessons",
      "club_hire",
      "available_buggy_hire",
      "putting_green",
      "chipping_area"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://castleknockgolfclub.ie/green-fees",
      seasons:[
        {
          dateLabel:"Advertised starting bands",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:50,
              weekend:60
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  278:{
    county:"donegal",
    jurisdiction:"ireland",
    routing:"Dunfanaghy · 18-hole links",
    holes:18,
    artwork:{
      url:"/course-art/ireland-dunfanaghy-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Dunfanaghy",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:69,
    tees:[
      [
        "white",
        "men",
        null,
        67.7,
        109,
        69
      ],
      [
        "yellow",
        "men",
        null,
        67.1,
        107,
        69
      ],
      [
        "red",
        "women",
        null,
        68.6,
        115,
        69
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Golf Ireland members should arrange their rate with the club.",
    overview:"Links by Killahoey beach on Sheephaven Bay.",
    address:"Kill, Dunfanaghy, Co. Donegal, F92 A500",
    bookingUrl:"https://www.dunfanaghygolfclub.com/tee-times.html",
    facilities:[
      "clubhouse",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "available_buggy_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.dunfanaghygolfclub.com/green-fees1.html",
      seasons:[
        {
          dateLabel:"Published visitor rates · 2026 rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:100,
              weekend:100
            }
          ],
          golfIreland:{
            rate:[
              40,
              50
            ],
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  312:{
    county:"antrim",
    jurisdiction:"northern-ireland",
    routing:"Ballycastle · coastal course",
    holes:18,
    artwork:{
      url:"/course-art/ireland-ballycastle-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Ballycastle",
      position:"center 44%"
    },
    ratingsSource:"https://www.visitcausewaycoastandglens.com/dbimgs/CCG%20Download%20-%20Visitor%20guide%202026.pdf#page=75",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:71,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor times start at 11 am Friday and Sunday, and 1 pm Saturday.",
    overview:"The first five holes are parkland, then dunes beside the bay.",
    address:"2 Cushendall Road, Ballycastle, Co. Antrim, BT54 6QP",
    bookingUrl:"https://visitors.brsgolf.com/ballycastle",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "club_hire",
      "available_buggy_hire",
      "trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.ballycastlegolfclub.com/green-fees/",
      seasons:[
        {
          dateLabel:"March to October 2027 · overseas visitor rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:195,
              weekend:195
            }
          ],
          golfIreland:{
            rate:[
              45,
              50
            ],
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        },
        {
          dateLabel:"November 2026 to February 2027 · overseas visitor rates",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:140,
              weekend:140
            }
          ],
          golfIreland:{
            rate:[
              42.5,
              47.5
            ],
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        }
      ]
    }
  },

  287:{
    county:"donegal",
    jurisdiction:"ireland",
    routing:"Ballybofey & Stranorlar · parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-ballybofey-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Ballybofey & Stranorlar",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"blue",
    par:68,
    tees:[
      [
        "blue",
        "men",
        null,
        68,
        111,
        68
      ],
      [
        "green",
        "men",
        null,
        67.2,
        110,
        68
      ],
      [
        "red",
        "women",
        null,
        71.3,
        119,
        70
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor tee times are available online.",
    overview:"Finn Valley parkland overlooking Lough Alan.",
    address:"The Glebe, Stranorlar, Co. Donegal, F93 EPW1",
    bookingUrl:"https://visitors.brsgolf.com/ballybofeyandstranorlar",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "golf_lessons"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://bsgc.ie/green_fees/",
      seasons:[
        {
          dateLabel:"April to October · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:80,
              weekend:80,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"November to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:80,
              weekend:80,
              yearUnstated:true
            }
          ]
        }
      ]
    }
  },

  430:{
    county:"waterford",
    jurisdiction:"ireland",
    routing:"West Waterford · parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-westwaterford-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of West Waterford",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:73,
    tees:[
      [
        "white",
        "men",
        null,
        71.9,
        123,
        73
      ],
      [
        "yellow",
        "men",
        null,
        69.7,
        116,
        73
      ],
      [
        "blue",
        "men",
        null,
        73.2,
        128,
        73
      ],
      [
        "red",
        "women",
        null,
        70.8,
        125,
        73
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book online. Arrange rentals at least 48 hours ahead.",
    overview:"Parkland by the Brickey River.",
    address:"Carriglea, Dungarvan, Co. Waterford",
    bookingUrl:"https://visitors.brsgolf.com/westwaterford",
    facilities:[
      "clubhouse",
      "pro_shop",
      "driving_range",
      "golf_lessons"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://westwaterfordgolf.com/green-fees/",
      seasons:[
        {
          dateLabel:"Published 18-hole visitor rates · 2027",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[
                [
                  "2027-01-01",
                  "2027-12-31"
                ]
              ],
              weekday:45,
              weekend:50
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  101:{
    county:"limerick",
    jurisdiction:"ireland",
    routing:"Limerick · Ballyclough parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-limerick-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Limerick",
      position:"center 44%"
    },
    ratingsSource:"https://www.limerickgolfclub.ie/history.html",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:72,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"International visitors can book online. Golf Ireland members should contact the club for availability.",
    overview:"Mature parkland with views towards the Clare Hills.",
    address:"Ballyclough, Limerick, V94 XT10",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=YOOWPJ-21878-52578",
    facilities:[
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "custom_fitting",
      "golf_lessons",
      "warm_up_area"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.limerickgolfclub.ie/green-fees.html",
      seasons:[
        {
          dateLabel:"Published international visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:175,
              weekend:175
            }
          ],
          golfIreland:{
            byEnquiry:true,
            eligibility:"Golf Ireland members should book through the club office."
          }
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  288:{
    county:"donegal",
    jurisdiction:"ireland",
    routing:"Cloughaneely · nine-hole parkland",
    holes:9,
    artwork:{
      url:"/course-art/ireland-cloughaneely-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Cloughaneely",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:35,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book in advance. The same visitor fee applies for nine holes or two laps.",
    overview:"Nine holes on the Ballyconnell Estate.",
    address:"Ballyconnell, Falcarragh, Co. Donegal, F92 EC42",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=ZLWY1U-46534-23728",
    facilities:[
      "clubhouse"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.cloughaneelygolfclub.ie/green-fees/",
      seasons:[
        {
          dateLabel:"May to September · nine or 18 holes",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:30,
              weekend:40
            }
          ]
        },
        {
          dateLabel:"October to March · nine or 18 holes",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:20,
              weekend:30
            }
          ]
        }
      ]
    }
  },

  289:{
    county:"donegal",
    jurisdiction:"ireland",
    routing:"Letterkenny · Barnhill",
    holes:18,
    artwork:{
      url:"/course-art/ireland-letterkenny-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Letterkenny",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:72,
    tees:[
      [
        "white",
        "men",
        null,
        70.4,
        118,
        72
      ],
      [
        "yellow",
        "men",
        null,
        69.5,
        117,
        72
      ],
      [
        "blue",
        "men",
        null,
        71.3,
        120,
        72
      ],
      [
        "red",
        "women",
        null,
        72.4,
        124,
        73
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Use the public visitor tee sheet.",
    overview:"Barnhill parkland above Lough Swilly.",
    address:"Barnhill, Glebe, Letterkenny, Co. Donegal",
    bookingUrl:"https://letterkenny.hub.clubv1.com/visitors/booking",
    facilities:[
      "clubhouse",
      "pull_trolley_hire",
      "electric_trolley",
      "available_buggy_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://www.letterkennygolfclub.com/drink",
      seasons:[
        {
          dateLabel:"Published 18-hole non-Golf Ireland rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:60,
              weekend:60,
              yearUnstated:true
            }
          ],
          golfIreland:{
            rate:50,
            eligibility:"Golf Ireland members only. Check availability with the club."
          }
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  176:{
    county:"cork",
    jurisdiction:"ireland",
    routing:"Charleville · parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-charleville-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Charleville",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:71,
    tees:[
      [
        "white",
        "men",
        null,
        70.2,
        119,
        71
      ],
      [
        "blue",
        "men",
        null,
        71.7,
        122,
        71
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book online. Driving range is members-only.",
    overview:"Tree-lined parkland in the Ballyhoura foothills.",
    address:"Smiths Road, Charleville, Co. Cork, P56 X960",
    bookingUrl:"https://visitors.brsgolf.com/charleville#/course/1",
    facilities:[
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "chipping_area",
      "warm_up_area",
      "available_buggy_hire",
      "pull_trolley_hire",
      "club_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://charlevillegolf.com/course-information/",
      seasons:[
        {
          dateLabel:"Published visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:45,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  188:{
    county:"cork",
    jurisdiction:"ireland",
    routing:"Mitchelstown · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-mitchelstown-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Mitchelstown",
      position:"center 44%"
    },
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:71,
    tees:[
      [
        "white",
        "men",
        null,
        69.7,
        124,
        71
      ],
      [
        "blue",
        "men",
        null,
        71,
        129,
        71
      ],
      [
        "red",
        "women",
        null,
        71.1,
        120,
        73
      ]
    ],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Visitor tee times are bookable online year-round.",
    overview:"Mature parkland beneath the Galtee Mountains.",
    address:"Limerick Road, Gurrane, Mitchelstown, Co. Cork",
    bookingUrl:"https://visitors.brsgolf.com/mitchelstown",
    facilities:[
      "clubhouse",
      "bar",
      "locker_rooms",
      "putting_green",
      "warm_up_area",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://mitchelstown-golf.com/greenfees",
      seasons:[
        {
          dateLabel:"Published visitor rate",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:40,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"No separate off-season rate published",
          periods:[]
        }
      ]
    }
  },

  175:{
    county:"clare",
    jurisdiction:"ireland",
    routing:"Ennis · 18-hole parkland",
    holes:18,
    artwork:{
      url:"/course-art/ireland-ennis-recheck-v1.webp",
      width:1536,
      height:1024,
      alt:"Original illustration of Ennis",
      position:"center 44%"
    },
    ratingsSource:"https://ennisgolfclub.ie/the-course/",
    ratingsSourceLabel:"Official course or tee information.",
    defaultTee:"white",
    par:70,
    tees:[],
    access:"Visitor tee times",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book on the public tee sheet for casual play.",
    overview:"Tree-lined parkland on the western edge of Ennis.",
    address:"Drumbiggle, Ennis, Co. Clare, V95 D2YX",
    bookingUrl:"https://visitors.brsgolf.com/ennis",
    facilities:[
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "warm_up_area",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    facilityNotes:{},
    pubRates:{
      source:"https://ennisgolfclub.ie/visitors/green-fees/",
      seasons:[
        {
          dateLabel:"April to October · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:45,
              weekend:45,
              yearUnstated:true
            }
          ]
        },
        {
          dateLabel:"November to March · year not stated",
          periods:[
            {
              label:"Weekday and weekend",
              windows:[],
              weekday:35,
              weekend:35,
              yearUnstated:true
            }
          ]
        }
      ]
    }
  },
  202:{
    county:"donegal",jurisdiction:"ireland",routing:"Bundoran Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-bundoran-v1.webp",width:1536,height:1024,
      alt:"Illustration of the cliff-top links above Donegal Bay at Bundoran",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A tee ratings and club scorecard distances.",
    defaultTee:"blue",par:70,
    tees:[
      ["blue","men",6265,70.4,116,70],
      ["yellow","men",5838,68.6,114,70],
      ["red","men",null,67.1,112,70],
      ["yellow","women",5838,74.6,121,73],
      ["red","women",null,73.1,118,73],
    ],
    access:"Visitors Everyday",
    visitorHeading:"Bundoran Golf Club · 18-hole cliff-top links.",
    visitorAccess:"Saturday and Sunday 7:30am to 10:48am are members’ times. The published twilight offer starts after 3pm; check the tee sheet for dates.",
    visitorTerms:"The club asks Golf Ireland, UK and European visitors to check their rates with the golf shop. The club does not publish a numerical visitor handicap limit.",
    overview:"The links runs in two loops across the cliffs at Bundoran, with views of Donegal Bay and the Dartry Mountains.",
    address:"Bundoran Golf Club, Bundoran, Co Donegal, F94 V599, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/bundoran",
    facilities:["putting_green","chipping_area","clubhouse","restaurant","bar","pro_shop","locker_rooms",
      "club_hire","electric_trolley","pull_trolley_hire","available_buggy_hire","golf_lessons"],
    facilityNotes:{chipping_area:"Practice area; not a full driving range.",restaurant:"Clubhouse food and catering; opening hours vary by season.",
      locker_rooms:"Visitor changing facilities.",club_hire:"Rent from the pro shop.",golf_lessons:"Individual and group tuition."},
    pubRates:{
      source:"https://bundorangolfclub.com/green-fees/",
      seasons:[
        {dateLabel:"Published club tariff · year and season dates not stated",
          coverageNote:"A separate European visitor band of €€ is published; confirm eligibility with the golf shop. Twilight starts after 3pm; confirm availability for your date.",
          golfIreland:{rate:[50,60],eligibility:"Golf Ireland and eligible UK golfers. Weekdays and weekends have different bands; confirm eligibility and booking with the golf shop."},
          periods:[{label:"International visitor",windows:[],yearUnstated:true,weekday:125,weekend:125,twilight:40}],
        },
        {dateLabel:"No standing off-season tariff confirmed",periods:[]},
      ],
    },
  },
  207:{
    county:"donegal",jurisdiction:"ireland",routing:"Portsalon Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-portsalon-v1.webp",width:1536,height:1024,
      alt:"Illustration of the Portsalon links running through dunes beside Ballymastocker Bay and the Knockalla Mountains",position:"center 43%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Current R&A course ratings and matched club scorecard distances.",
    defaultTee:"white",par:73,
    tees:[
      ["white","men",7016,73.7,129,73],
      ["yellow","men",6877,73.2,128,73],
      ["green","men",6259,70.1,115,73],
      ["red","men",null,67.4,116,73],
      ["green","women",null,75.5,125,73],
      ["red","women",null,72.2,123,73],
    ],
    access:"Visitors Everyday",
    visitorHeading:"Portsalon Golf Club · 18-hole links on Ballymastocker Bay.",
    visitorAccess:"Check the tee sheet for available weekday and weekend starts. Shorter winter rounds with fairway mats may be in use; check the holes in play when choosing a date.",
    overview:"Dunes, shared greens and open coastal ground beneath Knockalla, with views over Ballymastocker Bay.",
    address:"Portsalon Golf Club, Fanad Way, Croaghross, Portsalon, Co Donegal, F92 X668, Ireland",
    bookingUrl:"https://visitors.brsgolf.com/portsalon/",
    facilities:["clubhouse","restaurant","bar","pro_shop"],
    facilityNotes:{restaurant:"Clubhouse dining beside the 18th green.",bar:"Clubhouse bar overlooking Ballymastocker Bay."},
    pubRates:{
      source:"https://visitors.brsgolf.com/portsalon/",
      seasons:[
        {dateLabel:"April 2027 visitor guide",
          coverageNote:"Indicative weekday and weekend band: €€€€. This is based on the April tee sheet, not a published season tariff or a guaranteed price.",periods:[]},
        {dateLabel:"No full-round off-season tariff confirmed",
          coverageNote:"The tee sheet may offer a shorter winter round. Its fee is not a confirmed 18-hole price.",periods:[]},
      ],
    },
  },
  169:{
    county:"down",jurisdiction:"northern-ireland",routing:"Kirkistown Castle · 18-hole links",holes:18,
    artwork:{url:"/course-art/ireland-kirkistown-castle-v1.webp",width:1536,height:1024,alt:"Original illustration of a raised links green at Kirkistown Castle",position:"center 44%"},
    ratingsSource:"https://kcgc.golf/scorecard",
    ratingsSourceLabel:"Official 18-hole scorecard and tee ratings.",
    defaultTee:"white",par:70,
    tees:[["white","men",6142,70,126,70],["green","men",5900,68.7,125,70],["red","women",5709,74,130,73]],
    access:"Visitors Everyday",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book a visitor tee time online. Separate rates apply to Golf Ireland members and visitors from Great Britain and Europe.",
    overview:"Traditional links on the Ards Peninsula, with raised greens and its distinctive pulpit tenth.",
    address:"142 Main Road, Cloughey, Co. Down, BT22 1JA",
    bookingUrl:"https://visitors.brsgolf.com/kirkistown",
    facilities:["clubhouse","restaurant","bar"],
    facilityNotes:{},
    pubRates:{
      source:"https://clubv1clubdocuments.blob.core.windows.net/951/ff265827-9ad7-42c5-a300-82ad432551e2",
      seasons:[
        {dateLabel:"April 2026 to March 2027",
          golfIreland:{rate:[39,46],eligibility:"Golf Ireland members only. Weekday and weekend bands apply through March 2027."},
          coverageNote:"The standard bands below are for visitors from outside Great Britain and Europe. The club lists lower rates for visitors from Great Britain and Europe.",
          periods:[{label:"International visitor",windows:[["2026-04-01","2027-03-31"]],weekday:120,weekend:150}]},
        {dateLabel:"No separate rate published after March 2027",periods:[]},
      ],
    },
  },
  133:{
    county:"meath",jurisdiction:"ireland",routing:"Laytown & Bettystown · 18-hole links",holes:18,
    artwork:{url:"/course-art/ireland-laytown-bettystown-v1.webp",width:1536,height:1024,alt:"Original illustration of the coastal links at Laytown and Bettystown",position:"center 44%"},
    ratingsSource:"https://landbgolfclub.ie/course/course-handicap-tables/",
    ratingsSourceLabel:"Official 18-hole World Handicap System tables.",
    defaultTee:"white",par:71,
    tees:[["white","men",null,72.0,126,71],["green","men",null,71.2,125,71],["yellow","men",null,68.1,119,71],["red","women",null,73,129,73]],
    access:"Visitors Everyday",
    visitorHeading:"Visitor notes",
    visitorAccess:"Book through the club tee sheet. Visitor start times vary by day.",
    overview:"Traditional coastal links beside Bettystown beach and the Boyne estuary.",
    address:"Golf Links Road, Bettystown, Co. Meath, Ireland",
    bookingUrl:"https://www.brsgolf.com/landb/visitor_home.php",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","club_hire","pull_trolley_hire","caddies"],
    facilityNotes:{},
    pubRates:{
      source:"https://landbgolfclub.ie/visitors/green-fees/",
      seasons:[
        {dateLabel:"April to October · 2026 rates",
         golfIreland:{rate:[60,75],eligibility:"Irish residents with active Golf Ireland membership. Bring your membership card and a current Irish or Northern Irish driving licence."},
         periods:[{label:"Visitor",windows:[["2026-04-01","2026-10-31"]],weekday:95,weekend:125}]},
        {dateLabel:"March, November and December · 2026 rates",
         golfIreland:{rate:[50,60],eligibility:"Irish residents with active Golf Ireland membership. Bring your membership card and a current Irish or Northern Irish driving licence."},
         periods:[{label:"Visitor",windows:[["2026-03-01","2026-03-31"],["2026-11-01","2026-12-31"]],weekday:60,weekend:75}]},
      ],
    },
  },
  143:{
    county:"cork",jurisdiction:"ireland",routing:"Bandon · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-bandon-v1.webp",width:1536,height:1024,alt:"Original illustration of Bandon’s wooded Castle Bernard parkland",position:"center 44%"},
    ratingsSource:"https://bandongolfclub.com/the-course/score-card/",ratingsSourceLabel:"Official 18-hole scorecard and WHS tables.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6566,72.6,136,71],["white","men",6243,71,133,71],["red","women",5464,72.7,129,73]],
    access:"Visitors Everyday",visitorHeading:"Visitor notes",
    visitorAccess:"Visitors can book through the public tee sheet. The club lists a separate 9-hole option.",
    overview:"Wooded parkland winding around Castle Bernard in West Cork.",
    address:"Castle Bernard, Bandon, Co. Cork, P72 T227",
    bookingUrl:"https://visitors.brsgolf.com/bandon",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","driving_range","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],facilityNotes:{},
    pubRates:{
      source:"https://bandongolfclub.com/green-fees/",
      seasons:[
        {dateLabel:"Published 2027 visitor tariff",golfIreland:{rate:70,eligibility:"Golf Ireland members only. Same weekday and weekend band."},
         periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:125,weekend:125}]},
        {dateLabel:"No separate off-season visitor tariff published",periods:[]},
      ],
    },
  },
  229:{
    county:"dublin",jurisdiction:"ireland",routing:"Elm Park · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-elm-park-v1.webp",width:1536,height:1024,alt:"Original illustration of the sheltered parkland at Elm Park",position:"center 44%"},
    ratingsSource:"https://elmpark.ie/Golf/Course_Overview/Score_Cards",ratingsSourceLabel:"Official 18-hole scorecard and tee ratings.",
    defaultTee:"white",par:69,
    tees:[["blue","men",6006,68.5,118,69],["white","men",5745,67.7,116,69],["red","women",5473,73,135,72]],
    access:"Limited Visitor Access",visitorHeading:"Visitor notes",
    visitorAccess:"Contact the pro shop or sports administration to book. All visitors need a valid handicap card.",
    overview:"Mature parkland in Donnybrook, close to Dublin city centre.",
    address:"Nutley House, Nutley Lane, Donnybrook, Dublin 4, D04 WE09",
    bookingUrl:"https://elmpark.ie/Golf/Course_Overview/Green_Fees",bookingLabel:"Request a Tee Time",
    facilities:["clubhouse","pro_shop","driving_range"],facilityNotes:{},
    pubRates:{
      source:"https://elmpark.ie/Golf/Course_Overview/Green_Fees",
      seasons:[
        {dateLabel:"Published visitor tariff · dates not stated",
          periods:[{label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:200,weekend:200}]},
        {dateLabel:"No separate off-season visitor tariff published",periods:[]},
      ],
    },
  },
  224:{
    county:"dublin",jurisdiction:"ireland",routing:"Killiney · 9-hole parkland",holes:9,
    artwork:{url:"/course-art/ireland-killiney-v1.webp",width:1536,height:1024,alt:"Original illustration of the elevated parkland at Killiney",position:"center 44%"},
    ratingsSource:"https://www.killineygolfclub.ie/course/course-slope-rating/front-9-course/",ratingsSourceLabel:"Official front-nine tee ratings.",
    defaultTee:"green",par:35,
    tees:[["blue","men",null,35.2,125,35],["green","men",null,35.2,124,35],["red","women",null,36.8,122,37]],
    access:"Visitors Everyday",visitorHeading:"Visitor notes",
    visitorAccess:"Contact the pro shop for a tee time. The 18-hole option is two loops of the same nine.",
    overview:"Hillside parkland overlooking Dublin Bay and the Dublin Mountains.",
    address:"Killiney Golf Club, Ballinclea Road, Killiney, Co. Dublin",
    bookingUrl:"https://www.killineygolfclub.ie/visitors/",bookingLabel:"Request a Tee Time",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire","pull_trolley_hire","electric_trolley","golf_lessons"],facilityNotes:{available_buggy_hire:"Subject to course conditions."},
    pubRates:{
      source:"https://www.killineygolfclub.ie/visitors/",
      seasons:[
        {dateLabel:"2026 visitor rates",
          coverageNote:"Bands shown below are for two laps. For nine holes both weekday and weekend are in the € band. Friday and bank holidays follow weekend pricing.",
          periods:[{label:"18-hole visitor round",windows:[["2026-01-01","2026-12-31"]],weekday:50,weekend:70}]},
        {dateLabel:"No separate off-season tariff confirmed",periods:[]},
      ],
    },
  },
  316:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Cairndhu · 18-hole coastal parkland",holes:18,
    artwork:{url:"/course-art/ireland-cairndhu-v1.webp",width:1536,height:1024,alt:"Original illustration of the high Antrim coastal headland at Cairndhu",position:"center 44%"},
    ratingsSource:"https://www.cairndhugolfclub.co.uk/course-guide",ratingsSourceLabel:"Official 18-hole scorecard and tee ratings.",
    defaultTee:"white",par:70,
    tees:[["white","men",6091,70,121,70],["green","men",5854,68.9,120,70],["blue","men",5374,66.4,116,70],["blue","women",5374,71.9,122,73],["green","women",5854,74.5,130,73]],
    access:"Visitors Everyday",visitorHeading:"Visitor notes",
    visitorAccess:"Book online or through the pro shop. Check the course status for temporary winter routing.",
    overview:"An exposed Antrim headland course with views across the North Channel.",
    address:"192 Coast Road, Ballygally, Larne, Co. Antrim, BT40 2QG",
    bookingUrl:"https://visitors.brsgolf.com/cairndhu#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","available_buggy_hire"],facilityNotes:{available_buggy_hire:"Reserve through the pro shop."},
    pubRates:{
      source:"https://www.cairndhugolfclub.co.uk/visitor-green-fees",
      seasons:[
        {dateLabel:"Published 18-hole visitor tariff · 2026 rates",
          golfIreland:{rate:[40,50],eligibility:"Golf Ireland members · March to October 2026."},
          coverageNote:"Bands below are for visitors from outside the UK and Europe. The club lists a lower UK and Europe tariff.",
          periods:[{label:"International visitor",windows:[],yearUnstated:true,weekday:100,weekend:120}]},
        {dateLabel:"Golf Ireland winter tariff · 2026 rates",
          golfIreland:{rate:[20,30],eligibility:"Golf Ireland members · November to February. Check winter routing before your round."},
          periods:[]},
      ],
    },
  },
  399:{
    county:"limerick",jurisdiction:"ireland",routing:"Rathbane · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-rathbane-v1.webp",width:1536,height:1024,alt:"Original illustration of Rathbane’s municipal parkland near Limerick",position:"center 44%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=23075",ratingsSourceLabel:"World Handicap System database.",
    defaultTee:"white",par:70,
    tees:[["blue","men",6189,69.9,121,70],["white","men",5921,68.4,118,70],["yellow","men",5745,67.6,118,70],["red","women",5486,72.2,118,73]],
    access:"Visitors Everyday",visitorHeading:"Visitor notes",
    visitorAccess:"Book through the public tee sheet.",
    overview:"Municipal parkland on the outskirts of Limerick City.",
    address:"Rathbane Golf Course, Crossagalla, Limerick, V94 W0Y5",
    bookingUrl:"https://visitors.brsgolf.com/rathbane#/course/1rse/course-information",
    facilities:["clubhouse","restaurant","pro_shop","putting_green","driving_range","short_game_area","available_buggy_hire"],facilityNotes:{},
    pubRates:{
      source:"https://www.rathbanegolfcourse.com/shop",
      seasons:[
        {dateLabel:"Online 18-hole rates to 31 December 2026",periods:[{label:"Visitor",windows:[["2026-01-01","2026-12-31"]],weekday:28,weekend:33}]},
        {dateLabel:"No separate off-season visitor tariff published",periods:[]},
      ],
    },
  },
  402:{
    county:"monaghan",jurisdiction:"ireland",routing:"Rossmore · 18-hole parkland",holes:18,
    artwork:{url:"/course-art/ireland-rossmore-v1.webp",width:1536,height:1024,alt:"Original illustration of Rossmore’s wooded parkland in County Monaghan",position:"center 44%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=22735",ratingsSourceLabel:"World Handicap System database.",
    defaultTee:"white",par:71,
    tees:[["white","men",6519,72,127,71]],
    access:"Visitors Everyday",visitorHeading:"Visitor notes",
    visitorAccess:"Book through the public tee sheet.",
    overview:"Wooded parkland next to Rossmore Forest Park in County Monaghan.",
    address:"Rossmore Golf Club, Cootehill Road, Monaghan",
    bookingUrl:"https://visitors.brsgolf.com/rossmore",
    facilities:["clubhouse","bar","restaurant","pro_shop","golf_lessons"],facilityNotes:{},
    pubRates:{
      source:"https://rossmoregolfclub.ie/membership/",
      seasons:[
        {dateLabel:"April to October · 2026 rates",periods:[{label:"Visitor",windows:[["2026-04-01","2026-10-31"]],weekday:35,weekend:50}]},
        {dateLabel:"No separate off-season visitor tariff published",periods:[]},
      ],
    },
  },
  88:{
    county:"kildare",jurisdiction:"ireland",routing:"Palmer North",holes:18,
    artwork:{url:"/course-art/ireland-k-club-palmer-north-v1.webp",width:1024,height:683,alt:"Original illustration of the River Liffey and wooded parkland at Palmer North",position:"center 44%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=22734",ratingsSourceLabel:"World Handicap System course ratings.",
    defaultTee:"white",par:72,
    tees:[["blue","men",7413,76.1,138,72],["white","men",6887,73.7,133,72],["white/green","men",6645,72.6,131,72],["green","men",6429,71.5,128,72],["red","men",5381,66.4,113,72],["green","women",6429,78.1,140,72],["red","women",5381,71.6,126,72]],
    access:"Visitors Everyday",visitorHeading:"Palmer North · 18-hole resort course.",
    visitorAccess:"Choose Palmer North on the resort tee sheet. New bookings for two or more golfers require a caddie from April 2027.",
    overview:"Wooded parkland along the River Liffey, with water in play on several holes.",
    address:"The K Club, Straffan, Co. Kildare, W23 YX53",
    bookingUrl:"https://teetimes.kclub.ie/",
    facilities:["clubhouse","restaurant","bar","halfway_house","pro_shop","buggy_hire","club_hire","electric_trolley","pull_trolley_hire","caddies","forecaddies","accommodation"],
    facilityNotes:{caddies:"Arrange with the golf shop. Existing reservations are exempt from the April 2027 requirement."},
    pubRates:{
      source:"https://www.kclub.ie/palmer-north.html",
      seasons:[
        {dateLabel:"April to October · 2026 rates",golfIreland:{rate:175,eligibility:"Golf Ireland members only. Book directly with golf reservations and check eligible dates."},periods:[
          {label:"Weekday and weekend",windows:[["2026-04-01","2026-10-31"]],weekday:260,weekend:260},
        ]},
        {dateLabel:"January to March · 2026 rates",periods:[
          {label:"Weekday and weekend",windows:[["2026-01-01","2026-03-31"]],weekday:140,weekend:140},
        ]},
      ],
    },
  },
  89:{
    county:"kildare",jurisdiction:"ireland",routing:"Palmer South",holes:18,
    artwork:{url:"/course-art/ireland-k-club-palmer-south-v1.webp",width:1024,height:683,alt:"Original illustration of rock outcrops and sculpted grass banks at Palmer South",position:"center 44%"},
    ratingsSource:"https://ncrdb.usga.org/courseTeeInfo?CourseID=32323",ratingsSourceLabel:"World Handicap System course ratings.",
    defaultTee:"white",par:72,
    tees:[["blue","men",7319,75.8,137,72],["white","men",6864,73.6,131,72],["purple","men",6638,72.7,129,72],["green","men",6388,71.4,126,72],["red","men",5446,66.8,113,72],["green","women",6388,77.4,139,72],["red","women",5446,72.2,128,72]],
    access:"Visitors Everyday",visitorHeading:"Palmer South · 18-hole resort course.",
    visitorAccess:"Choose Palmer South on the resort tee sheet. No handicap certificate is required for casual visitor rounds.",
    overview:"An inland course with dune-style mounding, quarry rock and water.",
    address:"The K Club, Straffan, Co. Kildare, W23 YX53",
    bookingUrl:"https://teetimes.kclub.ie/",
    facilities:["clubhouse","restaurant","bar","halfway_house","pro_shop","driving_range","buggy_hire","club_hire","electric_trolley","pull_trolley_hire","caddies","forecaddies","accommodation"],
    facilityNotes:{driving_range:"20 Trackman bays.",caddies:"Book ahead with the golf shop.",forecaddies:"Walking groups only."},
    pubRates:{
      source:"https://www.kclub.ie/palmer-south.html",
      seasons:[
        {dateLabel:"April to October · 2026 rates",golfIreland:{rate:100,eligibility:"Golf Ireland members only. Book directly with golf reservations and check eligible dates."},periods:[
          {label:"Weekday and weekend",windows:[["2026-04-01","2026-10-31"]],weekday:130,weekend:130},
        ]},
        {dateLabel:"January to March · 2026 rates",periods:[
          {label:"Weekday and weekend",windows:[["2026-01-01","2026-03-31"]],weekday:65,weekend:65},
        ]},
      ],
    },
  },
  300:{
    county:"kildare",jurisdiction:"ireland",routing:"Newbridge",holes:18,
    artwork:{url:"/course-art/ireland-newbridge-v1.webp",width:1024,height:683,alt:"Original illustration of a wooded Newbridge fairway beside water",position:"center 44%"},
    ratingsSource:"https://www.newbridgegolfclub.com/score-cards",ratingsSourceLabel:"Official 18-hole scorecard and ratings.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6608,72.2,127,72],["white","men",6279,70.5,126,72],["red","women",5123,70.7,123,73]],
    access:"Visitors Everyday",visitorHeading:"Newbridge · 18-hole parkland.",
    visitorAccess:"Book through the public tee sheet. Shorter late-day rounds are listed separately.",
    overview:"Tree-lined parkland in Barrettstown with several holes near the Bog of Allen and water around the turn.",
    address:"Barrettstown, Newbridge, Co. Kildare, W12 FY52",
    bookingUrl:"https://visitors.brsgolf.com/newbridge",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","buggy_hire"],facilityNotes:{},
    pubRates:{
      source:"https://newbridgegolfclub.com/rates",
      seasons:[
        {dateLabel:"March to October · 2026 rates",coverageNote:"Friday follows the weekend band.",periods:[
          {label:"Weekday and weekend",windows:[["2026-03-01","2026-10-31"]],weekday:35,weekend:40},
        ]},
        {dateLabel:"1 November 2026 to 1 March 2027",coverageNote:"Friday follows the weekend band.",periods:[
          {label:"Weekday and weekend",windows:[["2026-11-01","2027-03-01"]],weekday:30,weekend:35},
        ]},
      ],
    },
  },
  403:{
    county:"offaly",jurisdiction:"ireland",routing:"Edenderry",holes:18,
    artwork:{url:"/course-art/ireland-edenderry-v1.webp",width:1024,height:683,alt:"Original illustration of Edenderry's tree-lined parkland over peat terrain",position:"center 44%"},
    ratingsSource:"https://edenderrygc.com/course/",ratingsSourceLabel:"Official course rating table, measured January 2026.",
    defaultTee:"white",par:72,
    tees:[["white","men",6515,72,131,72],["yellow","men",6246,70.7,130,72],["red","men",5507,67.4,120,72],["yellow","women",6246,76.9,140,74],["red","women",5507,72.6,126,74]],
    access:"Visitors Everyday",visitorHeading:"Edenderry · 18-hole parkland.",
    visitorAccess:"Book online and check in at the golf shop 30 minutes before your tee time.",
    overview:"An Eddie Hackett parkland layout built on natural peat, with mature trees and four par fives.",
    address:"Kishawanny Upper, Edenderry, Co. Offaly, R45 PV48",
    bookingUrl:"https://clubnet.golfgraffix.com/Booking/visitors/visitors_bookingV2.html?clubid=VX57RV-64299-22575",
    facilities:["clubhouse","restaurant","bar","pro_shop","buggy_hire","club_hire","pull_trolley_hire","caddies"],facilityNotes:{club_hire:"Book two days ahead."},
    pubRates:{
      source:"https://edenderrygc.com/green-fees/",
      seasons:[
        {dateLabel:"March to October · 2026 rates",periods:[
          {label:"Weekday and weekend",windows:[["2026-03-01","2026-10-31"]],weekday:40,weekend:40},
        ]},
        {dateLabel:"November 2026 to March 2027",periods:[
          {label:"Weekday and weekend",windows:[["2026-11-01","2027-03-31"]],weekday:25,weekend:25},
        ]},
      ],
    },
  },
  435:{
    county:"westmeath",jurisdiction:"ireland",routing:"New Forest",holes:18,
    artwork:{url:"/course-art/ireland-new-forest-v1.webp",width:1024,height:683,alt:"Original illustration of a wooded New Forest Estate fairway",position:"center 44%"},
    ratingsSource:"https://newforest.ie/handicap-calculator/",ratingsSourceLabel:"Club course ratings and official scorecard.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6928,74.3,134,72],["white","men",6546,72.3,131,72],["yellow","men",6174,70.9,125,72],["red","men",5702,68.2,120,72],["yellow","women",6174,76.6,134,74],["red","women",5702,74,131,74]],
    access:"Visitors Everyday",visitorHeading:"New Forest · 18-hole estate parkland.",
    visitorAccess:"Book through the public tee sheet. Check for early and twilight offers when choosing a tee time.",
    overview:"A Peter McEvoy parkland course with tree-lined holes on the New Forest Estate.",
    address:"Higginstown, Tyrrellspass, Co. Westmeath, N91 F782",
    bookingUrl:"https://visitors.brsgolf.com/nfgolf",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","driving_range","putting_green","indoor_swing_room","golf_lessons","accommodation"],
    facilityNotes:{indoor_swing_room:"Trackman studio."},
    pubRates:{
      source:"https://newforest.ie/green-fees/",
      seasons:[
        {dateLabel:"March to October · published rates",periods:[
          {label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:40,weekend:50},
        ]},
        {dateLabel:"November to February · published rates",periods:[
          {label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:25,weekend:30},
        ]},
      ],
    },
  },
  439:{
    county:"wexford",jurisdiction:"ireland",routing:"Enniscorthy",holes:18,
    artwork:{url:"/course-art/ireland-enniscorthy-v1.webp",width:1024,height:683,alt:"Original illustration of Enniscorthy parkland and the Blackstairs foothills",position:"center 44%"},
    ratingsSource:"https://www.enniscorthygc.ie/world-handicap-system/",ratingsSourceLabel:"Official 18-hole World Handicap System tables.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6662,72.2,130,72],["white","men",6475,71.4,128,72],["yellow","men",6316,70.7,127,72],["red","women",5576,72.9,125,74]],
    access:"Visitors Everyday",visitorHeading:"Enniscorthy · 18-hole parkland.",
    visitorAccess:"Book on the public tee sheet and check in at the pro shop.",
    visitorTerms:"Weekday twilight starts after 6pm. Check the tee sheet for weekend twilight and the number of holes available.",
    overview:"Mature, tree-lined parkland in the foothills of the Blackstairs Mountains.",
    address:"Knockmarshal, Enniscorthy, Co. Wexford, Y21 PV07",
    bookingUrl:"https://visitors.brsgolf.com/enniscorthy",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_green","practice_bunker","buggy_hire","club_hire","pull_trolley_hire","electric_trolley","golf_lessons"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.enniscorthygc.ie/green-fees/",
      seasons:[
        {dateLabel:"May to September · 2026 rates",periods:[
          {label:"Weekday and weekend",windows:[["2026-05-01","2026-09-30"]],weekday:40,weekend:50},
        ]},
        {dateLabel:"February to April and October to December · 2026 rates",periods:[
          {label:"Weekday and weekend",windows:[["2026-02-01","2026-04-30"],["2026-10-01","2026-12-31"]],weekday:30,weekend:40},
        ]},
      ],
    },
  },
  268:{
    county:"kildare",jurisdiction:"ireland",routing:"Castlewarden",holes:18,
    artwork:{url:"/course-art/ireland-castlewarden-v1.webp",width:1024,height:683,alt:"Original illustration of Castlewarden's pond-guarded parkland green",position:"center 44%"},
    ratingsSource:"https://www.castlewardengolfclub.ie/downloads/Castlewarden_2026_Rating_Slope.pdf",ratingsSourceLabel:"Golf Ireland course and slope ratings effective January 2026.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6684,73.2,128,72],["white","men",6471,72.3,123,72],["yellow","men",6221,71,122,72],["red","men",5671,68.1,114,72],["yellow","women",6221,76.7,128,74],["red","women",5671,73.7,122,74]],
    access:"Visitors Everyday",visitorHeading:"Castlewarden · 18-hole parkland.",
    visitorAccess:"Book through the club or public tee sheet. Wednesday open competitions have a WHS handicap requirement.",
    overview:"A mature Kildare parkland with tree-lined fairways, ponds and greens guarded by bunkers.",
    address:"Castlewarden, Straffan, Co. Kildare, W23 P043",
    bookingUrl:"https://visitors.brsgolf.com/castlewarden",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","driving_range","chipping_green","putting_green","golf_lessons","buggy_hire","electric_trolley","pull_trolley_hire"],
    facilityNotes:{buggy_hire:"Advance booking recommended."},
    pubRates:{
      source:"https://www.castlewardengolfclub.ie/visitors/green-fees",
      seasons:[
        {dateLabel:"April to September · published rates",periods:[
          {label:"Mon–Thu and Fri–Sun / bank holidays",windows:[],yearUnstated:true,weekday:45,weekend:50},
        ]},
        {dateLabel:"October to March · published rates",periods:[
          {label:"Mon–Thu and Fri–Sun / bank holidays",windows:[],yearUnstated:true,weekday:40,weekend:45},
        ]},
      ],
    },
  },
  417:{
    county:"tipperary",jurisdiction:"ireland",routing:"Tipperary Golf Club",holes:18,
    artwork:{url:"/course-art/ireland-tipperary-town-v1.webp",width:960,height:640,alt:"Original illustration of a parkland fairway in the Tipperary countryside",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",
    ratingsSourceLabel:"R&A course rating lookup: Tipperary Golf Club, Tipperary Town.",
    defaultTee:"white",par:72,
    tees:[["blue","men",6543,71.4,129,72],["white","men",6374,70.6,128,72],["yellow","men",null,69.6,125,72],["red","women",null,72.2,123,73]],
    access:"Visitors Everyday",visitorHeading:"Tipperary Golf Club · 18-hole parkland.",
    visitorAccess:"Book through the public tee sheet or directly with the pro shop.",
    overview:"Parkland near the Glen of Aherlow, with mature trees and a pond guarding the finishing green.",
    address:"Rathanny, Tipperary, Co. Tipperary, E34 HP95",
    bookingUrl:"https://visitors.brsgolf.com/tipperary",
    facilities:["clubhouse","restaurant","bar","pro_shop","putting_green","chipping_green","buggy_hire","pull_trolley_hire","golf_lessons"],
    facilityNotes:{},
    pubRates:{
      source:"https://www.tipperarygolfclub.com/visitors",
      seasons:[
        {dateLabel:"All seasons · 2027 rates",golfIreland:{rate:[40,50],eligibility:"Golf Ireland members. Weekdays and weekends have the same discount band."},periods:[
          {label:"Weekday and weekend",windows:[["2027-01-01","2027-12-31"]],weekday:100,weekend:100},
        ]},
        {dateLabel:"No separate off-season band",periods:[]},
      ],
    },
  },
  393:{
    county:"meath",jurisdiction:"ireland",routing:"Kilcock",holes:18,
    artwork:{url:"/course-art/ireland-kilcock-v1.webp",width:960,height:640,alt:"Original illustration of a mature Kilcock parkland fairway and sheltered green",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course rating lookup: Kilcock Golf Club. Distances from the club’s scorecard.",
    defaultTee:"white",par:72,
    tees:[["white","men",6377,71.5,128,72],["green","men",6083,70.2,125,72],["red","men",5565,67.8,118,72],["red","women",5565,73.2,131,74],["lilac","women",5109,70.4,124,72]],
    access:"Visitors Everyday",visitorHeading:"Kilcock · 18-hole parkland.",
    visitorAccess:"Book online and check in at the pro shop before play.",
    overview:"An Eddie Hackett parkland with mature trees and well-protected greens.",
    address:"Gallow, Kilcock, Co. Meath, W23 WP2H",
    bookingUrl:"https://visitors.brsgolf.com/kilcock",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","putting_green","chipping_green","golf_lessons","golf_academy","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{golf_academy:"Scoring range and full-swing nets."},
    pubRates:{
      source:"https://kilcockgolfclub.ie/green-fees/",
      seasons:[
        {dateLabel:"March to October · published rates",periods:[
          {label:"Weekday (Mon–Fri) and weekend",windows:[],yearUnstated:true,weekday:[35,40],weekend:45},
        ]},
        {dateLabel:"November to February · published rates",periods:[
          {label:"Weekday (Mon–Fri) and weekend",windows:[],yearUnstated:true,weekday:[25,30],weekend:35},
        ]},
      ],
    },
  },
  404:{
    county:"offaly",jurisdiction:"ireland",routing:"Esker Hills",holes:18,
    artwork:{url:"/course-art/ireland-esker-hills-v1.webp",width:960,height:640,alt:"Original illustration of the rolling esker hills and cut fairway near Tullamore",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course rating lookup: Esker Hills Golf Club, Tullamore. Distances from the club’s scorecard.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6619,72.8,134,71],["white","men",6176,70.8,132,71],["green","men",5822,69.2,128,71],["red","men",null,65,114,71],["green","women",null,74.9,130,72],["red","women",5043,70.7,121,72]],
    access:"Visitors Everyday",visitorHeading:"Esker Hills · 18-hole inland parkland.",
    visitorAccess:"Book on the public tee sheet and check in before the round.",
    overview:"A rolling Offaly course set among steep-sided glacial ridges and valleys.",
    address:"Ballykilmurray, Tullamore, Co. Offaly",
    bookingUrl:"https://visitors.brsgolf.com/eskerhills",
    facilities:["clubhouse","restaurant","bar","locker_rooms","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Reserve through the clubhouse."},
    pubRates:{
      source:"https://www.eskerhillsgolf.com/green-fees.html",
      seasons:[
        {dateLabel:"Published visitor rate",periods:[
          {label:"Weekday and weekend",windows:[],yearUnstated:true,weekday:45,weekend:45},
        ]},
        {dateLabel:"No separate off-season rate published",periods:[]},
      ],
    },
  },
  356:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Aberdelghy (Lambeg)",holes:18,
    artwork:{url:"/course-art/northern-ireland-aberdelghy-v1.webp",width:960,height:640,alt:"Original illustration of an Aberdelghy parkland dogleg and its water-guarded green",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course rating lookup: Lambeg Golf Club, Lisburn. White and yellow men’s distances from the council scorecard.",
    defaultTee:"white",par:67,
    tees:[["white","men",4865,63.4,114,67],["yellow","men",4746,63,110,67],["red","men",null,62.5,108,67],["yellow","women",null,67.4,112,69],["red","women",null,66.8,111,69]],
    access:"Visitors Everyday",visitorHeading:"Aberdelghy · 18-hole public parkland.",
    visitorAccess:"Book a public tee time directly.",
    visitorTerms:"Twilight starts at 5.30pm weekdays and 3pm weekends. Confirm how many holes are available when booking.",
    overview:"Tight tree-lined fairways, with water guarding the third green.",
    address:"1 Bells Lane, Lisburn, BT27 4QH",
    bookingUrl:"https://visitors.brsgolf.com/aberdelghy",
    closures:[["2026-12-25","2026-12-25"]],
    facilities:["clubhouse","pro_shop","driving_range","available_buggy_hire","pull_trolley_hire","golf_lessons"],
    facilityNotes:{driving_range:"Four bays.",available_buggy_hire:"Reserve through the pro shop."},
    pubRates:{
      source:"https://www.aberdelghygolfcourse.co.uk/visitors/visitor-rates",
      seasons:[
        {dateLabel:"Published 2026–27 visitor rates",periods:[
          {label:"Weekday and weekend / bank holidays",windows:[],yearUnstated:true,weekday:23,weekend:25},
        ],displayPeriods:[{label:"Weekday and weekend / bank holidays",weekday:23,weekend:25,twilight:[15,18]}]},
        {dateLabel:"1 November 2026 to 28 February 2027",periods:[
          {label:"Winter offer · check holes when booking",windows:[["2026-11-01","2026-12-24"],["2026-12-26","2027-02-28"]],weekday:14,weekend:14},
        ]},
      ],
    },
  },
  378:{
    county:"offaly",jurisdiction:"ireland",routing:"Portarlington",holes:18,
    artwork:{url:"/course-art/ireland-portarlington-v1.webp",width:960,height:640,alt:"Original illustration of Portarlington's wooded parkland beside the River Barrow",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A course rating lookup: Portarlington Golf Club. Distances from the club’s scorecard.",
    defaultTee:"white",par:71,
    tees:[["blue","men",6467,71,122,71],["white","men",6273,69.9,119,71],["yellow","men",6055,69,117,71],["red","men",null,66.7,115,71],["yellow","women",null,75.2,135,71],["red","women",5617,72.4,124,74]],
    access:"Visitors Everyday",visitorHeading:"Portarlington · 18-hole riverside parkland.",
    visitorAccess:"Book through the public tee sheet and sign in at the club before play.",
    overview:"Wooded fairways along the River Barrow at Garryhinch.",
    address:"Garryhinch, Portarlington, Co. Offaly, R32 R622",
    bookingUrl:"https://visitors.brsgolf.com/portarlington",
    facilities:["clubhouse","restaurant","pro_shop","driving_range","putting_green","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],
    facilityNotes:{restaurant:"The 19th at Garryhinch.",available_buggy_hire:"Own buggies require proof of insurance."},
    pubRates:{
      source:"https://www.portarlingtongolfclub.ie/green-fees-offers/",
      standard:{year:2026,weekday:35,weekend:45},
    },
  },
  94:{
    county:"limerick",jurisdiction:"ireland",routing:"The Golf Course at Adare Manor",holes:18,
    artwork:{url:"/course-art/ireland-adare-resort-v1.webp",width:1536,height:1024,alt:"Original illustration of the Adare Manor resort course along the River Maigue",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Adare Resort; championship distance from the resort.",
    defaultTee:"gold",par:72,
    tees:[["gold","men",7509,75.6,137,72],["white","men",null,72,127,72],["green","men",null,69,127,72],["red","women",null,70.6,117,72]],
    access:"Resort Access",visitorHeading:"18-hole championship parkland",
    visitorAccess:"5 May to 8 August 2027: golf is part of the one-night Exclusive Golf Experience. 27 September to 29 November: golf is open to resort guests. Closed on Tuesdays and outside those dates.",
    visitorTerms:"A caddie is required. Included in the May–August package; €150 per caddie after the Ryder Cup. This is the resort course, not neighbouring Adare Manor Old.",
    overview:"Tom Fazio’s championship course follows the River Maigue. Raised greens and closely mown run-offs make the approaches the challenge.",
    address:"Adare Manor, Adare, Co. Limerick, V94 W8WR",
    bookingUrl:"https://www.adaremanor.com/golf/our-course/green-fees/",bookingLabel:"Request a tee time",
    facilities:["clubhouse","restaurant","bar","pro_shop","locker_rooms","driving_range","short_game_area","putting_green","caddies","club_hire","available_buggy_hire","electric_trolley","pull_trolley_hire","golf_lessons"],
    facilityNotes:{caddies:"Required for each golfer.",available_buggy_hire:"Limited in 2027; enquire before arrival."},
    closures:[["2027-01-01","2027-05-04"],["2027-08-09","2027-09-26"],["2027-11-30","2027-12-31"]],
    pubRates:{
      source:"https://www.adaremanor.com/golf/our-course/green-fees/",
      seasons:[
        {dateLabel:"5 May to 8 August; 27 September to 29 November · 2027",periods:[],displayPeriods:[{label:"27 September to 29 November · resort guests",weekday:750,weekend:750}]},
        {dateLabel:"Closed outside the main season",periods:[]},
      ],
    },
  },
  295:{
    county:"kildare",jurisdiction:"ireland",routing:"Athy",holes:18,
    artwork:{url:"/course-art/ireland-athy-v1.webp",width:1536,height:1024,alt:"Original illustration of Athy’s tree-lined parkland",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Athy Golf Club, Geraldine.",
    defaultTee:"white",par:72,
    tees:[["black","men",null,71.5,128,72],["white","men",null,70.3,125,72],["silver","men",null,68.8,123,72],["gold","men",null,66.9,117,72],["white","women",null,76.4,137,73],["silver","women",null,74.7,133,73],["gold","women",null,72.5,125,73]],
    access:"Visitors Everyday",visitorHeading:"18-hole parkland",
    visitorAccess:"Choose Casual Booking for an ordinary visitor round. Open competitions have separate entry fees.",
    overview:"An 18-hole parkland course at Geraldine, just outside Athy.",
    address:"Geraldine, Athy, Co. Kildare",
    bookingUrl:"https://visitors.brsgolf.com/athy#/course/1",
    facilities:["clubhouse","putting_green","pro_shop","restaurant","bar","available_buggy_hire"],facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/athy#/course/1",
      seasons:[
        {dateLabel:"Regular season dates not published",periods:[]},
        {dateLabel:"December 2026 booking checks · indicative",periods:[],displayPeriods:[{label:"Weekday and weekend",weekday:30,weekend:37.5}]},
      ],
    },
  },
  212:{
    county:"dublin",jurisdiction:"ireland",routing:"Balbriggan",holes:18,
    artwork:{url:"/course-art/ireland-balbriggan-v1.webp",width:1536,height:1024,alt:"Original illustration of Balbriggan’s gently rolling parkland and bunkered green",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Balbriggan Golf Club, Blackhall.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,72.5,129,72],["white","men",null,71.7,127,72],["yellow","men",null,69.7,126,72],["red","men",null,67.2,111,72],["yellow","women",null,75.9,136,74],["red","women",null,72.7,128,74]],
    access:"Visitors Everyday",visitorHeading:"18-hole championship parkland",
    visitorAccess:"The club opens year-round. Check the visitor tee sheet for designated times and the price on your date.",
    overview:"Mature, gently rolling parkland at Blackhall, north of Dublin.",
    address:"Blackhall, Balbriggan, Co. Dublin, K32 HH00",
    bookingUrl:"https://visitors.brsgolf.com/balbriggan#/course/1",
    facilities:["clubhouse","bar","restaurant","pro_shop","putting_green","short_game_area","available_buggy_hire","club_hire","pull_trolley_hire","electric_trolley"],facilityNotes:{available_buggy_hire:"Reserve through the pro shop."},
    pubRates:{
      source:"https://visitors.brsgolf.com/balbriggan#/course/1",
      seasons:[
        {dateLabel:"Weekday booking checks · indicative",periods:[],displayPeriods:[{label:"Visitor booking checks",weekday:31.25}]},
        {dateLabel:"Separate off-season tariff not published",periods:[]},
      ],
    },
  },
  131:{
    county:"dublin",jurisdiction:"ireland",routing:"Balcarrick",holes:18,
    artwork:{url:"/course-art/ireland-balcarrick-v1.webp",width:1536,height:1024,alt:"Original illustration of Balcarrick’s fairways near the Malahide Estuary",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the standard Balcarrick routing, Donabate.",
    defaultTee:"white",par:73,
    tees:[["blue","men",null,74.4,134,73],["white","men",null,73.3,131,73],["yellow","men",null,71.4,127,73],["yellow","women",null,77,140,74],["red","women",null,73.8,128,73]],
    access:"Visitors Everyday",visitorHeading:"18-hole course by Malahide Estuary",
    visitorAccess:"Book the individual visitor tee sheet. The club publishes separate group rates for societies.",
    visitorTerms:"The winter layout can have fewer holes open; check the tee sheet on your date.",
    overview:"Low mounds, water hazards and estuary views on the Donabate peninsula.",
    address:"Corballis, Donabate, Co. Dublin, K36 YY64",
    bookingUrl:"https://visitors.brsgolf.com/balcarrick#/course/1",
    facilities:["clubhouse","bar","restaurant","pro_shop"],facilityNotes:{pro_shop:"Check hire availability with the pro shop."},
    pubRates:{
      source:"https://visitors.brsgolf.com/balcarrick#/course/1",
      seasons:[
        {dateLabel:"Regular season dates not published",periods:[]},
        {dateLabel:"December 2026 booking checks · indicative",periods:[],displayPeriods:[{label:"Weekday and weekend",weekday:35,weekend:50}]},
      ],
    },
  },
  304:{
    county:"leitrim",jurisdiction:"ireland",routing:"Ballinamore",holes:9,
    artwork:{url:"/course-art/ireland-ballinamore-v1.webp",width:1536,height:1024,alt:"Original illustration of Ballinamore parkland beside the Shannon–Erne Waterway",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"Par is for the front nine; WHS ratings are for 18 holes.",
    defaultTee:"white",par:35,
    tees:[["white","men",null,69.8,127,35],["red","men",null,65.2,107,35],["white","women",null,76,130,35],["red","women",null,69.6,120,35]],
    access:"Limited Visitor Access",visitorHeading:"9-hole parkland",
    visitorAccess:"Book online before play. Sunday mornings are reserved for club competitions.",
    visitorTerms:"The club does not specify the round length for its published visitor rate. Tee ratings shown are for two loops.",
    overview:"Rolling parkland beside the Shannon–Erne Waterway, looking towards Slieve Anierin.",
    address:"Golf Links Road, Creevy, Ballinamore, Co. Leitrim, N41 C567",
    bookingUrl:"https://www.ballinamoregolf.club/visitors",
    facilities:["clubhouse","bar","locker_rooms"],facilityNotes:{},
    pubRates:{
      source:"https://www.ballinamoregolf.club/visitors",
      seasons:[
        {dateLabel:"Published visitor rate",periods:[],displayPeriods:[{label:"Visitor band",weekday:25,weekend:25}]},
        {dateLabel:"No separate rate published",periods:[]},
      ],
    },
  },
  219:{
    county:"dublin",jurisdiction:"ireland",routing:"Ballinascorney",holes:9,
    artwork:{url:"/course-art/ireland-ballinascorney-v1.webp",width:1536,height:1024,alt:"Original illustration of Ballinascorney’s parkland in the Dublin foothills",position:"center 44%"},
    ratingsSource:"https://www.ballinascorneygolfclub.com/course-guide",ratingsSourceLabel:"Par is for the front nine; WHS ratings are for 18 holes.",
    defaultTee:"blue/white",par:35,
    tees:[["blue/white","men",2900,68.9,122,35],["red/yellow","men",2650,65.9,115,35],["red/yellow","women",2650,71.7,128,37]],
    access:"Limited Visitor Access",visitorHeading:"9-hole parkland",
    visitorAccess:"Visitors can book after 4 pm on Tuesdays and at weekends. Book by phone or text and pay at the bar before playing.",
    visitorTerms:"The club does not specify how many holes the published visitor rate covers. Tee ratings shown are for two loops.",
    overview:"A nine-hole parkland course in the foothills of the Dublin Mountains.",
    address:"Kilmashogue Lane, Rathfarnham, Dublin 16, D16 AF80",
    bookingUrl:"tel:+353851555573",bookingLabel:"Request a tee time",
    facilities:["clubhouse","bar","available_buggy_hire"],
    facilityNotes:{available_buggy_hire:"Subject to availability on the day. No advance booking, club hire or trolley hire."},
    pubRates:{
      source:"https://www.ballinascorneygolfclub.com/green-fees",
      seasons:[
        {dateLabel:"2026 visitor rate",periods:[],displayPeriods:[{label:"Weekday and weekend",weekday:25,weekend:25}]},
        {dateLabel:"No separate rate published",periods:[]},
      ],
    },
  },
  247:{
    county:"galway",jurisdiction:"ireland",routing:"Ballinasloe",holes:18,
    artwork:{url:"/course-art/ireland-ballinasloe-v1.webp",width:1536,height:1024,alt:"Original illustration of Ballinasloe’s rolling parkland and water hazards",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for the full Ballinasloe routing, Rossgloss.",
    defaultTee:"green",par:72,
    tees:[["blue","men",null,71.4,120,72],["yellow","men",null,71.1,117,72],["green","men",null,69,116,72],["green","women",null,73.4,124,73],["red","women",null,71.3,126,73]],
    access:"Visitors Everyday",visitorHeading:"18-hole parkland",
    visitorAccess:"Check the public tee sheet and call ahead for weekend bookings; Sunday mornings may be reserved for members.",
    overview:"Tree-lined doglegs and changes in elevation, with water on the 11th and 12th holes.",
    address:"Rossgloss, Ballinasloe, Co. Galway, H53 X940",
    bookingUrl:"https://visitors.brsgolf.com/ballinasloe#/course/1",
    facilities:["clubhouse","bar","restaurant","driving_range","putting_green","chipping_green","short_game_area","available_buggy_hire"],facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/ballinasloe#/course/1",
      seasons:[
        {dateLabel:"Regular season dates not published",periods:[]},
        {dateLabel:"December 2026 booking checks · indicative",periods:[],displayPeriods:[{label:"Weekday and weekend",weekday:40,weekend:45}]},
      ],
    },
  },
  177:{
    county:"tipperary",jurisdiction:"ireland",routing:"Ballykisteen",holes:18,
    artwork:{url:"/course-art/ireland-ballykisteen-v1.webp",width:1536,height:1024,alt:"Original illustration of a water-guarded hole on Ballykisteen’s parkland course",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Ballykisteen Golf Club, Limerick Junction.",
    defaultTee:"white",par:72,
    tees:[["blue","men",null,73.2,129,72],["white","men",null,71,130,72],["green","men",null,69.8,129,72],["red","women",null,72.3,125,72]],
    access:"Visitors Everyday",visitorHeading:"18-hole championship parkland",
    visitorAccess:"Use the public tee sheet to book a casual round, or call the golf shop.",
    overview:"A Des Smyth parkland layout at Limerick Junction, with water on three sides of the sixth green.",
    address:"Ballykisteen, Limerick Junction, Co. Tipperary, E34 VK12",
    bookingUrl:"https://visitors.brsgolf.com/ballykisteen#/course/1",
    facilities:["clubhouse","restaurant","bar","pro_shop","driving_range","putting_green","chipping_green","golf_lessons","accommodation"],facilityNotes:{driving_range:"Covered bays."},
    pubRates:{
      source:"https://visitors.brsgolf.com/ballykisteen#/course/1",
      seasons:[
        {dateLabel:"Regular season dates not published",periods:[]},
        {dateLabel:"December 2026 booking checks · indicative",periods:[],displayPeriods:[{label:"Weekday and weekend",weekday:30,weekend:40}]},
      ],
    },
  },
  314:{
    county:"antrim",jurisdiction:"northern-ireland",routing:"Ballymena",holes:18,
    artwork:{url:"/course-art/northern-ireland-ballymena-v1.webp",width:1536,height:1024,alt:"Original illustration of Ballymena’s inland parkland near Broughshane",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Ballymena Golf Club, Broughshane.",
    defaultTee:"white",par:68,
    tees:[["white","men",null,67.8,110,68],["yellow","men",null,66.7,106,68],["red","women",null,70.6,121,71]],
    access:"Visitors Everyday",visitorHeading:"18-hole inland parkland",
    visitorAccess:"Book through the public visitor tee sheet, which displays prices and open times.",
    overview:"An inland parkland course near Broughshane, with views towards Slemish.",
    address:"128 Raceview Road, Broughshane, Ballymena, BT42 4HY",
    bookingUrl:"https://visitors.brsgolf.com/ballymena#/course/1",
    facilities:["clubhouse","bar","putting_green","warm_up_area"],facilityNotes:{},
    pubRates:{
      source:"https://visitors.brsgolf.com/ballymena#/course/1",
      seasons:[
        {dateLabel:"Regular season dates not published",periods:[]},
        {dateLabel:"December 2026 weekday booking check · indicative",periods:[],displayPeriods:[{label:"Weekday booking check",weekday:30}]},
      ],
    },
  },
  436:{
    county:"wexford",jurisdiction:"ireland",routing:"Ballymoney (Gorey)",holes:18,
    artwork:{url:"/course-art/ireland-ballymoney-wexford-v1.webp",width:1536,height:1024,alt:"Original illustration of the Ballymoney parkland course near Gorey and Tara Hill",position:"center 44%"},
    ratingsSource:"https://www.randa.org/en/course-handicap-calculator",ratingsSourceLabel:"R&A ratings for Ballymoney Golf Club, Gorey; white distance from the club.",
    defaultTee:"white",par:71,
    tees:[["white","men",6337,70.7,123,71],["yellow","men",null,68.9,125,71],["yellow","women",null,75.1,133,71],["red","women",null,71.6,123,71]],
    access:"Visitors Everyday",visitorHeading:"18-hole parkland",
    visitorAccess:"Use Visitor Booking on the club website. All players need their own clubs and bag.",
    visitorTerms:"Winter play can use fewer holes or temporary greens.",
    overview:"Mature parkland near Gorey and Courtown, with views towards Tara Hill.",
    address:"Prospect, Gorey, Co. Wexford, Y25 DE42",
    bookingUrl:"https://ballymoneygolfclub.ie/",
    facilities:["clubhouse","locker_rooms"],facilityNotes:{clubhouse:"Café food served April to October."},
    pubRates:{
      source:"https://ballymoneygolfclub.ie/",
      seasons:[
        {dateLabel:"2026 visitor checks · indicative",periods:[],displayPeriods:[{label:"Weekday and weekend",weekday:28,weekend:32}]},
        {dateLabel:"No separate published rate",periods:[]},
      ],
    },
  },
  305:{
    "county": "limerick",
    "jurisdiction": "ireland",
    "routing": "Ballyneety",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-ballyneety-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Ballyneety’s parkland in County Limerick",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings and published scorecard distances.",
    "defaultTee": "blue",
    "par": 70,
    "tees": [
      [
        "blue",
        "men",
        6236,
        70.3,
        131,
        70
      ],
      [
        "white",
        "men",
        5933,
        69,
        128,
        70
      ],
      [
        "green",
        "men",
        5627,
        67.5,
        125,
        70
      ],
      [
        "red",
        "women",
        4965,
        69.7,
        119,
        71
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Use Casual Booking for regular visitor tee times. Open competitions have separate fees and entry rules.",
    "visitorTerms": "The club hosts the 2027 Junior Ryder Cup. Check visitor availability around the event. Tee-sheet prices vary by time. Twilight usually starts at 3pm weekdays and 4pm weekends in the main season; 1pm weekdays and 2pm weekends in winter. Early-bird rates are available before 8am on main-season weekdays.",
    "overview": "Parkland south of Limerick city with elevated views towards the Clare Hills.",
    "address": "Ballyneety, Co. Limerick, V94 7W13",
    "bookingUrl": "https://visitors.brsgolf.com/ballyneety#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "locker_rooms",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "golf_lessons",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "club_hire",
      "caddies",
      "car_park"
    ],
    "facilityNotes": {
      "driving_range": "TrackMan range, outdoor bays and swing studios.",
      "caddies": "Available on request.",
      "available_buggy_hire": "Subject to course and weather conditions."
    },
    "pubRates": {
      "source": "https://visitors.brsgolf.com/ballyneety#/course/1",
      "seasons": [
        {
          "dateLabel": "April to October 2027",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2027-04-01",
                  "2027-10-31"
                ]
              ],
              "weekday": 175,
              "weekend": 175,
              "twilight": 100
            }
          ],
          "golfIreland": {
            "eligibility": "Valid Golf Ireland number required at check-in. Savings vary by tee time.",
            "percentage": "Approx. 36–50%"
          }
        },
        {
          "dateLabel": "December to March",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-12-01",
                  "2027-03-31"
                ]
              ],
              "weekday": 65,
              "weekend": 65,
              "twilight": [
                40,
                50
              ]
            }
          ]
        }
      ]
    }
  },
  220:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Beaverstown",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-beaverstown-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Beaverstown’s orchard parkland near the Rogerstown estuary",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Beaverstown Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "white",
        "men",
        null,
        72.4,
        136,
        72
      ],
      [
        "yellow",
        "men",
        null,
        70.8,
        133,
        72
      ],
      [
        "yellow",
        "women",
        null,
        76.9,
        145,
        73
      ],
      [
        "red",
        "women",
        null,
        73.2,
        129,
        73
      ],
      [
        "red",
        "men",
        null,
        67.9,
        112,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole orchard parkland",
    "visitorAccess": "Tuesday visitor times start at 12:40. Monday Open Singles requires a WHS handicap. Book ordinary visitor rounds through the main-course tee sheet.",
    "visitorTerms": "Overseas visitors need a current handicap certificate from their home club. Check tee-time availability around club competitions.",
    "overview": "An orchard parkland course with a winding stream, six lakes and mature apple trees near the Rogerstown estuary.",
    "address": "Beaverstown Road, Donabate, Co. Dublin, K36 W089",
    "bookingUrl": "https://www.brsgolf.com/beaverstown/visitor_month.php?course_id=1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.beaverstown.com/visitor-information/green-fees/",
      "seasons": [
        {
          "dateLabel": "From 1 September 2026",
          "periods": [
            {
              "label": "Published visitor rate",
              "windows": [
                [
                  "2026-09-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 75,
              "weekend": 100
            }
          ],
          "golfIreland": {
            "rate": [
              45,
              60
            ],
            "eligibility": "Golf Ireland members only. Weekend rate also applies on bank holidays."
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  391:{
    "county": "meath",
    "jurisdiction": "ireland",
    "routing": "Bellewstown",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-bellewstown-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Bellewstown’s hilltop parkland in East Meath",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Bellewstown Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "white",
        "men",
        null,
        73.8,
        124,
        72
      ],
      [
        "yellow",
        "men",
        null,
        72.9,
        124,
        72
      ],
      [
        "red",
        "women",
        null,
        71.4,
        121,
        72
      ],
      [
        "red",
        "men",
        null,
        65.8,
        113,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole hilltop parkland",
    "visitorAccess": "Book on the public visitor tee sheet. Prices can vary by tee time.",
    "visitorTerms": "December booking checks are examples, not standing rates.",
    "overview": "The fairways climb Crockafotha Hill, with views towards the coast and the Mournes.",
    "address": "Bellewstown, Drogheda, Co. Meath, A92 FY92",
    "bookingUrl": "https://visitors.brsgolf.com/bellewstown#/course/1",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://visitors.brsgolf.com/bellewstown#/course/1",
      "seasons": [
        {
          "dateLabel": "Regular season dates not published",
          "periods": []
        },
        {
          "dateLabel": "December 2026 booking checks · indicative",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": [
                15,
                20
              ],
              "weekend": 30
            }
          ]
        }
      ]
    }
  },
  210:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Berehaven",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-berehaven-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Berehaven’s course beside Millcove, West Cork",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 35,
    "tees": [
      [
        "green",
        "men",
        null,
        68.1,
        123,
        35
      ],
      [
        "red",
        "women",
        null,
        70,
        128,
        37
      ],
      [
        "white",
        "men",
        null,
        69.9,
        130,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole coastal parkland",
    "visitorAccess": "Pay through the club website or at the green-fee box, and sign the guestbook. Paying does not reserve a tee time.",
    "visitorTerms": "The 18-hole visitor fee covers two laps. The separate Glengarriff Golf Club rate is reciprocal, not a general Golf Ireland discount.",
    "overview": "A compact coastal course beside Millcove, near Castletownbere on the Beara Peninsula.",
    "address": "Millcove, Castletownbere, Co. Cork",
    "bookingUrl": "https://berehavengolf.com/visitors/",
    "facilities": [
      "clubhouse"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://berehavengolf.com/visitors/",
      "seasons": [
        {
          "dateLabel": "April to September",
          "periods": [
            {
              "label": "Weekday and weekend · two laps",
              "windows": [],
              "yearUnstated": true,
              "weekday": 40,
              "weekend": 40
            }
          ]
        },
        {
          "dateLabel": "October to March",
          "periods": [
            {
              "label": "Weekday and weekend · two laps",
              "windows": [],
              "yearUnstated": true,
              "weekday": 30,
              "weekend": 30
            }
          ]
        }
      ]
    },
    "bookingLabel": "Pay green fee"
  },
  368:{
    "county": "cavan",
    "jurisdiction": "ireland",
    "routing": "Blacklion",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-blacklion-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Blacklion beside Upper Lough MacNean",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par shown is the standard front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 36,
    "tees": [
      [
        "red",
        "women",
        null,
        71.3,
        120,
        36
      ],
      [
        "white",
        "men",
        null,
        71.4,
        115,
        36
      ],
      [
        "red",
        "men",
        null,
        65.6,
        107,
        36
      ],
      [
        "white",
        "women",
        null,
        76.5,
        132,
        36
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole lakeside parkland",
    "visitorAccess": "Book regular visitor tee times through the club’s visitor tee sheet. Some weekend competitions also admit visitors.",
    "visitorTerms": "The club’s 2026 visitor fee is the same on any day and for either round length. The 18-hole card uses two loops with different tees.",
    "overview": "An Eddie Hackett course beside Upper Lough MacNean, with several holes bringing the lake into play.",
    "address": "Toam, Blacklion, Co. Cavan, F91 WY82",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=CBAK52-63075-24400",
    "facilities": [
      "clubhouse"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.blackliongolf.com/home",
      "seasons": [
        {
          "dateLabel": "2026 rates",
          "periods": [
            {
              "label": "Weekday and weekend · any round length",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 30,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  148:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Blarney",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-blarney-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of the Blarney heathland course in the Shournagh Valley",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Blarney Golf Club.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "red",
        "women",
        null,
        70.9,
        123,
        72
      ],
      [
        "blue",
        "men",
        null,
        71.4,
        127,
        70
      ],
      [
        "white",
        "men",
        null,
        70.7,
        126,
        70
      ],
      [
        "green",
        "men",
        null,
        68.6,
        123,
        70
      ],
      [
        "red",
        "men",
        null,
        66,
        114,
        70
      ],
      [
        "green",
        "women",
        null,
        74.7,
        130,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole heathland",
    "visitorAccess": "Choose a casual round on the public visitor tee sheet. Thursday and Friday open competitions have separate conditions.",
    "visitorTerms": "The December booking prices are examples. The published 2026 main-season twilight started after 6 pm.",
    "overview": "A heathland course co-designed by John Daly in the wooded Shournagh Valley outside Blarney.",
    "address": "Tower, Blarney, Co. Cork, T23 DK50",
    "bookingUrl": "https://visitors.brsgolf.com/blarney#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.blarneygolfclub.ie/visitors",
      "seasons": [
        {
          "dateLabel": "20 March to 20 September · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Published visitor rate",
              "weekday": 50,
              "weekend": 55,
              "twilight": [
                40,
                45
              ]
            }
          ]
        },
        {
          "dateLabel": "December 2026 booking checks · indicative",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 35,
              "weekend": 40
            }
          ]
        }
      ]
    }
  },
  282:{
    "county": "carlow",
    "jurisdiction": "ireland",
    "routing": "Borris",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-borris-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Borris’s estate parkland in County Carlow",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 35,
    "tees": [
      [
        "white",
        "men",
        null,
        70,
        124,
        35
      ],
      [
        "red",
        "women",
        null,
        72.7,
        127,
        36
      ],
      [
        "blue",
        "men",
        null,
        70.6,
        126,
        35
      ],
      [
        "green",
        "men",
        null,
        68.9,
        122,
        35
      ],
      [
        "red",
        "men",
        null,
        67.6,
        119,
        35
      ],
      [
        "green",
        "women",
        null,
        74,
        130,
        37
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole estate parkland",
    "visitorAccess": "Use Casual Booking for regular visitor tee times. Open competitions have separate entry terms.",
    "visitorTerms": "The dated weekday booking example is for 18 holes over two laps. Tee ratings shown are also for the 18-hole round.",
    "overview": "A compact parkland course on the Borris House estate in County Carlow.",
    "address": "Deerpark, Borris, Co. Carlow, R95 ET21",
    "bookingUrl": "https://visitors.brsgolf.com/borris#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://visitors.brsgolf.com/borris#/course/1",
      "seasons": [
        {
          "dateLabel": "Regular season dates not published",
          "periods": []
        },
        {
          "dateLabel": "December 2026 weekday booking checks · indicative",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday booking check",
              "weekday": 30
            }
          ]
        }
      ]
    }
  },
  437:{
    "county": "wexford",
    "jurisdiction": "ireland",
    "routing": "Bunclody",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-bunclody-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Bunclody’s woodland golf course by the River Slaney",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Bunclody Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "black",
        "men",
        null,
        75.2,
        137,
        72
      ],
      [
        "white",
        "men",
        null,
        73.5,
        132,
        72
      ],
      [
        "green",
        "men",
        null,
        71.7,
        129,
        72
      ],
      [
        "red",
        "women",
        null,
        73.5,
        129,
        72
      ],
      [
        "grey",
        "men",
        null,
        74.5,
        135,
        72
      ],
      [
        "red",
        "men",
        null,
        68.3,
        118,
        72
      ],
      [
        "green",
        "women",
        null,
        77.6,
        139,
        75
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole riverside parkland",
    "visitorAccess": "Book regular visitor rounds via Casual Booking. Wednesday Open Singles is a separate competition.",
    "visitorTerms": "The club booking terms do not require a handicap certificate for ordinary visitor rounds. December booking prices are examples.",
    "overview": "Jeff Howes’ parkland course follows the River Slaney through the former Hall-Dare estate.",
    "address": "Carrigduff, Bunclody, Co. Wexford",
    "bookingUrl": "https://visitors.brsgolf.com/bunclody#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "pro_shop",
      "driving_range",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.bunclodygfc.ie/bunclody-golf-club/green-fees/",
      "seasons": [
        {
          "dateLabel": "Summer · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Published visitor rate",
              "weekday": [
                50,
                70
              ],
              "weekend": 80
            }
          ]
        },
        {
          "dateLabel": "December 2026 booking checks · indicative",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 50,
              "weekend": 80
            }
          ]
        }
      ]
    }
  },
  264:{
    "county": "donegal",
    "jurisdiction": "ireland",
    "routing": "Buncrana",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-buncrana-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Buncrana’s links course overlooking Lough Swilly",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 33,
    "tees": [
      [
        "red",
        "men",
        null,
        62.8,
        103,
        33
      ],
      [
        "white",
        "men",
        null,
        63.6,
        105,
        33
      ],
      [
        "red",
        "women",
        null,
        67.2,
        112,
        35
      ],
      [
        "white",
        "women",
        null,
        68.7,
        115,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole coastal links",
    "visitorAccess": "Use the club’s visitor tee sheet. Access is subject to competition blocks and course conditions.",
    "visitorTerms": "The club’s December tee sheet showed a weekday price from €24 but did not identify a round length for that quote. The tee ratings shown are for two laps.",
    "overview": "A nine-hole links overlooking White Strand on the shores of Lough Swilly in Inishowen.",
    "address": "Buncrana, Co. Donegal, F93 HA89",
    "bookingUrl": "https://buncranagolfclub.ie/visitor-tee-sheet/",
    "facilities": [
      "clubhouse"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://buncranagolfclub.ie/visitor-tee-sheet/",
      "seasons": [
        {
          "dateLabel": "Regular season dates not published",
          "periods": []
        },
        {
          "dateLabel": "No confirmed separate rate",
          "periods": []
        }
      ]
    }
  },
  367:{
    "county": "carlow",
    "jurisdiction": "ireland",
    "routing": "Deerpark",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-carlow-deerpark-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Carlow’s Deerpark course, framed by mature trees and a stone boundary wall",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Deerpark Golf Club.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "white",
        "men",
        null,
        71.3,
        126,
        70
      ],
      [
        "red",
        "women",
        null,
        74.3,
        121,
        75
      ],
      [
        "blue",
        "men",
        null,
        72.8,
        128,
        70
      ],
      [
        "green",
        "men",
        null,
        65.1,
        113,
        70
      ],
      [
        "red",
        "men",
        null,
        69.3,
        121,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Choose the 18-hole Deerpark course rather than nine-hole Oak Park. The club publishes Saturday rates only for weekends; check Sunday access directly.",
    "visitorTerms": "Visitor buggies are not permitted. Thursday open competitions are separate from regular visitor tee times.",
    "overview": "Carlow Golf Club’s championship routing follows mature inland parkland off Dublin Road.",
    "address": "Deerpark, Dublin Road, Carlow, Co. Carlow, R93 HX46",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=PVFBYV-50302-66906",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "driving_range",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.carlowgolfclub.ie/green-fees.html",
      "seasons": [
        {
          "dateLabel": "April to October",
          "periods": [
            {
              "label": "Monday to Friday and Saturday",
              "windows": [],
              "yearUnstated": true,
              "weekday": [
                50,
                60
              ],
              "weekend": 80
            }
          ]
        },
        {
          "dateLabel": "November to March",
          "periods": [
            {
              "label": "Monday to Friday and Saturday",
              "windows": [],
              "yearUnstated": true,
              "weekday": [
                30,
                40
              ],
              "weekend": 60
            }
          ]
        }
      ]
    }
  },
  215:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Butter Mountain",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-butter-mountain-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Butter Mountain’s golf course in the Dublin foothills",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Butter Mountain Golf Club.",
    "defaultTee": "yellow",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        70.7,
        122,
        71
      ],
      [
        "red",
        "women",
        null,
        73.2,
        121,
        73
      ],
      [
        "red",
        "men",
        null,
        67.9,
        113,
        71
      ],
      [
        "yellow",
        "men",
        null,
        69.1,
        120,
        71
      ],
      [
        "black",
        "men",
        null,
        70.9,
        123,
        71
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Book casual rounds through the public visitor tee sheet. Some Wednesday competitions have separate conditions.",
    "visitorTerms": "The club lists a lower Wednesday price. Its separate nine-hole rate is not shown in the 18-hole rates here.",
    "overview": "A compact parkland course in the foothills of the Dublin Mountains near Brittas.",
    "address": "Gortlum, Brittas, Co. Dublin, D24 E653",
    "bookingUrl": "https://visitors.brsgolf.com/buttermountain#/course/1",
    "facilities": [
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://buttermountaingolf.ie/green-fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "yearUnstated": true,
              "weekday": [
                20,
                25
              ],
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  396:{
    "county": "carlow",
    "jurisdiction": "ireland",
    "routing": "Oak Park",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-carlow-oak-park-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Carlow’s Oak Park course framed by mature oak trees",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white/blue",
    "par": 35,
    "tees": [
      [
        "red",
        "women",
        null,
        74,
        127,
        37
      ],
      [
        "white/blue",
        "men",
        null,
        71.6,
        126,
        35
      ],
      [
        "red",
        "men",
        null,
        68.8,
        121,
        35
      ],
      [
        "white/blue",
        "women",
        null,
        76.8,
        138,
        38
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland",
    "visitorAccess": "Select Oakpark on the club’s visitor tee sheet. Deerpark and its front and back nines are different bookings.",
    "visitorTerms": "These are the club’s Oak Park day fees. The WHS ratings shown are for two laps.",
    "overview": "Carlow Golf Club’s shorter parkland course, a separate routing from championship Deerpark.",
    "address": "Deerpark, Dublin Road, Carlow, Co. Carlow, R93 HX46",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=PVFBYV-50302-66906",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "driving_range",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.carlowgolfclub.ie/green-fees.html",
      "seasons": [
        {
          "dateLabel": "Standard day fee · season dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend · Oak Park day fee",
              "weekday": 25,
              "weekend": 35
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  217:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Castle",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-castle-dublin-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Castle Golf Club’s parkland in Rathfarnham",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Castle Golf Club.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "white",
        "men",
        null,
        69.4,
        123,
        70
      ],
      [
        "blue",
        "men",
        null,
        70.5,
        127,
        70
      ],
      [
        "red",
        "women",
        null,
        72.9,
        131,
        72
      ],
      [
        "red",
        "men",
        null,
        67,
        121,
        70
      ],
      [
        "blue",
        "women",
        null,
        76.7,
        138,
        72
      ],
      [
        "white",
        "women",
        null,
        75.3,
        134,
        72
      ]
    ],
    "access": "Limited Visitor Access",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Visitor groups of one to four are generally accommodated on Mondays and Thursdays only. Request a tee time through the club.",
    "visitorTerms": "Open days and larger groups have separate booking arrangements and prices.",
    "overview": "A mature parkland course in Rathfarnham near the Dublin foothills.",
    "address": "Woodside Drive, Rathfarnham, Dublin 14, D14 KN96",
    "bookingUrl": "https://www.castlegc.ie/how-to-experience-castle.html",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "available_buggy_hire",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.castlegc.ie/green-fees-and-availability.html",
      "seasons": [
        {
          "dateLabel": "May to September",
          "periods": [
            {
              "label": "Weekday visitor rate",
              "windows": [],
              "yearUnstated": true,
              "weekday": 95
            }
          ]
        },
        {
          "dateLabel": "April and October to March",
          "periods": [
            {
              "label": "Weekday visitor rate",
              "windows": [],
              "yearUnstated": true,
              "weekday": 75
            }
          ]
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  102:{
    "county": "limerick",
    "jurisdiction": "ireland",
    "routing": "Castletroy",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-castletroy-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Castletroy parkland near Limerick",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Castletroy Golf Club.",
    "defaultTee": "gold",
    "par": 72,
    "tees": [
      [
        "silver",
        "women",
        null,
        75.8,
        131,
        74
      ],
      [
        "black",
        "men",
        null,
        72.7,
        131,
        72
      ],
      [
        "gold",
        "men",
        null,
        71.5,
        129,
        72
      ],
      [
        "silver",
        "men",
        null,
        68.6,
        117,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Book regular visitor rounds through the public tee sheet or pro shop. Wednesday open competitions have their own entry conditions.",
    "visitorTerms": "The reduced regular visitor rate is for Golf Ireland members. It is not a residency discount and differs from the accompanied guest rate.",
    "overview": "An 18-hole parkland course with mature trees on the outskirts of Limerick.",
    "address": "Golf Links Road, Castletroy, Co. Limerick, V94 TW8H",
    "bookingUrl": "https://www.brsgolf.com/castletroy/visitor_home.php",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "short_game_area",
      "putting_green",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://castletroygolfclub.ie/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to September · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 125,
              "weekend": 125
            }
          ],
          "golfIreland": {
            "rate": [
              80,
              95
            ],
            "eligibility": "Golf Ireland members only: weekday and weekend rates."
          }
        },
        {
          "dateLabel": "October to March · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 100,
              "weekend": 100
            }
          ],
          "golfIreland": {
            "rate": [
              50,
              60
            ],
            "eligibility": "Golf Ireland members only: weekday and weekend rates."
          }
        }
      ]
    }
  },
  296:{
    "county": "kildare",
    "jurisdiction": "ireland",
    "routing": "Celbridge Elm Hall",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-celbridge-elm-hall-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Celbridge Elm Hall’s short parkland course",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "green",
    "par": 35,
    "tees": [
      [
        "blue",
        "men",
        null,
        70.4,
        123,
        35
      ],
      [
        "red",
        "women",
        null,
        72.2,
        124,
        36
      ],
      [
        "green",
        "men",
        null,
        69.1,
        120,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland",
    "visitorAccess": "Open daily from 8 am to dusk. The club requires soft-spike golf shoes.",
    "visitorTerms": "The club lists separate 9-hole and 18-hole rates. The 18-hole rate shown covers two laps; the pitch-and-putt courses are separate.",
    "overview": "A nine-hole parkland course near Celbridge, with two separate pitch-and-putt layouts on the grounds.",
    "address": "Elm Hall, Celbridge, Co. Kildare, W23 FXK2",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=2X4JWO-27308-54218",
    "facilities": [
      "clubhouse",
      "bar",
      "club_hire",
      "pull_trolley_hire",
      "short_game_area",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.celbridgeelmhallgolfclub.ie/visitors/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday and weekend · two laps",
              "windows": [],
              "yearUnstated": true,
              "weekday": 32,
              "weekend": 32
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  318:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "City of Belfast",
    "holes": 9,
    "artwork": {
      "url": "/course-art/northern-ireland-city-of-belfast-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of the City of Belfast course near Mallusk",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 33,
    "tees": [
      [
        "yellow",
        "women",
        null,
        66.6,
        114,
        33
      ],
      [
        "white",
        "men",
        null,
        64,
        112,
        33
      ],
      [
        "yellow",
        "men",
        null,
        62.4,
        109,
        33
      ],
      [
        "white",
        "women",
        null,
        68.9,
        121,
        33
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland",
    "visitorAccess": "Use the club’s public visitor tee sheet near Mallusk. Adult green fees are the same on weekends and public holidays.",
    "visitorTerms": "The published adult rate does not specify a round length. The 18-hole WHS ratings are for two laps.",
    "overview": "A compact municipal parkland course next to the playing fields north of Belfast.",
    "address": "Mallusk Road, Newtownabbey, BT36 4RF",
    "bookingUrl": "https://visitors.brsgolf.com/cityofbelfast",
    "facilities": [
      "clubhouse",
      "club_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.cityofbelfastgolfclub.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Published adult weekday and weekend",
              "weekday": 16,
              "weekend": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  339:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Ava",
    "holes": 18,
    "artwork": {
      "url": "/course-art/northern-ireland-clandeboye-ava-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Clandeboye’s Ava course in County Down",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Ava Golf Club.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "red",
        "women",
        null,
        69.8,
        120,
        70
      ],
      [
        "red",
        "men",
        null,
        64.8,
        111,
        70
      ],
      [
        "white",
        "men",
        null,
        67.4,
        118,
        70
      ],
      [
        "green",
        "men",
        null,
        66.3,
        115,
        70
      ],
      [
        "green",
        "women",
        null,
        72.4,
        125,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole woodland parkland",
    "visitorAccess": "Ask for Ava when booking; Dufferin is a different course. Call the club to book Golf Ireland rates.",
    "visitorTerms": "Bank holidays use the weekend rate. The Golf Ireland benefit is separate from the local-club or accompanied guest rates.",
    "overview": "One of the club’s two 18-hole woodland courses, with buggy paths around the layout.",
    "address": "Tower Road, Conlig, Newtownards, Co. Down, BT23 7PN",
    "bookingUrl": "tel:+442891271750",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.cgc-ni.com/green_fees",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "yearUnstated": true,
              "weekday": 70,
              "weekend": 80
            }
          ],
          "golfIreland": {
            "rate": [
              35,
              40
            ],
            "eligibility": "Golf Ireland members receive 50% off the advertised visitor rate; call 028 9127 1767 to book."
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  401:{
    "county": "monaghan",
    "jurisdiction": "ireland",
    "routing": "Clones",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-clones-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Clones Golf Club amid rolling County Monaghan countryside",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Clones Golf Club.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "white",
        "men",
        null,
        71.7,
        124,
        71
      ],
      [
        "yellow",
        "men",
        null,
        69.6,
        119,
        71
      ],
      [
        "red",
        "men",
        null,
        66.2,
        117,
        71
      ],
      [
        "red",
        "women",
        null,
        70.5,
        123,
        71
      ],
      [
        "yellow",
        "women",
        null,
        76.1,
        134,
        71
      ],
      [
        "blue",
        "men",
        null,
        64.7,
        114,
        71
      ],
      [
        "blue",
        "women",
        null,
        68.7,
        117,
        71
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole estate parkland",
    "visitorAccess": "Book online or pay at the club before play. The club lists separate junior, member-guest and group rates.",
    "visitorTerms": "Buggy drivers must be at least 18.",
    "overview": "An 18-hole parkland course on the Hilton Park estate outside Clones.",
    "address": "Hilton Park, Clones, Co. Monaghan, H23 AY83",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=KFHV0O-54728-77883",
    "facilities": [
      "clubhouse",
      "bar",
      "locker_rooms",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.clonesgolfclub.com/green-fees.html",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "yearUnstated": true,
              "weekday": 25,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  310:{
    "county": "monaghan",
    "jurisdiction": "ireland",
    "routing": "Concra Wood",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-concra-wood-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Concra Wood on the shore of Lough Muckno",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Concra Wood Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "gold",
        "men",
        null,
        73.3,
        129,
        72
      ],
      [
        "black",
        "men",
        null,
        74.7,
        134,
        72
      ],
      [
        "green",
        "men",
        null,
        72.2,
        127,
        72
      ],
      [
        "red",
        "women",
        null,
        73.9,
        128,
        74
      ],
      [
        "white",
        "men",
        null,
        69.9,
        125,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole lakeside parkland",
    "visitorAccess": "Use the public visitor tee sheet. Friday takes the weekend rate. The club does not currently rent golf clubs.",
    "visitorTerms": "The Golf Ireland member tariff is separate from the standard visitor tariff. The club’s published 2026 rates do not confirm 2027 prices.",
    "overview": "A championship parkland course with a series of greens beside Lough Muckno on the edge of Castleblayney.",
    "address": "Castleblayney, Co. Monaghan, A75 HX98",
    "bookingUrl": "https://www.concrawood.ie/book-a-tee-time/",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "pull_trolley_hire",
      "driving_range",
      "short_game_area",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.concrawood.ie/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to October · 2026 rates",
          "periods": [
            {
              "label": "April–May and October · Mon–Thu / Fri–Sun",
              "windows": [
                [
                  "2026-04-01",
                  "2026-05-31"
                ],
                [
                  "2026-10-01",
                  "2026-10-31"
                ]
              ],
              "weekday": 90,
              "weekend": 100
            },
            {
              "label": "June–September · Mon–Thu / Fri–Sun",
              "windows": [
                [
                  "2026-06-01",
                  "2026-09-30"
                ]
              ],
              "weekday": 100,
              "weekend": 120
            }
          ],
          "golfIreland": {
            "rate": [
              55,
              75
            ],
            "eligibility": "Golf Ireland members only. Published rates vary by date and day."
          }
        },
        {
          "dateLabel": "January to March and November to December · 2026 rates",
          "periods": [
            {
              "label": "Monday to Thursday / Friday to Sunday",
              "windows": [
                [
                  "2026-01-01",
                  "2026-03-31"
                ],
                [
                  "2026-11-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 80,
              "weekend": 95
            }
          ],
          "golfIreland": {
            "rate": [
              45,
              50
            ],
            "eligibility": "Golf Ireland members only: Monday to Thursday / Friday to Sunday."
          }
        }
      ]
    }
  },
  369:{
    "county": "cavan",
    "jurisdiction": "ireland",
    "routing": "County Cavan",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-county-cavan-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of County Cavan Golf Club in the Lakelands",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for County Cavan Golf Club.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "red",
        "women",
        null,
        71.8,
        129,
        73
      ],
      [
        "white",
        "men",
        null,
        69.5,
        114,
        70
      ],
      [
        "green",
        "men",
        null,
        68.1,
        112,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Use the club’s visitor booking link. Bank holidays are charged at the weekend rate.",
    "visitorTerms": "The club lists separate student, juvenile and four-ball prices. The card shows the ordinary individual tariff.",
    "overview": "An 18-hole parkland course at Drumelis in the Cavan Lakelands.",
    "address": "Drumelis, Cavan, Co. Cavan, H12 F3A2",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=R8LH6G-30318-18273",
    "facilities": [
      "clubhouse",
      "locker_rooms",
      "pro_shop",
      "available_buggy_hire",
      "driving_range",
      "short_game_area",
      "putting_green",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://cavangolf.ie/green-fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [],
              "yearUnstated": true,
              "weekday": 30,
              "weekend": 35
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  438:{
    "county": "wexford",
    "jurisdiction": "ireland",
    "routing": "Courtown",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-courtown-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Courtown parkland near the Wexford coast",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Courtown Golf Club.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "white",
        "men",
        null,
        72.6,
        130,
        71
      ],
      [
        "green",
        "men",
        null,
        71.8,
        124,
        71
      ],
      [
        "red",
        "women",
        null,
        71.6,
        121,
        73
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole coastal parkland",
    "visitorAccess": "Use the public visitor tee sheet to check availability. Ask the pro shop about buggy hire.",
    "visitorTerms": "The club publishes three seasonal tariffs but does not state when they switch. Check the tee sheet for the rate on your date.",
    "overview": "A mature parkland course with views towards the Wexford coast, near Gorey.",
    "address": "Kiltennel, Gorey, Co. Wexford, Y25 N578",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=SM0PFQ-70480-68179",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.courtowngolfclub.com/green-fees.html",
      "seasons": [
        {
          "dateLabel": "Main and shoulder seasons · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "High season · weekday and weekend",
              "weekday": 60,
              "weekend": 70
            },
            {
              "label": "Mid season · weekday and weekend",
              "weekday": 50,
              "weekend": 60
            }
          ]
        },
        {
          "dateLabel": "Low season · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 40,
              "weekend": 50
            }
          ]
        }
      ]
    }
  },
  341:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Crossgar",
    "holes": 9,
    "artwork": {
      "url": "/course-art/northern-ireland-crossgar-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Crossgar’s compact County Down parkland",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 32,
    "tees": [
      [
        "white",
        "men",
        null,
        63.4,
        109,
        32
      ],
      [
        "green",
        "men",
        null,
        63.2,
        107,
        32
      ],
      [
        "red",
        "men",
        null,
        61.6,
        102,
        32
      ],
      [
        "white",
        "women",
        null,
        67.2,
        109,
        32
      ],
      [
        "red",
        "women",
        null,
        65.4,
        105,
        32
      ],
      [
        "green",
        "women",
        null,
        66.8,
        109,
        32
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland",
    "visitorAccess": "Visitor tee times start at 4 pm on Saturdays and 1 pm on Sundays. Trolley hire is available.",
    "visitorTerms": "The 18-hole fee covers two laps. A separate 9-hole fee is available.",
    "overview": "A compact parkland course between Saintfield and Downpatrick, with tight fairways and small greens.",
    "address": "231 Derryboye Road, Crossgar, Downpatrick, BT30 9DL",
    "bookingUrl": "https://visitors.brsgolf.com/crossgar",
    "facilities": [
      "clubhouse",
      "locker_rooms",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://crossgargolf.club/visitors-and-fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday and weekend · two laps",
              "windows": [],
              "yearUnstated": true,
              "weekday": 20,
              "weekend": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  283:{
    "county": "cavan",
    "jurisdiction": "ireland",
    "routing": "Crover House",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-crover-house-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original golf illustration overlooking Lough Sheelin at Crover House",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 32,
    "tees": [
      [
        "red",
        "women",
        null,
        61.8,
        103,
        33
      ],
      [
        "white",
        "men",
        null,
        62.1,
        111,
        32
      ],
      [
        "red",
        "men",
        null,
        60.4,
        95,
        32
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole lakeside parkland",
    "visitorAccess": "Visitors can book seven days a week through the hotel’s public tee sheet.",
    "visitorTerms": "The hotel’s per-person green fee does not specify round length. The 18-hole WHS ratings are for two laps.",
    "overview": "Nine holes on the Crover House hotel estate above Lough Sheelin, with deep bunkers and a long signature par five.",
    "address": "Crover House, Lough Sheelin, Co. Cavan, A82 P2D9",
    "bookingUrl": "https://visitors.brsgolf.com/croverhouse",
    "facilities": [
      "restaurant",
      "bar"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.croverhouse.ie/golf/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Published green fee per person",
              "weekday": 20,
              "weekend": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  209:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Doneraile",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-doneraile-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Doneraile’s Cork parkland",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "white",
    "par": 34,
    "tees": [
      [
        "white",
        "men",
        null,
        69.2,
        119,
        34
      ],
      [
        "red",
        "women",
        null,
        69.5,
        114,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland",
    "visitorAccess": "Book before play through the club’s visitor booking link. Arrange buggy hire with the club in advance.",
    "visitorTerms": "The 18-hole fee covers two laps; the club does not offer a 9-hole fee. The Avondhu rate is only for members of the named clubs, not all Golf Ireland members.",
    "overview": "A nine-hole parkland course with a practice putting green on the edge of Doneraile.",
    "address": "Horseclose, Doneraile, Co. Cork",
    "bookingUrl": "https://doneraile.hub.clubv1.com/Visitors/booking",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "available_buggy_hire",
      "pull_trolley_hire",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.donerailegolfclub.com/visitors",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · 2027",
          "periods": [
            {
              "label": "Weekday and weekend · two laps",
              "windows": [
                [
                  "2027-01-01",
                  "2027-12-31"
                ]
              ],
              "weekday": 30,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  147:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Douglas",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-douglas-cork-v2.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Illustration of the parkland course on Maryborough Hill overlooking Douglas rooftops in Cork",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Douglas Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        72.9,
        132,
        72
      ],
      [
        "red",
        "women",
        null,
        72.2,
        127,
        73
      ],
      [
        "white",
        "men",
        null,
        71.7,
        130,
        72
      ],
      [
        "black",
        "men",
        null,
        73,
        131,
        70
      ],
      [
        "gold",
        "men",
        null,
        72.2,
        131,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Call the pro shop to check visitor tee times.",
    "visitorTerms": "Friday is charged at the weekend rate. The €50 weekday early-bird rate applies before 10:30 am, subject to availability.",
    "overview": "An established parkland course on Maryborough Hill above Douglas, Cork.",
    "address": "Maryborough Hill, Douglas, Cork, T12 AC92",
    "bookingUrl": "tel:+353214367208",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://douglasgolf.ie/visitors/green-fees/",
      "seasons": [
        {
          "dateLabel": "All year · when 18 holes are open",
          "periods": [
            {
              "label": "Monday to Thursday / Friday to Sunday",
              "windows": [],
              "yearUnstated": true,
              "weekday": 65,
              "weekend": 75
            }
          ],
          "displayPeriods": [
            {
              "label": "Monday to Thursday / Friday to Sunday",
              "weekday": 65,
              "weekend": 75
            },
            {
              "label": "Early bird · weekdays before 10:30 am",
              "weekday": 50
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  322:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Classic Course",
    "holes": 18,
    "artwork": {
      "url": "/course-art/northern-ireland-down-royal-classic-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Down Royal Park’s Classic heathland course",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Classic Course Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "white",
        "men",
        null,
        71,
        122,
        72
      ],
      [
        "yellow",
        "men",
        null,
        68.5,
        116,
        72
      ],
      [
        "red",
        "men",
        null,
        67.3,
        113,
        72
      ],
      [
        "yellow",
        "women",
        null,
        74.9,
        122,
        72
      ],
      [
        "red",
        "women",
        null,
        73.1,
        119,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole heathland",
    "visitorAccess": "Book the Classic tee sheet for 18 holes. The nine-hole Valley has a separate booking page.",
    "visitorTerms": "The club lists twilight from 4 pm. Tee times depend on daylight and the live tee sheet.",
    "overview": "An 18-hole heathland layout at Down Royal Park, with its own greens and tee sheet.",
    "address": "6 Dunygarton Road, Maze, Lisburn, BT27 5RT",
    "bookingUrl": "https://visitors.brsgolf.com/downroyal",
    "facilities": [
      "clubhouse",
      "driving_range",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.downroyalgolf.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "From 29 March · 2026 rates",
          "periods": [
            {
              "label": "Before noon · weekday and weekend",
              "windows": [
                [
                  "2026-03-29",
                  "2026-12-31"
                ]
              ],
              "weekday": 18,
              "weekend": 25
            },
            {
              "label": "Noon to 4 pm · weekday and weekend",
              "windows": [
                [
                  "2026-03-29",
                  "2026-12-31"
                ]
              ],
              "weekday": 16,
              "weekend": 18
            },
            {
              "label": "After 4 pm · twilight",
              "windows": [],
              "yearUnstated": true,
              "twilight": 12
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  323:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Valley Course",
    "holes": 9,
    "artwork": {
      "url": "/course-art/northern-ireland-down-royal-valley-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Down Royal Park’s smaller Valley course",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.downroyalgolf.com/9-hole-valley/",
    "ratingsSourceLabel": "Official course guide confirms par 33 for the nine holes.",
    "defaultTee": "white",
    "par": 33,
    "tees": [],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole heathland",
    "visitorAccess": "Select the Valley tee sheet for nine holes. The 18-hole Classic has a separate booking page.",
    "visitorTerms": "The published Valley green fee covers nine holes. Junior and parent-and-child offers are separate.",
    "overview": "A nine-hole layout of six par fours and three par threes on the same grounds as the Classic course.",
    "address": "6 Dunygarton Road, Maze, Lisburn, BT27 5RT",
    "bookingUrl": "https://visitors.brsgolf.com/downroyal9",
    "facilities": [
      "clubhouse",
      "driving_range",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.downroyalgolf.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "From 29 March · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend · 9 holes",
              "weekday": 10,
              "weekend": 10
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  100:{
    "county": "clare",
    "jurisdiction": "ireland",
    "routing": "Dromoland Castle",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-dromoland-castle-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Dromoland Castle’s estate parkland in Clare",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Dromoland Castle Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "yellow",
        "men",
        null,
        70.9,
        128,
        72
      ],
      [
        "blue",
        "men",
        null,
        74.2,
        135,
        72
      ],
      [
        "white",
        "men",
        null,
        71.9,
        130,
        72
      ],
      [
        "black",
        "men",
        null,
        68.7,
        124,
        72
      ],
      [
        "red",
        "women",
        null,
        71.8,
        124,
        72
      ],
      [
        "red",
        "men",
        null,
        66.7,
        115,
        72
      ],
      [
        "black",
        "women",
        null,
        73.8,
        128,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole estate parkland",
    "visitorAccess": "Visitors can book direct. Reserve rental clubs, buggies or a caddie in advance if needed.",
    "visitorTerms": "The visitor rate is for golfers not staying at the castle. Hotel guests have a separate tariff; it is not a Golf Ireland discount.",
    "overview": "A championship parkland course on the Dromoland Castle estate in County Clare.",
    "address": "Dromoland Castle, Newmarket-on-Fergus, Co. Clare, V95 ATD3",
    "bookingUrl": "https://www.dromoland.ie/golf/booking/",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "driving_range",
      "golf_lessons",
      "caddies"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.dromoland.ie/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to October · 2026 rates",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [
                [
                  "2026-04-01",
                  "2026-10-31"
                ]
              ],
              "weekday": 225,
              "weekend": 225
            }
          ]
        },
        {
          "dateLabel": "November to March · 2026 rates",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [
                [
                  "2026-01-01",
                  "2026-03-31"
                ],
                [
                  "2026-11-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 90,
              "weekend": 110
            }
          ]
        }
      ]
    }
  },
  321:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Cushendall",
    "holes": 9,
    "artwork": {
      "url": "/course-art/northern-ireland-cushendall-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original golf illustration looking over the glens and Red Bay at Cushendall",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "blue",
    "par": 33,
    "tees": [
      [
        "blue",
        "men",
        null,
        62.8,
        100,
        33
      ],
      [
        "green",
        "men",
        null,
        62.2,
        98,
        33
      ],
      [
        "red",
        "women",
        null,
        66.7,
        119,
        33
      ],
      [
        "green",
        "women",
        null,
        67.2,
        121,
        33
      ],
      [
        "red",
        "men",
        null,
        60.9,
        95,
        33
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole coastal parkland",
    "visitorAccess": "Use the club’s BRS tee sheet. Online rates are lower than paying at the course.",
    "visitorTerms": "The club lists separate 9-hole prices. The standard adult prices do not explicitly state the number of holes. Bank holidays use the weekend rate.",
    "overview": "A nine-hole course beside Red Bay, with the River Dall in play on much of the layout.",
    "address": "21 Shore Road, Cushendall, Co. Antrim, BT44 0NG",
    "bookingUrl": "https://visitors.brsgolf.com/cushendall",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.cushendallgolfclub.com/green-fees",
      "seasons": [
        {
          "dateLabel": "Club tariff updated June 2025",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Adult visitor · booking online",
              "weekday": 25,
              "weekend": 35
            },
            {
              "label": "Adult visitor · paying at the course",
              "weekday": 30,
              "weekend": 40
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  418:{
    "county": "tyrone",
    "jurisdiction": "northern-ireland",
    "routing": "Dungannon",
    "holes": 18,
    "artwork": {
      "url": "/course-art/northern-ireland-dungannon-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Dungannon’s wooded Tyrone parkland",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for Dungannon Golf Club.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        null,
        71.3,
        125,
        72
      ],
      [
        "white",
        "men",
        null,
        69.1,
        120,
        72
      ],
      [
        "green",
        "men",
        null,
        68.2,
        118,
        72
      ],
      [
        "green",
        "women",
        null,
        74.5,
        131,
        72
      ],
      [
        "yellow",
        "men",
        null,
        64.1,
        103,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "The club’s public tee sheet shows visitor slots. Its winter visitor fee is the same on weekdays, weekends and bank holidays.",
    "visitorTerms": "The winter tariff is in effect until further notice. The standard schedule is not active and the club has not given a return date.",
    "overview": "A Tyrone parkland course with tree-lined fairways, clubhouse dining and indoor golf.",
    "address": "34 Springfield Lane, Dungannon, Co. Tyrone, BT70 1QX",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_bookingV2.html?clubid=YF1KJ6-23193-45262",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "indoor_swing_room",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.dungannongolfclub.com/green-fees.html",
      "seasons": [
        {
          "dateLabel": "Regular tariff not currently active",
          "periods": []
        },
        {
          "dateLabel": "Winter 2026–27 · until further notice",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 25,
              "weekend": 25
            }
          ]
        }
      ]
    }
  },
  425:{
    "county": "waterford",
    "jurisdiction": "ireland",
    "routing": "Dunmore East",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-dunmore-east-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Dunmore East’s clifftop golf course in Waterford",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "blue",
    "par": 35,
    "tees": [
      [
        "blue",
        "men",
        null,
        64.8,
        104,
        35
      ],
      [
        "red",
        "women",
        null,
        66.8,
        113,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole clifftop course",
    "visitorAccess": "Visitor slots are offered daily. There are nine holes; an 18-hole round repeats the layout using alternate tees.",
    "visitorTerms": "The card shows the 2026 seasons with exact dates. The club’s PDF does not confirm the dates for winter 2026–27.",
    "overview": "A nine-hole clifftop course redesigned in 2020, with greens overlooking the Waterford coast.",
    "address": "Dunmore East, Co. Waterford, X91 FY79",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=XZ7OOD-62310-59371",
    "facilities": [
      "restaurant",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.dunmoreholiday.ie/images/Green_Fees_and_Society_Green_Fees_2026.pdf",
      "seasons": [
        {
          "dateLabel": "1 May to 30 September · 2026 rates",
          "periods": [
            {
              "label": "Weekday and weekend · two laps",
              "windows": [
                [
                  "2026-05-01",
                  "2026-09-30"
                ]
              ],
              "weekday": 32,
              "weekend": 34
            }
          ]
        },
        {
          "dateLabel": "October 2025 to April 2026 · past tariff",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend · two laps",
              "weekday": 26,
              "weekend": 28
            }
          ]
        }
      ]
    }
  },
  203:{
    county:"kerry",jurisdiction:"ireland",routing:"Dooks Golf Links",holes:18,
    artwork:{url:"/course-art/ireland-dooks-v1.webp",width:1536,height:1024,
      alt:"Illustration of Dooks Golf Links between low coastal dunes and the mountains around Dingle Bay",position:"center 43%"},
    ratingsSource:"https://dooks.com/wp-content/uploads/2026/08/DOOKS-WHS.pdf",ratingsSourceLabel:"Club WHS tee ratings and published tips and forward lengths.",
    defaultTee:"white",par:71,
    tees:[
      ["blue","men",6511,72.4,133,71],
      ["white","men",null,71.1,132,71],
      ["yellow","men",null,69.0,127,71],
      ["red","women",5359,72.4,129,72],
    ],
    access:"Restricted visitor tee times",
    visitorHeading:"Dooks Golf Links · 18-hole traditional links at Glenbeigh.",
    visitorAccess:"Members only through 31 March 2027. Published visitor windows are weekdays 10:10am–12:50pm and 2:40pm–3:50pm, Saturdays 11:10am–2:50pm and Sundays 2pm–3pm. Check weekend availability directly with the club.",
    visitorTerms:"Check in at the pro shop 30 minutes before play. Club dress rules apply.",
    overview:"Low dunes, sandy hollows and changing views across Dingle Bay shape this traditional links on the Ring of Kerry.",
    address:"Dooks Golf Links, Glenbeigh, Co Kerry, V93 XP03, Ireland",
    bookingUrl:"https://www.brsgolf.com/dooks/visitor_month.php?course_id=1",
    closures:[["2026-10-20","2027-03-31"]], // Club table overlaps 17–19 Oct; only use uncontested dates.
    facilities:["warm_up_area","putting_green","chipping_green","clubhouse","restaurant","bar","pro_shop",
      "club_hire","electric_trolley","pull_trolley_hire","buggy_hire","caddies","visitor_parking"],
    facilityNotes:{warm_up_area:"Practice nets on the route to the first tee.",restaurant:"Natterjack Bar & Restaurant; hours vary by season.",
      club_hire:"Reserve rental clubs ahead.",electric_trolley:"Pre-book through the club.",
      buggy_hire:"A limited number for medical purposes; reserve ahead. Use is subject to availability and course conditions.",
      caddies:"Single- and double-bag caddies; request in advance."},
    pubRates:{
      source:"https://dooks.com/visitors/",
      seasons:[
        {dateLabel:"April to 16 October · 2026 rates",
          coverageNote:"2027 weekday booking examples fall in the same main-season band. The 2027 weekend tariff has not been confirmed.",
          periods:[],displayPeriods:[{label:"1–19 April · weekday and weekend",weekday:200,weekend:200},{label:"20 April to 16 October · weekday and weekend",weekday:260,weekend:280}],
        },
        {dateLabel:"Members only through 31 March 2027",periods:[]},
      ],
    },
  },
  276:{
    "county": "clare",
    "jurisdiction": "ireland",
    "routing": "East Clare",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-east-clare-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of East Clare Golf Club in the parkland near Bodyke",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.eastclaregolfclub.com/overview-of-course",
    "ratingsSourceLabel": "Club course guide and 18-hole rating tables.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        72.5,
        134,
        71
      ],
      [
        "white",
        "men",
        null,
        71.3,
        133,
        71
      ],
      [
        "yellow",
        "men",
        null,
        69.4,
        126,
        71
      ],
      [
        "red",
        "women",
        null,
        71.7,
        120,
        72
      ]
    ],
    "access": "Limited Visitor Access",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Call the golf shop to book. Sunday and bank-holiday visitor play is after noon.",
    "visitorTerms": "Friday takes the weekend rate from noon. Buggy drivers must have a full driving licence.",
    "overview": "Parkland near Bodyke, with water hazards and long views from the sixth and twelfth greens.",
    "address": "Coolreagh, Bodyke, Co. Clare, V94 Y3CX",
    "bookingUrl": "tel:+35361921322",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.eastclaregolfclub.com/golf-fees-and-booking",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · 2026 rates",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 35,
              "weekend": 40
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  128:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Elmgreen",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-elmgreen-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of the leafy Elmgreen course in west Dublin",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.elmgreengolfclub.ie/course",
    "ratingsSourceLabel": "Club course guide confirms par 70.",
    "defaultTee": "white",
    "par": 70,
    "tees": [],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Use the club’s online booking widget to check available visitor tee times.",
    "visitorTerms": "The club advertises starting prices. Check the tee sheet for your exact rate. The competition fee for Golf Ireland cardholders is separate.",
    "overview": "An 18-hole parkland course with tree-lined fairways, views towards the Dublin Mountains and a separate pitch-and-putt course.",
    "address": "Castleknock, Dublin 15",
    "bookingUrl": "https://www.elmgreengolfclub.ie/book-a-tee-time",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "driving_range"
    ],
    "facilityNotes": {
      "driving_range": "The club warns that construction can affect range hours. Check ahead."
    },
    "pubRates": {
      "source": "https://www.elmgreengolfclub.ie/green-fees",
      "seasons": [
        {
          "dateLabel": "Visitor starting prices · season dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "From · weekday and weekend",
              "weekday": 30,
              "weekend": 36
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  343:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Edenmore",
    "holes": 18,
    "artwork": {
      "url": "/course-art/northern-ireland-edenmore-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Edenmore Golf Club near Magheralin",
      "position": "center 44%"
    },
    "ratingsSource": "https://edenmore.com/golf/",
    "ratingsSourceLabel": "The club golf page confirms par 71.",
    "defaultTee": "white",
    "par": 71,
    "tees": [],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Use the club’s visitor tee sheet. Buggy hire depends on course conditions, and club hire should be arranged in advance.",
    "visitorTerms": "Bank holidays use the weekend rate. Exact dates of the summer tariff are not published.",
    "overview": "An 18-hole parkland course with a clubhouse and indoor Trackman studio in Magheralin.",
    "address": "70 Drumnabreeze Road, Magheralin, Craigavon, Co. Down, BT67 0RH",
    "bookingUrl": "https://visitors.brsgolf.com/edenmore#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "indoor_swing_room",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://edenmore.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "Summer · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 50,
              "weekend": 60
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  130:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Forrest Little",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-forrest-little-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of the leafy Forrest Little Golf Club near Dublin Airport",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.forrestlittle.ie/scorecard",
    "ratingsSourceLabel": "Official club 18-hole handicap tables and tee-specific scorecards.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        71.5,
        129,
        71
      ],
      [
        "white",
        "men",
        null,
        68.2,
        123,
        71
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Book through the public visitor tee sheet. The club publishes a winter midweek rate but no winter weekend rate.",
    "visitorTerms": "The club mentions an affiliate discount for April to October but does not publish the amount or eligibility. Check with the club.",
    "overview": "Mature parkland near Dublin Airport. The course has hosted Irish Open qualifying.",
    "address": "Forrest Road, Swords, Co. Dublin, K67 K825",
    "bookingUrl": "https://visitors.brsgolf.com/forrestlittle",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.forrestlittle.ie/green_fees",
      "seasons": [
        {
          "dateLabel": "April to October",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 80,
              "weekend": 100
            }
          ]
        },
        {
          "dateLabel": "November to March",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday",
              "weekday": 40
            }
          ]
        }
      ]
    }
  },
  372:{
    "county": "derry",
    "jurisdiction": "northern-ireland",
    "routing": "Earhart",
    "holes": 18,
    "artwork": {
      "url": "/course-art/northern-ireland-foyle-earhart-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of the Earhart Course at Foyle Golf Centre, with the Donegal hills beyond",
      "position": "center 44%"
    },
    "ratingsSource": "https://discovernorthernireland.com/listing/foyle-golf-centre/74719101/",
    "ratingsSourceLabel": "Tourism Northern Ireland confirms the Earhart course is par 71.",
    "defaultTee": "white",
    "par": 71,
    "tees": [],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Request the Earhart course, not the separate nine-hole Woodlands Par 3. Bank holidays use the weekend rate.",
    "visitorTerms": "Twilight starts after 5 pm, daylight permitting. The published Ireland-resident rate is not labelled a Golf Ireland membership discount.",
    "overview": "Parkland on the edge of Derry with views toward the Donegal hills. Amelia Earhart landed near what is now the sixth green.",
    "address": "12–14 Alder Road, Derry, BT48 8DB",
    "bookingUrl": "tel:+442871352222",
    "facilities": [
      "clubhouse",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "driving_range",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.foylegolfcentre.co.uk/green-fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · 2026 rates",
          "periods": [
            {
              "label": "Weekday, weekend and twilight",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 50,
              "weekend": 70,
              "twilight": [
                20,
                25
              ]
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  180:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "East Cork",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-east-cork-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of East Cork Golf Club’s parkland near Midleton",
      "position": "center 44%"
    },
    "ratingsSource": "https://eastcorkgc.ie/course-scorecard",
    "ratingsSourceLabel": "Official club 18-hole scorecard and course ratings.",
    "defaultTee": "blue",
    "par": 69,
    "tees": [
      [
        "blue",
        "men",
        5649,
        68,
        123,
        69
      ],
      [
        "yellow",
        "men",
        5421,
        67.1,
        120,
        69
      ],
      [
        "red",
        "women",
        5079,
        70.3,
        119,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Visitors are welcome year-round. Call the pro shop for tee times or to check if the course is open.",
    "visitorTerms": "The club lists an evening rate after 6:30 pm. Check tee-time availability and daylight before booking.",
    "overview": "An Eddie Hackett parkland course bordered by two rivers, on the outskirts of Midleton.",
    "address": "Gortacrue, Midleton, Co. Cork, P25 YA66",
    "bookingUrl": "tel:+353894630060",
    "facilities": [
      "clubhouse",
      "pro_shop"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://eastcorkgc.ie/green-fee-rates",
      "seasons": [
        {
          "dateLabel": "Published visitor rates · season dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday, weekend and twilight",
              "weekday": 35,
              "weekend": 50,
              "twilight": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  211:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Glengarriff",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-glengarriff-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Glengarriff Golf Club above Bantry Bay in West Cork",
      "position": "center 44%"
    },
    "ratingsSource": "https://glengarriffgolfclub.com/wp-content/uploads/2026/08/Approved-Scorecard-March-2026-1.pdf",
    "ratingsSourceLabel": "Club scorecard confirms par 33 for nine holes.",
    "defaultTee": "white",
    "par": 33,
    "tees": [],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland",
    "visitorAccess": "Open year-round, weather permitting. Play two laps for an 18-hole round.",
    "visitorTerms": "The clubhouse only opens in high season. Reserve hire equipment ahead.",
    "overview": "A nine-hole parkland layout above Bantry Bay with wooded fairways and sea views.",
    "address": "Dromgarriff, Glengarriff, Co. Cork, P75 NV65",
    "bookingUrl": "https://visitors.brsgolf.com/glengarriffgc",
    "facilities": [
      "clubhouse",
      "bar",
      "available_buggy_hire",
      "club_hire",
      "pull_trolley_hire",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://glengarriffgolfclub.com/faq/",
      "seasons": [
        {
          "dateLabel": "Summer · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend · two laps",
              "weekday": 40,
              "weekend": 40
            }
          ]
        },
        {
          "dateLabel": "Spring and autumn · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Published 18-hole rate · two laps",
              "weekday": 30
            }
          ]
        }
      ]
    }
  },
  382:{
    "county": "louth",
    "jurisdiction": "ireland",
    "routing": "Greenore",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-greenore-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Greenore Golf Club by Carlingford Lough",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.greenoregolfclub.com/uploads/1/3/7/7/137760670/blue_tee__april_2024_.pdf",
    "ratingsSourceLabel": "Official club 18-hole Blue tee handicap table.",
    "defaultTee": "blue",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        73.4,
        132,
        71
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole coastal links and heathland",
    "visitorAccess": "Use the public visitor tee sheet. The club lists different starting prices for Golf Ireland members, non-members and international guests.",
    "visitorTerms": "The prices shown are starting rates. Check the tee sheet for your exact rate.",
    "overview": "A coastal course on the Cooley Peninsula with views of Carlingford Lough, Slieve Foy and the Mournes.",
    "address": "Shore Road, Greenore, Co. Louth, A91 RY10",
    "bookingUrl": "https://visitors.brsgolf.com/greenore",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://greenoregolfclub.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "From 1 May · starting prices",
          "periods": [],
          "displayPeriods": [
            {
              "label": "From · non-members",
              "weekday": 60,
              "weekend": 60
            },
            {
              "label": "From · international visitors",
              "weekday": 100,
              "weekend": 100
            }
          ],
          "golfIreland": {
            "rate": 50,
            "eligibility": "Golf Ireland members only, from €50."
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  355:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Greenisland",
    "holes": 9,
    "artwork": {
      "url": "/course-art/northern-ireland-greenisland-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Greenisland Golf Club overlooking Belfast Lough",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.greenislandgolfclub.co.uk/scorecard-and-local-rules",
    "ratingsSourceLabel": "Par is for the front nine; WHS ratings are for 18 holes.",
    "defaultTee": "men’s competition",
    "par": 36,
    "tees": [
      [
        "men’s competition",
        "men",
        3123,
        69.7,
        117,
        36
      ],
      [
        "green",
        "men",
        2897,
        68,
        114,
        36
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole hillside parkland",
    "visitorAccess": "Use the club’s visitor booking form. Check the course status for trolley, buggy or mat restrictions before playing.",
    "visitorTerms": "The club’s adult rate table does not specify the round length. The 18-hole scorecard is for two laps.",
    "overview": "A nine-hole course on the slopes of Knockagh Hill with views over Belfast Lough.",
    "address": "156 Upper Road, Greenisland, Carrickfergus, BT38 8RW",
    "bookingUrl": "https://greenislandgolfclub.co.uk/booking",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "available_buggy_hire"
    ],
    "facilityNotes": {
      "available_buggy_hire": "Subject to ground conditions. Check the club’s course status."
    },
    "pubRates": {
      "source": "https://greenislandgolfclub.co.uk/booking",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 30,
              "weekend": 35
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time"
  },
  302:{
    "county": "kilkenny",
    "jurisdiction": "ireland",
    "routing": "Gowran Park",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-gowran-park-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Gowran Park Golf Club by the racecourse in Kilkenny",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.gowranpark.ie/golfing/world-handicap-system/",
    "ratingsSourceLabel": "Official club 18-hole WHS ratings and scorecard lengths.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        6682,
        72.6,
        130,
        71
      ],
      [
        "white",
        "men",
        6325,
        71.1,
        127,
        71
      ],
      [
        "green",
        "men",
        5967,
        69.4,
        124,
        71
      ],
      [
        "red",
        "women",
        5333,
        70.5,
        125,
        71
      ]
    ],
    "access": "Limited Visitor Access",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Visitors can book via BRS, except on race days. Check the tee sheet before travelling.",
    "visitorTerms": "The venue’s published tariff covers the 2026 season and the preceding winter only. Book buggies ahead.",
    "overview": "An 18-hole parkland layout with five holes inside Gowran Park racecourse and views of the Blackstairs Mountains.",
    "address": "Gowran Park, Gowran, Co. Kilkenny, R95 AH5W",
    "bookingUrl": "https://visitors.brsgolf.com/gowranpark",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "pull_trolley_hire",
      "locker_rooms",
      "golf_lessons"
    ],
    "facilityNotes": {
      "locker_rooms": "Visitor showers are near the golf shop."
    },
    "pubRates": {
      "source": "https://www.gowranpark.ie/golfing/green-fees-societies/",
      "seasons": [
        {
          "dateLabel": "1 April to 30 September · 2026 rates",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [
                [
                  "2026-04-01",
                  "2026-09-30"
                ]
              ],
              "weekday": 40,
              "weekend": 50
            }
          ]
        },
        {
          "dateLabel": "October 2025 to March 2026 · past tariff",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Weekday and weekend",
              "weekday": 35,
              "weekend": 40
            }
          ]
        }
      ]
    },
    "closures": [
      [
        "2027-01-28",
        "2027-01-28"
      ],
      [
        "2027-02-20",
        "2027-02-20"
      ],
      [
        "2027-03-13",
        "2027-03-13"
      ],
      [
        "2027-04-08",
        "2027-04-08"
      ],
      [
        "2027-04-12",
        "2027-04-12"
      ],
      [
        "2027-04-21",
        "2027-04-21"
      ],
      [
        "2027-05-04",
        "2027-05-04"
      ],
      [
        "2027-05-19",
        "2027-05-19"
      ],
      [
        "2027-05-28",
        "2027-05-28"
      ],
      [
        "2027-06-07",
        "2027-06-07"
      ],
      [
        "2027-07-24",
        "2027-07-24"
      ],
      [
        "2027-08-06",
        "2027-08-06"
      ],
      [
        "2027-08-11",
        "2027-08-11"
      ],
      [
        "2027-08-31",
        "2027-08-31"
      ],
      [
        "2027-09-18",
        "2027-09-18"
      ],
      [
        "2027-10-01",
        "2027-10-01"
      ],
      [
        "2027-10-02",
        "2027-10-02"
      ],
      [
        "2027-10-18",
        "2027-10-18"
      ],
      [
        "2027-11-06",
        "2027-11-06"
      ]
    ]
  },
  225:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Hermitage",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-hermitage-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Hermitage Golf Club in the wooded Liffey valley",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.hermitagegolf.ie/course/scorecard/",
    "ratingsSourceLabel": "The club scorecard confirms the men’s 18-hole par of 71.",
    "defaultTee": "white",
    "par": 71,
    "tees": [],
    "access": "Limited Visitor Access",
    "visitorHeading": "18-hole parkland",
    "visitorAccess": "Visitors can play Mondays and Thursdays, subject to availability. Book in advance.",
    "visitorTerms": "The club does not publish separate weekend, twilight or winter rates. Ask the club about any handicap requirement when booking.",
    "overview": "A mature championship parkland course in Lucan, above the River Liffey.",
    "address": "Ballydowd, Lucan, Co. Dublin",
    "bookingUrl": "https://visitors.brsgolf.com/hermitage",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.hermitagegolf.ie/visitors/green_fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rate · season dates not stated",
          "periods": [
            {
              "label": "Weekday · Mondays and Thursdays",
              "yearUnstated": true,
              "windows": [],
              "weekday": 80
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },

  269:{
    "county": "kildare",
    "jurisdiction": "ireland",
    "routing": "Kilkea Castle",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-kilkea-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Kilkea Castle beyond a meander of the River Griese",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole course.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "blue",
        "men",
        null,
        73.0,
        130,
        70
      ],
      [
        "white",
        "men",
        null,
        71.9,
        127,
        70
      ],
      [
        "red",
        "women",
        null,
        72.8,
        129,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book an individual visitor tee time through the club’s tee sheet.",
    "overview": "The River Griese winds through a parkland course laid out around Kilkea Castle.",
    "address": "Kilkea Demesne, Castledermot, Co. Kildare, R14 XE97",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=CX4JRD-73025-41604",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "chipping_area",
      "practice_nets"
    ],
    "facilityNotes": {},
    "visitorTerms": "The estate advertises rounds from €40. That is a starting price, not a weekday, weekend or seasonal tariff. Check the exact price for your date."
  },
  285:{
    "county": "clare",
    "jurisdiction": "ireland",
    "routing": "Kilkee Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-kilkee-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Kilkee green on the Atlantic coast",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings and club scorecard distances.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "white",
        "men",
        6031,
        70.2,
        119,
        70
      ],
      [
        "yellow",
        "men",
        5624,
        68.6,
        115,
        70
      ],
      [
        "red",
        "men",
        4950,
        65.6,
        109,
        70
      ],
      [
        "red",
        "women",
        4950,
        69.8,
        115,
        71
      ],
      [
        "yellow",
        "women",
        5624,
        74.1,
        122,
        71
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole coastal course",
    "visitorAccess": "Visitors are welcome all year. Check current tee times and green fees with the club.",
    "overview": "An Atlantic-side course with sea views from the opening tees and a clifftop view of Chimney Bay.",
    "address": "East End, Kilkee, Co. Clare, V15 T634",
    "bookingUrl": "https://visitors.brsgolf.com/kilkee",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "club_hire",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {
      "club_hire": "Reserve clubs ahead.",
      "available_buggy_hire": "Reserve buggies ahead."
    },
    "visitorTerms": "The club did not publish a separate standard twilight or winter price. The 20% discount for playing with a member is separate from Golf Ireland.",
    "pubRates": {
      "source": "https://kilkeegolfclub.ie/golf/green-fees/",
      "seasons": [
        {
          "dateLabel": "July to September · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 75,
              "weekend": 75
            }
          ],
          "golfIreland": {
            "rate": [
              35,
              45
            ],
            "eligibility": "2026 rates. Current Golf Ireland card required. June and September: €35 weekdays and €45 weekends; July and August: €45."
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": [],
          "golfIreland": {
            "rate": 30,
            "eligibility": "2026 rates. Current Golf Ireland card required. The club lists €30 from October to May; reconfirm availability and rates for your date."
          }
        }
      ]
    }
  },
  376:{
    "county": "kilkenny",
    "jurisdiction": "ireland",
    "routing": "Kilkenny Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-kilkenny-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of the tree-lined Kilkenny parkland course",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings and club scorecard distances.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "white",
        "men",
        6475,
        71.9,
        127,
        71
      ],
      [
        "green",
        "men",
        6253,
        70.9,
        125,
        71
      ],
      [
        "red",
        "men",
        5587,
        67.2,
        117,
        68
      ],
      [
        "red",
        "women",
        5587,
        73.1,
        127,
        73
      ],
      [
        "green",
        "women",
        6253,
        77.2,
        136,
        76
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Visitors are welcome year-round; weekend tee times are limited.",
    "overview": "A mature parkland course just outside Kilkenny city.",
    "address": "Glendine, Kilkenny, Co. Kilkenny, R95 AH9Y",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=1EQ3KX-14363-58253",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "The listed summer tariff ended in October 2026. Ask the club for winter and 2027 prices. A Golf Ireland card is required for the Wednesday open competition; that is not a standard member green-fee discount.",
    "pubRates": {
      "source": "https://www.kilkennygolfclub.com/visitors/green-fees/",
      "seasons": [
        {
          "dateLabel": "1 April to 31 October · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 50,
              "weekend": 60
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  373:{
    "county": "derry",
    "jurisdiction": "northern-ireland",
    "routing": "Kilrea Golf Club",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-kilrea-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a tree-lined Kilrea fairway",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Club-published WHS tee ratings.",
    "defaultTee": "white",
    "par": 34,
    "tees": [
      [
        "white",
        "men",
        null,
        33.5,
        111,
        34
      ],
      [
        "yellow",
        "men",
        null,
        32.6,
        108,
        34
      ],
      [
        "red",
        "men",
        null,
        32.2,
        105,
        34
      ],
      [
        "white",
        "women",
        null,
        36.6,
        127,
        35
      ],
      [
        "red",
        "women",
        null,
        34.9,
        118,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland course",
    "visitorAccess": "Visitors must sign the visitor book, including a GolfNow reference for online bookings.",
    "overview": "A compact nine-hole parkland course with a choice of one lap or two.",
    "address": "47A Lisnagrot Road, Kilrea, Co. Derry, BT51 5SF",
    "bookingUrl": "https://www.golfnow.co.uk/tee-times/facility/17150-kilrea-golf-club/search",
    "facilities": [
      "clubhouse"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club lists higher rates for public holidays. The cheaper accompanied member-guest price is separate from Golf Ireland membership.",
    "pubRates": {
      "source": "https://kilreagolfclub.com/visitor-information",
      "seasons": [
        {
          "dateLabel": "2026 rates · same for 9 or 18 holes",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 30,
              "weekend": 35
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  227:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Leopardstown Golf Centre",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-leopardstown-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Leopardstown short-mown fairways inside the racecourse",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.leopardstowngolfcentre.com/scorecard",
    "ratingsSourceLabel": "Club course and scorecard information.",
    "defaultTee": "white",
    "par": 68,
    "tees": [],
    "access": "Limited visitor access",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Walk-ins only. Normally after 2 pm Sunday to Friday and after 3 pm Saturday. No walk-in golf on race days; call before travelling.",
    "overview": "An accessible public course inside Leopardstown Racecourse.",
    "address": "Leopardstown Racecourse, Dublin 18, D18 R8K1",
    "bookingUrl": "tel:+35312895341",
    "facilities": [
      "driving_range",
      "pro_shop",
      "restaurant",
      "golf_academy",
      "golf_lessons",
      "custom_fitting"
    ],
    "facilityNotes": {
      "restaurant": "Fitzers Café.",
      "driving_range": "Floodlit range; check separate range opening times."
    },
    "visitorTerms": "Public holidays take the weekend rate. Bring your own set of clubs and bag; the course does not provide in-house rentals for a round.",
    "pubRates": {
      "source": "https://www.leopardstowngolfcentre.com/rates",
      "seasons": [
        {
          "dateLabel": "Club-published adult rates · no separate visitor season",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 25,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Call for availability"
  },
  231:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Lisheen Springs Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-lisheen-springs-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Lisheen Springs parkland towards the Dublin foothills",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole course.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        74.5,
        136,
        72
      ],
      [
        "white",
        "men",
        null,
        72.8,
        132,
        72
      ],
      [
        "yellow",
        "men",
        null,
        71.8,
        128,
        72
      ],
      [
        "red",
        "men",
        null,
        67.4,
        119,
        72
      ],
      [
        "red",
        "women",
        null,
        72.9,
        121,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Weekday visitors can book around club events; the club normally releases weekend visitor tee times after about 1 pm.",
    "overview": "An 18-hole parkland course on the foothills outside Brittas.",
    "address": "Lisheen Road, Brittas, Dublin, D24 Y192",
    "bookingUrl": "https://lisheensprings.intelligentgolf.co.uk/visitorbooking/",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "locker_rooms",
      "driving_range",
      "chipping_area",
      "practice_bunker",
      "putting_green",
      "pro_shop",
      "golf_lessons"
    ],
    "facilityNotes": {
      "driving_range": "Indoor and outdoor bays; the range does not allow drivers."
    },
    "visitorTerms": "The main-season Friday rate is €50 and weekends are advertised from €50, so check the exact weekend price. Off-season Friday is €40. Published open competition rates are separate from regular visitor prices.",
    "pubRates": {
      "source": "https://www.lisheenspringsgolfclub.ie/green-fees",
      "seasons": [
        {
          "dateLabel": "March to October · year not stated",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 40
            }
          ]
        },
        {
          "dateLabel": "November to February · year not stated",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 35,
              "weekend": 40
            }
          ]
        }
      ]
    }
  },
  228:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Lucan Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-lucan-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of the established Lucan parkland course",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "Club-published WHS tee ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        71.9,
        127,
        71
      ],
      [
        "white",
        "men",
        null,
        70.8,
        126,
        71
      ],
      [
        "red",
        "men",
        null,
        67.9,
        115,
        71
      ],
      [
        "red",
        "women",
        null,
        73.4,
        125,
        73
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book individual visitor tee times through the club’s BRS tee sheet.",
    "overview": "An established parkland course on the western side of Dublin.",
    "address": "Celbridge Road, Cooldrinagh, Lucan, Co. Dublin, K78 YY84",
    "bookingUrl": "https://visitors.brsgolf.com/lucan#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "golf_lessons",
      "custom_fitting",
      "club_repairs"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club charges its weekend rate on Fridays. These are 2026 rates, not a confirmed 2027 tariff.",
    "pubRates": {
      "source": "https://lucangolfclub.ie/visitors/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to September · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-04-01",
                  "2026-09-30"
                ]
              ],
              "weekday": 40,
              "weekend": 50
            }
          ]
        },
        {
          "dateLabel": "January to March and October to December · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-03-31"
                ],
                [
                  "2026-10-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 40,
              "weekend": 45
            }
          ]
        }
      ]
    }
  },
  357:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Larne Golf Club",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-larne-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Larne golf on the Islandmagee peninsula",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A first-nine ratings. The second loop has different rating data.",
    "defaultTee": "grey",
    "par": 35,
    "tees": [
      [
        "grey",
        "men",
        2996,
        34.6,
        113,
        35
      ],
      [
        "burgundy",
        "men",
        2901,
        34.2,
        109,
        35
      ],
      [
        "green",
        "men",
        null,
        34.1,
        112,
        35
      ],
      [
        "burgundy",
        "women",
        null,
        36.9,
        125,
        37
      ],
      [
        "green",
        "women",
        null,
        36.8,
        125,
        37
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole course with separate tees for a second circuit",
    "visitorAccess": "Book a tee time before arrival and check the course is open before travelling.",
    "overview": "A nine-hole course with separate tees for a second circuit, on the Islandmagee peninsula.",
    "address": "54 Ferris Bay Road, Islandmagee, Co. Antrim, BT40 3RT",
    "bookingUrl": "https://visitors.brsgolf.com/larne",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club lists 18 tee positions across nine physical holes. Its winter fee table does not say whether the price covers one or two laps. Bank holidays take the weekend rate. The cheaper accompanied-guest rate is not a Golf Ireland discount.",
    "pubRates": {
      "source": "https://www.larnegolfclub.co.uk/green-fees",
      "seasons": [
        {
          "dateLabel": "No separate season published",
          "periods": []
        },
        {
          "dateLabel": "October to March · round length not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 25,
              "weekend": 30
            }
          ]
        }
      ]
    }
  },
  363:{
    "county": "armagh",
    "jurisdiction": "northern-ireland",
    "routing": "Lurgan Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-lurgan-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of the mature trees and fairways of Lurgan’s demesne",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole course.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "white",
        "men",
        null,
        70.2,
        115,
        70
      ],
      [
        "green",
        "men",
        null,
        69.1,
        113,
        70
      ],
      [
        "red",
        "men",
        null,
        66.0,
        112,
        72
      ],
      [
        "green",
        "women",
        null,
        74.8,
        131,
        70
      ],
      [
        "red",
        "women",
        null,
        71.2,
        123,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book individual visitor tee times through the club’s BRS tee sheet.",
    "overview": "An established parkland course in Lurgan’s demesne beside the town park.",
    "address": "The Demesne, Windsor Avenue, Lurgan, Co. Armagh, BT67 9BN",
    "bookingUrl": "https://visitors.brsgolf.com/lurgan",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "golf_academy"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club’s last published standing tariff ran through 31 October 2026. Individual dated tee-sheet examples are not a winter tariff. Check current prices before booking."
  },
  125:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Luttrellstown Castle Resort Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-luttrellstown-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of estate parkland and a pond at Luttrellstown",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole course.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        7347,
        76.5,
        142,
        72
      ],
      [
        "white",
        "men",
        6779,
        74.1,
        135,
        72
      ],
      [
        "green",
        "men",
        6437,
        72.1,
        130,
        72
      ],
      [
        "red",
        "men",
        5518,
        67.2,
        117,
        72
      ],
      [
        "red",
        "women",
        5518,
        73.0,
        126,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "The resort welcomes visiting golfers. Choose the 18-hole course in the club tee sheet.",
    "overview": "A championship parkland course with mature trees and water hazards on the Luttrellstown estate.",
    "address": "Castleknock, Dublin 15, D15 RH92",
    "bookingUrl": "https://visitors.brsgolf.com/luttrellstown#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "electric_trolley",
      "club_hire",
      "golf_lessons",
      "chipping_area",
      "putting_green"
    ],
    "facilityNotes": {},
    "visitorTerms": "Rates vary by tee time. The booking examples are for specific dates, not a standing tariff. The resort also has a separate three-hole short course."
  },
  182:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Mahon Golf Course",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-mahon-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Mahon green with Cork Harbour and residential shoreline beyond",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "blue",
        "men",
        5771,
        69.0,
        123,
        70
      ],
      [
        "white",
        "men",
        5531,
        67.6,
        123,
        70
      ],
      [
        "red",
        "women",
        5069,
        70.4,
        125,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Visitors can book online. Arrive 15 minutes early and check in at the Green Fees Office. Beginners and casual golfers are welcome.",
    "overview": "Cork’s municipal course is an accessible place for a round, with open fairways near the harbour.",
    "address": "Skehard Road, Blackrock, Cork, T12 DX72",
    "bookingUrl": "https://visitors.brsgolf.com/mahon",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "club_hire",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "Friday takes the weekend rate from 11:30 am. Monday to Thursday after 6 pm is €20, daylight permitting. The 2026 table shows a separate January to February rate without a stated round length. The club has also advertised a temporary €15 rate due to course conditions; confirm it before booking. Each golfer needs their own clubs; reserve rentals before arrival.",
    "pubRates": {
      "source": "https://www.mahongolfcourse.ie/visitors/rates/",
      "seasons": [
        {
          "dateLabel": "Standard · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-03-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 25,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "January to February · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 15,
              "weekend": 15
            }
          ]
        }
      ]
    }
  },
  155:{
    "county": "wicklow",
    "jurisdiction": "ireland",
    "routing": "Macreddin Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-macreddin-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a stone bridge in the wooded Macreddin Valley",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "black",
        "men",
        null,
        74.8,
        140,
        72
      ],
      [
        "white",
        "men",
        null,
        72.3,
        135,
        72
      ],
      [
        "yellow",
        "men",
        null,
        69.9,
        125,
        72
      ],
      [
        "red",
        "women",
        null,
        71.6,
        129,
        72
      ],
      [
        "yellow",
        "women",
        null,
        75.8,
        139,
        72
      ],
      [
        "red",
        "men",
        null,
        66.3,
        118,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Visitors can book through the club’s tee sheet. Reserve equipment in advance.",
    "overview": "Paul McGinley’s design winds through the wooded Macreddin Valley, with streams, stone bridges and sloping fairways.",
    "address": "Macreddin West, Macreddin Village, Co. Wicklow, Y14 HW74",
    "bookingUrl": "https://visitors.brsgolf.com/macreddin",
    "facilities": [
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "driving_range",
      "putting_green",
      "chipping_area",
      "golf_academy",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "visitorTerms": "Confirm the season and price for your tee time. The club has a coffee cart rather than a full restaurant.",
    "pubRates": {
      "source": "https://www.macreddingolfclub.com/the-course/#green-fees",
      "seasons": [
        {
          "dateLabel": "Summer · dates not published",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 55,
              "weekend": 65
            }
          ]
        },
        {
          "dateLabel": "Winter · dates not published",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 40,
              "weekend": 55
            }
          ]
        }
      ]
    }
  },
  271:{
    "county": "kildare",
    "jurisdiction": "ireland",
    "routing": "Millicent Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-millicent-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Millicent’s parkland fairway and water hazard near Clane",
      "position": "center 45%"
    },
    "ratingsSource": "https://millicentgolfclub.com/course-handicap-tables/",
    "ratingsSourceLabel": "Club-published WHS tee ratings.",
    "defaultTee": "white",
    "par": 73,
    "tees": [
      [
        "blue",
        "men",
        null,
        73.9,
        130,
        73
      ],
      [
        "white",
        "men",
        null,
        71.9,
        127,
        73
      ],
      [
        "yellow",
        "men",
        null,
        71.1,
        123,
        73
      ],
      [
        "red",
        "women",
        null,
        70.9,
        122,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book individual visitor tee times through the club’s tee sheet. Check for competition restrictions.",
    "overview": "An 18-hole championship course beside the River Liffey, with broad fairways, mature trees and water hazards.",
    "address": "Millicent Road, Clane, Co. Kildare, W91 HF54",
    "bookingUrl": "https://visitors.brsgolf.com/millicent",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_area",
      "golf_lessons",
      "custom_fitting",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "Twilight starts two hours before sunset: €30 Monday to Friday and €40 Saturday or Sunday. Accompanied guest and competition prices are separate.",
    "pubRates": {
      "source": "https://millicentgolfclub.com/rates-rentals/",
      "seasons": [
        {
          "dateLabel": "Standard · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 50,
              "weekend": 70,
              "twilight": [
                30,
                40
              ]
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  157:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Monkstown Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-monkstown-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of mature Monkstown parkland with a glimpse of Cork Harbour",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 70,
    "tees": [
      [
        "red",
        "women",
        null,
        71.9,
        130,
        73
      ],
      [
        "white",
        "men",
        null,
        69.5,
        126,
        70
      ],
      [
        "blue",
        "men",
        null,
        70.5,
        128,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Contact the club to arrange an individual visitor tee time.",
    "overview": "A mature parkland course with views over Cork Harbour. Two long closing par fours make for a demanding finish.",
    "address": "Parkgarriff, Monkstown, Co. Cork, T12 W803",
    "bookingUrl": "tel:+353214841376",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "chipping_area",
      "driving_range",
      "golf_academy",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "visitorTerms": "Check for availability when arranging your tee time. Society prices are separate; the club does not show a standard twilight rate.",
    "pubRates": {
      "source": "https://monkstowngolfclub.com/dev/green-fees/",
      "seasons": [
        {
          "dateLabel": "Standard · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 80,
              "weekend": 95
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Call to book"
  },
  433:{
    "county": "westmeath",
    "jurisdiction": "ireland",
    "routing": "Mount Temple Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-mount-temple-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Mount Temple’s open midlands parkland",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        null,
        72.4,
        129,
        73
      ],
      [
        "white",
        "men",
        null,
        72.4,
        131,
        72
      ],
      [
        "yellow",
        "men",
        null,
        68.9,
        123,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Contact the club for an individual tee time and confirm which rate applies.",
    "overview": "Rolling golf on free-draining midlands terrain outside Moate.",
    "address": "Mount Temple Village, Moate, Co. Westmeath, N37 CR67",
    "bookingUrl": "tel:+353906466154",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "driving_range",
      "putting_green",
      "golf_lessons",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "Bank holidays take the weekend rate. The club’s general golf page separately lists a €60 international rate; confirm eligibility and dates before booking.",
    "pubRates": {
      "source": "https://www.mounttemplegolfclub.com/green_fees",
      "seasons": [
        {
          "dateLabel": "Standard · exact dates not published",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 35,
              "weekend": 40
            }
          ]
        },
        {
          "dateLabel": "Winter · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 30,
              "weekend": 35
            }
          ]
        }
      ]
    },
    "bookingLabel": "Call to book"
  },
  348:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Mayobridge Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-mayobridge-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of the inland hills and fairways at Mayobridge",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 67,
    "tees": [
      [
        "blue",
        "women",
        null,
        66.4,
        120,
        67
      ],
      [
        "blue",
        "men",
        null,
        63,
        111,
        67
      ],
      [
        "red",
        "men",
        null,
        61.3,
        103,
        67
      ],
      [
        "white",
        "men",
        null,
        64.1,
        114,
        67
      ],
      [
        "red",
        "women",
        null,
        63.9,
        108,
        67
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book using the adult visitor tee sheet. Winter mats are compulsory on fairways when the club’s winter rule applies.",
    "overview": "An 18-hole inland course in the hills above Newry.",
    "address": "50 Crossan Road, Mayobridge, Newry, Co. Down, BT34 2HY",
    "bookingUrl": "https://mayobridgegolfclub.youcanbook.me/",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "club_hire",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {
      "available_buggy_hire": "Winter petrol buggies are reserved for players who need them, subject to ground conditions."
    },
    "visitorTerms": "Friday takes the weekend rate. The booking page does not specify the round length or tariff dates. Winter petrol buggies are reserved for players who need them, subject to ground conditions. The discount for guests playing with a member is separate.",
    "pubRates": {
      "source": "https://mayobridgegolfclub.youcanbook.me/",
      "seasons": [
        {
          "dateLabel": "Booking page prices · round length not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 20,
              "weekend": 25
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  349:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Ormeau Golf Club",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-ormeau-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Ormeau’s golf parkland with Belfast homes beyond the trees",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A first-nine ratings. The second loop has separate measurements.",
    "defaultTee": "white",
    "par": 34,
    "tees": [
      [
        "red",
        "women",
        null,
        35.2,
        122,
        35
      ],
      [
        "white",
        "men",
        null,
        33.3,
        117,
        34
      ],
      [
        "green",
        "men",
        null,
        32.7,
        112,
        34
      ],
      [
        "red",
        "men",
        null,
        32.6,
        111,
        34
      ],
      [
        "green",
        "women",
        null,
        35.4,
        123,
        35
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland course",
    "visitorAccess": "Visitors can book one or two circuits through the club’s booking page.",
    "overview": "A compact nine-hole parkland course close to central Belfast.",
    "address": "50 Park Road, Belfast, BT7 2FX",
    "bookingUrl": "https://visitors.brsgolf.com/ormeau",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "pull_trolley_hire",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "visitorTerms": "The main fees are for two laps. For one lap, the club lists £16 weekdays, £20 summer weekends and £19 winter weekends. Twilight is £20 from 5 pm but the club does not specify the number of holes. October and 2027 rates are not published in the 2026 table. The accompanied rate is separate.",
    "pubRates": {
      "source": "https://ormeaugolfclub.com/fees/",
      "seasons": [
        {
          "dateLabel": "April to September · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-04-01",
                  "2026-09-30"
                ]
              ],
              "weekday": 24,
              "weekend": 27
            }
          ]
        },
        {
          "dateLabel": "November to March · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-03-31"
                ],
                [
                  "2026-11-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 23,
              "weekend": 26
            }
          ]
        }
      ]
    }
  },
  144:{
    "county": "galway",
    "jurisdiction": "ireland",
    "routing": "Oughterard Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-oughterard-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Oughterard parkland at the gateway to Connemara",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        71.5,
        120,
        72
      ],
      [
        "white",
        "men",
        null,
        71.3,
        119,
        72
      ],
      [
        "yellow",
        "men",
        null,
        69.6,
        117,
        72
      ],
      [
        "red",
        "men",
        null,
        66.5,
        113,
        72
      ],
      [
        "yellow",
        "women",
        null,
        75.6,
        127,
        72
      ],
      [
        "red",
        "women",
        null,
        72.3,
        121,
        72
      ]
    ],
    "access": "Restricted visitor tee times",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "The club publishes rates for Monday to Saturday. Check its tee sheet for Sunday availability.",
    "overview": "Mature parkland near the shore of Lough Corrib at the eastern gateway to Connemara.",
    "address": "Gortreevagh, Oughterard, Co. Galway, H91 VKH3",
    "bookingUrl": "https://visitors.brsgolf.com/oughterard",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green"
    ],
    "facilityNotes": {},
    "visitorTerms": "Main-season weekend pricing is for Saturday. March and October are €65 Monday to Saturday. Twilight is €30 within three hours of sunset, bookable online. The club’s two rate pages disagree on winter Saturdays; check the tee sheet. The lower accompanied guest price is separate.",
    "pubRates": {
      "source": "https://oughterardgolfclub.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to September · year not stated",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 100,
              "weekend": 100,
              "twilight": 30
            }
          ],
          "golfIreland": {
            "rate": [
              55,
              65
            ],
            "eligibility": "Golf Ireland affiliated players: €55 Monday to Friday and €65 Saturday (April to September). March and October are €45."
          }
        },
        {
          "dateLabel": "November to February · year not stated",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 30
            }
          ],
          "golfIreland": {
            "rate": [
              30,
              35
            ],
            "eligibility": "Golf Ireland affiliated players: €30 Monday to Friday and €35 Saturday."
          }
        }
      ]
    }
  },
  379:{
    "county": "laois",
    "jurisdiction": "ireland",
    "routing": "Portlaoise Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-portlaoise-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Portlaoise parkland green beside a pond",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 69,
    "tees": [
      [
        "white",
        "men",
        null,
        67.1,
        119,
        69
      ],
      [
        "green",
        "men",
        null,
        65.7,
        117,
        69
      ],
      [
        "red",
        "men",
        null,
        64.2,
        111,
        69
      ],
      [
        "red",
        "women",
        null,
        69.9,
        117,
        70
      ],
      [
        "green",
        "women",
        null,
        72.4,
        127,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Visitors are welcome year-round. Check available tee times through the club’s booking service.",
    "overview": "An 18-hole parkland course with tree-lined fairways and water features on the edge of Portlaoise.",
    "address": "Abbeyleix Road, Meelick, Portlaoise, Co. Laois, R32 V627",
    "bookingUrl": "https://visitors.brsgolf.com/portlaoise",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "Bank holidays take the weekend rate. The Tuesday open competition has a separate entry fee. The club does not publish a separate standard twilight or off-season price.",
    "pubRates": {
      "source": "https://www.portlaoisegolfclub.com/visitors",
      "seasons": [
        {
          "dateLabel": "All year · dates not published",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 20,
              "weekend": 25
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  290:{
    "county": "donegal",
    "jurisdiction": "ireland",
    "routing": "Narin & Portnoo Links",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-narin-portnoo-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Narin and Portnoo links green in Atlantic dunes",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "gold",
    "par": 70,
    "tees": [
      [
        "silver",
        "men",
        null,
        72.9,
        120,
        70
      ],
      [
        "black",
        "men",
        null,
        71.2,
        119,
        70
      ],
      [
        "gold",
        "men",
        null,
        69.1,
        113,
        70
      ],
      [
        "blue",
        "men",
        null,
        65.4,
        108,
        70
      ],
      [
        "blue",
        "women",
        null,
        71.1,
        116,
        70
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole links course",
    "visitorAccess": "Visitors are welcome year-round. Check the current tee sheet and book caddies or equipment ahead.",
    "overview": "Atlantic links with sweeping dunes and sea views, restored by Gil Hanse.",
    "address": "Narin, Portnoo, Co. Donegal, F94 F433",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=JNXD95-34619-22153",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "caddies"
    ],
    "facilityNotes": {},
    "visitorTerms": "The published standard figures are for international visitors; summer included a golfer’s meal. The winter rate ended in March 2026. No replacement tariff was shown on the linked club page. The member-accompanied and open competition rates are separate.",
    "pubRates": {
      "source": "https://narinandportnoolinks.com/guest-rates/",
      "seasons": [
        {
          "dateLabel": "1 April to 31 October · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 300,
              "weekend": 300
            }
          ],
          "golfIreland": {
            "eligibility": "2026 rates for affiliated visitors started at €70. Bring your Golf Ireland affiliation ID and check the exact rate for your date.",
            "byEnquiry": true
          }
        },
        {
          "dateLabel": "1 November 2025 to 31 March 2026 · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 80,
              "weekend": 80
            }
          ],
          "golfIreland": {
            "eligibility": "Winter 2025–26 rates started at €60 with a Golf Ireland affiliation ID. Check the club for this winter’s rate.",
            "byEnquiry": true
          }
        }
      ]
    }
  },
  153:{
    "county": "kilkenny",
    "jurisdiction": "ireland",
    "routing": "Mount Juliet Estate",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-mount-juliet-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Mount Juliet’s walled green framed by mature parkland",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "amber",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        76.1,
        142,
        72
      ],
      [
        "black",
        "men",
        null,
        74.4,
        139,
        72
      ],
      [
        "amber",
        "men",
        null,
        72.7,
        135,
        72
      ],
      [
        "red",
        "women",
        null,
        73.4,
        129,
        73
      ],
      [
        "red",
        "men",
        null,
        67.8,
        122,
        72
      ],
      [
        "amber",
        "women",
        null,
        79.8,
        145,
        73
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "A certified club handicap is required. Bring a current Handicap Certificate to check-in. Book an individual tee time through the estate’s tee sheet.",
    "overview": "Jack Nicklaus’s championship parkland winds around lakes, with a walled green at the 16th.",
    "address": "Mount Juliet Estate, Thomastown, Co. Kilkenny",
    "bookingUrl": "https://visitors.brsgolf.com/mountjuliet",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "driving_range",
      "golf_academy",
      "golf_lessons",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "caddies"
    ],
    "facilityNotes": {},
    "visitorTerms": "Men play from the amber tees; women from the red tees. Book hired clubs, buggies or a caddie in advance."
  },
  397:{
    "county": "carlow",
    "jurisdiction": "ireland",
    "routing": "Mount Wolseley Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-mount-wolseley-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Mount Wolseley parkland and its lakes",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        null,
        73.6,
        129,
        74
      ],
      [
        "blue",
        "men",
        null,
        75.7,
        132,
        72
      ],
      [
        "white",
        "men",
        null,
        73.4,
        128,
        72
      ],
      [
        "yellow",
        "men",
        null,
        71.4,
        125,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Individual visitors can book through the resort tee sheet. Check the course’s handicap terms when booking.",
    "overview": "Christy O’Connor Jnr’s parkland design winds through mature woodland and around lakes, with the East Carlow hills in the distance.",
    "address": "Mount Wolseley Hotel, Spa & Golf Resort, Tullow, Co. Carlow, R93 C9H0",
    "bookingUrl": "https://visitors.brsgolf.com/mountwolseley#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "locker_rooms",
      "putting_green",
      "chipping_area",
      "golf_academy",
      "golf_lessons",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley"
    ],
    "facilityNotes": {},
    "visitorTerms": "The tee-sheet examples are for specific dates, not a standing tariff. Reserve hire equipment ahead."
  },
  394:{
    "county": "meath",
    "jurisdiction": "ireland",
    "routing": "Knightsbrook Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-knightsbrook-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of the championship parkland at Knightsbrook",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "yellow",
        "women",
        5971,
        74.8,
        129,
        74
      ],
      [
        "blue",
        "men",
        7212,
        75.2,
        132,
        72
      ],
      [
        "white",
        "men",
        6898,
        73.4,
        130,
        72
      ],
      [
        "green",
        "men",
        6620,
        72.2,
        128,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book individual visitor tee times through the resort’s tee sheet. Check handicap requirements before booking.",
    "overview": "Christy O’Connor Jnr’s resort course has broad fairways, mature trees and water hazards.",
    "address": "Dublin Road, Trim, Co. Meath, C15 WYF4",
    "bookingUrl": "https://visitors.brsgolf.com/knightsbrook#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "Prices vary by date and tee time. The dated tee-sheet examples are not a standing tariff."
  },
  286:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Raffeen Creek Golf Club",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-raffeen-creek-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Raffeen Creek green beside Cork Harbour",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A first-nine ratings. The second loop has separate measurements.",
    "defaultTee": "white",
    "par": 35,
    "tees": [
      [
        "white",
        "men",
        null,
        33.5,
        118,
        35
      ],
      [
        "blue",
        "men",
        null,
        34,
        122,
        35
      ],
      [
        "red",
        "women",
        null,
        34.4,
        123,
        36
      ],
      [
        "yellow",
        "men",
        null,
        32.6,
        116,
        35
      ],
      [
        "red",
        "men",
        null,
        32,
        113,
        35
      ],
      [
        "yellow",
        "women",
        null,
        35.1,
        131,
        36
      ],
      [
        "white",
        "women",
        null,
        35.6,
        137,
        36
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole coastal course",
    "visitorAccess": "Book through the club’s visitor tee sheet. Smart golf dress is required.",
    "overview": "A nine-hole course on Cork Harbour, with greens beside tidal water and views across the estuary.",
    "address": "Ringaskiddy, Co. Cork, P43 X802",
    "bookingUrl": "https://visitors.brsgolf.com/raffeencreek#/course/1",
    "facilities": [
      "clubhouse",
      "bar"
    ],
    "facilityNotes": {},
    "visitorTerms": "The tariff does not specify whether the fee covers one or two laps. Confirm when booking. The lower accompanied guest rate is not a Golf Ireland discount.",
    "pubRates": {
      "source": "https://raffeencreek.ie/green-fees",
      "seasons": [
        {
          "dateLabel": "Round length and dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 30,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  267:{
    "county": "kerry",
    "jurisdiction": "ireland",
    "routing": "Ring of Kerry Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-ring-of-kerry-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Ring of Kerry Golf Club overlooking Kenmare Bay",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 73,
    "tees": [
      [
        "red",
        "women",
        null,
        71.6,
        124,
        73
      ],
      [
        "yellow",
        "men",
        null,
        69.3,
        118,
        73
      ],
      [
        "blue",
        "men",
        null,
        73.2,
        127,
        73
      ],
      [
        "white",
        "men",
        null,
        71.2,
        124,
        73
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book a visitor tee time through the club. Reserve club hire or other equipment ahead.",
    "overview": "An elevated course overlooking Kenmare Bay, with fairways climbing and falling across the Kerry hills.",
    "address": "Greenane, Templenoe, Co. Kerry, V93 AK85",
    "bookingUrl": "https://teetimes.ringofkerrygolf.com/",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "club_hire",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "The standard figures are the club’s international visitor rates. Friday takes the weekend rate from April to October and the weekday rate in winter. Bank and public holidays count as weekends. Confirm your date with the club; the tariff does not state a year.",
    "pubRates": {
      "source": "https://ringofkerrygolf.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "1 April to 31 October",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 180,
              "weekend": 180
            }
          ],
          "golfIreland": {
            "rate": 90,
            "eligibility": "Golf Ireland rate for the main season."
          }
        },
        {
          "dateLabel": "1 November to 31 March",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 110,
              "weekend": 110
            }
          ],
          "golfIreland": {
            "rate": 50,
            "eligibility": "Golf Ireland rate for the off-season."
          }
        }
      ]
    }
  },
  301:{
    "county": "kildare",
    "jurisdiction": "ireland",
    "routing": "Royal Curragh Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-royal-curragh-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Royal Curragh green with gorse and open heathland",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "yellow",
        "men",
        null,
        70.9,
        127,
        72
      ],
      [
        "white",
        "men",
        null,
        71.7,
        128,
        72
      ],
      [
        "blue",
        "men",
        null,
        72.4,
        129,
        72
      ],
      [
        "red",
        "men",
        null,
        67.2,
        115,
        72
      ],
      [
        "red",
        "women",
        null,
        72.3,
        124,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole heathland course",
    "visitorAccess": "Book through the visitor tee sheet. Member times are not available to visitors.",
    "overview": "An inland heathland on the Curragh plains, lined with gorse and open to the wind.",
    "address": "Curragh, Co. Kildare, R56 E688",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=8TXRB4-28327-79759",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_area",
      "available_buggy_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    "facilityNotes": {},
    "visitorTerms": "The site’s last published winter tariff ended on 31 March 2026. December tee-sheet prices shown are dated examples, not standing rates. A lower accompanied-guest rate is separate."
  },
  262:{
    "county": "cavan",
    "jurisdiction": "ireland",
    "routing": "Slieve Russell Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-slieve-russell-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Slieve Russell green beside a wooded lake",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        74.6,
        134,
        72
      ],
      [
        "white",
        "men",
        null,
        72.1,
        131,
        72
      ],
      [
        "green",
        "men",
        null,
        69.9,
        127,
        72
      ],
      [
        "red",
        "women",
        null,
        72.8,
        130,
        72
      ],
      [
        "red",
        "men",
        null,
        67,
        120,
        72
      ],
      [
        "green",
        "women",
        null,
        75.7,
        136,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Visitors are welcome and the club recommends booking ahead through its tee sheet.",
    "overview": "A championship parkland laid out around lakes and mature woodland. The nine-hole par-three academy is a separate course.",
    "address": "Ballyconnell, Co. Cavan, H14 FE03",
    "bookingUrl": "https://visitors.brsgolf.com/slieverussell#/course/1",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "club_hire",
      "available_buggy_hire",
      "putting_green",
      "chipping_area"
    ],
    "facilityNotes": {},
    "visitorTerms": "The winter figures are the published Day Visitor rates: €55 Sunday to Friday and €60 on Saturday. The club does not show a separate winter non-Golf Ireland price. The 2026 summer non-Golf Ireland rate was €120 Sunday to Friday; Saturday was not listed. Check your eligibility and price before booking.",
    "pubRates": {
      "source": "https://www.slieverussell.ie/golf/greenfees-group-rates/",
      "seasons": [
        {
          "dateLabel": "1 May to 30 September · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 120
            }
          ],
          "golfIreland": {
            "eligibility": "The 2026 summer table listed a separate non-Golf Ireland rate. Confirm the current Golf Ireland rate and eligibility directly.",
            "byEnquiry": true
          }
        },
        {
          "dateLabel": "1 October 2026 to 30 April 2027",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 55,
              "weekend": [
                55,
                60
              ]
            }
          ]
        }
      ]
    }
  },
  416:{
    "county": "tipperary",
    "jurisdiction": "ireland",
    "routing": "Templemore Golf Club",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-templemore-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Templemore parkland with the Devil’s Bit hills beyond",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A first-nine ratings. The second loop has separate measurements.",
    "defaultTee": "white",
    "par": 36,
    "tees": [
      [
        "red",
        "women",
        null,
        35.5,
        133,
        36
      ],
      [
        "white",
        "men",
        null,
        35.7,
        135,
        36
      ],
      [
        "green",
        "men",
        null,
        34.9,
        132,
        36
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland course",
    "visitorAccess": "Call the club to confirm a visitor tee time. Pay the green fee at the clubhouse, not online.",
    "overview": "A nine-hole parkland course with a backdrop of the Devil’s Bit mountains.",
    "address": "Templemore, Co. Tipperary, E41 TN66",
    "bookingUrl": "tel:+35350431400",
    "facilities": [
      "clubhouse"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club lists the same price for one lap (nine holes) and two laps (18 holes).",
    "pubRates": {
      "source": "https://templemoregolfclub.ie/",
      "seasons": [
        {
          "dateLabel": "Standard · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 20,
              "weekend": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  158:{
    "county": "wicklow",
    "jurisdiction": "ireland",
    "routing": "Tulfarris Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-tulfarris-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Tulfarris golf parkland beside Blessington Lakes",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        75.2,
        138,
        72
      ],
      [
        "white",
        "men",
        null,
        73.3,
        133,
        72
      ],
      [
        "red",
        "women",
        null,
        71.5,
        125,
        72
      ],
      [
        "green",
        "men",
        null,
        71.8,
        129,
        72
      ],
      [
        "red",
        "men",
        null,
        66.7,
        115,
        72
      ],
      [
        "green",
        "women",
        null,
        77.5,
        139,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book a visitor tee time through the club’s online tee sheet. The club publishes hire rates for clubs, buggies and trolleys.",
    "overview": "An 18-hole championship course on the shore of Blessington Lakes, with water in play at several greens.",
    "address": "Blessington, Co. Wicklow, W91 EE95",
    "bookingUrl": "https://visitors.brsgolf.com/tulfarris#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "club_hire",
      "available_buggy_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "putting_green",
      "chipping_area",
      "golf_academy",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "visitorTerms": "Friday is €60 in summer; Monday to Thursday is €50. Bank and public holidays take the weekend rate. The tariff does not state a year. No standard twilight or Golf Ireland rate is shown.",
    "pubRates": {
      "source": "https://tulfarrisgolfclub.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "1 April to 31 October",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": [
                50,
                60
              ],
              "weekend": 80
            }
          ]
        },
        {
          "dateLabel": "1 November to 31 March",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 40,
              "weekend": 50
            }
          ]
        }
      ]
    }
  },
  441:{
    "county": "wexford",
    "jurisdiction": "ireland",
    "routing": "St Helen’s Bay Golf Resort",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-st-helens-bay-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of St Helen’s Bay Golf Resort overlooking the Irish Sea",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.sthelensgolfresort.com/course-rating.html",
    "ratingsSourceLabel": "Club-published WHS tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        72.8,
        129,
        72
      ],
      [
        "white",
        "men",
        null,
        71.8,
        127,
        72
      ],
      [
        "yellow",
        "men",
        null,
        69.4,
        125,
        72
      ],
      [
        "red",
        "women",
        null,
        73.1,
        129,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole coastal course",
    "visitorAccess": "Book through the club’s visitor tee sheet. Casual visitors can play without a club handicap; open competitions require a WHS handicap.",
    "overview": "A coastal course with an elevated clubhouse and closing holes overlooking St Helen’s Bay.",
    "address": "Kilrane, Rosslare Harbour, Co. Wexford, Y35 X293",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=YXG7MX-68134-54785",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "The published prices are for 18 holes. The club lists separate 9-hole prices, or 9- and 11-hole prices off-season. Check which holes are open before travelling. The lower accompanied guest price is separate.",
    "pubRates": {
      "source": "https://www.sthelensgolfresort.com/visitor-fees.html",
      "seasons": [
        {
          "dateLabel": "May to September · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 50,
              "weekend": 55
            }
          ]
        },
        {
          "dateLabel": "October to April · 2026 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-01-01",
                  "2026-04-30"
                ],
                [
                  "2026-10-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 30,
              "weekend": 35
            }
          ]
        }
      ]
    }
  },
  352:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Spa Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-spa-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Spa Golf Club’s parkland with the Mournes beyond",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        null,
        73.2,
        133,
        72
      ],
      [
        "white",
        "men",
        null,
        71.7,
        121,
        72
      ],
      [
        "yellow",
        "men",
        null,
        70.2,
        117,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Visitors can book through the club’s tee sheet. Confirm any handicap conditions before booking.",
    "overview": "Parkland in the County Down countryside, with views towards the Mourne Mountains.",
    "address": "20 Grove Road, Ballynahinch, Co. Down, BT24 8PN",
    "bookingUrl": "https://visitors.flightline.golf/11/clubbooking",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "driving_range",
      "golf_lessons",
      "club_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "The main rows show overseas visitor rates. The club lists UK/unaffiliated winter rates of £40 and £55, and summer rates of £60 and £75. Friday takes the weekend rate. Nine-hole rates and accompanied guest rates are separate. Check which visitor rate applies to you.",
    "pubRates": {
      "source": "https://www.spagolfclub.com/visitors-societies",
      "seasons": [
        {
          "dateLabel": "1 April to 30 September 2027",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2027-04-01",
                  "2027-09-30"
                ]
              ],
              "weekday": 85,
              "weekend": 105
            }
          ],
          "golfIreland": {
            "rate": [
              40,
              50
            ],
            "eligibility": "Golf Ireland: £40 Monday to Thursday, £50 Friday to Sunday."
          }
        },
        {
          "dateLabel": "1 October 2026 to 31 March 2027",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2026-10-01",
                  "2027-03-31"
                ]
              ],
              "weekday": 75,
              "weekend": 95
            }
          ],
          "golfIreland": {
            "rate": [
              30,
              40
            ],
            "eligibility": "Golf Ireland: £30 Monday to Thursday, £40 Friday to Sunday."
          }
        }
      ]
    }
  },
  241:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Stackstown Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-stackstown-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Stackstown parkland looking over suburban Dublin towards the bay",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole ratings for the Gate routing.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        null,
        73.3,
        127,
        72
      ],
      [
        "white",
        "men",
        null,
        72.3,
        129,
        72
      ],
      [
        "green",
        "men",
        null,
        71.2,
        127,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book through the pro shop. Check whether the Gate or Cottage routing is in use, and follow the club’s golf dress code.",
    "overview": "A hillside course overlooking Dublin and the bay from the foothills of the Dublin Mountains.",
    "address": "Kellystown Road, Rathfarnham, Dublin 16, D16 DP11",
    "bookingUrl": "tel:+35314941993",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "locker_rooms",
      "putting_green",
      "chipping_area",
      "driving_range",
      "golf_lessons",
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club lists the same individual price Monday to Sunday. Midweek fourball packages and open competition rates are separate. The ratings below are for the Gate routing; ask the club about the Cottage layout and current buggy availability.",
    "pubRates": {
      "source": "https://www.stackstowngolfclub.ie/green-fees-3/",
      "seasons": [
        {
          "dateLabel": "Standard · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 70,
              "weekend": 70
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  370:{
    "county": "cavan",
    "jurisdiction": "ireland",
    "routing": "Virginia Golf Club",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-virginia-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a Virginia Golf Club green on the shores of Lough Ramor",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A first-nine ratings. The second loop has separate measurements.",
    "defaultTee": "white",
    "par": 32,
    "tees": [
      [
        "white",
        "men",
        null,
        30.7,
        99,
        32
      ],
      [
        "red",
        "women",
        null,
        32.5,
        109,
        33
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "9-hole parkland course",
    "visitorAccess": "Book your tee time in advance. You don’t need an introduction from a member.",
    "overview": "Nine tree-lined holes on the shore of Lough Ramor by Virginia Park Lodge.",
    "address": "Virginia, Co. Cavan, A82 H6C3",
    "bookingUrl": "https://clubnet.golfgraffix.com/Booking/visitors/visitors_booking.html?clubid=5B7GS6-68122-53366",
    "facilities": [
      "clubhouse",
      "club_hire"
    ],
    "facilityNotes": {},
    "visitorTerms": "The club lists one published price per person but does not state whether it covers one or two laps. Confirm when booking. You can hire clubs if you reserve them in advance. The lower accompanied guest fee is separate.",
    "pubRates": {
      "source": "https://www.virginiagolfclub.ie/visitors",
      "seasons": [
        {
          "dateLabel": "Round length and dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 20,
              "weekend": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  204:{
    "county": "kerry",
    "jurisdiction": "ireland",
    "routing": "Waterville Golf Links",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-waterville-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Waterville’s dunes between the Atlantic and the Inny Estuary",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings and club scorecard distances.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        5370,
        71.5,
        125,
        73
      ],
      [
        "white",
        "men",
        6556,
        72.3,
        123,
        72
      ],
      [
        "green",
        "men",
        6252,
        70.9,
        120,
        72
      ],
      [
        "blue",
        "men",
        6851,
        73.6,
        127,
        72
      ],
      [
        "black",
        "men",
        7347,
        76.1,
        131,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole links course",
    "visitorAccess": "Request a tee time through the club. The club recommends booking caddies early, but they are not mandatory. Ask about any handicap conditions before confirming.",
    "overview": "Championship links between the Atlantic and the Inny Estuary, with deep dunes, firm turf and exposed greens.",
    "address": "Murreagh, Waterville, Co. Kerry, V23 W940",
    "bookingUrl": "https://watervillegolflinks.ie/book-a-tee-time/",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "locker_rooms",
      "putting_green",
      "chipping_area",
      "driving_range",
      "golf_lessons",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley",
      "caddies"
    ],
    "facilityNotes": {},
    "visitorTerms": "Closed 10–12 June, 4–7 August and 9–11 September 2027. On 1–2 October, tee times are only for Waterville House guests. The club also lists limited availability on 30 April, 1–2 and 7–9 May, and 4–8 July. No tariff is published for 17–18 April. Check directly with the club for buggy availability and any eligibility requirements.",
    "pubRates": {
      "source": "https://watervillegolflinks.ie/book-a-tee-time/",
      "seasons": [
        {
          "dateLabel": "5 April to 31 October 2027",
          "periods": [
            {
              "label": "5 to 16 April and 18 to 31 October",
              "windows": [
                [
                  "2027-04-05",
                  "2027-04-16"
                ],
                [
                  "2027-10-18",
                  "2027-10-31"
                ]
              ],
              "weekday": 250,
              "weekend": 250
            },
            {
              "label": "19 April to 17 October",
              "windows": [
                [
                  "2027-04-19",
                  "2027-06-09"
                ],
                [
                  "2027-06-13",
                  "2027-08-03"
                ],
                [
                  "2027-08-08",
                  "2027-09-08"
                ],
                [
                  "2027-09-12",
                  "2027-09-30"
                ],
                [
                  "2027-10-03",
                  "2027-10-17"
                ]
              ],
              "weekday": 500,
              "weekend": 500
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Request a tee time",
    "closures": [
      [
        "2027-06-10",
        "2027-06-12"
      ],
      [
        "2027-08-04",
        "2027-08-07"
      ],
      [
        "2027-09-09",
        "2027-09-11"
      ]
    ]
  },
  174:{
    "county": "clare",
    "jurisdiction": "ireland",
    "routing": "Woodstock Golf & Country Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-woodstock-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of mature woodland and a lake at Woodstock Golf Club",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "red",
        "women",
        null,
        72.9,
        129,
        73
      ],
      [
        "white",
        "men",
        null,
        71.8,
        133,
        72
      ],
      [
        "green",
        "men",
        null,
        70.3,
        133,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Call the pro shop to book an individual visitor tee time. Check any handicap conditions and the price for your visit.",
    "overview": "A parkland course outside Ennis, with water on the middle stretch of holes and mature trees lining the fairways.",
    "address": "Shanaway Road, Ennis, Co. Clare, V95 Y0RX",
    "bookingUrl": "tel:+353656829463",
    "facilities": [
      "pro_shop",
      "locker_rooms",
      "putting_green",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "bar",
      "restaurant"
    ],
    "facilityNotes": {
      "bar": "At the adjacent Hotel Woodstock.",
      "restaurant": "At the adjacent Hotel Woodstock."
    },
    "visitorTerms": "The main fees are the published overseas visitor rates. The club lists iGolf separately at €50 on weekdays or €60 at weekends. Bank holidays count as weekends. Confirm current prices; the tariff does not state a year.",
    "pubRates": {
      "source": "https://www.woodstockgolfclub.com/wgcc/Visitors.html",
      "seasons": [
        {
          "dateLabel": "Tariff dates not stated",
          "periods": [],
          "displayPeriods": [
            {
              "label": "",
              "weekday": 70,
              "weekend": 80
            }
          ],
          "golfIreland": {
            "rate": [
              45,
              55
            ],
            "eligibility": "The club lists its GUI member rate at €45 weekdays and €55 weekends. Check your Golf Ireland membership eligibility before booking."
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Call to book"
  },
  162:{
    "county": "laois",
    "jurisdiction": "ireland",
    "routing": "The Heritage · Ballesteros Championship Course",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-the-heritage-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a lakeside green and sculpted bunkers at The Heritage",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole Ballesteros course.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "white",
        "men",
        null,
        74.2,
        131,
        72
      ],
      [
        "red",
        "women",
        null,
        73.5,
        128,
        74
      ],
      [
        "blue",
        "men",
        null,
        76.3,
        137,
        72
      ],
      [
        "green",
        "men",
        null,
        72.6,
        127,
        72
      ],
      [
        "red",
        "men",
        null,
        67.4,
        117,
        72
      ],
      [
        "green",
        "women",
        null,
        79,
        144,
        74
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole championship parkland course",
    "visitorAccess": "Book individual visitor tee times through the club’s tee sheet. Ask the club about any handicap requirement.",
    "overview": "Seve Ballesteros and Jeff Howes designed this Laois parkland course with five lakes and deep, sculpted bunkers.",
    "address": "Killenard, Co. Laois, R32 DA50",
    "bookingUrl": "https://visitors.brsgolf.com/heritage",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "restaurant",
      "driving_range",
      "golf_academy",
      "golf_lessons",
      "club_repairs",
      "putting_green",
      "chipping_area",
      "practice_bunker"
    ],
    "facilityNotes": {
      "restaurant": "Lakeview Café.",
      "driving_range": "Ten floodlit bays at the golf academy."
    },
    "visitorTerms": "Friday takes the weekend rate from April to October only. The club does not publish a separate twilight tariff. The academy’s par-3 course is separate.",
    "pubRates": {
      "source": "https://www.heritageresort.ie/greenfees-2019",
      "seasons": [
        {
          "dateLabel": "1 April to 31 October 2027",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2027-04-01",
                  "2027-10-31"
                ]
              ],
              "weekday": 120,
              "weekend": 140
            }
          ],
          "golfIreland": {
            "rate": [
              75,
              90
            ],
            "eligibility": "€75 Monday to Thursday, €80 Friday and €90 Saturday or Sunday. Online only at off-peak times. Each golfer must show a valid Golf Ireland card and a current Irish or Northern Irish driving licence at check-in."
          }
        },
        {
          "dateLabel": "November to March · 2027 rates",
          "periods": [
            {
              "label": "",
              "windows": [
                [
                  "2027-01-01",
                  "2027-03-31"
                ],
                [
                  "2027-11-01",
                  "2027-12-31"
                ]
              ],
              "weekday": 90,
              "weekend": 120
            }
          ],
          "golfIreland": {
            "rate": [
              55,
              60
            ],
            "eligibility": "€55 weekdays and €60 Saturday or Sunday. Online only at off-peak times. Each golfer must show a valid Golf Ireland card and a current Irish or Northern Irish driving licence at check-in."
          }
        }
      ]
    }
  },
  150:{
    "county": "wicklow",
    "jurisdiction": "ireland",
    "routing": "Powerscourt Golf Club · East Course",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-powerscourt-east-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a wooded Powerscourt East fairway with the Great Sugar Loaf on the horizon",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole ratings for Powerscourt East.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        74.3,
        134,
        72
      ],
      [
        "green",
        "men",
        null,
        70.7,
        127,
        72
      ],
      [
        "white",
        "men",
        null,
        72.1,
        130,
        72
      ],
      [
        "red",
        "women",
        null,
        73.9,
        128,
        74
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole championship parkland course",
    "visitorAccess": "Visitors are welcome every day, subject to tee-time availability. Select the East Course in the tee sheet and check handicap conditions before booking.",
    "overview": "Peter McEvoy’s wooded estate course follows the natural contours of Powerscourt beneath the Great Sugar Loaf.",
    "address": "Powerscourt Estate, Enniskerry, Co. Wicklow, A98 K376",
    "bookingUrl": "https://visitors.brsgolf.com/powerscourt",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "locker_rooms",
      "driving_range",
      "golf_lessons",
      "short_game_area",
      "practice_bunker",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "caddies"
    ],
    "facilityNotes": {
      "driving_range": "Shared 12-bay practice range beside the East first tee.",
      "caddies": "Advance request only.",
      "short_game_area": "Shared chipping, pitching and short par-3 practice area."
    },
    "visitorTerms": "The prices shown in the booking examples are for specific dates, not a standing tariff. Check the tee sheet for your date."
  },
  152:{
    "county": "wicklow",
    "jurisdiction": "ireland",
    "routing": "Powerscourt Golf Club · West Course",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-powerscourt-west-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a rolling fairway and sculpted greenside bunkers at Powerscourt West",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A 18-hole ratings for Powerscourt West.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "green",
        "men",
        null,
        69.7,
        125,
        72
      ],
      [
        "blue",
        "men",
        null,
        74.2,
        134,
        72
      ],
      [
        "white",
        "men",
        null,
        72.1,
        129,
        72
      ],
      [
        "red",
        "women",
        null,
        72.5,
        129,
        72
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole championship parkland course",
    "visitorAccess": "Visitors are welcome every day, subject to tee-time availability. Select the West Course in the tee sheet and check handicap conditions before booking.",
    "overview": "David McLay Kidd’s parkland course climbs and drops through the Wicklow foothills, with large contoured greens and bold bunkering.",
    "address": "Powerscourt Estate, Enniskerry, Co. Wicklow, A98 K376",
    "bookingUrl": "https://visitors.brsgolf.com/powerscourt",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "locker_rooms",
      "driving_range",
      "golf_lessons",
      "short_game_area",
      "practice_bunker",
      "club_hire",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "caddies"
    ],
    "facilityNotes": {
      "driving_range": "Shared 12-bay practice range beside the East first tee.",
      "caddies": "Advance request only.",
      "short_game_area": "Shared chipping, pitching and short par-3 practice area."
    },
    "visitorTerms": "The prices shown in the booking examples are for specific dates, not a standing tariff. Check the tee sheet for your date."
  },
  434:{
    "county": "westmeath",
    "jurisdiction": "ireland",
    "routing": "Mullingar Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-mullingar-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of a raised green in mature woodland at Mullingar Golf Club",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole course.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "white",
        "men",
        null,
        71.9,
        126,
        72
      ],
      [
        "yellow",
        "men",
        null,
        70.3,
        118,
        72
      ],
      [
        "red",
        "women",
        null,
        73.3,
        124,
        74
      ],
      [
        "blue",
        "men",
        null,
        73,
        129,
        72
      ],
      [
        "red",
        "men",
        null,
        67.9,
        113,
        72
      ],
      [
        "yellow",
        "women",
        null,
        75.1,
        129,
        74
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole parkland course",
    "visitorAccess": "Book individual visitor tee times through the club’s BRS tee sheet. Ask the pro shop to confirm current handicap limits before booking.",
    "overview": "A James Braid parkland course through the woods of the former Belvedere Estate. The elevated par-3 second is its signature hole.",
    "address": "Belvedere, Mullingar, Co. Westmeath, N91 PY5N",
    "bookingUrl": "https://visitors.brsgolf.com/mullingar",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "driving_range",
      "chipping_area",
      "golf_lessons"
    ],
    "facilityNotes": {
      "driving_range": "Mini driving range by the course entrance."
    },
    "visitorTerms": "The club’s older booking conditions list handicap limits of 28 for men and 36 for women. The prices shown in the booking examples are for specific dates, not a standing tariff. Soft spikes only."
  },
  140:{
    "county": "clare",
    "jurisdiction": "ireland",
    "routing": "Shannon Golf Club",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-shannon-v1.webp",
      "width": 768,
      "height": 512,
      "alt": "Original illustration of Shannon Golf Club’s estuary-side seventeenth",
      "position": "center 45%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A ratings for the 18-hole course.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "white",
        "men",
        null,
        71.2,
        127,
        72
      ],
      [
        "blue",
        "men",
        null,
        72.6,
        128,
        72
      ],
      [
        "green",
        "men",
        null,
        70.2,
        126,
        72
      ],
      [
        "red",
        "women",
        null,
        73.1,
        126,
        74
      ]
    ],
    "access": "Visitors Everyday",
    "visitorHeading": "18-hole estuary-side parkland course",
    "visitorAccess": "Book individual visitor tee times through the club’s BRS tee sheet or pro shop. Check any handicap conditions before confirming.",
    "overview": "John D. Harris designed this parkland course beside the Shannon Estuary. The par-3 17th plays across water.",
    "address": "Shannon Airport, Shannon, Co. Clare, V14 N998",
    "bookingUrl": "https://visitors.brsgolf.com/shannon",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "locker_rooms",
      "driving_range",
      "practice_nets",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "available_buggy_hire",
      "club_hire",
      "electric_trolley",
      "pull_trolley_hire",
      "golf_lessons",
      "custom_fitting"
    ],
    "facilityNotes": {
      "driving_range": "Indoor and outdoor bays.",
      "available_buggy_hire": "Reserve through the pro shop."
    },
    "visitorTerms": "Bank holidays take the weekend rate. The Wednesday open competition is separate. The club does not show a year or separate twilight tariff on its main visitor page. Check the price for your tee time.",
    "pubRates": {
      "source": "https://www.shannongolfclub.ie/visitors/",
      "seasons": [
        {
          "dateLabel": "Club-published rates · dates not stated",
          "periods": [
            {
              "label": "",
              "windows": [],
              "yearUnstated": true,
              "weekday": 100,
              "weekend": 120
            }
          ],
          "golfIreland": {
            "rate": [
              50,
              60
            ],
            "eligibility": "The club also accepts iGolf. Present your current Golf Ireland or iGolf card at the pro shop. €50 Monday to Friday, €60 at weekends and on bank holidays."
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  159:{
    "county": "dublin",
    "jurisdiction": "ireland",
    "routing": "Howth",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-howth-v1.webp",
      "width": 1536,
      "height": 1024,
      "alt": "Original illustration of Howth Golf Club’s coastal heathland above Dublin Bay",
      "position": "center 44%"
    },
    "ratingsSource": "https://www.howthgolfclub.ie/the-course/course-map/",
    "ratingsSourceLabel": "Official club WHS conversion tables and metre scorecard; distances converted to yards.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "white",
        "men",
        6234,
        71.6,
        130,
        71
      ],
      [
        "yellow",
        "men",
        5946,
        70.4,
        127,
        71
      ],
      [
        "red",
        "men",
        5406,
        67.0,
        114,
        71
      ],
      [
        "yellow",
        "women",
        5946,
        75.9,
        137,
        72
      ],
      [
        "red",
        "women",
        5406,
        72.5,
        126,
        72
      ]
    ],
    "access": "Limited Visitor Access",
    "visitorHeading": "18-hole coastal heathland",
    "visitorAccess": "The club welcomes visitors from March to October. Book on the visitor tee sheet.",
    "visitorTerms": "Prebook club hire and buggies. No separate twilight rate is published.",
    "overview": "James Braid’s heathland course on Howth Head has views across Dublin Bay.",
    "address": "Howth Golf Club, Howth, Dublin",
    "bookingUrl": "https://visitors.brsgolf.com/howth",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "pro_shop",
      "available_buggy_hire",
      "club_hire",
      "driving_range",
      "putting_green",
      "chipping_area",
      "practice_bunker",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.howthgolfclub.ie/visitors-guide/green-fees/",
      "seasons": [
        {
          "dateLabel": "March to October · 2027 visitor season",
          "periods": [
            {
              "label": "Weekday and weekend",
              "windows": [
                [
                  "2027-03-01",
                  "2027-10-31"
                ]
              ],
              "weekday": 130,
              "weekend": 145
            }
          ]
        },
        {
          "dateLabel": "No off-season visitor rate published",
          "periods": []
        }
      ]
    }
  },
  297:{
    "county": "kildare",
    "jurisdiction": "ireland",
    "routing": "Cill Dara",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-cilldara-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Cill Dara",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "yellow",
    "par": 35,
    "tees": [
      [
        "black",
        "men",
        null,
        35.5,
        124,
        35
      ],
      [
        "yellow",
        "men",
        null,
        34.9,
        122,
        35
      ],
      [
        "red",
        "men",
        null,
        33,
        109,
        35
      ],
      [
        "red",
        "women",
        null,
        35.8,
        122,
        36
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Cill Dara · 9 holes",
    "visitorAccess": "Advance booking is required.",
    "visitorTerms": "The 2026 adult visitor fee is €35 for 18 holes or €20 for nine. Different rates apply when playing with a member. Visitors under 18 must be accompanied by a member or a green-fee-paying adult.",
    "overview": "A nine-hole course on the open, rolling Little Curragh. An 18-hole booking is two loops. The ratings shown are for one nine-hole loop.",
    "address": "Cill Dara Golf Club, Little Curragh, Kildare, Co. Kildare",
    "bookingUrl": "https://visitors.brsgolf.com/cilldara",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {
      "available_buggy_hire": "Petrol and electric buggies are listed for hire.",
      "pull_trolley_hire": "Push trolleys available."
    },
    "pubRates": {
      "source": "https://www.cilldaragolfclub.com/green-fees-2026/",
      "standard": {
        "year": 2026,
        "weekday": 35,
        "weekend": 35
      }
    }
  },
  319:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Cliftonville",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-cliftonville-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Cliftonville",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 35,
    "tees": [
      [
        "white",
        "men",
        null,
        35.0,
        124,
        35
      ],
      [
        "blue",
        "men",
        null,
        33.8,
        118,
        35
      ],
      [
        "white",
        "women",
        null,
        38.3,
        128,
        37
      ],
      [
        "blue",
        "women",
        null,
        36.9,
        123,
        37
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Cliftonville · 9 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet.",
    "visitorTerms": "The published adult rate is £30 for 18 holes or £16 for nine. Different prices apply when playing with a member. Check buggy availability before arrival.",
    "overview": "Established Belfast parkland with a long opening par three. An 18-hole booking plays the same nine twice; the ratings shown are for the nine-hole layout.",
    "address": "44 Westland Road, Belfast, Co. Antrim, BT14 6NH",
    "bookingUrl": "https://visitors.brsgolf.com/cliftonville#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "available_buggy_hire",
      "pull_trolley_hire"
    ],
    "facilityNotes": {
      "available_buggy_hire": "The club lists separate nine- and 18-hole buggy rates."
    },
    "pubRates": {
      "source": "https://www.cliftonvillegolfclub.com/visitors/green-fees/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rates",
          "periods": [
            {
              "label": "18 holes · two laps",
              "windows": [],
              "weekday": 30,
              "weekend": 30,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  386:{
    "county": "mayo",
    "jurisdiction": "ireland",
    "routing": "Claremorris",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-claremore-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Claremorris",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 73,
    "tees": [
      [
        "blue",
        "men",
        null,
        73.1,
        137,
        73
      ],
      [
        "white",
        "men",
        null,
        71.7,
        131,
        73
      ],
      [
        "yellow",
        "men",
        null,
        70.6,
        130,
        72
      ],
      [
        "yellow",
        "women",
        null,
        77.0,
        138,
        74
      ],
      [
        "red",
        "men",
        null,
        66.4,
        114,
        73
      ],
      [
        "red",
        "women",
        null,
        72.0,
        129,
        74
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Claremorris · 18 holes",
    "visitorAccess": "Book through the club’s visitor tee sheet. Check individual time and price before booking.",
    "visitorTerms": "Published club society or open-competition rates do not set the price of an ordinary visitor round. The booking examples are for the listed dates only.",
    "overview": "Traditional parkland in central Mayo at Castlemacgarrett. The long Blue tee set and changes in slope give the course a different character from each set of tees.",
    "address": "Claremorris Golf Club, Castlemacgarrett, Claremorris, Co. Mayo, F12 RR98",
    "bookingUrl": "https://visitors.brsgolf.com/claremorris#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop"
    ],
    "facilityNotes": {}
  },
  256:{
    "county": "kerry",
    "jurisdiction": "ireland",
    "routing": "Beaufort",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-beaufort-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Beaufort",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        6950,
        74.0,
        133,
        71
      ],
      [
        "white",
        "men",
        6506,
        71.7,
        133,
        71
      ],
      [
        "yellow",
        "men",
        6091,
        69.7,
        128,
        71
      ],
      [
        "red",
        "women",
        5373,
        72.4,
        132,
        71
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Beaufort · 18 holes",
    "visitorAccess": "Book through the club’s visitor tee sheet and check in at reception.",
    "visitorTerms": "Friday and bank holidays followed the weekend rate. An earlier winter tariff ended in March 2026. December 2026 and April 2027 tee-sheet examples are date-specific, not updated seasonal prices. Check current prices before booking.",
    "overview": "A parkland course spread across the Churchtown Estate, with views of the MacGillycuddy’s Reeks and the ruins of Castle Corr.",
    "address": "Churchtown, Beaufort, Killarney, Co. Kerry, V93 E8HW",
    "bookingUrl": "https://visitors.brsgolf.com/beaufort#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "bar",
      "available_buggy_hire"
    ],
    "facilityNotes": {
      "restaurant": "Castle Corr clubhouse dining.",
      "available_buggy_hire": "Check availability and club buggy rules when booking."
    },
    "pubRates": {
      "source": "https://www.beaufortgc.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to September · 2026 rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "2026 published tariff",
              "weekday": 100,
              "weekend": 100
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  335:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Blackwood Temple",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-blackwoodtemple-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Blackwood Temple",
      "position": "center 52%"
    },
    "ratingsSource": "https://blackwoodmaheegolfclub.co.uk/wp-content/uploads/2026/07/Temple_Scorecard.jpg",
    "ratingsSourceLabel": "Club scorecard.",
    "defaultTee": "",
    "par": 54,
    "tees": [],
    "access": "Visitor tee times",
    "visitorHeading": "Blackwood Temple · 18 holes",
    "visitorAccess": "Choose the Temple Course on the club’s visitor booking system.",
    "visitorTerms": "The two booking examples are for the named dates only. The club scorecard shows 2,492 yards from the blue tees and 2,070 from the green; it does not publish WHS ratings for those tees.",
    "overview": "The compact Temple par-three routing has its own tee sheet and scorecard, separate from the full-length Hamilton course.",
    "address": "Blackwood Golf Centre, 150 Crawfordsburn Road, Bangor, Co. Down, BT19 1GB",
    "bookingUrl": "https://visitors.brsgolf.com/blackwood#/course/3",
    "facilities": [
      "driving_range",
      "putting_green",
      "chipping_green"
    ],
    "facilityNotes": {}
  },
  320:{
    "county": "antrim",
    "jurisdiction": "northern-ireland",
    "routing": "Colin Valley",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-colinvalley-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Colin Valley",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "yellow",
    "par": 34,
    "tees": [
      [
        "white",
        "men",
        null,
        32.4,
        110,
        34
      ],
      [
        "yellow",
        "men",
        null,
        31.2,
        104,
        34
      ],
      [
        "yellow",
        "women",
        null,
        33.3,
        105,
        34
      ],
      [
        "red",
        "men",
        null,
        30.9,
        96,
        34
      ],
      [
        "red",
        "women",
        null,
        32.4,
        102,
        34
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Colin Valley · 9 holes",
    "visitorAccess": "Check current booking arrangements with Colin Glen. The operator’s product page currently directs golfers to phone or walk in while its booking site is updated.",
    "visitorTerms": "The operator advertises a starting price, not a fixed fee. An optional second nine depends on availability; booked golfers get priority.",
    "overview": "An approachable nine-hole Belfast parkland course with a separate driving range and indoor practice facilities at Colin Glen.",
    "address": "Colin Glen Leisure, 115 Blacks Road, Belfast, Co. Antrim, BT10 0NF",
    "bookingUrl": "https://www.colinglen.org/product/round-of-golf-visitors/",
    "facilities": [
      "driving_range",
      "indoor_swing_room",
      "golf_lessons"
    ],
    "facilityNotes": {
      "driving_range": "TrackMan driving range.",
      "golf_lessons": "PGA coaching is offered."
    }
  },
  187:{
    "county": "cork",
    "jurisdiction": "ireland",
    "routing": "Skibbereen & West Carbery",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-skibbereen-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Skibbereen & West Carbery",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "yellow",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        70.4,
        133,
        71
      ],
      [
        "yellow",
        "men",
        null,
        69.4,
        129,
        71
      ],
      [
        "red",
        "men",
        null,
        67.2,
        123,
        71
      ],
      [
        "yellow",
        "women",
        null,
        74.9,
        135,
        72
      ],
      [
        "red",
        "women",
        null,
        72.6,
        127,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Skibbereen & West Carbery · 18 holes",
    "visitorAccess": "Book via the club’s visitor tee-sheet page. Ordinary weekday and weekend prices are the same in each published season.",
    "visitorTerms": "The club also lists separate visitor nine-hole, student, hotel guest and member-accompanied rates. These are not Golf Ireland membership discounts.",
    "overview": "A rolling West Cork parkland round at Licknavar, with mature trees lining the fairways and long views over the surrounding hills.",
    "address": "Skibbereen & West Carbery Golf Club, Licknavar, Skibbereen, Co. Cork, P81 Y049",
    "bookingUrl": "https://www.skibbgolf.com/teetimes/",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "available_buggy_hire",
      "electric_trolley",
      "club_hire",
      "golf_lessons"
    ],
    "facilityNotes": {
      "pro_shop": "Club professional Kieren Lynch."
    },
    "pubRates": {
      "source": "https://www.skibbgolf.com/green-fees/",
      "seasons": [
        {
          "dateLabel": "April to October",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 45,
              "weekend": 45,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "November to March",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 25,
              "weekend": 25,
              "yearUnstated": true
            }
          ]
        }
      ]
    }
  },
  265:{
    "county": "donegal",
    "jurisdiction": "ireland",
    "routing": "Cruit Island",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-cruit-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Cruit Island",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 34,
    "tees": [
      [
        "white",
        "men",
        null,
        33.5,
        105,
        34
      ],
      [
        "red",
        "women",
        null,
        33.3,
        113,
        34
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Cruit Island · 9 holes",
    "visitorAccess": "Book the correct round length via the club’s visitor tee sheet.",
    "visitorTerms": "The club’s 2026 ordinary visitor nine-hole price is €50. A lower nine-hole Golf Ireland rate and a separate Donegal-club rate require membership. Buggy hire is restricted to adults.",
    "overview": "Natural nine-hole links on a rocky Donegal island, where sea views and Atlantic winds shape the round. The 18-hole price plays two loops; tee ratings are for one loop.",
    "address": "Cruit Island Golf Club, Cruit Island Lower, Kincasslagh, Co. Donegal, F94 NX78",
    "bookingUrl": "https://visitors.brsgolf.com/cruitisland#/course/1",
    "facilities": [
      "available_buggy_hire"
    ],
    "facilityNotes": {
      "available_buggy_hire": "Separate nine- and 18-hole hire prices for adults."
    },
    "pubRates": {
      "source": "https://www.cruitislandgolfclub.com/aboutus/rates/",
      "seasons": [
        {
          "dateLabel": "2026 visitor rates",
          "periods": [
            {
              "label": "18 holes · two laps",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 80,
              "weekend": 80
            }
          ],
          "golfIreland": {
            "eligibility": "Current Golf Ireland membership. Separate lower rate for a Golf Ireland club in Donegal. 2026 rates.",
            "rate": 50
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  344:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "Helen’s Bay",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-helensbay-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Helen’s Bay",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 34,
    "tees": [
      [
        "white",
        "men",
        2790,
        33.7,
        111,
        34
      ],
      [
        "green",
        "men",
        2671,
        33.2,
        109,
        34
      ],
      [
        "green",
        "women",
        2671,
        35.8,
        119,
        35
      ],
      [
        "red",
        "men",
        2662,
        33.0,
        110,
        34
      ],
      [
        "red",
        "women",
        2662,
        35.7,
        118,
        35
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Helen’s Bay · 9 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet. Confirm the price and round length on your chosen time.",
    "visitorTerms": "A previous tee-sheet price was date-specific. The club has not published an ordinary season tariff on the pages checked.",
    "overview": "Nine holes of coastal parkland near Belfast Lough, on a separate course from St Helen’s Bay in Wexford. Tee ratings shown are for one loop.",
    "address": "Helen’s Bay Golf Club, Golf Road, Helen’s Bay, Bangor, Co. Down, BT19 1TL",
    "bookingUrl": "https://visitors.brsgolf.com/helensbay#/course/1",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant"
    ],
    "facilityNotes": {}
  },
  381:{
    "county": "laois",
    "jurisdiction": "ireland",
    "routing": "The Heath",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-theheath-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: The Heath",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.theheathgc.ie/course-details",
    "ratingsSourceLabel": "Club scorecard and WHS ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        6658,
        71.7,
        120,
        71
      ],
      [
        "white",
        "men",
        6413,
        70.6,
        118,
        71
      ],
      [
        "yellow",
        "men",
        6149,
        69.6,
        116,
        71
      ],
      [
        "red",
        "women",
        5591,
        72.0,
        117,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "The Heath · 18 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet.",
    "visitorTerms": "The club lists separate discounted prices for members of Laois golf clubs and guests accompanied by a Heath member. Neither is a general Golf Ireland discount.",
    "overview": "Open inland golf on The Heath at Portlaoise, with a large TrackMan practice range and dedicated short-game facilities.",
    "address": "The Heath Golf Club, The Heath, Portlaoise, Co. Laois",
    "bookingUrl": "https://visitors.brsgolf.com/theheath",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "driving_range",
      "putting_green",
      "chipping_green"
    ],
    "facilityNotes": {
      "driving_range": "Ten-bay driving range with TrackMan."
    },
    "pubRates": {
      "source": "https://www.theheathgc.ie/visitors---societies",
      "seasons": [
        {
          "dateLabel": "2026 visitor rates",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 25,
              "weekend": 30
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  442:{
    "county": "wexford",
    "jurisdiction": "ireland",
    "routing": "Wexford",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-wexford-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Wexford",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        6554,
        72.1,
        129,
        71
      ],
      [
        "white",
        "men",
        6200,
        70.4,
        126,
        71
      ],
      [
        "green",
        "men",
        5845,
        68.8,
        122,
        71
      ],
      [
        "red",
        "men",
        5319,
        66.6,
        117,
        71
      ],
      [
        "green",
        "women",
        5845,
        74.1,
        130,
        73
      ],
      [
        "red",
        "women",
        5319,
        71.2,
        124,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Wexford · 18 holes",
    "visitorAccess": "Book through the club’s visitor tee sheet.",
    "visitorTerms": "Friday and bank holidays follow the weekend rate. The club lists a separate online Monday offer of €25 April to September and €20 October to March. An accompanied-guest rate is not a Golf Ireland discount.",
    "overview": "An elevated parkland course on Mulgannon Hill, above Wexford town.",
    "address": "Wexford Golf Club, Mulgannon Hill, Wexford, Y35 YF74",
    "bookingUrl": "https://visitors.brsgolf.com/wexford#/course/1",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "locker_rooms",
      "putting_green",
      "chipping_green"
    ],
    "facilityNotes": {
      "restaurant": "Slice restaurant.",
      "locker_rooms": "Changing rooms and secure lockers; towels can be hired."
    },
    "pubRates": {
      "source": "https://wexfordgolfclub.ie/visitors/",
      "seasons": [
        {
          "dateLabel": "April to September",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 55,
              "weekend": 60,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "October to March",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 35,
              "weekend": 40,
              "yearUnstated": true
            }
          ]
        }
      ]
    }
  },
  400:{
    "county": "meath",
    "jurisdiction": "ireland",
    "routing": "South Meath",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-southmeath-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: South Meath",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.southmeathgolf.com/smgc/images/scorecard-new.jpg",
    "ratingsSourceLabel": "Current club scorecard.",
    "defaultTee": "",
    "par": 69,
    "tees": [],
    "access": "Visitor tee times",
    "visitorHeading": "South Meath · 18 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet.",
    "visitorTerms": "Bank holidays follow the weekend price. The club has a separate buggy hire fee. Current-course WHS ratings after the March 2026 routing change were not verified.",
    "overview": "An 18-hole parkland course near Trim. The club’s revised scorecard gives par 69 from both the 5,532-yard White tees and the 4,755-yard Red tees.",
    "address": "South Meath Golf Club, Trim, Co. Meath",
    "bookingUrl": "https://www.masterscoreboard.co.uk/bookgen/ClubBookings.php?MSBid=096c466fa65ee0c544e540e4bd97f6b6&CWID=4347",
    "facilities": [
      "available_buggy_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.southmeathgolf.com/smgc/fees.html",
      "seasons": [
        {
          "dateLabel": "Standard visitor rates",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 20,
              "weekend": 25,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  374:{
    "county": "derry",
    "jurisdiction": "northern-ireland",
    "routing": "Moyola Park",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-moyola-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Moyola Park",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "white",
        "men",
        null,
        72.4,
        129,
        71
      ],
      [
        "yellow",
        "men",
        null,
        69.7,
        118,
        71
      ],
      [
        "red",
        "men",
        null,
        68.2,
        120,
        71
      ],
      [
        "green",
        "women",
        null,
        76.6,
        133,
        72
      ],
      [
        "red",
        "women",
        null,
        73.7,
        130,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Moyola Park · 18 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet.",
    "visitorTerms": "The published adult twilight rate starts at 5 pm. Buggies are not available November to March and may be restricted at other times. Members’ guests pay a separate rate, not a Golf Ireland discount.",
    "overview": "A mature 18-hole parkland course at Castledawson with a clubhouse overlooking the grounds.",
    "address": "15 Curran Road, Castledawson, Co. Derry, BT45 8DG",
    "bookingUrl": "https://visitors.brsgolf.com/moyola",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "available_buggy_hire",
      "electric_trolley",
      "pull_trolley_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.moyolaparkgolfclub.co.uk/wp-content/uploads/sites/7280/2026/04/green-fees-26.png",
      "seasons": [
        {
          "dateLabel": "2026 visitor rates",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [
                [
                  "2026-01-01",
                  "2026-12-31"
                ]
              ],
              "weekday": 50,
              "weekend": 75,
              "twilight": 20
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  272:{
    "county": "kildare",
    "jurisdiction": "ireland",
    "routing": "Naas",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-naas-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Naas",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        71,
        124,
        71
      ],
      [
        "white",
        "men",
        null,
        70.5,
        123,
        71
      ],
      [
        "yellow",
        "men",
        null,
        68.9,
        120,
        70
      ],
      [
        "red",
        "women",
        null,
        72.8,
        128,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Naas · 18 holes",
    "visitorAccess": "The club welcomes visitors year-round when tee times allow. Check the visitor tee sheet before travelling.",
    "visitorTerms": "The club’s April 2026 page listed Friday at the midweek price and €65 for weekend walk-ins. The current visitor information directs golfers to the tee sheet for prices. Members’ guests are a separate category.",
    "overview": "A parkland course at Kerdiffstown outside Naas, with a dedicated short-game area and putting green.",
    "address": "Naas Golf Club, Kerdiffstown, Co. Kildare, W91 W864",
    "bookingUrl": "https://visitors.brsgolf.com/naas",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "pro_shop",
      "putting_green",
      "chipping_green",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://naasgolfclub.com/green-fees",
      "seasons": [
        {
          "dateLabel": "2026 rates · check current tee sheet",
          "periods": [],
          "displayPeriods": [
            {
              "label": "2026 published tariff",
              "weekday": 50,
              "weekend": 65
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  380:{
    "county": "laois",
    "jurisdiction": "ireland",
    "routing": "Rathdowney",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-rathdowney-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Rathdowney",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.rathdowneygolfclub.com/aboutus/scorecard/",
    "ratingsSourceLabel": "Club scorecard and WHS ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "black",
        "men",
        6450,
        71.6,
        131,
        71
      ],
      [
        "white",
        "men",
        6288,
        70.9,
        130,
        71
      ],
      [
        "green",
        "men",
        6146,
        70.1,
        129,
        71
      ],
      [
        "red",
        "women",
        5500,
        73.0,
        128,
        73
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Rathdowney · 18 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet.",
    "visitorTerms": "The club publishes the same standard visitor price on weekdays and weekends. The €20 rate applies only when accompanied by a full Rathdowney member.",
    "overview": "An 18-hole Laois parkland round with a par-71 layout from the men’s tees and a par-73 layout from the Red tees.",
    "address": "Rathdowney Golf Club, Rathdowney, Co. Laois",
    "bookingUrl": "https://www.brsgolf.com/rathdowney/visitor_menu.php?framed=true",
    "facilities": [
      "clubhouse",
      "bar",
      "restaurant",
      "available_buggy_hire",
      "pull_trolley_hire",
      "club_hire"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://www.rathdowneygolfclub.com/rates/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rates",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 30,
              "weekend": 30,
              "yearUnstated": true
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  353:{
    "county": "down",
    "jurisdiction": "northern-ireland",
    "routing": "St Patrick’s Downpatrick",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-stpatricksdown-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: St Patrick’s Downpatrick",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 69,
    "tees": [
      [
        "white",
        "men",
        null,
        68.9,
        121,
        69
      ],
      [
        "green",
        "men",
        null,
        68.1,
        117,
        69
      ],
      [
        "gold",
        "men",
        null,
        64.1,
        104,
        69
      ],
      [
        "green",
        "women",
        null,
        73.6,
        124,
        71
      ],
      [
        "red",
        "women",
        null,
        70.3,
        117,
        71
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "St Patrick’s Downpatrick · 18 holes",
    "visitorAccess": "Book via the club’s visitor tee sheet.",
    "visitorTerms": "Visitor prices include basic insurance.",
    "overview": "An 18-hole parkland course on Saul Road, Downpatrick, separate from the St Patrick’s Links layout in Donegal.",
    "address": "43 Saul Road, Downpatrick, Co. Down, BT30 6PA",
    "bookingUrl": "https://visitors.brsgolf.com/downpatrick",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "available_buggy_hire",
      "caddies",
      "indoor_swing_room",
      "golf_lessons"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://stpatricksgolfclub.com/visitors/",
      "seasons": [
        {
          "dateLabel": "Standard visitor rates",
          "periods": [
            {
              "label": "18-hole visitor rate",
              "windows": [],
              "weekday": 100,
              "weekend": 120,
              "yearUnstated": true
            }
          ],
          "golfIreland": {
            "eligibility": "Current Golf Ireland membership: £40 weekday or £50 weekend.",
            "rate": [
              40,
              50
            ]
          }
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  98:{
    "county": "clare",
    "jurisdiction": "ireland",
    "routing": "Lahinch Castle",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-lahinchcastle-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Lahinch Castle",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 69,
    "tees": [
      [
        "white",
        "men",
        5488,
        67.2,
        111,
        69
      ],
      [
        "green",
        "men",
        5344,
        66.6,
        109,
        69
      ],
      [
        "red",
        "women",
        4967,
        70.4,
        125,
        71
      ]
    ],
    "access": "Seasonal · walking only",
    "visitorHeading": "Lahinch Castle · 18 holes",
    "visitorAccess": "The Castle Course is closed to visitors until 26 April 2027. Choose the separate Castle Course tee sheet for later dates.",
    "visitorTerms": "This is a walking course with no ride-on buggies. The club requires a recognised handicap up to 24 for men or 36 for women. An example weekday and weekend price was €60 on 14 and 17 July 2027; those are dated bookings, not a confirmed season tariff.",
    "overview": "Lahinch’s separate, lower-lying Castle links follows the Inagh estuary. The ruins of Dough Castle are the backdrop to the seventh.",
    "address": "Lahinch Golf Club, Lahinch, Co. Clare, V95 HD00",
    "bookingUrl": "https://www.brsgolf.com/lahinch/visitor_month.php?course_id=3",
    "facilities": [
      "clubhouse",
      "pro_shop",
      "club_hire",
      "pull_trolley_hire",
      "electric_trolley"
    ],
    "facilityNotes": {
      "clubhouse": "Separate Castle Course clubhouse; main club facilities are shared."
    },
    "pubRates": {
      "source": "https://www.brsgolf.com/lahinch/visitor_month.php?course_id=3",
      "seasons": [
        {
          "dateLabel": "2027 booking examples",
          "periods": [],
          "displayPeriods": [
            {
              "label": "14 and 17 July 2027 · dates only",
              "weekday": 60,
              "weekend": 60
            }
          ]
        },
        {
          "dateLabel": "Closed to visitors through 25 April 2027",
          "periods": []
        }
      ]
    },
    "closures": [
      [
        "2026-12-15",
        "2027-04-25"
      ]
    ]
  },
  291:{
    "county": "donegal",
    "jurisdiction": "ireland",
    "routing": "Redcastle",
    "holes": 9,
    "artwork": {
      "url": "/course-art/ireland-redcastle-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Redcastle",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "yellow",
    "par": 36,
    "tees": [
      [
        "white",
        "men",
        null,
        34.6,
        125,
        36
      ],
      [
        "yellow",
        "men",
        null,
        33.6,
        119,
        36
      ],
      [
        "red",
        "men",
        null,
        32.6,
        107,
        36
      ],
      [
        "red",
        "women",
        null,
        35.0,
        120,
        36
      ],
      [
        "yellow",
        "women",
        null,
        36.3,
        125,
        36
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Redcastle · 9 holes",
    "visitorAccess": "Phone hotel reception to pre-book on +353 74 938 5555. Check in at the Spa and Leisure reception before your round.",
    "visitorTerms": "The hotel lists a €25 day-visitor green fee. Ask reception about the price and availability of a second loop. Hotel guests and visitors accompanied by a member have separate rates, not a Golf Ireland discount.",
    "overview": "A nine-hole resort parkland course on the Inishowen shore of Lough Foyle. The ratings shown are for one nine-hole loop.",
    "address": "Redcastle Hotel, Redcastle, Moville, Co. Donegal, F93 Y660",
    "bookingUrl": "https://www.redcastlehoteldonegal.com/golf/golf-course",
    "facilities": [
      "restaurant",
      "bar",
      "accommodation",
      "available_buggy_hire",
      "club_hire",
      "golf_lessons"
    ],
    "facilityNotes": {
      "available_buggy_hire": "Reserve with reception; deposit and photo ID required.",
      "club_hire": "Deposit and photo ID required."
    },
    "pubRates": {
      "source": "https://www.redcastlehoteldonegal.com/golf/golf-course",
      "seasons": [
        {
          "dateLabel": "Standard visitor rates",
          "periods": [],
          "displayPeriods": [
            {
              "label": "Green fee on this nine-hole course",
              "weekday": 25,
              "weekend": 25
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    },
    "bookingLabel": "Booking information"
  },
  254:{
    "county": "galway",
    "jurisdiction": "ireland",
    "routing": "Tuam",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-tuam-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Tuam",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 72,
    "tees": [
      [
        "blue",
        "men",
        null,
        72.2,
        126,
        72
      ],
      [
        "white",
        "men",
        null,
        69.3,
        123,
        72
      ],
      [
        "green",
        "men",
        null,
        70.7,
        125,
        72
      ],
      [
        "red",
        "women",
        null,
        71.8,
        127,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Tuam · 18 holes",
    "visitorAccess": "Book the 18-hole option on the club’s visitor tee sheet.",
    "visitorTerms": "The visitor tee sheet showed 18-hole examples from €35 on 14 and 17 April 2027. Those prices apply only to the dates checked; check the tee sheet for the latest fee.",
    "overview": "A Galway parkland course with a full 18-hole layout at Barnacurragh outside Tuam.",
    "address": "Tuam Golf Club, Barnacurragh, Tuam, Co. Galway, H54 W978",
    "bookingUrl": "https://visitors.brsgolf.com/tuam#/course/1",
    "facilities": [
      "clubhouse",
      "putting_green"
    ],
    "facilityNotes": {},
    "pubRates": {
      "source": "https://visitors.brsgolf.com/tuam#/course/1",
      "seasons": [
        {
          "dateLabel": "2027 booking examples",
          "periods": [],
          "displayPeriods": [
            {
              "label": "From €35 on 14 and 17 April · dates only",
              "weekday": 35,
              "weekend": 35
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
  171:{
    "county": "fermanagh",
    "jurisdiction": "northern-ireland",
    "routing": "Lough Erne Castle Hume",
    "holes": 18,
    "artwork": {
      "url": "/course-art/ireland-castlehume-v1.webp",
      "width": 1200,
      "height": 800,
      "alt": "Original course illustration: Lough Erne Castle Hume",
      "position": "center 52%"
    },
    "ratingsSource": "https://www.randa.org/en/course-handicap-calculator",
    "ratingsSourceLabel": "R&A WHS tee ratings.",
    "defaultTee": "white",
    "par": 71,
    "tees": [
      [
        "blue",
        "men",
        null,
        70.2,
        127,
        71
      ],
      [
        "white",
        "men",
        null,
        69.1,
        121,
        71
      ],
      [
        "green",
        "men",
        null,
        68.3,
        118,
        69
      ],
      [
        "red",
        "men",
        null,
        65.8,
        108,
        71
      ],
      [
        "red",
        "women",
        null,
        70.7,
        126,
        71
      ],
      [
        "green",
        "women",
        null,
        74.0,
        132,
        72
      ]
    ],
    "access": "Visitor tee times",
    "visitorHeading": "Lough Erne Castle Hume · 18 holes",
    "visitorAccess": "The visitor link opens the Castle Hume tee sheet, not the Faldo Course.",
    "visitorTerms": "The visitor tee sheet showed £30 on 14 April and £35 on 17 April 2027 for 18 holes. These were booking examples, not standing rates.",
    "overview": "Castle Hume is the older parkland course on the Ely Estate near Enniskillen. Its tree-lined holes are a separate round from the neighbouring Faldo Course.",
    "address": "Lough Erne Resort, Belleek Road, Enniskillen, Co. Fermanagh, BT93 7ED",
    "bookingUrl": "https://visitors.brsgolf.com/lougherne#/course/3",
    "facilities": [
      "clubhouse",
      "restaurant",
      "pro_shop",
      "driving_range",
      "golf_lessons"
    ],
    "facilityNotes": {
      "clubhouse": "Dedicated Castle Hume clubhouse.",
      "driving_range": "Shared resort academy."
    },
    "pubRates": {
      "source": "https://visitors.brsgolf.com/lougherne#/course/3",
      "seasons": [
        {
          "dateLabel": "2027 booking examples",
          "periods": [],
          "displayPeriods": [
            {
              "label": "14 and 17 April 2027 · dates only",
              "weekday": 30,
              "weekend": 35
            }
          ]
        },
        {
          "dateLabel": "No separate season published",
          "periods": []
        }
      ]
    }
  },
};
