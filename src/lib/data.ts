/**
 * All site content lives here: packages, destinations, fleet, services, FAQs.
 * To change an image, replace the file in /public/images or edit the path below.
 */

const img = (name: string) => `/images/${name}.webp`;

export const IMAGES = {
  kedarnath: img("kedarnath"),
  kailash: img("adi-kailash"),
  gangaAarti: img("pilgrimage-tour"),
  rafting: img("rafting-tab"),
  mussoorie: img("hill-station-india"),
  terraces: img("hill-station-tour"),
  meadow: img("uttarakhand02-package"),
  valley: img("uttarakhand01-package"),
  kashmirLake: img("kashmir-banner"),
  shikara: img("j-k01-package"),
  sonamarg: img("nature"),
  himachal: img("himachal-package"),
  skiing: img("adventure-tour"),
  taj: img("tajmahal"),
  delhi: img("delhi-package"),
  ghats: img("up-package"),
  honeymoon: img("honeymoon-tour"),
  trekking: img("trekking-himalayas"),
  coach: img("travel-bus"),
} as const;

/* -------------------------------------------------------------------------- */
/*  Tour packages                                                             */
/* -------------------------------------------------------------------------- */

export type CategoryId =
  | "pilgrimage"
  | "uttarakhand"
  | "kashmir"
  | "himachal";

export const categories: {
  id: CategoryId;
  label: string;
  blurb: string;
}[] = [
  {
    id: "pilgrimage",
    label: "Pilgrimage & Yatra",
    blurb:
      "Char Dham, Do Dham, Kedarnath, Vaishno Devi and Mathura–Vrindavan yatra packages with comfortable cabs and drivers who know the routes.",
  },
  {
    id: "uttarakhand",
    label: "Uttarakhand Holidays",
    blurb:
      "Hill stations, lakes, meadows and the Ganga — short breaks and week-long holidays that start from Dehradun.",
  },
  {
    id: "kashmir",
    label: "Kashmir Holidays",
    blurb:
      "Srinagar houseboats, the Gulmarg gondola, Pahalgam valleys and Sonamarg glaciers in one relaxed circuit.",
  },
  {
    id: "himachal",
    label: "Himachal Pradesh Tours",
    blurb:
      "Shimla, Manali, Dharamshala and Dalhousie by private cab, at a pace that suits families and couples.",
  },
];

export type TourPackage = {
  slug: string;
  title: string;
  shortTitle: string;
  category: CategoryId;
  nights: number;
  days: number;
  startCity: string;
  route: string[];
  image: string;
  summary: string;
  overview: string;
  highlights: string[];
  itinerary: { title: string; detail: string }[];
  bestTime: string;
  idealFor: string[];
  destinations: string[]; // destination slugs
  featured?: boolean;
};

