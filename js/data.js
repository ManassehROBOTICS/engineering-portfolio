const profile = {
  name: "ENGINEER MANASSEH MUTUGI",
  title: "Electrical and Electronic Engineering student at Chuka University",
  tagline: "Electrical installation, embedded systems and automation.",

  email: "mutugimanasseh448@gmail.com",
  whatsapp: "254114277372",
  tiktok: "https://www.tiktok.com/@nashah767",

  about: [
    "I'm a third-year Electrical and Electronic Engineering student at Chuka University, expected to graduate in 2029. I'm interested in electrical installation, embedded systems, automation and robotics, and I like solving practical problems with my hands.",
    "In 2026 I completed a three-month industrial attachment at Thika Affordable Houses with Central Electricals International Limited. I worked on conduit installation and electrical layouts, and drew the electrical floor plan for a one-bedroom house, which my supervisor reviewed and confirmed correct. Alongside my studies I build prototypes with Arduino, sensors, motors, Python and AI APIs."
  ],

  skills: {
    "Electrical installation": "Conduit routing, PVC conduit preparation and bending, lighting conduit drops, switch and socket box positioning, layout drawing",
    "Electrical planning": "Residential floor plans with lighting, power, shower and cooker points",
    "Embedded systems": "Arduino Uno, ultrasonic sensors, servo and DC motors, relays, LEDs",
    "Programming": "Python and Arduino C/C++ fundamentals, Python-to-Arduino serial communication",
    "Automation and robotics": "Sensor-based control, actuators, prototyping, introductory PLC and OpenPLC",
    "AI and software": "AI API integration, chatbots, computer-vision experiments, HTML, CSS, JavaScript",
    "Tools": "Arduino IDE, VS Code, introductory AutoCAD"
  }
};

const resume = {
  file: "files/resume.pdf",
  updated: "October 2026",
  education: [
    { what: "Electrical and Electronic Engineering", where: "Chuka University", when: "third year, graduating 2029" }
  ],
  experience: [
    { what: "Electrical installation trainee", where: "Central Electricals International Limited, Thika Affordable Houses", when: "June to August 2026" }
  ],
  highlights: [
    "Drew the electrical floor plan of a one-bedroom house; the supervisor reviewed it and confirmed it correct.",
    "Measured and marked conduit routes, and prepared, bent, fixed and installed PVC conduit.",
    "Marked lighting, power, instant-shower and cooker points with their cable sizes."
  ]
};

