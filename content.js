/* ------------------------------------------------------------------
   ALL THE WORDS ON THE SITE LIVE IN THIS FILE.

   How to edit:
   - Change only the text between the quote marks "like this".
   - Keep the comma at the end of each line.
   - To use a quote mark inside text, write \"
   - To add a picture, put it in the images folder and use its file name.
   - To remove a project, delete from its opening { to its closing },
   ------------------------------------------------------------------ */

const SITE = {

  // ---------- Top of the page ----------
  name: "Alexander Gonzaleztran",
  headline: "Aerospace engineering student at UC San Diego. I design parts, simulate them, 3D print them, and problem-solve.",
  lookingFor: "Looking for engineering work in aerospace, test and analysis, or clean energy.",
  headshot: "headshot.jpg",
  heroCaption: "The Aero, a tube-fin rocket. Rendered from my CAD model. Launch planned for May 2027. (Airflow is simplified)",
  email: "alexandertaino@gmail.com",

  // Add links here when you want them shown, for example:
  // { label: "GitHub", url: "https://github.com/your-name" },
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alexander-gonzaleztran-63b321403/" },
  ],

  // When you have a new resume PDF, put it next to index.html and write its file name here.
  resumeFile: "",

  // ---------- About ----------
  about: {
    title: "Chemistry first, then planes",
    text: [
      "While I still love chemistry, I realized I liked engineering more. Planes are what pulled me toward aerospace: military aviation, NASA's experimental aircraft, and the innovations behind machines like the F-111 and the X-59 Quesst.",
      "I'm also passionate about climate change, and I plan to minor in it. In my career I want to help make greener technology such as sustainable aviation fuels.",
      "Outside of engineering I love to hike, play tennis and piano, read, 3D print, and play puzzle and strategy games.",
    ],
    facts: [
      { label: "Degree", value: "BS Aerospace Engineering, Flight Dynamics & Controls" },
      { label: "School", value: "UC San Diego, class of June 2029" },
      { label: "GPA", value: "3.86" },
      { label: "Based in", value: "San Diego, California" },
    ],
  },

  // ---------- Featured projects ----------
  // look: "light", "slate", "red" or "ember" sets the background color.
  // group: "builds" moves a project down to the "Built for fun" part of the page.
  buildsTitle: "Built for fun",
  buildsText: "Things I design and print outside of class and work.",
  projects: [
    {
      id: "aero",
      name: "The Aero",
      short: "Tube-fin rocket for a 5-person team",
      status: "Launch planned for May 2027",
      look: "light",
      cover: "aero-cover.jpg",
      lead: "A tube-fin rocket I designed as a prototype model for my 5-person team in UC San Diego's Rocket Propulsion Laboratory.",
      story: [
        { label: "Problem", text: "Our team is building a G-class rocket and launching it at Friends of Amateur Rocketry to learn how to design, test, and build a rocket. As an additional challenge, our rocket will carry an egg, to see whether it survives the flight without cracking." },
        { label: "What I did", text: "I modeled the rocket in CAD: nose cone, egg payload, fin can and motor retainer, with space for the avionics bay and motor. The nose section is a friction fit in the body tube, and the egg sits inside a threaded shoulder. Then I simulated the flight in OpenRocket and ran CFD on the model at 50 m/s." },
        { label: "What to watch", text: "OpenRocket warns that it may not simulate the gaps between tube fins accurately, so its stability numbers are estimates. In the simulation, stability starts near 0.84 calibers and settles near 1.68." },
        { label: "Next", text: "We are looking to finalize a design, print the nose cone, fin can and motor retainer, then launch in May 2027. So far it has only been tested in simulation." },
      ],
      numbersTitle: "Predicted by OpenRocket",
      numbers: [
        { value: "551 m", label: "peak altitude" },
        { value: "140 m/s", label: "top speed" },
        { value: "758 g", label: "mass with motor" },
        { value: "70.4 cm", label: "length" },
      ],
      partsTitle: "The parts, from nose to tail",
      parts: [
        { image: "part-nose.png", name: "Nose cone", text: "Ogive shape, to be printed in PLA" },
        { image: "part-egg.png", name: "Egg", text: "The payload. The goal is no cracks" },
        { image: "part-shoulder.png", name: "Shoulder", text: "Threaded, with the egg housed inside" },
        { image: "part-recovery.png", name: "Recovery", text: "Space for the 24 in nylon parachute" },
        { image: "part-avbay.png", name: "Avionics bay", text: "Placeholder for the electronics" },
        { image: "part-fincan.png", name: "Fin can", text: "Four tube fins on one ring" },
        { image: "part-retainer.png", name: "Motor retainer", text: "Holds the AeroTech G80T motor" },
      ],
      gallery: [
        { image: "aero-wide.jpg", caption: "Rendered from my CAD model. Orange lines show air passing through the tube fins. The lines are a simplified illustration. My CFD results are below.", wide: true },
        { image: "cfd-tube-front.jpg", caption: "My CFD at 50 m/s, looking back from the nose. Some air goes through the tube fins and some bends around them. Colored by velocity.", wide: true },
        { image: "cfd-fins-velocity.jpg", caption: "The same CFD from the side, with a small swirl behind the motor" },
        { image: "cfd-velocity.jpg", caption: "Airflow over the nose" },
      ],
    },
    {
      id: "box-designer",
      name: "Laser-cut box designer",
      short: "A web app for designing boxes",
      status: "Live",
      look: "slate",
      cover: "box-cover.jpg",
      lead: "A web app where anyone can design a custom laser-cut box. I co-engineered it with a partner for Tico Laser Creations, during my internship at Telaeris.",
      story: [
        { label: "Problem", text: "All boxes were manually designed which led to slow processing times and less room for customer creativity. Additionally, a laser-cut box only fits together if every finger joint accounts for the thickness of the material and the width the laser burns away." },
        { label: "What we built", text: "You set the size, material thickness and laser width, and the app works out the panels, joints and lid. You can add artwork, turn the box in 3D, pull it apart to see how it fits, and check how the parts lay out on the sheet." },
        { label: "What we used", text: "Vue, TypeScript and Rails, with laser-ready SVG, DXF and PDF exports, Stripe payment, and English and Spanish versions." },
        { label: "What I took from it", text: "It was way outside of my field. However, I got better at coding and CAD, and learned laser cutting along the way. It taught me how to iterate prototypes and designs, and research to problem-solve" },
      ],
      link: { label: "Try it at box.ticocreations.com", url: "https://box.ticocreations.com/" },
      gallery: [
        { image: "box-3d.jpg", caption: "The 3D view, with the box partly exploded to show the finger joints", wide: true },
        { image: "box-review.jpg", caption: "The review step: cut layout, material estimate and finished box" },
        { image: "box-templates.jpg", caption: "Ready-made designs to start from" },
      ],
    },
    {
      id: "vent-adapter",
      name: "Snap-fit vent adapter",
      short: "Laser cutter exhaust, on and off fast",
      status: "Installed at work",
      look: "light",
      cover: "vent-cover.jpg",
      lead: "A two-part window adapter that vents laser cutter exhaust outside at Telaeris, where I intern.",
      story: [
        { label: "Problem", text: "The laser cutter's fumes had to go out the window as having the ventilation unit indoors severely tainted the air quality. The ventilation unit moved around often, so the adapter also had to come off quickly." },
        { label: "What went wrong", text: "My first version screwed together, making it tedious to attach and detach. I had not accounted properly for the printer's tolerances, so it was very hard to screw in and out." },
        { label: "What I did", text: "I researched and tested to find the right tolerances for that printer, then prototyped a new design that snaps together instead." },
        { label: "Result", text: "The snap fit is fast and still airtight. After I installed it, an air quality meter went from \"very unhealthy\" to \"good\" as particulates, volatile organic compounds, and more greatly decreased." },
      ],
      gallery: [
        { image: "vent-cad.jpg", caption: "CAD model of the two halves", wide: true },
        { image: "vent-snap.jpg", caption: "How they meet: the gray half pushes into the blue half and snaps", wide: true },
      ],
    },
    {
      id: "companion-lamp",
      group: "builds",
      name: "Companion Lamp",
      short: "Telescoping lamp for my dorm",
      status: "Finished",
      look: "red",
      cover: "companion-extended-red.jpg",
      lead: "A 3D printed lamp for my dorm with a shade that telescopes up out of the cube.",
      story: [
        { label: "Goal", text: "I wanted a compact lamp for my dorm, and I really like the game Portal." },
        { label: "What I did", text: "I made the whole thing myself: the model, the connections and the telescoping shade. I also set up the prints to waste as little purge material as possible." },
        { label: "What went wrong", text: "The small pins that join the two parts of the shade would not print well and broke easily. I prototyped, tested and adjusted the tolerances until they reliably did." },
        { label: "Result", text: "The shade telescopes the way I designed it to, and the lamp works perfectly." },
      ],
      gallery: [
        { image: "companion-extended-red.jpg", caption: "Shade raised", wide: true },
        { image: "companion-closed.jpg", caption: "Shade closed" },
        { image: "companion-cad.jpg", caption: "CAD model" },
      ],
      note: "Fan-made and inspired by Portal. Not affiliated with Valve.",
    },
    {
      id: "salt-lamp",
      group: "builds",
      name: "Salt lamp cover",
      short: "A lamp I could finally use",
      status: "Finished",
      look: "ember",
      cover: "salt-night-1.jpg",
      lead: "A printed cover that keeps the salt in and the light low.",
      story: [
        { label: "Problem", text: "I owned a Himalayan salt lamp for years and never used it. Salt got everywhere, and it was too bright when I wanted to use it at night." },
        { label: "What I did", text: "I designed a cover from separate panels, corner rods, a base and a lid, with cutouts inspired by Minecraft." },
        { label: "What went wrong", text: "The thin corner rods wobbled when printed standing up and turned to spaghetti near the top. I printed them lying down and reshaped the connections so they didn't overhang too much." },
        { label: "Result", text: "No more salt everywhere, and a dimmer light." },
      ],
      gallery: [
        { image: "salt-night-1.jpg", caption: "Lit at night, sword and shovel sides", wide: true },
        { image: "salt-night-2.jpg", caption: "Shovel and pickaxe sides" },
        { image: "salt-unlit.jpg", caption: "Unlit" },
      ],
      note: "Fan-made and inspired by Minecraft. Not affiliated with Mojang or Microsoft.",
    },
    {
      id: "hex-spire",
      group: "builds",
      name: "Hex Spire",
      short: "A board game, rules and all",
      status: "In progress",
      look: "light",
      cover: "hex-board.jpg",
      lead: "A board game inspired by CATAN. I'm designing the rules and the pieces, and printing it all.",
      story: [
        { label: "Goal", text: "Design a whole game: rules that are fair and pieces that are compact, detailed and in proportion to each other." },
        { label: "What I did", text: "I modeled and printed the terrain tiles, scaling everything so the board stays small without losing detail." },
        { label: "What went wrong", text: "Playtests with coworkers and friends showed that some rules were unfair, so I changed them. Modeling the tiles was also difficult at first, but taught me many new CAD techniques throughout." },
        { label: "Now", text: "Many pieces are printed and a set of rules is written. I'm still working on both." },
      ],
      gallery: [
        { image: "hex-board.jpg", caption: "The board so far, seen from above", wide: true },
      ],
      stripTitle: "Nine of the printed tiles",
      strip: [
        { image: "tile-rock.jpg", caption: "Rock" },
        { image: "tile-forest.jpg", caption: "Forest" },
        { image: "tile-elixir.jpg", caption: "Elixir" },
        { image: "tile-river.jpg", caption: "River" },
        { image: "tile-wall.jpg", caption: "Wall" },
        { image: "tile-geyser.jpg", caption: "Geyser" },
        { image: "tile-plains.jpg", caption: "Plains" },
        { image: "tile-cave.jpg", caption: "Cave" },
        { image: "tile-wasteland.jpg", caption: "Wasteland" },
      ],
      note: "Not affiliated with CATAN.",
    },
  ],

  // ---------- Experience ----------
  experience: [
    {
      role: "Daedalus Member", place: "Rocket Propulsion Laboratory, UC San Diego", when: "October 2026 to present",
      text: "I work on structures and recovery for a G-class rocket: CAD, fit checks for the motor, avionics bay and recovery parts, and fluid analysis in ANSYS and SimFlow.",
      link: { label: "See The Aero", url: "#aero" },
    },
    {
      role: "Mechanical Member", place: "Yonder Deep Club", when: "August 2026 to present",
      text: "I'm designing a motor-driven winch and slip ring in Autodesk Fusion. On a cable planned to be about 10 m long, it will lower hydrophones to collect underwater climate data and hold them at the right depth despite drag.",
    },
    {
      role: "Software Engineering Intern", place: "Telaeris Inc.", when: "June 2026 to present",
      text: "With a partner, I co-engineered a web app for designing custom laser-cut boxes, from live 3D preview to laser-ready files. I also designed a vent adapter for the laser cutter.",
      link: { label: "See the box designer", url: "#box-designer" },
    },
    {
      role: "General Member", place: "Steel Bridge Club", when: "April 2026 to present",
      text: "I fabricate steel bridge members to competition tolerances with MIG welding, angle grinders, chop saws and belt sanders.",
    },
    {
      role: "Engineering Intern", place: "Telaeris Inc.", when: "June to August 2024",
      text: "I researched and wrote high school STEM lessons on the fluid dynamics of sound and vibration, soldered circuits, modeled whistles in SketchUp, and facilitated hands-on circuitry and programming workshops for underserved students.",
    },
  ],

  // ---------- Research ----------
  research: {
    title: "Why airliners use supercritical airfoils",
    when: "High school senior research, August 2024 to January 2025",
    text: [
      "I compared a symmetric airfoil (NACA 0012) with a supercritical one (SC(2)-0714) near the speed of sound, using data from published studies.",
      "In the data I used, the supercritical airfoil had the better lift-to-drag ratio up to about 6 degrees angle of attack, which covers the 2 to 6 degrees where airliners usually fly.",
      "I presented the poster at a conference with about 500 attendees.",
    ],
    image: "poster-airfoils.jpg",
    caption: "Final poster, STEAM Night 2024. Names in the acknowledgements are replaced for privacy. The CFD images and data come from the cited studies.",
  },

  // ---------- More work ----------
  more: [
    { image: "cad-otter.jpg", name: "Otter pencil holder", text: "The curled tail holds the pencil. CAD model. I learned so much about lofts." },
    { image: "cad-chess.jpg", name: "Chess set", text: "Board and all six piece types. CAD model." },
    { image: "cad-grass-lamp.jpg", name: "Grass block lamp", text: "A second Minecraft-inspired lamp that opens. CAD model. I designed everything and wanted to make a mini magnetic board." },
    { image: "game-dungeon.png", name: "Dungeon puzzle game", text: "An old final project. Python and Pygame, with levers, portals and fake walls. This is level 1, drawn from the game's own map and art." },
  ],

  // ---------- Skills ----------
  skills: [
    { label: "CAD and analysis", items: "Onshape, Autodesk Fusion, SolidWorks, MATLAB, SimFlow, ANSYS, OpenRocket" },
    { label: "Making", items: "3D printing, MIG welding, machine shop tools, soldering, breadboard circuits" },
    { label: "Programming", items: "Python, GitHub, Arduino" },
    { label: "Coursework", items: "Aerospace materials, statics and dynamics, MATLAB, physics, chemistry, calculus, differential equations, linear algebra" },
  ],

  // ---------- Contact ----------
  contact: {
    title: "Let's build something innovative together.",
    text: "I'm looking for an internship and would love to talk.",
  },
};