export const packages: TourPackage[] = [
  {
    slug: "char-dham-yatra-package",
    title: "Char Dham Yatra Package from Dehradun",
    shortTitle: "Char Dham Yatra",
    category: "pilgrimage",
    nights: 9,
    days: 10,
    startCity: "Dehradun / Haridwar",
    route: ["Barkot", "Yamunotri", "Uttarkashi", "Gangotri", "Guptkashi", "Kedarnath", "Badrinath"],
    image: IMAGES.kedarnath,
    summary:
      "Yamunotri, Gangotri, Kedarnath and Badrinath in one well-paced circuit with a private cab, hotel stays and a driver experienced on Char Dham routes.",
    overview:
      "The Char Dham Yatra of Uttarakhand covers the four sacred shrines of Yamunotri, Gangotri, Kedarnath and Badrinath. Our 10-day plan starts from Dehradun or Haridwar and keeps daily drives realistic for elders and families, with rest halts before both trek days. You travel in a clean, well-maintained vehicle with a driver who does these hill roads every season, and we help with hotel bookings and yatra registration guidance along the way.",
    highlights: [
      "All four dhams in the traditional west-to-east order",
      "Private cab for the whole circuit — Sedan, Ertiga, Innova Crysta or Tempo Traveller",
      "Rest halts planned before the Yamunotri and Kedarnath treks",
      "Help with hotel bookings near each dham",
      "Mana village and Devprayag sangam on the way",
    ],
    itinerary: [
      { title: "Dehradun / Haridwar to Barkot", detail: "Morning pick-up from your hotel, railway station or Jolly Grant Airport. Drive via Mussoorie and Kempty Falls to Barkot. Evening at leisure and overnight stay." },
      { title: "Barkot – Yamunotri – Barkot", detail: "Early drive to Janki Chatti, then the trek of about 6 km to Yamunotri temple (pony and palki available locally). Darshan, dip in the hot spring at Surya Kund and return to Barkot." },
      { title: "Barkot to Uttarkashi", detail: "A shorter driving day along the Yamuna and Bhagirathi valleys. Visit Kashi Vishwanath temple in Uttarkashi in the evening." },
      { title: "Uttarkashi – Gangotri – Uttarkashi", detail: "Drive through Harsil valley to Gangotri temple, the origin shrine of the Ganga. After darshan and pooja, return to Uttarkashi for the night." },
      { title: "Uttarkashi to Guptkashi", detail: "A long scenic drive via Tehri lake and Rudraprayag along the Mandakini river. Check in at Guptkashi and prepare for the Kedarnath trek." },
      { title: "Guptkashi – Sonprayag – Kedarnath", detail: "Drive to Sonprayag, transfer to Gaurikund and begin the trek to Kedarnath (pony, palki and helicopter options are available at extra cost). Evening aarti at the temple and overnight near the shrine." },
      { title: "Kedarnath to Guptkashi", detail: "Early morning darshan at Kedarnath temple, then trek down to Gaurikund and drive back to Guptkashi for a well-earned rest." },
      { title: "Guptkashi to Badrinath", detail: "Drive via Chopta road or Rudraprayag and Joshimath to Badrinath. Evening darshan at Badrinath temple after a dip at Tapt Kund." },
      { title: "Badrinath – Mana – Rudraprayag", detail: "Morning visit to Mana, the last Indian village, with Vyas Gufa and Bhim Pul. Drive down via Joshimath to Rudraprayag." },
      { title: "Rudraprayag – Rishikesh – Dehradun / Haridwar", detail: "Stop at Devprayag, where the Bhagirathi and Alaknanda meet to form the Ganga. Continue to Rishikesh and onward for your drop at Haridwar or Dehradun." },
    ],
    bestTime: "May to June and September to October",
    idealFor: ["Families", "Senior citizens", "Groups"],
    destinations: ["char-dham", "haridwar", "rishikesh", "dehradun"],
    featured: true,
  },
  {
    slug: "do-dham-yatra-kedarnath-badrinath",
    title: "Do Dham Yatra – Kedarnath & Badrinath Tour",
    shortTitle: "Do Dham Yatra",
    category: "pilgrimage",
    nights: 5,
    days: 6,
    startCity: "Haridwar / Dehradun",
    route: ["Guptkashi", "Kedarnath", "Badrinath", "Rudraprayag"],
    image: IMAGES.kailash,
    summary:
      "Kedarnath and Badrinath together in six days — the most popular Do Dham route, by private cab from Haridwar or Dehradun.",
    overview:
      "Short on time but want darshan at both Kedarnath and Badrinath? This Do Dham Yatra covers the two most-visited dhams in six days. The plan includes a night near Kedarnath temple so you can attend the evening aarti without rushing, and a relaxed morning at Badrinath with a visit to Mana village.",
    highlights: [
      "Kedarnath Jyotirlinga and Badrinath Dham in one trip",
      "Overnight stay at Kedarnath for evening aarti",
      "Mana village, Vyas Gufa and Bhim Pul",
      "Devprayag and Rudraprayag sangam viewpoints",
      "Private vehicle and experienced hill driver throughout",
    ],
    itinerary: [
      { title: "Haridwar / Dehradun to Guptkashi", detail: "Pick-up and drive via Devprayag and Rudraprayag along the Alaknanda and Mandakini rivers. Overnight at Guptkashi." },
      { title: "Guptkashi to Kedarnath", detail: "Drive to Sonprayag, transfer to Gaurikund and trek to Kedarnath. Attend the evening aarti and stay overnight near the temple." },
      { title: "Kedarnath to Guptkashi", detail: "Morning darshan, trek back to Gaurikund and drive to Guptkashi." },
      { title: "Guptkashi to Badrinath", detail: "Drive via Joshimath to Badrinath. Holy dip at Tapt Kund followed by evening darshan." },
      { title: "Badrinath – Mana – Rudraprayag", detail: "Visit Mana village after morning pooja, then drive down to Rudraprayag." },
      { title: "Rudraprayag to Haridwar / Dehradun", detail: "Return drive with a halt at Devprayag and Rishikesh. Drop at your hotel, station or airport." },
    ],
    bestTime: "May to June and September to October",
    idealFor: ["Families", "Friends", "Groups"],
    destinations: ["char-dham", "haridwar", "rishikesh"],
    featured: true,
  },
  {
    slug: "kedarnath-yatra-package",
    title: "Kedarnath Yatra Package from Dehradun",
    shortTitle: "Kedarnath Yatra",
    category: "pilgrimage",
    nights: 3,
    days: 4,
    startCity: "Dehradun / Haridwar",
    route: ["Guptkashi", "Sonprayag", "Kedarnath"],
    image: IMAGES.trekking,
    summary:
      "A focused four-day Kedarnath trip with cab, stays and an overnight at the temple town — ideal for a long weekend.",
    overview:
      "Kedarnath is one of the twelve Jyotirlingas and the most sought-after dham in Uttarakhand. This four-day package keeps things simple: a comfortable drive to Guptkashi, the trek to Kedarnath with a night near the temple, and an easy return via Devprayag. Helicopter, pony and palki arrangements can be guided on request.",
    highlights: [
      "Overnight at Kedarnath for evening and morning darshan",
      "Pick-up from Dehradun Airport, railway station or Haridwar",
      "Devprayag sangam halt on the return journey",
      "Guidance on registration, helicopter and pony options",
    ],
    itinerary: [
      { title: "Dehradun / Haridwar to Guptkashi", detail: "Drive via Rishikesh, Devprayag and Rudraprayag. Check in and rest for the trek." },
      { title: "Guptkashi to Kedarnath", detail: "Early drive to Sonprayag and Gaurikund, then trek to Kedarnath. Evening aarti and overnight stay." },
      { title: "Kedarnath to Guptkashi", detail: "Morning darshan and pooja, trek down and drive back to Guptkashi." },
      { title: "Guptkashi to Dehradun / Haridwar", detail: "Return drive with a stop at Devprayag. Drop at your preferred point." },
    ],
    bestTime: "May to June and September to October",
    idealFor: ["Solo travellers", "Friends", "Families"],
    destinations: ["char-dham", "rishikesh", "dehradun"],
    featured: true,
  },
  {
    slug: "vaishno-devi-katra-tour-package",
    title: "Vaishno Devi Tour Package – Jammu & Katra",
    shortTitle: "Vaishno Devi & Katra",
    category: "pilgrimage",
    nights: 3,
    days: 4,
    startCity: "Jammu",
    route: ["Jammu", "Katra", "Vaishno Devi", "Patnitop"],
    image: IMAGES.sonamarg,
    summary:
      "Mata Vaishno Devi darshan from Katra with Jammu sightseeing and an optional Patnitop or Shiv Khori excursion.",
    overview:
      "This Jammu–Katra package is built around a comfortable Vaishno Devi yatra. You get transfers from Jammu, a full day reserved for the trek and darshan, and a lighter day afterwards for Patnitop or Shiv Khori before returning through Jammu's main temples.",
    highlights: [
      "Full day kept free for the Vaishno Devi trek and darshan",
      "Optional Patnitop hill station or Shiv Khori cave visit",
      "Raghunath Temple and Bahu Fort in Jammu",
      "Pick-up and drop at Jammu railway station or airport",
    ],
    itinerary: [
      { title: "Jammu to Katra", detail: "Pick-up at Jammu and drive to Katra. Collect your yatra slip and rest for the next day's trek." },
      { title: "Vaishno Devi darshan", detail: "Start early from Banganga for the trek to the Bhawan. Pony, palki, battery car and helicopter services are available locally. Return to Katra by night." },
      { title: "Katra – Patnitop or Shiv Khori", detail: "A relaxed excursion to the pine forests of Patnitop or the Shiv Khori cave shrine. Return to Katra." },
      { title: "Katra to Jammu", detail: "Visit Raghunath Temple and Bahu Fort, then drop at Jammu station or airport." },
    ],
    bestTime: "March to June and September to November",
    idealFor: ["Families", "Senior citizens", "Groups"],
    destinations: ["katra", "jammu"],
    featured: true,
  },
  {
    slug: "mussoorie-rishikesh-haridwar-tour-package",
    title: "Mussoorie, Rishikesh & Haridwar Tour Package",
    shortTitle: "Mussoorie · Rishikesh · Haridwar",
    category: "uttarakhand",
    nights: 4,
    days: 5,
    startCity: "Dehradun",
    route: ["Dehradun", "Mussoorie", "Rishikesh", "Haridwar"],
    image: IMAGES.gangaAarti,
    summary:
      "The classic Uttarakhand circuit: Queen of the Hills, the yoga capital and Ganga Aarti at Har Ki Pauri, all by private cab.",
    overview:
      "If this is your first trip to Uttarakhand, start here. Five days cover Mussoorie's viewpoints and waterfalls, Rishikesh's suspension bridges and riverside cafes, and the evening Ganga Aarti at Haridwar. Distances are short, so there is more time for sightseeing than for driving.",
    highlights: [
      "Kempty Falls, Gun Hill and Mall Road in Mussoorie",
      "Laxman Jhula, Ram Jhula and Triveni Ghat in Rishikesh",
      "Ganga Aarti at Har Ki Pauri, Haridwar",
      "Optional river rafting or a Dhanaulti day trip",
      "Short drives — comfortable for children and elders",
    ],
    itinerary: [
      { title: "Arrive Dehradun – Mussoorie", detail: "Pick-up from Dehradun Airport or railway station. Visit Robber's Cave or Sahastradhara if time allows, then drive up to Mussoorie." },
      { title: "Mussoorie sightseeing", detail: "Kempty Falls, Company Garden, Gun Hill and Lal Tibba, with the evening free on Mall Road. A half-day trip to Dhanaulti can be added." },
      { title: "Mussoorie to Rishikesh", detail: "Drive down to Rishikesh. Walk across Laxman Jhula and Ram Jhula, and attend the aarti at Triveni Ghat or Parmarth Niketan." },
      { title: "Rishikesh to Haridwar", detail: "Optional morning rafting, then drive to Haridwar. Visit Mansa Devi temple and join the Ganga Aarti at Har Ki Pauri." },
      { title: "Haridwar departure", detail: "Drop at Haridwar railway station, Dehradun or Jolly Grant Airport." },
    ],
    bestTime: "September to June",
    idealFor: ["Families", "Couples", "Weekend travellers"],
    destinations: ["mussoorie", "rishikesh", "haridwar", "dehradun", "dhanaulti"],
    featured: true,
  },
  {
    slug: "auli-chopta-tour-package",
    title: "Auli & Chopta Tour Package",
    shortTitle: "Auli & Chopta",
    category: "uttarakhand",
    nights: 5,
    days: 6,
    startCity: "Dehradun / Rishikesh",
    route: ["Rishikesh", "Joshimath", "Auli", "Chopta", "Tungnath"],
    image: IMAGES.meadow,
    summary:
      "Auli's ski slopes and ropeway with Chopta's meadows and the Tungnath–Chandrashila trek — Uttarakhand's best mountain views.",
    overview:
      "Auli and Chopta sit high in the Garhwal Himalaya and reward you with wide-open views of Nanda Devi and the Chaukhamba range. This six-day trip combines Auli's ropeway and Gorson Bugyal with the short trek to Tungnath, the highest Shiva temple in the world, and Chandrashila summit above it.",
    highlights: [
      "Auli ropeway and Gorson Bugyal meadows",
      "Tungnath temple and Chandrashila summit trek",
      "Snow from December to March, green meadows in summer",
      "Devprayag and Rudraprayag confluences en route",
    ],
    itinerary: [
      { title: "Dehradun / Rishikesh to Joshimath", detail: "Drive along the Alaknanda via Devprayag, Rudraprayag and Karnaprayag. Overnight at Joshimath or Auli." },
      { title: "Auli", detail: "Take the ropeway or drive up to Auli. Walk to Gorson Bugyal, try skiing in season and enjoy the Nanda Devi panorama." },
      { title: "Auli to Chopta", detail: "Drive via Chamoli and Gopeshwar through dense forest to Chopta. Evening walk in the meadows." },
      { title: "Tungnath – Chandrashila trek", detail: "Trek about 3.5 km to Tungnath temple and continue to Chandrashila for a 360-degree Himalayan view. Return to Chopta." },
      { title: "Chopta to Rishikesh", detail: "Drive down via Ukhimath and Rudraprayag. Evening by the Ganga in Rishikesh." },
      { title: "Rishikesh to Dehradun", detail: "Morning at leisure and drop at Dehradun, Haridwar or Jolly Grant Airport." },
    ],
    bestTime: "March to June and September to January",
    idealFor: ["Friends", "Couples", "Adventure seekers"],
    destinations: ["auli", "chopta", "rishikesh"],
    featured: true,
  },
  {
    slug: "nainital-tour-package",
    title: "Nainital Tour Package with Bhimtal & Sattal",
    shortTitle: "Nainital Lake Tour",
    category: "uttarakhand",
    nights: 3,
    days: 4,
    startCity: "Dehradun / Delhi",
    route: ["Nainital", "Bhimtal", "Sattal", "Naukuchiatal"],
    image: IMAGES.terraces,
    summary:
      "Boating on Naini Lake, Snow View Point and a full lake-district day around Bhimtal, Sattal and Naukuchiatal.",
    overview:
      "Nainital is the heart of the Kumaon hills and one of North India's favourite family holidays. Spend your days boating on Naini Lake, riding the ropeway to Snow View and exploring the quieter lakes nearby, with a private cab waiting whenever you are ready to move.",
    highlights: [
      "Boating on Naini Lake and a visit to Naina Devi temple",
      "Snow View Point, Tiffin Top and Mall Road",
      "Day trip to Bhimtal, Sattal and Naukuchiatal",
      "Optional Jim Corbett or Ranikhet extension",
    ],
    itinerary: [
      { title: "Drive to Nainital", detail: "Pick-up and drive to Nainital. Check in and spend the evening on Mall Road by the lake." },
      { title: "Nainital sightseeing", detail: "Naina Devi temple, boating, the ropeway to Snow View Point, Eco Cave Gardens and Tiffin Top." },
      { title: "Lake tour", detail: "Full-day excursion to Bhimtal, Sattal and Naukuchiatal with time for kayaking or a lakeside lunch." },
      { title: "Departure", detail: "Breakfast and return drive to Dehradun, Delhi or Kathgodam station." },
    ],
    bestTime: "March to June and October to December",
    idealFor: ["Families", "Couples", "Weekend travellers"],
    destinations: ["nainital"],
  },
  {
    slug: "uttarakhand-honeymoon-package",
    title: "Uttarakhand Honeymoon Package – Mussoorie, Dhanaulti & Rishikesh",
    shortTitle: "Uttarakhand Honeymoon",
    category: "uttarakhand",
    nights: 5,
    days: 6,
    startCity: "Dehradun",
    route: ["Mussoorie", "Dhanaulti", "Tehri", "Rishikesh"],
    image: IMAGES.honeymoon,
    summary:
      "A slow, scenic honeymoon through Mussoorie, the deodar forests of Dhanaulti, Tehri Lake and riverside Rishikesh.",
    overview:
      "Planned for couples who want views and quiet rather than a checklist. You start in Mussoorie, move to the cooler, calmer forests of Dhanaulti, stop at Tehri Lake for water sports and finish beside the Ganga in Rishikesh. A private cab stays with you throughout, so every day runs on your schedule.",
    highlights: [
      "Sunset at Lal Tibba and a stroll down Camel's Back Road",
      "Dhanaulti Eco Park and Surkanda Devi viewpoint",
      "Boating and water sports at Tehri Lake",
      "Riverside cafes and Ganga Aarti in Rishikesh",
      "Hotel booking assistance for honeymoon-friendly stays",
    ],
    itinerary: [
      { title: "Dehradun to Mussoorie", detail: "Pick-up and drive up to Mussoorie. Evening on Mall Road." },
      { title: "Mussoorie", detail: "Kempty Falls, Company Garden, George Everest viewpoint and sunset at Lal Tibba." },
      { title: "Mussoorie to Dhanaulti", detail: "A short forest drive to Dhanaulti. Visit the Eco Park and, if you like, climb to Surkanda Devi temple." },
      { title: "Dhanaulti – Tehri – Rishikesh", detail: "Drive to Tehri Lake for boating and water sports, then continue to Rishikesh." },
      { title: "Rishikesh", detail: "Rafting or a quiet morning by the river, cafes around Laxman Jhula and the evening aarti." },
      { title: "Departure", detail: "Drop at Dehradun, Haridwar or Jolly Grant Airport." },
    ],
    bestTime: "September to June",
    idealFor: ["Honeymooners", "Couples"],
    destinations: ["mussoorie", "dhanaulti", "tehri", "rishikesh"],
    featured: true,
  },
  {
    slug: "kashmir-holiday-package",
    title: "Kashmir Holiday Package – Srinagar, Gulmarg, Pahalgam & Sonamarg",
    shortTitle: "Best of Kashmir",
    category: "kashmir",
    nights: 5,
    days: 6,
    startCity: "Srinagar",
    route: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    image: IMAGES.kashmirLake,
    summary:
      "Houseboat stay on Dal Lake, the Gulmarg gondola, Pahalgam's valleys and a Sonamarg day trip in one complete Kashmir holiday.",
    overview:
      "This is the Kashmir most people dream about: a shikara ride at sunset, snow at Gulmarg, the Lidder river at Pahalgam and the glaciers of Sonamarg. Six days cover all four without packing and unpacking every night, and the plan works equally well for families, honeymooners and groups.",
    highlights: [
      "Shikara ride and optional houseboat stay on Dal Lake",
      "Gulmarg gondola, one of the highest cable cars in the world",
      "Aru, Betaab and Chandanwari valleys in Pahalgam",
      "Thajiwas glacier viewpoint at Sonamarg",
      "Mughal Gardens — Nishat, Shalimar and Chashme Shahi",
    ],
    itinerary: [
      { title: "Arrive Srinagar", detail: "Pick-up from Srinagar Airport. Check in to a houseboat or hotel and enjoy an evening shikara ride on Dal Lake." },
      { title: "Srinagar to Gulmarg", detail: "Drive to Gulmarg. Ride the gondola (tickets extra) and enjoy snow activities in season." },
      { title: "Gulmarg to Pahalgam", detail: "Drive through saffron fields at Pampore and apple orchards to Pahalgam. Evening by the Lidder river." },
      { title: "Pahalgam – Srinagar", detail: "Visit Aru Valley, Betaab Valley and Chandanwari by local union cab, then return to Srinagar." },
      { title: "Sonamarg day trip", detail: "Full-day excursion to Sonamarg, the Meadow of Gold, with a pony ride or walk towards Thajiwas glacier." },
      { title: "Mughal Gardens and departure", detail: "Visit Nishat and Shalimar gardens if time permits before your airport drop." },
    ],
    bestTime: "March to October; December to February for snow",
    idealFor: ["Families", "Honeymooners", "Groups"],
    destinations: ["kashmir", "srinagar", "gulmarg", "pahalgam", "sonamarg"],
    featured: true,
  },
  {
    slug: "shimla-manali-tour-package",
    title: "Shimla Manali Tour Package by Cab",
    shortTitle: "Shimla & Manali",
    category: "himachal",
    nights: 5,
    days: 6,
    startCity: "Dehradun / Delhi / Chandigarh",
    route: ["Shimla", "Kufri", "Kullu", "Manali", "Solang Valley"],
    image: IMAGES.himachal,
    summary:
      "Himachal's two favourite hill stations with Kufri, Kullu, Solang Valley and the Atal Tunnel, in a private cab door to door.",
    overview:
      "Colonial Shimla and snow-facing Manali make the most-booked Himachal itinerary for good reason. Our six-day plan breaks the long drive at Kullu, keeps a full day for Solang Valley and the Atal Tunnel, and leaves time for Old Manali's cafes and temples.",
    highlights: [
      "The Ridge, Mall Road and Jakhu temple in Shimla",
      "Kufri viewpoints and snow activities in winter",
      "Kullu valley drive along the Beas river",
      "Solang Valley and Atal Tunnel excursion",
      "Hadimba temple, Vashisht and Old Manali",
    ],
    itinerary: [
      { title: "Drive to Shimla", detail: "Pick-up and drive to Shimla. Evening walk on the Ridge and Mall Road." },
      { title: "Shimla and Kufri", detail: "Morning excursion to Kufri, then Jakhu temple and Christ Church in Shimla." },
      { title: "Shimla to Manali", detail: "Drive via Sundernagar, Pandoh Dam and Kullu valley along the Beas river." },
      { title: "Solang Valley and Atal Tunnel", detail: "Adventure activities at Solang and a drive through the Atal Tunnel to Sissu, subject to road conditions." },
      { title: "Manali local", detail: "Hadimba temple, Manu temple, Vashisht hot springs, Club House and the lanes of Old Manali." },
      { title: "Return", detail: "Drive back to Chandigarh, Delhi or Dehradun for your drop." },
    ],
    bestTime: "March to June and October to February",
    idealFor: ["Families", "Honeymooners", "Friends"],
    destinations: ["shimla", "manali"],
    featured: true,
  },
  {
    slug: "dharamshala-dalhousie-tour-package",
    title: "Dharamshala & Dalhousie Tour Package",
    shortTitle: "Dharamshala & Dalhousie",
    category: "himachal",
    nights: 4,
    days: 5,
    startCity: "Dehradun / Delhi / Pathankot",
    route: ["Dharamshala", "McLeod Ganj", "Dalhousie", "Khajjiar"],
    image: IMAGES.valley,
    summary:
      "McLeod Ganj monasteries, Dhauladhar views and the meadows of Khajjiar — the quieter side of Himachal Pradesh.",
    overview:
      "Dharamshala and Dalhousie are for travellers who prefer pine forests and slow mornings over crowds. Walk around the Dalai Lama temple complex in McLeod Ganj, watch the Dhauladhar range from one of the world's most scenic cricket stadiums and picnic in Khajjiar, often called the Mini Switzerland of India.",
    highlights: [
      "Dalai Lama temple complex and Bhagsu waterfall",
      "HPCA cricket stadium with Dhauladhar backdrop",
      "Khajjiar meadow and Dainkund peak",
      "Colonial churches and Gandhi Chowk in Dalhousie",
    ],
    itinerary: [
      { title: "Drive to Dharamshala", detail: "Pick-up and drive to Dharamshala. Check in and relax." },
      { title: "Dharamshala and McLeod Ganj", detail: "Dalai Lama temple, Bhagsu Nag temple and waterfall, St. John's Church and the cricket stadium." },
      { title: "Dharamshala to Dalhousie", detail: "Scenic drive to Dalhousie. Evening at Gandhi Chowk and Subhash Chowk." },
      { title: "Khajjiar excursion", detail: "Day trip to Khajjiar meadow and Dainkund peak, returning via Kalatop forest." },
      { title: "Return", detail: "Drive to Pathankot, Delhi or Dehradun for your drop." },
    ],
    bestTime: "March to June and September to December",
    idealFor: ["Families", "Couples", "Friends"],
    destinations: ["dharamshala", "dalhousie"],
  },
  {
    slug: "mathura-vrindavan-agra-tour-package",
    title: "Mathura, Vrindavan & Agra Tour Package",
    shortTitle: "Mathura · Vrindavan · Agra",
    category: "pilgrimage",
    nights: 2,
    days: 3,
    startCity: "Delhi / Dehradun",
    route: ["Mathura", "Vrindavan", "Agra", "Fatehpur Sikri"],
    image: IMAGES.taj,
    summary:
      "Krishna Janmabhoomi, Banke Bihari and Prem Mandir with sunrise at the Taj Mahal — a short spiritual and heritage break.",
    overview:
      "Three days are enough to see the land of Lord Krishna and India's most famous monument. Visit the main temples of Mathura and Vrindavan on day one, watch the Taj Mahal at sunrise on day two and return via Fatehpur Sikri or straight down the expressway.",
    highlights: [
      "Shri Krishna Janmabhoomi and Vishram Ghat in Mathura",
      "Banke Bihari temple, ISKCON and Prem Mandir in Vrindavan",
      "Taj Mahal and Agra Fort",
      "Optional Fatehpur Sikri or Gokul visit",
    ],
    itinerary: [
      { title: "Delhi to Mathura and Vrindavan", detail: "Drive via the Yamuna Expressway. Visit Krishna Janmabhoomi and Vishram Ghat, then Banke Bihari, ISKCON and the evening light show at Prem Mandir." },
      { title: "Vrindavan to Agra", detail: "Drive to Agra. Visit the Taj Mahal (closed on Fridays), Agra Fort and local markets." },
      { title: "Agra to Delhi", detail: "Optional visit to Fatehpur Sikri or Itimad-ud-Daulah before the return drive and drop." },
    ],
    bestTime: "October to March",
    idealFor: ["Families", "Senior citizens", "Weekend travellers"],
    destinations: ["mathura", "vrindavan", "agra", "delhi"],
    featured: true,
  },
];