// featured: true means the project shows on the home page (the first three are used).
// image: add a photo later, for example image: "images/lamp.jpg"
const projects = [
  {
    id: 1, featured: true,
    title: "Arduino study-chamber lighting system",
    status: "Completed",
    tags: ["Arduino", "Hardware"],
    stack: "Arduino, ultrasonic sensor, relay module, servo motor, LED",
    image: "",
    summary: "A proximity-based lighting prototype. An ultrasonic sensor detects a person within 70 cm, and the Arduino switches a relay-controlled lamp, moves a servo and blinks an LED.",
    problem: "A study lamp should be on when someone is there and off when they leave, without touching a switch.",
    how: [
      "An ultrasonic sensor measures the distance in front of the lamp.",
      "At 70 cm or less, the Arduino switches the relay on, moves the servo to 30 degrees and blinks an LED.",
      "When nobody is there, the relay switches off and the servo returns to 90 degrees.",
      "Serial commands from a PC (LAMP_ON, LAMP_OFF, SYSTEM_ON, SYSTEM_OFF) can override the sensor."
    ],
    learned: [
      "How to handle a sensor that returns no echo, and choose a safe default (lamp off).",
      "How active-low relay modules work.",
      "How to control hardware from a PC over a serial link."
    ]
  },
  {
    id: 2, featured: true,
    title: "Solar panel cleaning prototype",
    status: "In progress",
    tags: ["Arduino", "Python", "AI", "Automation"],
    stack: "Arduino, servo motor, Python serial communication, computer vision",
    image: "",
    summary: "An Arduino-controlled cleaning mechanism driven from Python over serial. I am adding computer vision to judge how dirty a panel is, and improving detection accuracy with a laptop webcam."
  },
  {
    id: 3, featured: true,
    title: "Smart house automation prototype",
    status: "Prototype",
    tags: ["Arduino", "Automation"],
    stack: "Arduino, servo, status LEDs, Jarvis-style voice assistant",
    image: "",
    summary: "A smart-house prototype with an automated gate, a rain-responsive clothesline, status LEDs and spoken feedback from a Jarvis-style assistant."
  },
  {
    id: 4,
    title: "Jarvis study chamber",
    status: "In progress",
    tags: ["Python", "Arduino", "AI"],
    stack: "Python, pyserial, pyttsx3, OpenCV, Claude API",
    image: "",
    summary: "A Python voice assistant for my study room. It controls the lamp over USB, warns me at bedtime, answers questions and photographs visitors.",
    problem: "I wanted one assistant that controls the room hardware, keeps me to a sleep schedule and can answer questions.",
    how: [
      "Python sends commands to the Arduino lamp over a serial connection and speaks what the Arduino reports.",
      "A bedtime scheduler gives spoken warnings from 21:00 and forces the lamp off at 21:10.",
      "Questions it does not recognise go to an AI model, which can search the web.",
      "A webcam detects a face and saves a photo."
    ],
    learned: [
      "How to run speech, serial and camera code at the same time with threads.",
      "Why the message names in Python and Arduino must match exactly."
    ]
  },
  {
    id: 5,
    title: "Jarvis AI chatbot",
    status: "Experiment",
    tags: ["Python", "AI"],
    stack: "Python, Google Gemini API, OpenAI API",
    image: "",
    summary: "A Python chatbot that uses the Google Gemini and OpenAI APIs for conversational replies, with experiments in voice interaction."
  },
  {
    id: 6,
    title: "Plant monitoring with Jarvis assistant",
    status: "Concept",
    tags: ["Arduino", "Python", "AI"],
    stack: "Arduino, Python voice assistant",
    image: "",
    summary: "A plant-monitoring concept that pairs Arduino hardware with a Python voice assistant for monitoring and spoken notifications."
  },
  {
    id: 7,
    title: "Two-degree-of-freedom robotic crane",
    status: "Working prototype",
    tags: ["Robotics", "Hardware"],
    stack: "Two-degree-of-freedom mechanism",
    image: "",
    summary: "A working 2-DOF crane prototype for manual control, with scope to explore automatic operation and smarter control."
  },
  {
    id: 8,
    title: "Ultrasonic laptop-distance alert",
    status: "Completed",
    tags: ["Arduino", "Hardware"],
    stack: "Arduino, ultrasonic sensor, LEDs",
    image: "",
    summary: "An Arduino alert that shows when someone sits too close to a laptop screen and when they move back to a suitable distance."
  },
  {
    id: 9,
    title: "Volleyball-blocking robot",
    status: "Prototype",
    tags: ["Arduino", "Robotics"],
    stack: "Ultrasonic sensor, servo motor",
    image: "",
    summary: "An ultrasonic sensor detects an approaching ball, and a servo moves a player mechanism into a blocking position."
  },
  {
    id: 10,
    title: "Smart dustbin",
    status: "Prototype",
    tags: ["Hardware", "Automation"],
    stack: "Hardware prototype",
    image: "",
    summary: "A smart-dustbin prototype that progressed from a small prototype container to a real dustbin."
  },
  {
    id: 11,
    title: "Mini vacuum cleaner",
    status: "Prototype",
    tags: ["Hardware"],
    stack: "Motor, bottle",
    image: "",
    summary: "A small vacuum-cleaner prototype with a motor mounted inside a bottle, used to collect small pieces of paper from the ground."
  },
  {
    id: 12,
    title: "Four-motor drone prototype",
    status: "Not flight-tested",
    tags: ["Hardware", "Robotics"],
    stack: "Four motors, power supply",
    image: "",
    summary: "A four-motor prototype with motor operation tested on a power supply. Flight testing is waiting for suitable propellers and a Bluetooth module."
  },
  {
    id: 13,
    title: "Variable-speed blinking LED",
    status: "Completed",
    tags: ["Arduino"],
    stack: "Arduino, LED",
    image: "",
    summary: "An introductory Arduino project: an LED blinking at different, adjustable speeds."
  },
  {
    id: 14,
    title: "Nyumba Chuka",
    status: "In progress",
    tags: ["Web"],
    stack: "HTML, CSS, JavaScript, PWA",
    image: "",
    summary: "A house-hunting website for students near Chuka University, with search, details pages and WhatsApp contact.",
    problem: "Finding a room near campus means asking around. This puts rooms, prices and contacts in one place.",
    how: [
      "Houses live in a JavaScript list, and the page builds the cards from it.",
      "Search filters by house type and maximum rent.",
      "Each card opens a details page with a WhatsApp button to the landlord."
    ],
    learned: [
      "How to build a multi-page site without a framework.",
      "How file paths and folder structure decide whether a page works."
    ]
  }
  ,{
    id: 15,
    title: "Intelligent Motor Monitoring System",
    status: "In development",
    tags: ["Electrical Engineering", "Arduino", "Sensors", "AI", "Automation"],
    stack: "Temperature, water, humidity, distance and voltage sensors; AI-assisted email notifications",
    image: "",
    summary: "An intelligent monitoring system that reads temperature, water presence, humidity, distance and motor supply voltage. AI analyses the sensor readings and generates automated email notifications describing conditions that need attention.",
    problem: "Motor installations benefit from monitoring their surrounding conditions and electrical supply so that unusual readings can be brought to someone's attention.",
    how: [
      "Temperature sensing monitors heat around the motor.",
      "Water detection identifies the presence of water in the monitored area.",
      "Humidity sensing monitors moisture in the surrounding environment.",
      "Distance sensing helps identify when an object is too close to the motor.",
      "A voltage sensor monitors the motor supply voltage.",
      "AI analyses the collected sensor readings and generates an email alert when readings indicate a condition requiring attention."
    ],
    learned: [
      "Combining multiple sensor readings in one monitoring system.",
      "Using AI to turn sensor data into understandable email notifications."
    ],
    links: {
      presentation: "https://vm.tiktok.com/ZSGHAf6n9/",
      explanation: "https://vm.tiktok.com/ZSGHAk8X8/"
    }
  }

];

