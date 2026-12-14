/* Bengaluru guides — sourced facts only; ranges shown as "reported" where sources disagree. */
Object.assign(guides, {

bengaluru: {
  title: "Bengaluru", folder: "images/bengaluru",
  tagline: "The Garden City: palaces, parks, museums and markets in one day-trip-friendly core.",
  quickFacts: [["Best time","October – February"],["Top picks","Palace, Lalbagh, Cubbon Park"],["Time needed","1–2 days"],["Metro","Purple Line to Cubbon Park"],["District","Bengaluru Urban"]],
  overview: ["Bengaluru's old centre has Bangalore Palace, Cubbon Park, Lalbagh and Tipu Sultan's Summer Palace within a few kilometres of each other.","Bannerghatta Biological Park is a half-day trip on the southern edge of the city."],
  gallery: ["Bangalore Palace","Lalbagh Glass House","Cubbon Park","Tipu Sultan's Summer Palace","Vidhana Soudha","City market flowers","Bannerghatta safari","MG Road"],
  places: [
    { id:"palace", name:"Bangalore Palace", dist:"Vasanth Nagar", text:"Tudor-style palace with grand interiors; an audio guide is available.", entry:"≈ ₹230–285 Indians, ≈ ₹460–685 foreigners (reported)", access:"Metro / bus / cab", timings:"10 AM – 5:30 PM", best:"Weekday mornings" },
    { id:"lalbagh", name:"Lalbagh Botanical Garden", dist:"South Bengaluru", text:"Historic garden with a Glass House modelled on London's Crystal Palace and a climbable ancient rock.", entry:"≈ ₹20 adults; children under 12 free (reported)", access:"Metro / bus", timings:"6 AM – 7 PM" },
    { id:"cubbon", name:"Cubbon Park", dist:"Central Bengaluru", text:"Large green park with colonial buildings, statues and walking paths.", entry:"Free", access:"Cubbon Park metro (Purple Line)", timings:"≈ 6 AM – 7/8 PM; some closures reported" },
    { id:"tipu", name:"Tipu Sultan's Summer Palace", dist:"Near City Market", text:"18th-century wooden palace.", entry:"≈ ₹15 (reported)", timings:"8:30 AM – 5:30 PM" },
    { id:"bannerghatta", name:"Bannerghatta Biological Park", dist:"≈20 km from City Station", text:"Zoo, butterfly park and safaris.", entry:"Zoo ≈ ₹80 adults / ₹40 children; butterfly park ≈ ₹30 / ₹20 (reported)", timings:"≈ 9 AM – 5 PM" },
  ],
  activities: [
    ["Palace tour with audio guide","Bangalore Palace","Included in ticket (ID deposit may be required)","Camera: mobile ≈ ₹285, still ≈ ₹685, video ≈ ₹1,485 (reported)"],
    ["Walk the park / garden","Cubbon Park, Lalbagh","Free / ≈ ₹20","Go early morning"],
    ["Museum visit","Government Museum (reported)","≈ ₹25","8:30 AM – 5:30 PM (reported)"],
    ["Safari & zoo","Bannerghatta","See places","Check safari rates on site"],
  ],
  stays:[{ name:"The President Hotel, Kumara Park", area:"Near Bangalore Palace", type:"Hotel", from:"Check live price" }],
  stayNote:"Bengaluru has hotels at every price; no verified rates were found, so check a live booking site.",
  food:[{name:"Local darshinis & restaurants",area:"Across the city",note:"South Indian breakfast spots are a Bengaluru staple; prices vary"},{name:"MG Road & Brigade Road cafés",area:"Central",note:"Cafés, pubs and restaurants"}],
  visitor:[["City centre sites","Palace, Cubbon, Lalbagh, Tipu Palace are within a few km"],["Best season","October – February"],["Palace closures","May close on event days; check before going"],["Pets","Not allowed in Cubbon Park (reported)"]],
  reach:[["By air","Kempegowda International Airport (BLR), ≈40 km from the centre"],["By train","Bengaluru City (KSR) and other major stations"],["By metro","Purple Line serves Cubbon Park"],["By road","Well-connected to Mysuru (≈140 km) and the rest of Karnataka"]],
  nearby:[["Nandi Hills","Near Chikkaballapur","Sunrise viewpoint (see its page)"],["Mysuru","≈140 km","Palaces and Chamundi Hills"],["Bannerghatta","≈20 km","Zoo and safari"]],
  budget:[["Cubbon Park","Free"],["Lalbagh","≈ ₹20 (reported)"],["Bangalore Palace","≈ ₹230–285 for Indians (reported)"],["Tipu's Summer Palace","≈ ₹15 (reported)"]],
  tips:["Use the metro for Cubbon Park and MG Road to avoid traffic.","Visit the palace on a weekday morning.","Check opening days; some sites close on specific weekdays."],
  sources:[["Karnataka Tourism — Bangalore Palace","https://karnatakatourism.org/tour-item/bangalore-palace/"],["Trawell — Bangalore Palace","https://www.trawell.in/karnataka/bangalore/bangalore-palace"],["Agoda — Places to visit in Bengaluru","https://www.agoda.com/travel-guides/india/bengaluru/places-to-visit-in-bengaluru-top-attractions-things-to-do-in-bangalore"],["Audiala — Cubbon Park","https://audiala.com/en/india/bengaluru/cubbon-park"]],
},
});
Object.assign(guideMap, {
  1: { guide:"bengaluru" },
  2: { guide:"bengaluru", focus:"palace" },
  3: { guide:"bengaluru", focus:"lalbagh" },
  4: { guide:"bengaluru", focus:"cubbon" },
  5: { guide:"bengaluru", focus:"bannerghatta" },
});
