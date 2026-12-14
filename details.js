/* Full destination guides.
   - Facts marked `src` come from the sources listed at the bottom of each guide.
   - Prices change by season: always shown as indicative. Where no reliable price
     was found, the guide says "Ask locally" instead of inventing a number.
   - To add another place: copy the `gokarna` object, give it a key, and map the
     destination ids to it in `guideMap` below. */

const guides = {
  gokarna: {
    title: "Gokarna",
    tagline: "A Shiva pilgrimage town with a chain of cliff-hugging beaches on the Arabian Sea.",
    folder: "images/gokarna",
    quickFacts: [
      ["Best time", "October – March"],
      ["Typical stay", "2–3 days"],
      ["Temple entry", "Free (donations accepted)"],
      ["Beach entry", "Free"],
      ["District", "Uttara Kannada"],
    ],
    overview: [
      "Gokarna is two places in one: a quiet temple town built around the Mahabaleshwar Shiva temple, and a string of beaches a few kilometres south — Gokarna Main, Kudle, Om, Half Moon and Paradise — joined by clifftop trails.",
      "Pilgrims, backpackers, families and long-stay yoga travellers all end up here, so you can pick your pace: temple mornings, sunset on Kudle, water sports at Om, or a full-day beach trek.",
    ],
    gallery: [
      "Om Beach — the double-bay shape that gives it its name",
      "Kudle Beach — long golden curve at sunset",
      "Half Moon Beach — crescent cove below the cliffs",
      "Paradise Beach — remote cove at the end of the trail",
      "Gokarna Main Beach — fishing boats and pilgrims",
      "Mahabaleshwar Temple — the town's heart",
      "Beach trek — clifftop trail between the bays",
      "Om Beach boats — rides to Half Moon & Paradise",
      "Beach shacks — fresh seafood and cafés",
      "Sunset over the Arabian Sea",
      "Dolphin-spotting boat ride",
      "Kudle Beach huts and hammocks",
      "Rocky headlands near Om Beach",
      "Gokarna town street and market",
      "Mirjan Fort — nearby 16th-century fort",
      "Vibhuthi Falls — monsoon waterfall near town",
    ],
    places: [
      { id: "main", name: "Gokarna Main Beach", dist: "In town", text: "Long open beach next to the temple, used mostly by pilgrims and fishermen; known for waves and surfing.", entry: "Free", access: "Walk from town" },
      { id: "kudle", name: "Kudle Beach", dist: "≈5.5 km from town", text: "A vast golden stretch of sand with beach huts, cafés and good sunsets. Stay overnight for clear stargazing.", entry: "Free", access: "Short downhill walk; ≈15 min by auto from the bus stand", best: "November – February", activity: "Kayaking, surfing" },
      { id: "om", name: "Om Beach", dist: "≈6 km from bus stand", text: "Named for its Om-shaped double bay. The busiest beach: shacks, cafés, boat jetty and most water sports; calmer water in the curve.", entry: "Free", access: "Auto/cab, then ≈100 steps down to the sand", best: "November – March", timings: "6 AM – 6 PM", activity: "Jet ski, speed boat, banana ride, dolphin spotting" },
      { id: "halfmoon", name: "Half Moon Beach", dist: "≈6.5 km from bus stand", text: "Small crescent cove with hills on both sides and no road access — quiet, with a few cafés and guesthouses.", entry: "Free", access: "≈20–45 min trek from Om Beach, or boat (≈₹300 indicative)", best: "November – March", activity: "Swimming, kayaking, trekking" },
      { id: "paradise", name: "Paradise Beach (Full Moon)", dist: "South of Half Moon", text: "The most remote of the five; rocky, uncommercial and popular for camping.", entry: "Free", access: "≈20 min trek from Half Moon, or boat from Om/Half Moon", best: "November – February", activity: "Swimming, camping, trekking" },
      { id: "smallhell", name: "Small Hell Beach", dist: "≈7.5 km from town", text: "Quiet cove south of Om Beach, good for swimming and solitude.", entry: "Free", access: "Trek from Om or Half Moon Beach", best: "November – February", activity: "Swimming" },
      { id: "vibhuthi", name: "Vibhuthi Falls", dist: "Near Gokarna (forest area)", text: "Seasonal waterfall in the forest; strongest in and just after the monsoon.", entry: "Check locally", access: "Road, then a forest walk" },
      { id: "temple", name: "Mahabaleshwar Temple", dist: "Town centre", text: "Ancient Shiva temple that holds the Atmalinga and is the reason Gokarna is a pilgrimage centre.", entry: "Free (donations accepted)", access: "Walk from the main road" },
    ],
    activities: [
      ["Beach trek (Kudle → Om → Half Moon → Paradise)", "5–6 km trail, half to full day", "Free", "Start early; carry water, sunscreen and shoes with grip"],
      ["Boat Om Beach → Half Moon / Paradise", "Short ride", "≈ ₹300 per person (indicative)", "Agree the price before boarding"],
      ["Jet ski, speed boat, banana ride, bumper boat", "Om Beach, peak season", "Ask locally — rates vary by operator", "Operators open mainly Oct–Mar when the sea is calm"],
      ["Dolphin-spotting boat ride", "Om Beach", "Ask locally", "Best in the morning"],
      ["Kayaking, surfing", "Kudle / Half Moon / Main Beach", "Ask locally", "Check for certified instructors"],
      ["Camping / beach huts", "Paradise & Half Moon", "Ask locally", "Carry your own water; no facilities on some stretches"],
      ["Temple visit", "Mahabaleshwar Temple", "Free", "Dress modestly; footwear off"],
    ],
    stays: [
      { name: "The Hosteller Gokarna", area: "Gokarna Beach", type: "Hostel", from: "₹1,202" },
      { name: "Hotel Om International", area: "Main Road", type: "3-star hotel", from: "₹3,490" },
      { name: "Godavari Gokarna", area: "Om Beach road", type: "Resort", from: "₹4,168" },
      { name: "Kudle Beach View Resorts & Spa", area: "Kudle Beach road", type: "Resort", from: "₹4,800" },
      { name: "Stone Wood Nature Resort", area: "Om Beach road", type: "Resort", from: "₹6,490" },
      { name: "Om Beach Resort", area: "Om Beach hillside", type: "Resort (Karnataka Tourism listing)", from: "Check on site" },
      { name: "Half Moon Beach Guesthouse", area: "Half Moon Beach", type: "Guesthouse", from: "Check on site" },
      { name: "Namaste Yoga Farm", area: "Near Om Beach", type: "Yoga stay", from: "Check on site" },
    ],
    stayNote: "“From” prices are starting rates seen on MakeMyTrip and change a lot with season and weekends (Oct–Feb is peak). Check the live price before booking.",
    food: [
      { name: "Namaste Café", area: "Om Beach", note: "Well-known beach café with a view" },
      { name: "Dolphin Café", area: "South end of Om Beach", note: "Landmark at the start of the Half Moon path" },
      { name: "Shiva Moon Café", area: "Half Moon Beach", note: "Remote-beach café" },
      { name: "Half Moon Garden", area: "Half Moon Beach", note: "Garden-style café" },
      { name: "Beach shacks", area: "Om & Kudle", note: "Fresh seafood and local dishes; menus and prices vary — ask before ordering" },
      { name: "Kallusakkare", area: "Town market", note: "Local rock-sugar candy, a popular souvenir" },
    ],
    visitor: [
      ["Location", "Gokarna, Uttara Kannada district, Karnataka 581326"],
      ["Temple entry fee", "Free; donations accepted"],
      ["Beach entry fee", "Free"],
      ["Om Beach timings", "6 AM – 6 PM"],
      ["Best season", "October – March (calm sea, water sports open)"],
      ["Monsoon (Jun–Sep)", "Rough sea; most water activities and many shacks are closed"],
      ["Suggested time", "2–3 days for the beaches; 1 day for a quick visit"],
    ],
    reach: [
      ["By air", "Nearest airports: Dabolim (Goa), Hubballi and Mangalore International. Then road or rail."],
      ["By train", "Gokarna Road station on the Konkan Railway, roughly 10 km from town (approximate) — auto/taxi onward."],
      ["By bus", "KSRTC and private buses connect Gokarna with Bengaluru, Mangaluru, Hubballi and Goa. Overnight buses from Bengaluru are common."],
      ["By road", "Roughly 480 km from Bengaluru (approximate); a scenic drive with the Western Ghats on one side and the sea on the other."],
      ["Local transport", "Autos and cabs run to Kudle and Om beaches; Half Moon and Paradise need a trek or boat."],
    ],
    nearby: [
      ["Mirjan Fort", "≈10 km from Gokarna", "Laterite fort near Kumta"],
      ["Yana Caves", "Near Kumta", "Rock formations in the forest"],
      ["Vibhuthi Falls", "Near Gokarna", "Best in and after the monsoon"],
      ["Sathodi Falls", "Near Dandeli", "Day trip in the monsoon"],
      ["Murudeshwar", "Along the coast", "Shiva temple and giant statue"],
      ["Belekan & Small Hell beaches", "South of Om", "Quieter, reached by trek (Small Hell ≈7.5 km)"],
    ],
    budget: [
      ["Entry fees", "Free (temple and beaches)"],
      ["Hostel stay", "From about ₹1,200 per night"],
      ["Mid-range hotel/resort", "About ₹3,500 – ₹6,500 per night"],
      ["Boat to Half Moon / Paradise", "About ₹300 per person"],
      ["Water sports, meals, local transport", "Ask locally — varies by season and operator"],
    ],
    tips: [
      "Go between November and February for calm seas and full facilities.",
      "Wear shoes with grip for the beach trek and start early to avoid midday heat.",
      "Carry water, sunscreen and some cash; ATMs are scarce near the farther beaches.",
      "Keep the beaches clean — avoid single-use plastic.",
      "Don't swim alone or in rough water, especially in the monsoon.",
      "Dress modestly for the temple.",
    ],
    sources: [
      ["Karnataka Tourism — Gokarna beaches", "https://www.karnatakatourism.org/en/blogs/gokarna-beaches/"],
      ["Karnataka Tourism — Gokarna", "https://www.karnatakatourism.org/destinations/gokarna/"],
      ["Incredible India — Kudle Beach", "https://www.incredibleindia.gov.in/en/karnataka/gokarna/kudle-beach"],
      ["MakeMyTrip — Gokarna beaches & stays", "https://www.makemytrip.com/tripideas/beach-gokarna"],
      ["Trawell — Om Beach", "https://trawell.in/karnataka/gokarna/om-beach"],
      ["Outlook Traveller — Gokarna Beach Trek", "https://www.outlooktraveller.com/destinations/india/your-complete-guide-to-the-gokarna-beach-trek"],
    ],
  },
};

/* destination id -> guide key (+ section to scroll to) */
const guideMap = {
  118: { guide: "gokarna" },
  50: { guide: "gokarna", focus: "main" },
  51: { guide: "gokarna", focus: "om" },
  52: { guide: "gokarna", focus: "kudle" },
  119: { guide: "gokarna", focus: "halfmoon" },
  120: { guide: "gokarna", focus: "paradise" },
  121: { guide: "gokarna", focus: "temple" },
};