const study = [
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "An Introduction to AC Power",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/an-introduction-to-ac-power.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "AC Power Theory - Arduino Maths",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/ac-power-theory-arduino-maths.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "AC Power Theory - Advanced Maths",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/ac-power-theory-advanced-maths.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "3-Phase Power",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/3-phase-power.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "Use in North America",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/use-in-north-america.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "CT Sensors",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/ct-sensors.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "CT sensors - An Introduction",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/ct-sensors-an-introduction.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "Current Transformer Installation",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/current-transformer-installation.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "CT Sensors - Interfacing with an Arduino",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/ct-sensors-interfacing-with-an-arduino.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "How to Build an Arduino Energy Monitor - Measuring Mains Current Only",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/how-to-build-an-arduino-energy-monitor-measuring-mains-current-only.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "Measurement Implications of ADC Resolution at Low Current Values",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/measurement-implications-of-adc-resolution-at-low-current-values.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "Extending the Current Transformer Cable – emonPi2 & emonTx4 Onwards",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/extending-the-current-transformer-cable-emonpi2-emontx4-onwards.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "YHDC SCT-013-000 Current Transformer",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/yhdc-sct-013-000-current-transformer.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "AC power, current transformers and energy monitoring",
    "title": "YHDC SCT006 Current Transformer",
    "desc": "Saved webpage from the OpenEnergyMonitor documentation collection.",
    "file": "files/study-materials/web-guides/yhdc-sct006-current-transformer.mhtml",
    "date": "Uploaded study collection",
    "kind": "Web guide",
    "category": "Saved web guide",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "General engineering notes",
    "title": "GridMind_Engineering_Study_Notes.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/gridmind-engineering-study-notes.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393 – Analogue Electronics",
    "title": "EENG 393 Analogue Electronics 1 - Lab Manual (1).pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng-393-analogue-electronics-1-lab-manual-1.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393 – Analogue Electronics",
    "title": "Module-1 EENG 393 Analogue Electronics 1.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/module-1-eeng-393-analogue-electronics-1.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393 – Analogue Electronics",
    "title": "Week 4 - Junction Field Effect Transistor and MOS FET EENG 393.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/week-4-junction-field-effect-transistor-and-mos-fet-eeng-393.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 343 – Electrical Motors",
    "title": "EENG343_Electrical_Motors_Lecture_Notes.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng343-electrical-motors-lecture-notes.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 394",
    "title": "EENG 394.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng-394.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393 – Analogue Electronics",
    "title": "Weeks 7, 8, 9 and 10 Differential Amplifier and Ops Amps - EENG 393 Analogue Electronics I.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/weeks-7-8-9-and-10-differential-amplifier-and-ops-amps-eeng-393-analogue-electronics-i.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393 – Analogue Electronics",
    "title": "EENG 393 Week 6 Properties of Amplifiers (1).pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng-393-week-6-properties-of-amplifiers-1.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 354",
    "title": "EENG 354 - Exam (1).pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng-354-exam-1.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 362",
    "title": "EENG 362.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng-362.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EET-3361 – Power System Engineering II",
    "title": "EET-3361-POWER-SYSTEM-ENGINEERING-II-.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eet-3361-power-system-engineering-ii.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 564",
    "title": "EENG 564.docx.pdf",
    "desc": "PDF study document supplied in the uploaded collection.",
    "file": "files/study-materials/pdfs/eeng-564-docx.pdf",
    "date": "Uploaded study collection",
    "kind": "PDF",
    "category": "PDF notes / papers",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "COSC 316",
    "title": "0 - COSC 316 Course Outline.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/0-COSC-316-Course-Outline.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "00_Introduction ROBOTICS.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/00_Introduction-ROBOTICS.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "01_IndustrialRobots.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/01_IndustrialRobots.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "02110tpnews_11232020.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/02110tpnews_11232020.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "03_CompsActuators.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/03_CompsActuators.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "2 - Introduction.pptx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/2-Introduction.pptx",
    "date": "Added 17 Dec 2026",
    "kind": "PowerPoint",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "3 - Software Life Cycle.pptx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/3-Software-Life-Cycle.pptx",
    "date": "Added 17 Dec 2026",
    "kind": "PowerPoint",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "4.1pastpapers.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/4.1pastpapers.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "4.ELECTRICAL MACHINES-II QUESTION BANK.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/4.ELECTRICAL-MACHINES-II-QUESTION-BANK.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "446-25.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/446-25.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "455-25.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/455-25.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "465-24.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/465-24.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "465.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/465.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "475- 25.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/475-25.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "475-24.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/475-24.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "476 11.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/476-11.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "5 - Design and Implementation.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/5-Design-and-Implementation.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "6 - Software Testing Edited.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/6-Software-Testing-Edited.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "7 - Software Evolution.pptx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/7-Software-Evolution.pptx",
    "date": "Added 17 Dec 2026",
    "kind": "PowerPoint",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "9-Network Theorems.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/9-Network-Theorems.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Adobe Scan 19 Dec 2022.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Adobe-Scan-19-Dec-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Analogue electronic 11 2024.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Analogue-electronic-11-2024.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "analogue electronics 2022.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/analogue-electronics-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "analogue electronics.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/analogue-electronics.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Bode plots.txt",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Bode-plots.txt",
    "date": "Added 17 Dec 2026",
    "kind": "Text file",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "book.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/book.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "CamScanner 12-15-2024 12.17.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/CamScanner-12-15-2024-12.17.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 464",
    "title": "CAT 2 EENG 464 POWER GENERATION.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/CAT-2-EENG-464-POWER-GENERATION.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 353",
    "title": "CAT II EENG 353 Electronic Devices and Circuites.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/CAT-II-EENG-353-Electronic-Devices-and-Circuites.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 395",
    "title": "CAT II EENG 395 Analogue Electronics II.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/CAT-II-EENG-395-Analogue-Electronics-II.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Ch-36 single phase induction motors.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Ch-36-single-phase-induction-motors.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Circuit and Network Analysis II 2022.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Circuit-and-Network-Analysis-II-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "control eng III State Variable Methods.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/control-eng-III-State-Variable-Methods.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "CONTROL SYSTEMS 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/CONTROL-SYSTEMS-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Control systems.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Control-systems.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "DC MACHINES EENG.pptx.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/DC-MACHINES-EENG.pptx.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "DC Motor.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/DC-Motor.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Design Part.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Design-Part.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "digital electronics 2022.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/digital-electronics-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Discrete Control Systems.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Discrete-Control-Systems.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "DOC-20241125-WA0027..pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/DOC-20241125-WA0027..pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "DOC-20250130-WA0070..pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/DOC-20250130-WA0070..pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "DR. MACHOKA SENSORS AND TRANSDUCERS NOTES.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/DR.-MACHOKA-SENSORS-AND-TRANSDUCERS-NOTES.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 10 - Compensation in control systems.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-10-Compensation-in-control-systems.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 11 - Lag compensators.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-11-Lag-compensators.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 12 -PID controllers.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-12-PID-controllers.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 6 - Frequency domain analysis.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-6-Frequency-domain-analysis.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 7 - Bode plots.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-7-Bode-plots.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 8 - Bode plots II.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-8-Bode-plots-II.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2411",
    "title": "EEE 2411 - Lecture 9 - Polar and Nyquist plots.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2411-Lecture-9-Polar-and-Nyquist-plots.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 2253",
    "title": "EEE-2253-Elecrtrical-machines-II-.docx.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EEE-2253-Elecrtrical-machines-II-.docx.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 222",
    "title": "EENG 222 Technical writing lect notes.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-222-Technical-writing-lect-notes.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 231",
    "title": "EENG 231 last Lecturer-1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-231-last-Lecturer-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 231",
    "title": "EENG 231 Lec 4.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-231-Lec-4.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 231",
    "title": "EENG 231 Lec2 and Lec3.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-231-Lec2-and-Lec3.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 231",
    "title": "EENG 231 Lec2.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-231-Lec2.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 251",
    "title": "EENG 251 - Copy.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-251-Copy.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 291",
    "title": "EENG 291 Lec 4.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-291-Lec-4.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 291",
    "title": "EENG 291 Lec1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-291-Lec1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 291",
    "title": "EENG 291 Lec2 and 3.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-291-Lec2-and-3.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 292",
    "title": "EENG 292 DOC 2.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-292-DOC-2.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 292",
    "title": "EENG 292 lec 1 to 4.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-292-lec-1-to-4.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 352",
    "title": "EENG 352 Lec 1 2 and 3.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-352-Lec-1-2-and-3.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 352",
    "title": "EENG 352 Lec 3 to 6.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-352-Lec-3-to-6.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 352",
    "title": "EENG 352 Notes Lec 8 to Last.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-352-Notes-Lec-8-to-Last.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 352",
    "title": "EENG 352 Practical (1).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-352-Practical-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 354",
    "title": "EENG 354.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-354.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "EENG 361power system .pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-361power-system-.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393",
    "title": "EENG 393 Analogue Electronics 1 Notes.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-393-Analogue-Electronics-1-Notes.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 394",
    "title": "EENG 394 Lec 1 2 and 3.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-394-Lec-1-2-and-3.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 394",
    "title": "EENG 394 Lec 3 to 6.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-394-Lec-3-to-6.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 394",
    "title": "EENG 394 Notes Lec 7 to Last.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-394-Notes-Lec-7-to-Last.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 395",
    "title": "EENG 395 ANALOGUE ELECTRONICS II SUPP.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-395-ANALOGUE-ELECTRONICS-II-SUPP.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 424",
    "title": "EENG 424 ENGINEERING RESEARCH METHODS NOTES.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-424-ENGINEERING-RESEARCH-METHODS-NOTES.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 444",
    "title": "EENG 444.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-444.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 445",
    "title": "EENG 445 ELECTRICAL MOTORS II PAPER.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-445-ELECTRICAL-MOTORS-II-PAPER.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 464",
    "title": "EENG 464.docx.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-464.docx.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 481",
    "title": "EENG 481 - Exam (2).docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-481-Exam-2.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 481",
    "title": "EENG 481 - Exam.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-481-Exam.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 481",
    "title": "EENG 481 Lec 5 to 8.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-481-Lec-5-to-8.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 481",
    "title": "EENG 481 Lec1-4.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-481-Lec1-4.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 482",
    "title": "EENG 482 Week 12 Introduction to DTFT and DFT.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-482-Week-12-Introduction-to-DTFT-and-DFT.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 482",
    "title": "EENG 482 Week 9, 13 and 14.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-482-Week-9-13-and-14.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 483",
    "title": "EENG 483 Notes 1-4.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-483-Notes-1-4.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 483",
    "title": "EENG 483 Notes.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EENG-483-Notes.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EET 416",
    "title": "EET 416-ELECTRICAL MACHINE DRIVES_251021_084213.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/EET-416-ELECTRICAL-MACHINE-DRIVES_251021_084213.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "General engineering",
    "title": "Electrical Engineering Materials Lec1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Electrical-Engineering-Materials-Lec1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Electrical Machines Design Part 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Electrical-Machines-Design-Part-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "electrical-machines-1-notes.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/electrical-machines-1-notes.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Electronic Devices and Circuit  2024.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Electronic-Devices-and-Circuit-2024.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Embeded Software Development Principles  2024.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Embeded-Software-Development-Principles-2024.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "Geothermal4.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Geothermal4.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "index.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/index.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Induction Motors.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Induction-Motors.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "Introduction to analysis.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Introduction-to-analysis.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "intro_analysis.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/intro_analysis.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "L34_VV.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/L34_VV.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Lec 4-8.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Lec-4-8.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "Lecture one introduction to embedded systems.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Lecture-one-introduction-to-embedded-systems.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "lecture1424353332.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/lecture1424353332.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Machine 2 (2022).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Machine-2-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Machine 2.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Machine-2.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 222",
    "title": "MATH 222.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-222.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 241",
    "title": "MATH 241 (1).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-241-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 241",
    "title": "MATH 241 PROBABILITY AND STATISTICS I JAN-APRIL, 2021.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-241-PROBABILITY-AND-STATISTICS-I-JAN-APRIL-2021.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 241",
    "title": "MATH 241.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-241.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 323",
    "title": "Math 323 Error pdf 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Math-323-Error-pdf-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 323",
    "title": "Math 323 Interpolation pdf 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Math-323-Interpolation-pdf-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 407",
    "title": "math 407 exams.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/math-407-exams.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "MATH 420_421 PDE I SUP.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-420_421-PDE-I-SUP.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 421",
    "title": "MATH 421 LAST LECTURES.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-421-LAST-LECTURES.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 421",
    "title": "Math 421(2).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Math-4212.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "MATH 421",
    "title": "MATH 421.docx.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MATH-421.docx.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "MHD generator and Fuel Cells.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MHD-generator-and-Fuel-Cells.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "Microprocessor and microcontroller.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Microprocessor-and-microcontroller.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EEE 393",
    "title": "Module 2 - Bipolar Transistor EEE 393 Analogue Electronics 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Module-2-Bipolar-Transistor-EEE-393-Analogue-Electronics-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393",
    "title": "Module 3 - Junction Field Effect Transistor and MOS FET EENG 393.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Module-3-Junction-Field-Effect-Transistor-and-MOS-FET-EENG-393.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Module 5a.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Module-5a.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 393",
    "title": "Module-1 EENG 393 Analogue Electronics 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Module-1-EENG-393-Analogue-Electronics-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 482",
    "title": "Module-1 EENG 482 SIGNAL AND SYSTEMS.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Module-1-EENG-482-SIGNAL-AND-SYSTEMS.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 482",
    "title": "Module-2 EENG 482 Basic Operation on Signals.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Module-2-EENG-482-Basic-Operation-on-Signals.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "MOSFET  and Amplifiers.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/MOSFET-and-Amplifiers.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "mosfet study.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/mosfet-study.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "motors 2022.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/motors-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "motors 2023.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/motors-2023.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Motors protection.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Motors-protection.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "ODE 1(6).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/ODE-16.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "one line diagram representation.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/one-line-diagram-representation.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Org. Structure.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Org.-Structure.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "PHIL 100",
    "title": "Phil 100 2022.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Phil-100-2022.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "PHIL 100",
    "title": "PHIL 100 INTRODUCTION TO PHILOSOPHY TOPIC 1 NOTES.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/PHIL-100-INTRODUCTION-TO-PHILOSOPHY-TOPIC-1-NOTES.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Pole Placement technique with Ackerman's formula.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Pole-Placement-technique-with-Ackermans-formula.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "POWER ELECTRONICS DIGITAL NOTES.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/POWER-ELECTRONICS-DIGITAL-NOTES.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "Power generation comcepts.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Power-generation-comcepts.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "POWER SUBSTATIONS.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/POWER-SUBSTATIONS.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "POWER SYSTEM ANALYSIS NOTES.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/POWER-SYSTEM-ANALYSIS-NOTES.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "RE Part 1.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/RE-Part-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "RE Part 3.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/RE-Part-3.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "ROBOTICS.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/ROBOTICS.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "root locus plot example.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/root-locus-plot-example.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "ROOT LOCUS.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/ROOT-LOCUS.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "SEM VII BEE701 power system analysis.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/SEM-VII-BEE701-power-system-analysis.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "Simpson rule and Error analysis.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Simpson-rule-and-Error-analysis.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "SMA 200",
    "title": "SMA 200 Calculus II.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/SMA-200-Calculus-II.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "SOLAR ENERGY [Autosaved].pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/SOLAR-ENERGY-Autosaved.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "Statistics-2200-Notes.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Statistics-2200-Notes.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Robotics and embedded systems",
    "title": "TheFirstPracticalLED.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/TheFirstPracticalLED.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "THREE PHASE  and SINGLE PHASE INDUCTION MACHINES LECTURE NOTES 2025.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/THREE-PHASE-and-SINGLE-PHASE-INDUCTION-MACHINES-LECTURE-NOTES-2025.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "TL parameters - Resistance and Inductance.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/TL-parameters-Resistance-and-Inductance.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Transimission Lines Design.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Transimission-Lines-Design.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "TYPES OF DC MOTORS.docx.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/TYPES-OF-DC-MOTORS.docx.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Electrical machines and motors",
    "title": "Types of Turbines, generators and adv.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Types-of-Turbines-generators-and-adv.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "Unit-6.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Unit-6.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Unclassified – review title",
    "title": "unit_3_transformer.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/unit_3_transformer.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "vector analysis book ( PDFDrive ) (1).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/vector-analysis-book-PDFDrive-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "waves_fourier.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/waves_fourier.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "waves_quantum (1).pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/waves_quantum-1.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Signals and systems",
    "title": "Week 10 Signal Discretization and Frequency Response.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-10-Signal-Discretization-and-Frequency-Response.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 482",
    "title": "Week 6 EENG 482 Case Study of Different Signals from Communication and Biomedical Fields.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-6-EENG-482-Case-Study-of-Different-Signals-from-Communication-and-Biomedical-Fields.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 482",
    "title": "Week 7 Impulse response characterization- EENG 482 Signals and Systems.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-7-Impulse-response-characterization-EENG-482-Signals-and-Systems.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Signals and systems",
    "title": "Week 7B Z Transform for Continous Time Systems.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-7B-Z-Transform-for-Continous-Time-Systems.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 353",
    "title": "Week-1 EENG 353 Electronic Device & Circuits.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-1-EENG-353-Electronic-Device-Circuits.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 395",
    "title": "Week-1 EENG 395 Analogue Electronics II.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-1-EENG-395-Analogue-Electronics-II.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Week-11 Comparison of Active and Passive Filters.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-11-Comparison-of-Active-and-Passive-Filters.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Week-12 and 13 Power Amplifiers - Power BJT and Power FET Amplifiers.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-12-and-13-Power-Amplifiers-Power-BJT-and-Power-FET-Amplifiers.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 395",
    "title": "Week-2 Operational Amplifiers EENG 395.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-2-Operational-Amplifiers-EENG-395.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 353",
    "title": "Week-2 Rectifiers EENG 353.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-2-Rectifiers-EENG-353.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 395",
    "title": "Week-3 EENG 395 Analogue Electronics II.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-3-EENG-395-Analogue-Electronics-II.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "EENG 395",
    "title": "Week-7 and Week-8 Frequency Modulation and Amplitude Modulation (EENG 395 Analogue Electronics II).docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-7-and-Week-8-Frequency-Modulation-and-Amplitude-Modulation-EENG-395-Analogue-Electronics-II.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Mathematics",
    "title": "Week-7 Small Signal Model of BJT.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-7-Small-Signal-Model-of-BJT.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Analogue electronics and devices",
    "title": "Week-8 MOSFET small signal model.docx",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Week-8-MOSFET-small-signal-model.docx",
    "date": "Added 17 Dec 2026",
    "kind": "Word document",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "Wind Energy5.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Wind-Energy5.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  },
  {
    "course": "Power systems and energy",
    "title": "Wind.pdf",
    "desc": "Imported from the Baya notes ZIP. Course grouping is based on the visible filename; academic year and semester were not supplied.",
    "file": "files/study-materials/baya-notes/Wind.pdf",
    "date": "Added 17 Dec 2026",
    "kind": "PDF",
    "category": "Baya notes collection",
    "year": "Not specified",
    "semester": "Not specified"
  }
];

