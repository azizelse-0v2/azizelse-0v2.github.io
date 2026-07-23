/* ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Everything on the site - your name, links, skills, the
   timeline, and all projects - comes from this file.

   !!! The years below are MY GUESSES - please fix them !!!

   HOW TO ADD A PROJECT: copy a block between { and },
   paste it at the TOP of the PROJECTS list, change the text.
   Keep the quotes and commas.

   Project fields:
     title       - name of the project
     year        - number, used to build the timeline order
     description - one or two sentences. What problem did it
                   solve? What was the result?
     category    - ONE of: "Robotics", "Electronics", "Software",
                   "IoT", "CAD", "LEGO", "Machines" (or a new one)
     tech        - list of tools/skills used, e.g. ["STM32", "C"]
     featured    - true to pin it in the Featured Work section
                   (keep only your 3-5 strongest!)
     impact      - optional, one line on why it matters -
                   shown on featured cards in accent colour
     link        - optional URL (GitHub / video / photos)
     status      - optional, e.g. "in progress"
   ============================================================ */

const SITE = {
  name: "Azizbek N",
  role: "Embedded systems builder",
  tagline: "From LEGO cranes to custom flight controllers - I've been building machines for as long as I can remember.",
  // The word that cycles in the hero headline ("I build ___")
  rotatingWords: ["robots", "custom PCBs", "drones", "machines", "flight controllers"],
  github: "https://github.com/azizelse-0v2",
  email: "notazizelse@gmail.com",
  instagram: "https://instagram.com/azizbek_0v2",
  // Extra hero stats (the first two - years & projects - are automatic)
  extraStats: [
    { number: "5", label: "custom PCBs designed" },
    { number: "3", label: "competition robots" },
  ],
};

/* Skills shown in the "Toolbox" section. Reorder/edit freely. */
const SKILLS = [
  { group: "Embedded", items: ["STM32", "Arduino", "ESP32", "C / C++"] },
  { group: "Hardware", items: ["PCB design", "Pneumatics", "3D printing", "CNC"] },
  { group: "CAD", items: ["SolidWorks", "3D modelling"] },
  { group: "Software", items: ["Python", "Google APIs", "Windows apps"] },
];

/* The story of your progress - shown as an animated timeline.
   Edit the text, fix the years, add milestones. */
const JOURNEY = [
  {
    year: "2018",
    title: "The LEGO years",
    text: "It started with LEGO: a working crane, then a giant machine that manufactured spinners and shot them out. This is where I learned that mechanisms are just problems waiting to be solved.",
  },
  {
    year: "2020",
    title: "First microcontrollers",
    text: "Arduino opened a new world. I automated a greenhouse, built a vertical hydroponic system and a miniature smart garage - real systems reacting to the real world.",
  },
  {
    year: "2021",
    title: "Robots that compete",
    text: "My first sumo robot was scrappy but it fought. Then came a football-playing robot and a pneumatic laser trainer used for military aim practice - my first project with a real external user.",
  },
  {
    year: "2023",
    title: "Levelling up to STM32",
    text: "I outgrew Arduino. Sumo robot v3 ran on an STM32 with a proper 3D-modelled chassis. I built a custom macropad with my own PCB, added WiFi to my 3D printer and put Spotify on an ESP32 display.",
  },
  {
    year: "2024",
    title: "Custom everything",
    text: "The year of going fully custom: my own flight controller from scratch, a drone built around it, and a 16-relay STM32 control board that runs real car-washing machines in production.",
  },
  {
    year: "2025",
    title: "Competition engineering",
    text: "First Tech Challenge (turret + sorting mechanisms), a line-follower with a 16-sensor array and a suction turbine, and a jet engine modelled in SolidWorks.",
  },
  {
    year: "2026",
    title: "Building the future",
    text: "Currently building a complete robot for the First Global Challenge 2026 - and whatever comes next.",
  },
];

