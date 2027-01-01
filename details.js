/* ============================================================
   THE ONE LIST TO EDIT
   Change anything between the quotes, then press "Commit changes".
   The website updates by itself a minute or two later.
   Times are Kuala Lumpur time, written as 24-hour "18:30".
   ============================================================ */
window.DETAILS = {

  lastUpdated: "1 January 2027",

  // Short news for the top of the home page. Newest first. Delete a line to remove it.
  // Example: updates: ["Saturday's photographs now start at 5:45 pm."],
  updates: [],

  contacts: {
    mustafa: { name: "Mustafa", phone: "+97334678653" },
    malaysia: { name: "Mulla Yunus bhai", phone: "+60122013481" },
    // Backup for the function days. Fill in both and it appears on the Help page.
    backup: { name: "", phone: "" }
  },

  // travel: estimated time by road, with the usual traffic at that hour.
  functions: [
    {
      id: "shitaabi", name: "Shitaabi", arabic: "شتابي", date: "2027-01-14", start: "18:30", end: "22:30",
      dress: "Libas al-Anwar", theme: "White Pearls", place: "masjid",
      travel: "About 20 to 35 min from the hotel in Thursday evening traffic",
      plan: [
        ["6:30 pm", "Ladies"],
        ["7:20 pm", "Gents join for Maghrib namaaz"],
        ["After namaaz", "The function continues, followed by dinner"]
      ]
    },
    {
      id: "mosalo", name: "Mama Mosalo", arabic: "ماما موسالو", date: "2027-01-15", start: "11:30", end: "14:30",
      dress: "", theme: "Sky Blue", place: "pj",
      travel: "About 30 to 45 min from the hotel in Friday midday traffic",
      plan: [
        ["11:30 am", "Mama Mosalo"],
        ["Afterwards", "Lunch"]
      ]
    },
    {
      id: "darees", name: "Darees & Panarwanu", arabic: "پرنوانو", date: "2027-01-16", start: "17:30", end: "22:30",
      dress: "Libas al-Anwar", theme: "Maroon", place: "masjid",
      travel: "About 15 to 25 min from the hotel in Saturday evening traffic",
      plan: [
        ["5:30 to 7:15 pm", "Photographs"],
        ["7:21 pm", "Maghrib namaaz"],
        ["After namaaz", "Majlis and Pannat jaman"]
      ]
    }
  ],

  // waze: opens Waze at the exact pin (the numbers are latitude,longitude). Leave it out and only Google Maps shows.
  // map: paste a Google Maps link. Leave it as "" and the page says "coming soon".
  places: {
    airport: {
      name: "Kuala Lumpur International Airport (KLIA)", address: "KLIA, 64000 Sepang, Selangor, Malaysia",
      map: "https://www.google.com/maps/search/?api=1&query=KLIA+Terminal+1",
      travel: "To the hotel: about 1 hour to 1 hour 15 min. On weekdays from 5 to 8 pm, allow about 1½ hours."
    },
    hotel: {
      name: "Four Points by Sheraton Kuala Lumpur, City Centre",
      address: "Corner of Jalan Sultan Ismail & Jalan Ampang, 50450 Kuala Lumpur, Malaysia",
      map: "https://www.google.com/maps/search/?api=1&query=Four+Points+by+Sheraton+Kuala+Lumpur+City+Centre",
      waze: "https://waze.com/ul?ll=3.157586,101.705722&navigate=yes",
      phone: "+60327069099"
    },
    masjid: {
      name: "Shujaee Masjid", address: "Kuala Lumpur, Malaysia",
      map: "https://maps.app.goo.gl/1x6sEdL3ntnBCYSE8",
      waze: "https://waze.com/ul?ll=3.1833758,101.7046458&navigate=yes"
    },
    pj: {
      name: "Petaling Jaya", address: "", map: "https://maps.app.goo.gl/9uMMJDtCoJAPvdHz7",
      waze: "https://waze.com/ul?q=11A%20Jalan%2012%2F17%2C%20Seksyen%2012%2C%2046200%20Petaling%20Jaya&navigate=yes"
    }
  }
};