// Add photos like this: { src: "images/lamp-bench.jpg", caption: "Study lamp on the bench" },
const gallery = [
  {
    "src": "images/gallery/IMG_20260629_112110_654.jpg",
    "caption": "Engineering site visit — safety helmet and workwear"
  },
  {
    "src": "images/gallery/IMG_20260629_164041_493.jpg",
    "caption": "Construction site — structural work in progress"
  },
  {
    "src": "images/gallery/IMG_20260629_164240_492.jpg",
    "caption": "On-site engineering experience"
  },
  {
    "src": "images/gallery/IMG_20260629_164243_676.jpg",
    "caption": "Construction site inspection"
  },
  {
    "src": "images/gallery/IMG_20260717_134141_537.jpg",
    "caption": "Site work and building construction"
  },
  {
    "src": "images/gallery/IMG_20260717_134202_565.jpg",
    "caption": "Engineering site portrait"
  },
  {
    "src": "images/gallery/IMG_20260717_134204_396.jpg",
    "caption": "Construction site experience"
  },
  {
    "src": "images/gallery/IMG_20260718_094049_458.jpg",
    "caption": "Electronics and prototyping workbench"
  },
  {
    "src": "images/gallery/IMG_20260718_094055_851.jpg",
    "caption": "Tools and components for practical electronics"
  },
  {
    "src": "images/gallery/IMG_20260720_095826_482.jpg",
    "caption": "Reinforcement and structural installation"
  },
  {
    "src": "images/gallery/IMG_20260720_163517_423.jpg",
    "caption": "Structural reinforcement detail"
  },
  {
    "src": "images/gallery/IMG_20260720_163518_300.jpg",
    "caption": "Construction reinforcement work"
  },
  {
    "src": "images/gallery/IMG_20260830_093058_689.jpg",
    "caption": "Professional portrait"
  },
  {
    "src": "images/gallery/IMG_20260830_093254_674.jpg",
    "caption": "Professional portrait outdoors"
  },
  {
    "src": "images/gallery/IMG_20260901_120459_140.jpg",
    "caption": "Electronics circuit board prototype"
  },
  {
    "src": "images/gallery/IMG_20260901_120510_345.jpg",
    "caption": "Electronic control board and wiring"
  },
  {
    "src": "images/gallery/IMG_20260922_173218_722.jpg",
    "caption": "Campus and engineering journey"
  },
  {
    "src": "images/gallery/IMG_20260922_173224_214.jpg",
    "caption": "Campus portrait"
  },
  {
    "src": "images/gallery/IMG_20261009_122248_638.jpg",
    "caption": "Electronics wiring and prototype setup"
  }
];