const PROJECTS = [
  {
    title: "Line-Follower with Suction Turbine",
    year: 2025,
    description: "Fully custom PCB with a 16-sensor array and an on-board turbine that sucks the robot onto the track for extra grip at high speed.",
    category: "Electronics",
    tech: ["PCB design", "Sensor arrays", "Motor control"],
    featured: true,
    impact: "Custom PCB + aerodynamic downforce on a robot the size of your palm",
  },
  {
    title: "First Global Challenge Robot 2026",
    year: 2026,
    description: "A complete competition robot built end-to-end for the First Global Challenge 2026 season.",
    category: "Robotics",
    tech: ["Mechanical design", "Control systems"],
    status: "in progress",
  },
  {
    title: "Jet Engine 3D Model",
    year: 2025,
    description: "A detailed 3D model of a jet engine designed in SolidWorks.",
    category: "CAD",
    tech: ["SolidWorks"],
  },
  {
    title: "Large CNC Pen Plotter",
    year: 2024,
    description: "A large-format CNC plotter that writes and draws with a pen.",
    category: "Machines",
    tech: ["CNC", "Stepper motors", "G-code"],
  },
  {
    title: "GPS Tracker with Map Visualisation",
    year: 2023,
    description: "Extracts GPS data with an Arduino and a BN-280 module, then visualises the route on a map.",
    category: "Electronics",
    tech: ["Arduino", "GPS", "Data visualisation"],
  },
  {
    title: "Spotify Now-Playing Display",
    year: 2023,
    description: "An ESP32-powered display that shows the song currently playing on Spotify.",
    category: "Electronics",
    tech: ["ESP32", "Spotify API"],
  },
  {
    title: "Ender 3 WiFi Upgrade",
    year: 2023,
    description: "Added wireless printing and remote control to a stock Ender 3 3D printer.",
    category: "Electronics",
    tech: ["ESP32", "3D printing"],
  },
  {
    title: "STM32 Homebrew Fix Script",
    year: 2024,
    description: "A script that fixes the STM32 toolchain installed through Homebrew on macOS.",
    category: "Software",
    tech: ["Shell", "macOS", "STM32 toolchain"],
  },
  {
    title: "First Tech Challenge Robot",
    year: 2025,
    description: "FTC competition robot - I designed the turret spinning mechanism and I'm currently building a sorting mechanism.",
    category: "Robotics",
    tech: ["Mechanical design", "Java"],
    featured: true,
    impact: "Team competition engineering under real deadlines",
    status: "in progress",
  },
  {
    title: "Custom Drone",
    year: 2024,
    description: "A drone built around my own custom STM32 flight controller - no off-the-shelf brain, every line of control code is mine.",
    category: "Robotics",
    tech: ["STM32", "Flight control", "PCB design"],
    featured: true,
    impact: "Flies on a flight controller I designed and programmed from scratch",
  },
  {
    title: "16-Relay Industrial Control Board",
    year: 2024,
    description: "A custom STM32 board that controls 16 relays with a Windows interface - deployed in real car-washing machines.",
    category: "Electronics",
    tech: ["STM32", "PCB design", "Windows app"],
    featured: true,
    impact: "In production use inside real car-washing machines",
  },
  {
    title: "Custom Flight Controller",
    year: 2024,
    description: "A fully custom drone flight controller designed and built on an STM32.",
    category: "Electronics",
    tech: ["STM32", "PCB design", "IMU", "C"],
  },
  {
    title: "Custom Macropad",
    year: 2023,
    description: "A fully custom macropad with its own custom-designed PCB.",
    category: "Electronics",
    tech: ["PCB design", "USB HID"],
  },
  {
    title: "Sumo Robot v3",
    year: 2023,
    description: "The good one: a competition sumo robot with a proper 3D-modelled chassis, running on an STM32 instead of an Arduino.",
    category: "Robotics",
    tech: ["STM32", "3D modelling", "C"],
  },
  {
    title: "Miniature Smart Garage",
    year: 2022,
    description: "A miniature smart garage that automatically stores and retrieves multiple cars.",
    category: "IoT",
    tech: ["Arduino", "Mechatronics"],
  },
  {
    title: "Timetable Synchroniser",
    year: 2022,
    description: "Parses my school's PDF timetable and syncs it automatically with Google Calendar.",
    category: "Software",
    tech: ["Python", "Google Calendar API", "PDF parsing"],
  },
  {
    title: "Sumo Robot v2",
    year: 2022,
    description: "Second iteration of the scrappy sumo robot - this time with a proper 3D model.",
    category: "Robotics",
    tech: ["Arduino", "3D modelling"],
  },
  {
    title: "Football-Playing Robot",
    year: 2021,
    description: "A robot that plays football - though honestly it's more like Rocket League.",
    category: "Robotics",
    tech: ["Arduino", "RC control"],
  },
  {
    title: "Pneumatic Shooter Trainer",
    year: 2021,
    description: "A pneumatic training device that helps soldiers practise their aim using a laser instead of live bullets.",
    category: "Machines",
    tech: ["Pneumatics", "Lasers"],
    impact: "Built for real military training use",
  },
  {
    title: "Sumo Robot v1",
    year: 2021,
    description: "My first sumo robot. Scrappy, but it fought.",
    category: "Robotics",
    tech: ["Arduino"],
  },
  {
    title: "Smart Greenhouse",
    year: 2020,
    description: "An Arduino-based greenhouse that monitors and controls its own climate.",
    category: "IoT",
    tech: ["Arduino", "Sensors"],
  },
  {
    title: "Vertical Hydroponic System",
    year: 2020,
    description: "A vertical hydroponic system for growing plants without soil.",
    category: "IoT",
    tech: ["Hydroponics"],
  },
  {
    title: "Giant LEGO Spinner Machine",
    year: 2019,
    description: "A giant LEGO machine that manufactures spinners and shoots them out.",
    category: "LEGO",
    tech: ["LEGO Technic"],
  },
  {
    title: "LEGO Crane",
    year: 2018,
    description: "A working crane built entirely out of LEGO.",
    category: "LEGO",
    tech: ["LEGO Technic"],
  },
];
