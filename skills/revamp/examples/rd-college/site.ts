export const college = {
  name: "RD National College of Arts and Science",
  phone: "+91 73737 47474",
  phoneHref: "tel:+917373747474",
  whatsapp: "917373747474",
  instagram: "https://www.instagram.com/rdnationalcollegeerode",
  address: ["Chinniyampalayam Pirivu", "Karur Main Road", "Erode 638104, Tamil Nadu"],
  mapEmbed:
    "https://www.google.com/maps?q=RD+National+College+of+Arts+and+Science,+Chinniyampalayam,+Karur+Main+Road,+Erode&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=RD+National+College+of+Arts+and+Science+Erode",
};

export const nav = [
  { href: "/courses", label: "Courses and fees" },
  { href: "/campus", label: "Campus" },
  { href: "/life", label: "Student life" },
  { href: "/about", label: "People" },
];

/* ---------- Courses ---------- */

export type Level = "UG" | "PG" | "PhD";
export type Field = "Computing" | "Commerce" | "Management" | "Media and fashion" | "English";

export const levelNames: Record<Level, string> = {
  UG: "Undergraduate",
  PG: "Postgraduate",
  PhD: "Doctoral",
};

export const fields: { name: Field; photo: string; alt: string }[] = [
  { name: "Computing", photo: "/photos/imac-lab.jpg", alt: "Students writing code in the iMac lab" },
  { name: "Commerce", photo: "/photos/library.jpg", alt: "Two students reading between the library shelves" },
  { name: "Management", photo: "/photos/student-crew.jpg", alt: "A student team outdoors holding up laptops and equipment" },
  { name: "Media and fashion", photo: "/photos/sewing-lab.jpg", alt: "A student at an industrial sewing machine" },
  { name: "English", photo: "/photos/under-the-trees.jpg", alt: "An open-air gathering under the campus trees" },
];

export const courses: { degree: string; subject: string; level: Level; field: Field }[] = [
  { degree: "B.Sc", subject: "Computer Science", level: "UG", field: "Computing" },
  { degree: "B.Sc", subject: "Information Technology", level: "UG", field: "Computing" },
  { degree: "B.Sc", subject: "Artificial Intelligence and Data Science", level: "UG", field: "Computing" },
  { degree: "B.Sc", subject: "Cyber Security", level: "UG", field: "Computing" },
  { degree: "B.C.A", subject: "Computer Applications", level: "UG", field: "Computing" },
  { degree: "M.Sc", subject: "Computer Science", level: "PG", field: "Computing" },
  { degree: "M.C.A", subject: "Computer Applications", level: "PG", field: "Computing" },
  { degree: "Ph.D", subject: "Computer Science", level: "PhD", field: "Computing" },
  { degree: "B.Com", subject: "Commerce", level: "UG", field: "Commerce" },
  { degree: "B.Com", subject: "Computer Application", level: "UG", field: "Commerce" },
  { degree: "B.Com", subject: "Professional Accounting", level: "UG", field: "Commerce" },
  { degree: "B.Com", subject: "Accounting and Finance", level: "UG", field: "Commerce" },
  { degree: "M.Com", subject: "Computer Application", level: "PG", field: "Commerce" },
  { degree: "Ph.D", subject: "Commerce", level: "PhD", field: "Commerce" },
  { degree: "B.B.A", subject: "Business Administration", level: "UG", field: "Management" },
  { degree: "Ph.D", subject: "Management", level: "PhD", field: "Management" },
  { degree: "B.Sc", subject: "Visual Communication", level: "UG", field: "Media and fashion" },
  { degree: "B.Sc", subject: "Costume Design and Fashion", level: "UG", field: "Media and fashion" },
  { degree: "M.Sc", subject: "Visual Communication", level: "PG", field: "Media and fashion" },
  { degree: "B.A", subject: "English Literature", level: "UG", field: "English" },
  { degree: "M.A", subject: "English Literature", level: "PG", field: "English" },
];

export const fees = { UG: 20000, PG: 4950, bus: 6000, hostelMonth: 6000 };

/* ---------- The board: sixteen places, in walking order ---------- */

export type Place = {
  name: string;
  text: string;
  href: string;
  link: string;
  photo?: string;
  focus?: string;
  alt?: string;
  big?: string;
  small?: string;
};