// Electrical drawings. Put the picture in images/drawings and the PDF in files/drawings.
const drawings = [
  {
    "title": "01.7 BLOCK 4  COMMERCIAL FACILITIES, STUDIOS & 1BEDROOMS",
    "category": "Building electrical drawings",
    "image": "images/drawings/01-7-block-4--commercial-facilities-studios-1bedrooms.jpg",
    "pdf": "files/reference-drawings/01-7-block-4--commercial-facilities-studios-1bedrooms.pdf",
    "description": "PDF drawing; open the preview or download the full PDF."
  },
  {
    "title": "01.8 BLOCK 4  COMMERCIAL FACILITIES, STUDIOS & 1BEDROOMS",
    "category": "Building electrical drawings",
    "image": "images/drawings/01-8-block-4--commercial-facilities-studios-1bedrooms.jpg",
    "pdf": "files/reference-drawings/01-8-block-4--commercial-facilities-studios-1bedrooms.pdf",
    "description": "PDF drawing; open the preview or download the full PDF."
  },
  {
    "title": "Electrical drawing image 1",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-0-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 2",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-2-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 3",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-3-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 4",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-4-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 5",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-5-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 6",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-7-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 7",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-8-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 8",
    "category": "Electrical drawing images",
    "image": "images/drawings/5da35935-982b-418f-9e67-3f31a31a3218-9-watermark.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "CO Model 1",
    "category": "CO Model",
    "image": "images/drawings/co-model-1.jpg",
    "pdf": "files/reference-drawings/co-model-1.pdf",
    "description": "PDF drawing; open the preview or download the full PDF."
  },
  {
    "title": "CO Model",
    "category": "CO Model",
    "image": "images/drawings/co-model.jpg",
    "pdf": "files/reference-drawings/co-model.pdf",
    "description": "PDF drawing; open the preview or download the full PDF."
  },
  {
    "title": "Electrical drawing image 9",
    "category": "Electrical drawing images",
    "image": "images/drawings/img-20261211-083824-173.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 10",
    "category": "Electrical drawing images",
    "image": "images/drawings/img-20261211-083826-460.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 11",
    "category": "Electrical drawing images",
    "image": "images/drawings/img-20261211-083838-233.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Electrical drawing image 12",
    "category": "Electrical drawing images",
    "image": "images/drawings/img-20261211-084025-168.jpg",
    "pdf": "",
    "description": "Uploaded electrical drawing image."
  },
  {
    "title": "Typical Floor Model",
    "category": "Floor plan",
    "image": "images/drawings/typical-floor-model.jpg",
    "pdf": "files/reference-drawings/typical-floor-model.pdf",
    "description": "PDF drawing; open the preview or download the full PDF."
  }
];
