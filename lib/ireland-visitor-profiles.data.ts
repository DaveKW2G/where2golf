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
};