export const places: Place[] = [
  {
    name: "Main gate",
    photo: "/photos/main-gate.jpg",
    focus: "50% 22%",
    alt: "The college building with its red rooftop sign and palm trees",
    text: "Brick, blue glass and a row of palms on Karur Main Road. Everyone starts here.",
    href: "/visit",
    link: "Get directions",
  },
  {
    name: "iLand",
    photo: "/photos/imac-lab.jpg",
    alt: "Students at rows of iMacs",
    text: "A whole lab of iMacs. You may never want to open your own laptop again.",
    href: "/campus#iland",
    link: "See the lab",
  },
  {
    name: "Library",
    photo: "/photos/library.jpg",
    alt: "Two students reading between library shelves",
    text: "Tall shelves, long tables, and the one spot where nobody asks you to dance.",
    href: "/campus#library",
    link: "See the library",
  },
  {
    name: "Courses",
    big: "21",
    small: "courses to pick from",
    text: "13 undergraduate, 5 postgraduate and 3 doctoral. Take your time over this one.",
    href: "/courses",
    link: "Browse courses",
  },
  {
    name: "Sewing lab",
    photo: "/photos/sewing-lab.jpg",
    alt: "A student working at an industrial sewing machine",
    text: "Costume design students get industrial machines, so the first seam is the scary one.",
    href: "/campus#sewing-lab",
    link: "See the lab",
  },
  {
    name: "Board game arena",
    photo: "/photos/board-game-table.jpg",
    alt: "A large strategy board game set up in front of a painted map wall",
    text: "A room with a map painted across the wall and a war on the table. Yes, it is on campus.",
    href: "/campus#board-game-arena",
    link: "See the arena",
  },
  {
    name: "Shooting floor",
    photo: "/photos/shooting-floor.jpg",
    alt: "A film studio with a full green screen and lights",
    text: "Wall-to-wall green screen. Film yourself on the moon, then be back for lunch.",
    href: "/campus#shooting-floor",
    link: "See the studio",
  },
  {
    name: "Vis-Com lab",
    photo: "/photos/viscom-shoot.jpg",
    alt: "Visual communication students lighting a scene on a studio floor",
    text: "Cameras, lights and people lying on the floor to get the angle.",
    href: "/campus#shooting-floor",
    link: "See what they make",
  },
  {
    name: "RaDar stage",
    photo: "/photos/radar-silhouette.jpg",
    alt: "Dancers in silhouette against red stage lights",
    text: "The cultural night. Smoke, spotlights and that quiet classmate who can really dance.",
    href: "/life",
    link: "See RaDar",
  },
  {
    name: "Bus stop",
    big: "₹6,000",
    small: "a semester",
    text: "The buses are yellow and very hard to miss. You have no excuse for being late.",
    href: "/courses#fees",
    link: "See all fees",
  },
  {
    name: "Cafeteria",
    photo: "/photos/dosa.jpg",
    alt: "A folded masala dosa with chutney and sambar",
    text: "You land here hungry. Tea is ₹10 and a masala dosa is ₹30. Stay a turn.",
    href: "/life#cafeteria",
    link: "Read the menu",
  },
  {
    name: "Let’s Meat & Eat",
    photo: "/photos/meat-and-eat.jpg",
    alt: "The bright red entrance of Let’s Meat & Eat",
    text: "The red door with the moustache next to it. Go in for the grill.",
    href: "/life#cafeteria",
    link: "See where to eat",
  },
  {
    name: "Under the trees",
    photo: "/photos/under-the-trees.jpg",
    alt: "A crowd of students seated under spreading green trees",
    text: "The best hall on campus has no walls and grows its own roof.",
    href: "/life",
    link: "See student life",
  },
  {
    name: "Turf",
    photo: "/photos/turf.jpg",
    alt: "A floodlit artificial football pitch at night",
    text: "Football and box cricket under floodlights, open until 11 at night on weekdays.",
    href: "/life#turf",
    link: "Book the turf",
  },
  {
    name: "Hostel",
    big: "₹6,000",
    small: "a month",
    text: "Stay on and the walk to class gets very short.",
    href: "/courses#fees",
    link: "Work out your fees",
  },
  {
    name: "Dinosaur park",
    photo: "/photos/dino-park.jpg",
    alt: "A model park with toy dinosaurs and a rope bridge",
    text: "It is small, it has a rope bridge, and we have no further explanation.",
    href: "/campus#dinosaur-park",
    link: "Meet the dinosaurs",
  },
];

