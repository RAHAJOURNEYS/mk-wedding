/* Wording and places. Contacts, timings and venues live in details.js. */

/* [English, Lisaan ud-Dawat in Latin letters, Lisaan ud-Dawat in Arabic script] */
window.WORDS = {
  hello:    ["Afdal us Salaam!", "Afdal us Salaam!", "افضل السلام!"],
  welcome:  ["From the bottom of our hearts, ahlan wa sahlan to our wedding.",
             "Hamari shaadi ma aap sagla ne taheyy dil si ahlan wa sahlan kahey che.",
             "هماري شادي ما اْپ سگلا نے تهے دل سي اهلا وسهلا كهے چھے"],
  fly:      ["Before you fly", "Travel si pehla", "Travel سي پهلا"],
  land:     ["When you land", "KL pohncho tiwarey", "KL پهنچو تيوارے"],
  functions:["The functions", "Functions", "Functions"],
  locations:["Locations", "Locations", "Locations"],
  namaaz:   ["Namaaz times", "Namaz awqaat", "نماز اوقات"],
  eat:      ["Eating safely", "Jaman ma dhyan raakhjo", "جمن ما دهيان راكهجو"],
  explore:  ["Explore KL", "KL ma farva waste", "KL ما پهروا واسطے"],
  hotel:    ["Your hotel", "Aap ni hotel", "اْپ ني hotel"],
  malay:    ["Malay phrases", "Malay phrases", "Malay phrases"],
  apps:     ["Apps and tips", "Useful apps", "Useful apps"],
  unwell:   ["If you feel unwell", "Tabiyat kharaab hoi to", "طبيعت خراب هوئي تو"],
  help:     ["Help", "Help", "Help"],

  wa:       ["Need help? WhatsApp Mustafa", "Help joiye? Mustafa ne WhatsApp karjo", "Help جوئيے؟ مصطفى نے WhatsApp كرجو"],
  days:     ["days until Shitaabi", "din baaki che Shitaabi ne", "دن باقي چھے شتابي نے"],
  day1:     ["day until Shitaabi", "din baaki che Shitaabi ne", "دن باقي چھے شتابي نے"],
  visa:     ["Haven't applied for your visa yet? Contact Mustafa.", "Visa apply na kidu hoi to Mustafa ne contact karjo.", "Visa apply نه كيدو هوئي تو مصطفى نے contact كرجو"],
  mdac:     ["Fill in the MDAC form online within the 3 days before you arrive.", "MDAC form flight na 3 din ni andar online bharvu zaroori che.", "MDAC form، flight نا ٣ دن ني اندر online بهروو ضروري چھے"],
  change:   ["If anything changes in your travel plans, tell Mustafa so he can note it down.", "Travel plan ma kai bhi change hoi to Mustafa ne inform karjo, taake note kari le.", "Travel plan ما كئي بهي change هوئي تو مصطفى نے inform كرجو، تاكه note كري لے"],
  msia:     ["Already in Malaysia and need urgent help?", "Malaysia ma kai bhi help joiye to Mulla Yunus bhai ne contact karjo.", "Malaysia ما كئي بهي help جوئيے تو ملا يونس بهائي نے contact كرجو"],
  halal:    ["Even food marked halal can contain shrimp paste or fish sauce. Always ask before you order.", "Halal lakhelu hoi to bhi jaman ma shrimp paste ya fish sauce hoi sake che. Order si pehla zaroor puchjo.", "حلال لكهيلو هوئي تو بهي جمن ما shrimp paste يا fish sauce هوئي سكے چھے۔ Order سي پهلا ضرور پوچهجو"],
  carry:    ["Keep these with you, not in your checked bag.", "Aa sagli cheez haath ma raakhjo.", "اْ سگلي چيز هاتهـ ما راكهجو"],
  sim:      ["Terminal 1: the SIM counters are after the escalator, before immigration.", "SIM card na counters escalator na baad, immigration si pehla che.", "SIM card نا counters، escalator نا بعد، immigration سي پهلا چھے"],
  funcs:    ["Three days, three colours. We can't wait to celebrate with you.", "Teen din, teen theme. Aap sagla no intezaar che.", "٣ دن، ٣ theme۔ اْپ سگلا نو انتظار چھے"],
  times:    ["Every time here is for Kuala Lumpur.", "Aa sagla times Kuala Lumpur na che.", "اْ سگلا times، Kuala Lumpur نا چھے"],
  ideas:    ["Ideas for every age, for the hours between functions.", "Har age waste ideas, functions ni vachma farva waste.", "هر age واسطے ideas، functions ني وچما پهروا واسطے"],
  hotelask: ["The hotel knows we don't eat seafood. Please still double-check every dish.", "Hotel ne inform kidu che, to bhi har dish ma seafood nu zaroor puchjo.", "Hotel نے inform كيدو چھے، تو بهي هر dish ما seafood نو ضرور پوچهجو"],
  phr:      ["Tap a card to hear it.", "Card par tap karjo.", "Card پر tap كرجو"],
  grab:     ["Malaysia has no Uber. Grab does the same job for your own outings, like malls and shopping, and you see the fare before you book. The same app also delivers food to your hotel. Add a note saying “no seafood, no belacan”, and check the food before you eat. If you can, add your credit card to the app before you travel, so it's ready when you need it.", "Malaysia ma Uber nathi, Grab app download kari lejo. Mall, shopping ane farva ma kaam aawse.", "Malaysia ما Uber نتهي، Grab app download كري ليجو۔ Mall، shopping انے پهروا ما كام اْوسے"],
  emergency:["In an emergency, call 999.", "Emergency hoi to 999 par call karjo.", "Emergency هوئي تو 999 پر call كرجو"],
  helplead: ["One tap opens WhatsApp with the message already started.", "Kai bhi kaam hoi to Mustafa ne WhatsApp karjo.", "كئي بهي كام هوئي تو مصطفى نے WhatsApp كرجو"],
  update:   ["We update this page as plans are finalised, so please check it from time to time.", "Aa website update thaati rehse, time to time check karta rehjo.", "اْ website update تهاتي رهسے، time to time check كرتا رهجو"]
};