export const packageInclusions = [
  "Private, well-maintained vehicle for the full itinerary",
  "Experienced, courteous driver familiar with the route",
  "Pick-up and drop at airport, railway station or hotel",
  "Fuel, driver allowance, toll and state taxes as per quote",
  "Hotel booking assistance in your preferred category",
  "24×7 on-trip phone support",
];

export const packageExclusions = [
  "Air or train tickets",
  "Entry tickets, ropeway, gondola, pony, palki and helicopter charges",
  "Meals not mentioned in your confirmed quote",
  "Personal expenses, tips and travel insurance",
  "Anything not listed under inclusions",
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export function durationLabel(p: Pick<TourPackage, "nights" | "days">) {
  return `${p.nights} Nights / ${p.days} Days`;
}

/* -------------------------------------------------------------------------- */
/*  Destinations                                                              */
/* -------------------------------------------------------------------------- */

export type RegionId = "uttarakhand" | "jammu-kashmir" | "himachal" | "delhi-braj";

export const regions: { id: RegionId; label: string; blurb: string }[] = [
  { id: "uttarakhand", label: "Uttarakhand", blurb: "Our home state — dhams, hill stations, lakes and the Ganga." },
  { id: "jammu-kashmir", label: "Jammu & Kashmir", blurb: "Vaishno Devi, Dal Lake and the high valleys of Kashmir." },
  { id: "himachal", label: "Himachal Pradesh", blurb: "Pine forests, colonial towns and snow-facing valleys." },
  { id: "delhi-braj", label: "Delhi, Agra & Braj", blurb: "Capital sights, the Taj Mahal and Krishna's homeland." },
];

export type Destination = {
  slug: string;
  name: string;
  region: RegionId;
  state: string;
  image: string;
  tagline: string;
  about: string;
  attractions: string[];
  bestTime: string;
};

export const destinations: Destination[] = [
  {
    slug: "dehradun",
    name: "Dehradun",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.sonamarg,
    tagline: "Gateway to the Garhwal Himalaya",
    about:
      "Dehradun is the capital of Uttarakhand and our home base on GMS Road. Set in the Doon Valley between the Ganga and the Yamuna, it is the starting point for Mussoorie, Rishikesh, Haridwar and the Char Dham Yatra, with Jolly Grant Airport and a major railway station for easy arrivals.",
    attractions: ["Robber's Cave (Guchhupani)", "Sahastradhara", "Tapkeshwar Temple", "Forest Research Institute", "Mindrolling Monastery", "Malsi Deer Park"],
    bestTime: "All year; March to June and September to November are most pleasant",
  },
  {
    slug: "mussoorie",
    name: "Mussoorie",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.mussoorie,
    tagline: "The Queen of the Hills",
    about:
      "A short drive above Dehradun, Mussoorie is North India's best-loved hill station. Colonial-era promenades, waterfalls and long views over the Doon Valley make it perfect for weekend trips, family holidays and honeymoons.",
    attractions: ["Kempty Falls", "Gun Hill", "Mall Road", "Lal Tibba", "Company Garden", "George Everest Peak"],
    bestTime: "March to June and September to December",
  },
  {
    slug: "haridwar",
    name: "Haridwar",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.gangaAarti,
    tagline: "Where the Ganga meets the plains",
    about:
      "Haridwar is one of the seven holiest cities in India and the traditional starting point of the Char Dham Yatra. Pilgrims come for a dip at Har Ki Pauri and stay for the evening Ganga Aarti, when hundreds of lamps float down the river.",
    attractions: ["Har Ki Pauri", "Ganga Aarti", "Mansa Devi Temple", "Chandi Devi Temple", "Shantikunj", "Bharat Mata Mandir"],
    bestTime: "October to April",
  },
  {
    slug: "rishikesh",
    name: "Rishikesh",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.rafting,
    tagline: "Yoga capital and rafting hub",
    about:
      "Rishikesh blends ashrams and adventure on the banks of the Ganga. Walk the suspension bridges, join a yoga class, go white-water rafting or simply sit at Triveni Ghat for the evening aarti.",
    attractions: ["Laxman Jhula", "Ram Jhula", "Triveni Ghat", "Parmarth Niketan", "Neelkanth Mahadev Temple", "River rafting at Shivpuri"],
    bestTime: "September to June; rafting is closed in monsoon",
  },
  {
    slug: "dhanaulti",
    name: "Dhanaulti",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.terraces,
    tagline: "Quiet deodar forests beyond Mussoorie",
    about:
      "Dhanaulti is a peaceful alternative to Mussoorie, surrounded by deodar, oak and rhododendron forest. It sees snowfall most winters and is a favourite for couples and families who want cool air without the crowds.",
    attractions: ["Eco Park", "Surkanda Devi Temple", "Dashavatar Temple", "Apple orchards", "Camping and adventure parks"],
    bestTime: "March to June; December to February for snow",
  },
  {
    slug: "tehri",
    name: "Tehri",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.valley,
    tagline: "Lake, dam and floating huts",
    about:
      "New Tehri overlooks one of Asia's largest reservoirs. Tehri Lake has grown into a water-sports destination with jet skiing, boating and floating huts, and pairs well with Dhanaulti, Kanatal or Rishikesh.",
    attractions: ["Tehri Lake", "Tehri Dam viewpoint", "Dobra–Chanthi Bridge", "Floating huts", "Kanatal"],
    bestTime: "September to June",
  },
  {
    slug: "chopta",
    name: "Chopta",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.meadow,
    tagline: "Meadows below Tungnath",
    about:
      "Chopta is a high meadow ringed by forest in the Kedarnath Wildlife Sanctuary, and the base for the trek to Tungnath temple and Chandrashila summit. It is one of the easiest places in Uttarakhand to see a wide Himalayan panorama.",
    attractions: ["Tungnath Temple", "Chandrashila summit", "Deoria Tal", "Ukhimath", "Rohini Bugyal"],
    bestTime: "March to June and September to January",
  },
  {
    slug: "auli",
    name: "Auli",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.skiing,
    tagline: "Ski slopes facing Nanda Devi",
    about:
      "Auli is India's best-known ski resort, set on slopes above Joshimath with views of Nanda Devi. In winter it is covered in snow; in summer it turns into rolling green bugyals.",
    attractions: ["Auli Ropeway", "Gorson Bugyal", "Auli Artificial Lake", "Joshimath Narsingh Temple", "Skiing in winter"],
    bestTime: "December to March for snow; April to June for meadows",
  },
  {
    slug: "nainital",
    name: "Nainital",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.terraces,
    tagline: "The lake district of Kumaon",
    about:
      "Built around the pear-shaped Naini Lake, Nainital is the most popular hill station in Kumaon. Boating, the ropeway to Snow View and nearby lakes such as Bhimtal and Sattal keep families busy for days.",
    attractions: ["Naini Lake", "Naina Devi Temple", "Snow View Point", "Tiffin Top", "Bhimtal", "Sattal"],
    bestTime: "March to June and October to December",
  },
  {
    slug: "char-dham",
    name: "Char Dham",
    region: "uttarakhand",
    state: "Uttarakhand",
    image: IMAGES.kedarnath,
    tagline: "Yamunotri · Gangotri · Kedarnath · Badrinath",
    about:
      "The Char Dham of Uttarakhand are four Himalayan shrines visited in a single yatra: Yamunotri, Gangotri, Kedarnath and Badrinath. The temples open around late April or May and close around Diwali, and a private cab with an experienced hill driver is the most comfortable way to complete the circuit.",
    attractions: ["Yamunotri Temple", "Gangotri Temple", "Kedarnath Temple", "Badrinath Temple", "Mana Village", "Devprayag"],
    bestTime: "May to June and September to October",
  },
  {
    slug: "jammu",
    name: "Jammu",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.ghats,
    tagline: "The City of Temples",
    about:
      "Jammu is the winter capital of Jammu & Kashmir and the rail gateway for Vaishno Devi. Its old city is dotted with temples, and it is the natural start for trips to Katra, Patnitop and onwards to Kashmir.",
    attractions: ["Raghunath Temple", "Bahu Fort", "Bagh-e-Bahu", "Mubarak Mandi Palace", "Ranbireshwar Temple"],
    bestTime: "October to March",
  },
  {
    slug: "katra",
    name: "Katra",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.sonamarg,
    tagline: "Base camp for Mata Vaishno Devi",
    about:
      "Katra is the base town for the trek to the Mata Vaishno Devi shrine in the Trikuta hills. Millions of devotees make the journey every year, with pony, palki, battery car and helicopter services available for those who need them.",
    attractions: ["Mata Vaishno Devi Bhawan", "Ardhkuwari", "Bhairon Temple", "Banganga", "Shiv Khori", "Patnitop"],
    bestTime: "March to June and September to November",
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.kashmirLake,
    tagline: "Paradise on Earth",
    about:
      "The Kashmir Valley combines lakes, gardens, meadows and glaciers within a few hours' drive of each other. A typical holiday covers Srinagar, Gulmarg, Pahalgam and Sonamarg, with a night or two on a Dal Lake houseboat.",
    attractions: ["Dal Lake", "Gulmarg Gondola", "Pahalgam valleys", "Sonamarg", "Mughal Gardens", "Doodhpathri"],
    bestTime: "March to October; December to February for snow",
  },
  {
    slug: "srinagar",
    name: "Srinagar",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.shikara,
    tagline: "Houseboats and Mughal gardens",
    about:
      "Srinagar, the summer capital, sits around Dal and Nigeen lakes. Stay on a carved cedar houseboat, glide past floating markets in a shikara and walk through terraced Mughal gardens.",
    attractions: ["Dal Lake", "Nishat Bagh", "Shalimar Bagh", "Shankaracharya Temple", "Hazratbal", "Tulip Garden (spring)"],
    bestTime: "April to October",
  },
  {
    slug: "gulmarg",
    name: "Gulmarg",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.skiing,
    tagline: "Meadow of Flowers and winter snow",
    about:
      "Gulmarg is a high meadow famous for its gondola and for some of the best skiing in Asia. In summer the slopes are carpeted with wildflowers and host one of the world's highest golf courses.",
    attractions: ["Gulmarg Gondola", "Apharwat Peak", "Khilanmarg", "St. Mary's Church", "Skiing and snowboarding"],
    bestTime: "December to March for snow; May to September for meadows",
  },
  {
    slug: "pahalgam",
    name: "Pahalgam",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.sonamarg,
    tagline: "The Valley of Shepherds",
    about:
      "Pahalgam lies along the Lidder river, surrounded by pine forest and snow peaks. It is the base for Aru and Betaab valleys and one of the starting points of the Amarnath Yatra.",
    attractions: ["Betaab Valley", "Aru Valley", "Chandanwari", "Baisaran", "Lidder River"],
    bestTime: "April to October",
  },
  {
    slug: "sonamarg",
    name: "Sonamarg",
    region: "jammu-kashmir",
    state: "Jammu & Kashmir",
    image: IMAGES.sonamarg,
    tagline: "The Meadow of Gold",
    about:
      "Sonamarg is an alpine valley on the Srinagar–Leh road, known for its glaciers and trout streams. Most travellers visit as a day trip from Srinagar to see Thajiwas glacier.",
    attractions: ["Thajiwas Glacier", "Zero Point", "Sindh River", "Baltal Valley", "Krishnasar Lake trek"],
    bestTime: "April to October",
  },
  {
    slug: "shimla",
    name: "Shimla",
    region: "himachal",
    state: "Himachal Pradesh",
    image: IMAGES.himachal,
    tagline: "The colonial summer capital",
    about:
      "Shimla, the capital of Himachal Pradesh, was once the summer capital of British India. The Ridge, Mall Road and the Kalka–Shimla toy train still give the town its old-world charm.",
    attractions: ["The Ridge", "Mall Road", "Jakhu Temple", "Kufri", "Christ Church", "Viceregal Lodge"],
    bestTime: "March to June and December to February",
  },
  {
    slug: "manali",
    name: "Manali",
    region: "himachal",
    state: "Himachal Pradesh",
    image: IMAGES.himachal,
    tagline: "Snow, rivers and the Atal Tunnel",
    about:
      "Manali sits at the head of the Kullu valley on the Beas river. It is Himachal's adventure capital, with Solang Valley, the Atal Tunnel and Rohtang Pass close by.",
    attractions: ["Solang Valley", "Atal Tunnel and Sissu", "Hadimba Temple", "Old Manali", "Vashisht", "Rohtang Pass (seasonal)"],
    bestTime: "March to June and October to February",
  },
  {
    slug: "dharamshala",
    name: "Dharamshala",
    region: "himachal",
    state: "Himachal Pradesh",
    image: IMAGES.valley,
    tagline: "Little Lhasa under the Dhauladhars",
    about:
      "Dharamshala and neighbouring McLeod Ganj are home to the Dalai Lama and a large Tibetan community. Monasteries, cafes and the Triund trek sit beneath the wall of the Dhauladhar range.",
    attractions: ["Dalai Lama Temple Complex", "McLeod Ganj", "Bhagsu Waterfall", "HPCA Cricket Stadium", "Triund Trek", "Kangra Fort"],
    bestTime: "March to June and September to December",
  },
  {
    slug: "dalhousie",
    name: "Dalhousie",
    region: "himachal",
    state: "Himachal Pradesh",
    image: IMAGES.terraces,
    tagline: "Pine-covered hills and Khajjiar",
    about:
      "Dalhousie is spread over five hills in Chamba district and retains its Scottish and Victorian architecture. Nearby Khajjiar, a meadow ringed by deodar forest, is a highlight of every visit.",
    attractions: ["Khajjiar", "Dainkund Peak", "Kalatop Wildlife Sanctuary", "St. John's Church", "Panchpula"],
    bestTime: "March to June and October to December",
  },
  {
    slug: "mathura",
    name: "Mathura",
    region: "delhi-braj",
    state: "Uttar Pradesh",
    image: IMAGES.ghats,
    tagline: "Birthplace of Lord Krishna",
    about:
      "Mathura, on the banks of the Yamuna, is revered as the birthplace of Lord Krishna. Its ghats and temples are busiest during Janmashtami and Holi, and it pairs naturally with Vrindavan and Agra.",
    attractions: ["Shri Krishna Janmabhoomi", "Dwarkadhish Temple", "Vishram Ghat", "Gokul", "Govardhan Hill"],
    bestTime: "October to March",
  },
  {
    slug: "vrindavan",
    name: "Vrindavan",
    region: "delhi-braj",
    state: "Uttar Pradesh",
    image: IMAGES.ghats,
    tagline: "Town of a thousand temples",
    about:
      "Vrindavan is where Lord Krishna is believed to have spent his childhood. Devotees visit Banke Bihari, ISKCON and the illuminated Prem Mandir, usually together with Mathura.",
    attractions: ["Banke Bihari Temple", "Prem Mandir", "ISKCON Temple", "Nidhivan", "Radha Raman Temple"],
    bestTime: "October to March",
  },
  {
    slug: "agra",
    name: "Agra",
    region: "delhi-braj",
    state: "Uttar Pradesh",
    image: IMAGES.taj,
    tagline: "Home of the Taj Mahal",
    about:
      "Agra was the Mughal capital and holds three UNESCO World Heritage Sites. The Taj Mahal at sunrise is unforgettable, and Agra Fort and Fatehpur Sikri complete the story.",
    attractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Itimad-ud-Daulah", "Mehtab Bagh"],
    bestTime: "October to March",
  },
  {
    slug: "delhi",
    name: "Delhi",
    region: "delhi-braj",
    state: "Delhi",
    image: IMAGES.delhi,
    tagline: "The capital, old and new",
    about:
      "Delhi is the arrival point for most North India trips. We run regular cabs between Delhi and Dehradun, Haridwar, Rishikesh and Mussoorie, and arrange Delhi sightseeing and onward tours to Agra and Mathura.",
    attractions: ["India Gate", "Red Fort", "Qutub Minar", "Lotus Temple", "Akshardham", "Humayun's Tomb"],
    bestTime: "October to March",
  },
];

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function packagesForDestination(slug: string) {
  return packages.filter((p) => p.destinations.includes(slug));
}

/* -------------------------------------------------------------------------- */
/*  Fleet, services, themes, reasons, FAQs                                    */
/* -------------------------------------------------------------------------- */

export const fleet = [
  { name: "Sedan", models: "Swift Dzire, Etios or similar", seats: "4 passengers", bestFor: "Solo travellers, couples and airport transfers", bags: "2–3 bags" },
  { name: "Ertiga", models: "Maruti Suzuki Ertiga", seats: "6 passengers", bestFor: "Small families on hill routes", bags: "3–4 bags" },
  { name: "Innova Crysta", models: "Toyota Innova Crysta", seats: "6–7 passengers", bestFor: "Char Dham Yatra and long outstation trips", bags: "4–5 bags" },
  { name: "SUV", models: "Scorpio, XUV or similar", seats: "6–7 passengers", bestFor: "Mountain roads and adventure trips", bags: "4–5 bags" },
  { name: "Tempo Traveller", models: "12 to 17 seater", seats: "12–17 passengers", bestFor: "Group tours, weddings and corporate outings", bags: "Roof carrier / rear boot" },
] as const;

export const taxiServices = [
  { title: "Airport Pick & Drop", text: "Jolly Grant Airport (Dehradun) transfers to Dehradun, Mussoorie, Rishikesh and Haridwar, timed to your flight." },
  { title: "Railway Station Pick & Drop", text: "Meet-and-greet at Dehradun and Haridwar stations with help for luggage and elders." },
  { title: "Local Sightseeing Tours", text: "Half-day and full-day cabs for Dehradun, Mussoorie, Rishikesh and Haridwar sightseeing." },
  { title: "Outstation Taxi Service", text: "One-way and round-trip cabs across Uttarakhand, Himachal, Jammu & Kashmir, Delhi and Agra." },
  { title: "Tempo Traveller & Cab Rental", text: "12 to 17 seater Tempo Travellers and multi-day cab hire for groups and events." },
  { title: "Corporate Travel", text: "Employee transport, offsites and guest transfers with punctual, uniformed drivers." },
] as const;

export const allServices = [
  "Airport Pick & Drop",
  "Railway Station Pick & Drop",
  "Local Sightseeing Tours",
  "Outstation Taxi Service",
  "Char Dham Yatra Packages",
  "Do Dham & Kedarnath Tours",
  "Mussoorie, Rishikesh & Haridwar Tours",
  "Jammu, Katra & Vaishno Devi Tours",
  "Kashmir Holiday Packages",
  "Himachal Pradesh Tour Packages",
  "Mathura, Vrindavan & Agra Tours",
  "Family Tours",
  "Honeymoon Packages",
  "Group Tours",
  "Corporate Travel",
  "Hotel Booking Assistance",
  "Tempo Traveller & Cab Rental",
] as const;

export const popularRoutes = [
  { from: "Dehradun", to: "Mussoorie", slug: "mussoorie" },
  { from: "Dehradun", to: "Rishikesh", slug: "rishikesh" },
  { from: "Dehradun", to: "Haridwar", slug: "haridwar" },
  { from: "Dehradun", to: "Delhi", slug: "delhi" },
  { from: "Dehradun", to: "Dhanaulti", slug: "dhanaulti" },
  { from: "Dehradun", to: "Tehri", slug: "tehri" },
  { from: "Dehradun", to: "Nainital", slug: "nainital" },
  { from: "Dehradun", to: "Chopta", slug: "chopta" },
  { from: "Dehradun", to: "Auli", slug: "auli" },
  { from: "Dehradun", to: "Shimla", slug: "shimla" },
  { from: "Dehradun", to: "Manali", slug: "manali" },
  { from: "Dehradun", to: "Agra", slug: "agra" },
] as const;

export const themes = [
  { title: "Pilgrimage Tours", text: "Char Dham, Kedarnath, Vaishno Devi and Braj yatra.", href: "/tour-packages#pilgrimage", image: IMAGES.gangaAarti },
  { title: "Family Holidays", text: "Short drives, comfortable cabs and child-friendly plans.", href: "/tour-packages#uttarakhand", image: IMAGES.mussoorie },
  { title: "Honeymoon Packages", text: "Mussoorie, Kashmir and Manali for two.", href: "/tour-packages/uttarakhand-honeymoon-package", image: IMAGES.honeymoon },
  { title: "Adventure Trips", text: "Rafting, skiing, Chopta and Tungnath treks.", href: "/tour-packages/auli-chopta-tour-package", image: IMAGES.rafting },
  { title: "Group Tours", text: "Tempo Travellers for friends, societies and offices.", href: "/taxi-service#fleet", image: IMAGES.trekking },
  { title: "Weekend Getaways", text: "Two and three-day breaks from Dehradun and Delhi.", href: "/destinations", image: IMAGES.valley },
] as const;

export const reasons = [
  { title: "Trusted Travel Partner", text: "A Dehradun-based team that plans, drives and supports your trip from start to finish." },
  { title: "Experienced & Courteous Drivers", text: "Drivers who know hill roads, yatra routes and local conditions in every season." },
  { title: "Clean & Well-Maintained Vehicles", text: "Sedans, Ertigas, Innova Crystas, SUVs and Tempo Travellers serviced before every trip." },
  { title: "Affordable & Transparent Pricing", text: "A clear written quote before you book, with no surprise charges on the road." },
  { title: "Customized Tour Packages", text: "Every itinerary is adjusted to your dates, group size, budget and pace." },
  { title: "On-Time Service", text: "Punctual pick-ups for flights, trains and early-morning darshan." },
  { title: "24×7 Customer Support", text: "Call or WhatsApp us at any hour, before and during your journey." },
] as const;

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "Where is Mountain Miles Holiday located?",
    a: "Our office is on GMS Road, Dehradun, Uttarakhand. We provide pick-up from anywhere in Dehradun, Jolly Grant Airport, Dehradun and Haridwar railway stations, Rishikesh, Mussoorie and Delhi.",
  },
  {
    q: "Which destinations do you cover?",
    a: "We run taxis and tour packages for Dehradun, Mussoorie, Haridwar, Rishikesh, Dhanaulti, Tehri, Chopta, Auli, Nainital and Char Dham in Uttarakhand; Jammu, Katra, Srinagar, Gulmarg, Pahalgam and Sonamarg in Jammu & Kashmir; Shimla, Manali, Dharamshala and Dalhousie in Himachal Pradesh; and Mathura, Vrindavan, Agra and Delhi.",
  },
  {
    q: "Which vehicles can I book?",
    a: "Our fleet includes Sedans, Ertiga, Innova Crysta, SUVs and 12 to 17 seater Tempo Travellers, so we can serve solo travellers, families, large groups and corporate trips.",
  },
  {
    q: "How do I book a taxi or a tour package?",
    a: "Call or WhatsApp +91 91940 98341 with your travel dates, pick-up point and number of travellers. We share a clear quote, and your booking is confirmed once you approve it.",
  },
  {
    q: "Can you customise a package for my dates and budget?",
    a: "Yes. Every package on this website is a starting point. We adjust the route, number of days, hotel category and vehicle to match your group and budget.",
  },
  {
    q: "What is the best time for the Char Dham Yatra?",
    a: "The temples usually open in late April or May and close around Diwali. May to June and September to October are the most comfortable months; July and August see heavy monsoon rain.",
  },
  {
    q: "Do you provide airport and railway station transfers?",
    a: "Yes. We provide pick-up and drop for Jolly Grant Airport, Dehradun railway station and Haridwar railway station at any hour, along with transfers to and from Delhi.",
  },
  {
    q: "Do you help with hotel bookings?",
    a: "Yes. We assist with hotel bookings across all the destinations we serve, from budget stays to premium hotels and Kashmir houseboats.",
  },
];

export const taxiFaqs: Faq[] = [
  {
    q: "How are taxi fares calculated?",
    a: "Fares depend on the vehicle, distance, number of days and season. We share an all-clear written quote before you book so you know exactly what is included.",
  },
  {
    q: "Do you offer one-way cabs from Dehradun?",
    a: "Yes. One-way and round-trip cabs are available from Dehradun to Delhi, Haridwar, Rishikesh, Mussoorie, Nainital, Shimla, Manali and other cities.",
  },
  {
    q: "Is a Tempo Traveller available for Char Dham Yatra?",
    a: "Yes. 12 to 17 seater Tempo Travellers are available for Char Dham, Do Dham and group tours. Please book early for the May–June peak season.",
  },
  {
    q: "Are your drivers experienced on hill roads?",
    a: "All our drivers regularly drive in Uttarakhand, Himachal and Kashmir and are familiar with mountain roads, weather conditions and yatra routes.",
  },
  {
    q: "Can I book a taxi at night or at short notice?",
    a: "Our support line is open 24×7. Call or WhatsApp +91 91940 98341 and we will arrange the earliest available vehicle.",
  },
];