/* ---------- Campus rooms ---------- */

export const rooms = [
  {
    id: "iland",
    name: "iLand",
    photo: "/photos/imac-lab.jpg",
    second: "/photos/imac-lab-opening.jpg",
    alt: "Students coding on iMacs in the iLand lab",
    secondAlt: "Students and staff cutting the ribbon at the iLand opening",
    text: "The Apple lab. Rows of iMacs where students build and test apps. Students and staff cut the ribbon together.",
  },
  {
    id: "board-game-arena",
    name: "Board game arena",
    photo: "/photos/board-game-room.jpg",
    second: "/photos/board-game-wall.jpg",
    alt: "The arena with red and yellow chairs around game tables",
    secondAlt: "The painted map covering the arena wall",
    text: "Red and yellow chairs, house banners, and a map painted across an entire wall. Planning, bargaining and losing gracefully are all useful after college too.",
  },
  {
    id: "shooting-floor",
    name: "Shooting floor and Vis-Com lab",
    photo: "/photos/shooting-floor.jpg",
    second: "/photos/viscom-shoot.jpg",
    alt: "A green-screen studio with lights and tripods",
    secondAlt: "Students shooting a dramatic scene lit by a single panel",
    text: "A full green-screen studio with lights and an acoustic ceiling. Visual communication students plan, light, shoot and cut their own work here.",
  },
  {
    id: "sewing-lab",
    name: "Sewing lab",
    photo: "/photos/sewing-lab.jpg",
    second: "/photos/fashion-group.jpg",
    alt: "A student concentrating at an industrial sewing machine",
    secondAlt: "The fashion department gathered after an event",
    text: "Rows of industrial machines for costume design and fashion students, and an audience for what comes off them.",
  },
  {
    id: "library",
    name: "Library",
    photo: "/photos/library-hall.jpg",
    second: "/photos/library.jpg",
    alt: "The library hall with open shelves and long tables",
    secondAlt: "Two students comparing notes between the shelves",
    text: "Open shelves, long tables and plenty of daylight.",
  },
  {
    id: "dinosaur-park",
    name: "Dinosaur park, and other surprises",
    photo: "/photos/dino-park.jpg",
    second: "/photos/custom-pc.jpg",
    alt: "A model park with toy dinosaurs and a rope bridge",
    secondAlt: "A custom-built PC tower photographed outdoors",
    text: "A model dinosaur park with its own rope bridge, and custom PCs that look like they could fly. Keep your eyes open as you walk around.",
  },
];

/* ---------- Food, prices from the college cafeteria menu ---------- */

export const menu: { time: string; items: [string, number][] }[] = [
  { time: "Morning", items: [["Idly set", 20], ["Dosa", 30], ["Masala dosa", 30], ["Podi dosa", 40], ["Pongal", 50], ["Poori, 2 pieces", 60]] },
  { time: "Lunch", items: [["Veg rice", 70], ["Egg biryani", 90], ["Meals", 100], ["Chicken biryani", 100], ["Chicken noodles", 100]] },
  { time: "Break", items: [["Samosa", 20], ["Puffs", 20], ["Ulunthu vadai", 20], ["Brownie", 30], ["Shawarma", 100]] },
  { time: "To drink", items: [["Tea", 10], ["Coffee", 15], ["Boost", 25], ["Fresh juice", 50], ["Milk shake", 50]] },
];

/* ---------- People ---------- */

export const people = [
  { name: "Ms. Radha Senthil Kumar", role: "Secretary", photo: "/photos/radha.jpg", line: "Gratitude is the heart of administration. At RD National we organize excellence with passion and care." },
  { name: "Mr. Raghul S", role: "Chairman", photo: "/photos/raghul.jpg", line: "Inspires students with his vision for academic excellence and holistic growth." },
  { name: "Ms. Keerthana S", role: "CEO", photo: "/photos/keerthana.jpg", line: "At RD National, we ignite minds and shape futures through innovation and dedication." },
  { name: "Dr. K. Veerakumar", role: "Principal, Department of Commerce", photo: "/photos/veerakumar.jpg", line: "MBA, M.Phil., M.Com., MA (Yoga), M.Lisc., PGDCA, Ph.D" },
  { name: "Ms. Gayathri M", role: "Academic Director", photo: "/photos/gayathri.jpg", line: "Guides the institution with dedication towards discipline and student growth." },
];