/* Saalnaama, Kuala Lumpur: fajr, sunrise, zawaal, zuhr end, maghrib */
window.NAMAAZ = {
  "2027-01-13": ["6", "6:39", "7:22", "1:21", "3:20", "7:20"],
  "2027-01-14": ["7", "6:39", "7:23", "1:21", "3:21", "7:20"],
  "2027-01-15": ["8", "6:39", "7:23", "1:22", "3:21", "7:20"],
  "2027-01-16": ["9", "6:40", "7:23", "1:22", "3:22", "7:21"],
  "2027-01-17": ["10", "6:40", "7:24", "1:22", "3:22", "7:21"],
  "2027-01-18": ["11", "6:40", "7:24", "1:23", "3:22", "7:22"]
};

/* who: e elders, m 40-60, y young, f family with kids.  on: free times it suits.
   thu = before Shitaabi, fri1 = before lunch, fri2 = after lunch, sat = before 5 pm, sun, mon */
window.PLACES = [
 {id:"towers",t:"Petronas Twin Towers",d:"Cross the Skybridge 170 metres up, then take the lift to the deck on level 86. Lifts all the way.",who:"emyf",mood:"Adventure",on:"thu fri1 fri2 sat sun",art:"towers",c:"gold",f:["About 10 min walk","From about US$34","Little walking"],n:"Open Tuesday to Sunday, 9 am to 9 pm. Closed Monday 18 January. Book a time slot early.",q:"Petronas Twin Towers",b:"https://www.klook.com/en-US/activity/12154-petronas-twin-towers-ticket-kuala-lumpur/",top:1},
 {id:"fountain",t:"KLCC fountain show",d:"Water, light and music under the Twin Towers. Find a bench by the lake and stay for the next one too.",who:"emyf",mood:"Chill",on:"fri2 sat sun",art:"fountain",c:"maroon",f:["About 10 min walk","Free","Benches"],n:"Usually at 8, 9 and 10 pm.",q:"KLCC Lake Symphony",top:1},
 {id:"aquaria",t:"Aquaria KLCC",d:"A 90 metre tunnel with sharks and rays gliding overhead. Cool, flat and easy at your own pace.",who:"emyf",mood:"Chill",on:"thu fri1 fri2 sat sun mon",art:"fish",c:"sky",f:["10–15 min walk","About US$14","Indoors","Wheelchair friendly"],n:"Daily 10 am to 8 pm, last entry 7 pm.",q:"Aquaria KLCC",b:"https://www.klook.com/en-US/activity/3792-aquaria-klcc-kuala-lumpur/"},
 {id:"pewter",t:"Royal Selangor pewter workshop",d:"Sit at a workbench and hammer your own pewter dish, then take it home. Three generations can do it side by side.",who:"emyf",mood:"Hands-on",on:"thu fri1 sat sun mon",art:"hammer",c:"gold",f:["About 20 min by car","About US$19","Seated, 30 min","Ages 4+"],n:"Daily 9 am to 5 pm, last entry 3 pm. Book online.",q:"Royal Selangor Visitor Centre",b:"https://www.pelago.com/en/activity/pg7gfkj5e-school-of-hard-knocks-workshop-at-royal-selangor-kuala-lumpur",top:1},
 {id:"batik",t:"Batik painting at Kompleks Kraf",d:"Colour your own batik cloth, then browse beautiful Malaysian crafts. Very hard to get wrong.",who:"emyf",mood:"Hands-on",on:"thu fri1 fri2 sat sun mon",art:"brush",c:"maroon",f:["About 10 min by car","Seated","Good if it rains"],n:"Daily from 9 am to about 5 pm. Price depends on the size of the cloth.",q:"Kompleks Kraf Kuala Lumpur"},
 {id:"gardens",t:"Botanical Garden by buggy",d:"Lakes, deer and flower gardens, without the long walk.",who:"emf",mood:"Chill",on:"fri1 sat sun mon",art:"leaf",c:"gold",f:["About 15 min by car","Little walking","Outdoors"],n:"Mornings are cooler. Ask for the buggy at the main entrance.",q:"Perdana Botanical Garden Kuala Lumpur"},
 {id:"birds",t:"KL Bird Park",d:"Hornbills, flamingos and peacocks wander freely around you in a huge walk-in aviary.",who:"mfy",mood:"Chill",on:"thu sat sun mon",art:"bird",c:"sky",f:["About 15 min by car","RM90, child RM70","Outdoors"],n:"Daily 9 am to 5:30 pm.",q:"KL Bird Park"},
 {id:"iamm",t:"Islamic Arts Museum",d:"Qurans, textiles, jewellery and models of the great masjids under shining domes. Calm and beautifully cool.",who:"emy",mood:"Chill",on:"thu fri1 fri2 sat sun mon",art:"dome",c:"gold",f:["About 15 min by car","RM20","Indoors","Step-free with lifts"],n:"Daily 9:30 am to 6 pm.",q:"Islamic Arts Museum Malaysia",top:1},
 {id:"jamek",t:"Masjid Jamek and Jalan Masjid India",d:"KL's oldest masjid, where two rivers meet, then fabrics and spices in the bazaar next door.",who:"emy",mood:"Explore & eat",on:"fri2 sat sun mon",art:"dome",c:"maroon",f:["About 10 min by car","Free","Some walking"],n:"Visitor hours pause around namaaz.",q:"Masjid Jamek Kuala Lumpur"},
 {id:"market",t:"Central Market",d:"Covered and air-conditioned, full of batik, woodwork and easy gifts to take home.",who:"emyf",mood:"Explore & eat",on:"thu fri2 sat sun mon",art:"bag",c:"sky",f:["About 10 min by car","Free","Indoors"],n:"Bargain with a smile. Check every snack for seafood.",q:"Central Market Kuala Lumpur"},
 {id:"canopy",t:"Rainforest canopy walk",d:"Real rainforest beside the hotel, with a walkway through the treetops and the skyline behind it.",who:"myf",mood:"Adventure",on:"thu sat sun mon",art:"bridge",c:"gold",f:["A few minutes' walk","RM40, cash only","Stairs and slopes"],n:"8 am to 4:30 pm. Closed on Fridays and in heavy rain. Closed shoes, please.",q:"KL Forest Eco Park"},
 {id:"saloma",t:"Saloma Link at night",d:"A glowing footbridge from the city into the old village of Kampung Baru. The skyline photo everyone will ask about.",who:"myf",mood:"Explore & eat",on:"fri2 sat sun",art:"bridge",c:"maroon",f:["Near KLCC","Free","Short walk"],n:"Lights from about 7 to 10 pm. If you eat in Kampung Baru, most sambal has shrimp paste or anchovies.",q:"Saloma Link Kuala Lumpur",food:1},
 {id:"luge",t:"Skyline Luge",d:"Race friends down long tracks with glowing tunnels, then take the chairlift back up and go again.",who:"ymf",mood:"Adventure",on:"fri2 sun",art:"kart",c:"maroon",f:["About 45 min by car","From about RM70","Ages 6+ alone"],n:"10 am to 10 pm, last entry 8 pm. Younger children ride with an adult.",q:"Skyline Luge Kuala Lumpur",b:"https://www.klook.com/en-SG/activity/101331-skyline-luge-kuala-lumpur/",top:1},
 {id:"batu",t:"Batu Caves, early",d:"Climb 272 rainbow steps to a giant limestone cave. Anyone who'd rather not climb can enjoy the view from below.",who:"yf",mood:"Adventure",on:"fri1 sat sun mon",art:"steps",c:"gold",f:["About 30 min by car","Free","272 steps"],n:"A Hindu temple site. Thaipusam is 22 January, so go by 8 am before the crowds.",q:"Batu Caves"},
 {id:"cook",t:"Malaysian cooking class",d:"Visit a market, then cook Malaysian dishes yourself. The one kitchen where you control every ingredient.",who:"my",mood:"Hands-on",on:"sun",art:"pot",c:"maroon",f:["Half a day","Book ahead"],n:"Tell them 'no seafood, no belacan' when booking, and check again on the day.",q:"LaZat Malaysian Cooking Class",b:"https://www.cookly.me/do/241-authentic-and-genuine-malaysian-cooking-class-with-market-tour/in/kuala-lumpur",food:1},
 {id:"flies",t:"Fireflies by boat",d:"Sit back on a quiet river as thousands of fireflies blink together in the trees.",who:"emyf",mood:"Explore & eat",on:"fri2 sun",art:"firefly",c:"maroon",f:["1–1.5 hours by car","Seated","Late evening"],n:"Choose a tour without dinner, as the dinners are seafood. Better if you've rested first.",q:"Kampung Kuantan Firefly Park",food:1},
 {id:"fly",t:"Tandem paragliding, Bukit Jugra",d:"Run off a green hill with a professional pilot and float over palm trees towards the sea.",who:"y",mood:"Adventure",on:"sat sun",art:"wing",c:"sky",f:["About 1 hour by car","Book ahead"],n:"Depends on the wind, so keep a backup plan.",q:"Bukit Jugra Paragliding",b:"https://www.klook.com/en-US/activity/47166-professional-tandem-paragliding-selangor/"},
 {id:"putrajaya",t:"Putrajaya and the Pink Mosque",d:"Visit the rose-pink Putra Mosque, then cruise the lake past grand bridges. Everyone sits, everyone enjoys.",who:"emyf",mood:"Day trip",on:"sun",art:"dome",c:"sky",f:["About 45 min by car","Cruise from about US$9","Little walking"],n:"The cruise takes about 45 minutes. Visitor hours pause around namaaz.",q:"Putra Mosque Putrajaya",top:1},
 {id:"genting",t:"Genting by cable car",d:"Glide over misty rainforest into the clouds, then pick strawberries at a covered farm.",who:"emyf",mood:"Day trip",on:"sun",art:"cable",c:"sky",f:["About 1 hour by car","Cable car RM19 return"],n:"Cable car 7 am to 11 pm. The Awana line is closed for maintenance from 18 January, so go on Sunday.",q:"Awana SkyWay Genting Highlands",b:"https://www.rwgenting.com/gettinghere/awanaskyway/"},
 {id:"colmar",t:"Colmar Tropicale",d:"A French-style village in cool green hills, with cafés below and a Japanese garden above.",who:"emyf",mood:"Day trip",on:"sun",art:"village",c:"gold",f:["About 1 hour by car","Cool hill air"],n:"The Japanese garden has slopes. Check opening times before you go.",q:"Colmar Tropicale Bukit Tinggi"},
 {id:"melaka",t:"Melaka old town",d:"Trishaws covered in lights, a river cruise at dusk and the Jonker Street night market.",who:"my",mood:"Day trip",on:"sun",art:"boat",c:"maroon",f:["About 2 hours each way","A long day"],n:"The Sunday market starts around 6 pm. Many Nyonya places aren't halal and use seafood.",q:"Jonker Street Melaka",food:1},
 {id:"elephants",t:"Kuala Gandah elephants",d:"Meet rescued Malaysian elephants at the national conservation centre.",who:"yfm",mood:"Day trip",on:"sun",art:"elephant",c:"gold",f:["About 2 hours each way","By donation"],n:"Open about 10:30 am to 4:15 pm. Confirm before setting out.",q:"Kuala Gandah Elephant Conservation Centre"},
 {id:"pool",t:"A slow day at the hotel",d:"The pool has loungers for you and a water slide for them. Add a long breakfast or a visit to the spa.",who:"emyf",mood:"Chill",on:"thu fri1 fri2 sat sun mon",art:"pool",c:"sky",f:["At the hotel","No planning needed"],n:"The spa is on level 3. Ask reception for pool and kids' club hours.",q:"Four Points by Sheraton Kuala Lumpur City Centre"},
 {id:"pavilion",t:"Pavilion KL and Bukit Bintang",d:"The one big shopping trip, with plenty of seating and air conditioning.",who:"emyf",mood:"Explore & eat",on:"thu fri2 sat sun mon",art:"bag",c:"maroon",f:["About 10 min by car","Indoors","Surau inside"],n:"Malls are usually open 10 am to 10 pm.",q:"Pavilion Kuala Lumpur"}
];

window.PHRASES = [
 ["Terima kasih","teh-ree-ma kah-seh","Thank you"],
 ["Saya tak makan makanan laut","sa-ya tak mah-kan mah-kah-nan lah-oot","I don't eat seafood"],
 ["Ada belacan?","ah-da buh-lah-chan","Does it have shrimp paste?"],
 ["Ada ikan bilis?","ah-da ee-kan bee-lis","Does it have anchovies?"],
 ["Tak nak pedas","tak nak puh-das","Not spicy, please"],
 ["Surau di mana?","soo-rau dee mah-na","Where is the prayer room?"],
 ["Arah kiblat?","ah-rah kib-lat","Which way is the qibla?"],
 ["Tandas di mana?","tan-das dee mah-na","Where is the toilet?"],
 ["Berapa harga?","buh-rah-pa har-ga","How much is it?"],
 ["Boleh kurang?","bo-leh koo-rang","Can you lower the price?"],
 ["Air suam","ah-yer soo-am","Warm water"],
 ["Saya tak sihat","sa-ya tak see-hat","I don't feel well"],
 ["Tolong!","toh-long","Help!"]
];
