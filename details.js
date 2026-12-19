// ============================================================
//  ALL WEDDING DETAILS LIVE HERE. Edit this file only.
//  Anything marked SAMPLE is a placeholder until we get the real info.
// ============================================================
window.DETAILS = {
  groom: { name: "Raghuveer" },
  bride: { name: "Jhinal" },
  monogram: ["R", "J"],

  // Main wedding moment (pheras). Used for the countdown and "Add to calendar".
  // Format: YYYY-MM-DDTHH:MM (local India time)
  wedding: {
    start: "2027-02-21T11:00",
    end:   "2027-02-21T15:00",
    dayLabel: "Sunday",
    dateLabel: "21 February 2027",
    timeLabel: "Pheras at 11:00 am",
  },

  invitationLine:
    "With the blessings of Lord Ganesha and our elders, together with our families, we invite you to celebrate the wedding of",

  // Functions shown as swipe cards. Delete any you don't have.
  // scene: ganesh | haldi | mehendi | sangeet | baraat | pheras | reception
  functions: [
    { name: "Ganesh Sthapana",  scene: "ganesh",  date: "Wed, 17 Feb", time: "7:00 pm",  place: "Groom's venue · Family courtyard", dress: "Traditional",  colour: "#e6cf9c" },
    { name: "Haldi & Mehendi",  scene: "haldi",   date: "Sat, 20 Feb", time: "9:00 am",  place: "Family courtyard",                  dress: "Yellow",       colour: "#f1d36f" },
    { name: "Kalash Poojan",    scene: "kalash",  date: "Sat, 20 Feb", time: "7:00 pm",  place: "Groom's venue · Family courtyard", dress: "Indo-western", colour: "#c7a6d8" }, // SAMPLE dress
    { name: "Sangeet",          scene: "sangeet", date: "Sat, 20 Feb", time: "8:00 pm",  place: "Groom's venue · Family courtyard", dress: "Indo-western", colour: "#c7a6d8" }, // SAMPLE dress (same as Kalash Poojan)
    { name: "Baraat",           scene: "baraat",  date: "Sun, 21 Feb", time: "8:30 am",  place: "Departs from the groom's venue",   dress: "Safa & festive wear", colour: "#efb28c" }, // SAMPLE dress
    { name: "Pheras",           scene: "pheras",  date: "Sun, 21 Feb", time: "11:00 am", place: "At the bride's venue",             dress: "Traditional",  colour: "#e2a3a8" }, // SAMPLE dress
  ],

  reception: {
    title: "Dinner",
    date: "Tuesday, 23 February 2027", time: "6:00 pm onwards",
    place: "Groom's venue · Family courtyard", dress: "",
  },

  venue: {
    name: "Shanti Villa · RSSD",
    address: "Groom's venue · Family courtyard",
    mapsUrl: "https://www.google.com/maps/place/Shanti+Villa+-+RSSD/@26.0965172,74.1990949,19z/data=!4m6!3m5!1s0x39699d918cf81107:0x3daba5527cdc5bd1!8m2!3d26.0965172!4d74.1996421!16s%2Fg%2F11lnx4h62_",
  },

  // Background song. Put the MP3 next to index.html. Empty = no music button.
  song: "song.mp3?v=7",

  // RSVP on WhatsApp. Number with country code, no + or spaces. Empty hides the button.
  rsvpWhatsApp: "", // SAMPLE

  closing: {
    hindi: "आपकी उपस्थिति ही हमारा सौभाग्य",
    line: "Your presence and blessings will make our day complete.",
    families: "", // no names on this card
  },
};
