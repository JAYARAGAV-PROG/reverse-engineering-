(window.UNITS = window.UNITS || []).push({
  id: "u1", no: 1, short: "Intro to RE",
  title: "Introduction to Reverse Engineering",
  syllabus: "Reverse Engineering – The Generic Process, Forward Engineering vs Reverse Engineering, Computer Vision and Reverse Engineering, Structured-light Range Imaging, Scanner Pipeline.",
  partA: "6–8 of 20 MCQs", partB: "Q21 (8 marks, either/or)",
  sections: [
    { id: "u1-generic", title: "Generic process of Reverse Engineering (3 phases)", priority: 1, asked: ["N24", "J25", "N25", "M26"],
      why: "Asked in EVERY paper as the Q21 (8 marks) question. Learn this first.",
      points: [
        "**Definition:** RE is the process of obtaining a geometric CAD model from 3-D points acquired by scanning/digitizing existing parts or products. It duplicates a part/subassembly/product that has no drawings, documentation or CAD model.",
        "The generic process has **three phases: (1) Scanning → (2) Point processing → (3) Application-specific geometric model development.**",
        "**Phase 1 – Scanning:** choose the scanning strategy, prepare the part, scan it to capture all geometric features (steps, slots, pockets, holes). Output = **point cloud**. Scanners are either contact or non-contact.",
        "**Contact scanners:** probes follow the surface; based on CMM technology; tolerance **±0.01 to 0.02 mm**; slow (point-by-point); contact pressure makes soft materials (rubber) hard to scan.",
        "**Non-contact scanners:** lasers, optics and CCD sensors; tolerance **±0.025 to 0.2 mm**; shiny surfaces cause problems so a temporary fine powder coating may be sprayed.",
        "**Phase 2 – Point processing:** import point cloud, **reduce noise, reduce number of points** using filters, and **merge multiple scans** (needs good datum planning – bad datums add error).",
        "**Phase 3 – Geometric model development:** the most complex step; surface-fitting algorithms build surfaces/solids from the cloud. Output formats: **IGES, VDA, STL, DXF, OBJ, VRML, ISO G-code**.",
        "Flow to remember: **Physical part → Scan → Point cloud → Clean/merge → Mesh/Surface → CAD model → Application (manufacture / inspect / analyse).**"
      ]},
    { id: "u1-fwd-rev", title: "Forward vs Reverse Engineering (+ why use RE)", priority: 1, asked: ["N24", "N25", "M26"],
      why: "Appears as a 8-mark either/or in 3 of 4 papers and as a repeat MCQ every year.",
      points: [
        "**Forward engineering:** traditional route from high-level abstractions / logical designs → physical implementation (requirements → design → CAD → manufacture).",
        "**Reverse engineering:** physical part → digital data → CAD model (used when drawings, BOM or engineering data don’t exist).",
        "**Why use RE:** original manufacturer no longer exists; data is lost/obsolete; inspection & quality control (compare part with CAD); analyse competitors’ products; 3-D data for animation/games/movies; dental/surgical prosthetics, tissue-engineered parts and surgical planning."
      ],
      table: { head: ["Basis", "Forward engineering", "Reverse engineering"], rows: [
        ["Direction", "Concept/design → product", "Product → data/design"],
        ["Starting point", "Requirements & specifications", "Existing physical part"],
        ["Output", "New product + drawings", "Point cloud → CAD model / documentation"],
        ["Typical tool", "CAD/CAE", "Scanner + RE software (CARE)"],
        ["Use", "New product development", "Legacy parts, inspection, competitor analysis, medical"],
        ["Exam keyword", "Associated with new product development", "Understand & document an existing system"]
      ]}
    },
    { id: "u1-scanner-pipeline", title: "Scanner pipeline", priority: 1, asked: ["M26", "J25 (MCQ)", "N25 (MCQ)"],
      why: "Q21(a) in May 2026 and a repeat MCQ (‘first/final stage of scanner pipeline’).",
      points: [
        "The scanner pipeline = steps a laser range scanner follows to capture 3-D data of a real object and convert it into a CAD description.",
        "**1. Data collection – Calibration:** a transform **T** converts a range image into a 3-D point cloud (every point gets x, y, z).",
        "**2. Data collection – View registration:** multiple views overcome **occlusions**; views are aligned with a rigid transform **p′ = R·p + t** (R = rotation matrix, t = translation vector).",
        "**3. Mesh reconstruction:** registered points are connected into a triangulated polygon mesh.",
        "**4. Surface fitting:** feature detection finds surface discontinuities → control grid is built → a higher-order (NURBS) surface is fitted to the data.",
        "Memory trick: **C-R-M-S** (Calibrate → Register → Mesh → Surface)."
      ]},
    { id: "u1-structured-light", title: "Structured-light range imaging", priority: 1, asked: ["J25", "M26", "N25 (MCQ)"],
      why: "Direct 8-marker twice (Jul 2025, May 2026) plus 3 MCQs every paper.",
      points: [
        "Structured-light = **triangulation** method: geometry of light source, camera and object is used to recover the range (distance).",
        "Range value depends on **three parameters: baseline distance (source ↔ camera), viewing angle of the camera, illumination angle of the source.**",
        "Accuracy depends mainly on the **camera resolution**, geometric dimensions and illumination (pattern) precision; camera resolution is the primary control parameter.",
        "**Types:** (i) **Point laser** – single point, slow; (ii) **Sheet-of-light** – a line is projected, hundreds of points per frame; (iii) **Coded-light** – a projector with a screen pattern projects a pattern; fast, whole area at once.",
        "**What is projected onto the object:** structured patterns of light (point, line/sheet, stripe or grid).",
        "**Advantages over laser systems:** very fast (up to millions of points/s), colour/texture information available, no laser (safe for humans).",
        "Belongs to the **non-contact, optical, active** category."
      ]},
    { id: "u1-cv", title: "Computer vision & 3-D stereo (CW, TOF, triangulation)", priority: 2, asked: ["J25 (MCQ)", "N25 (MCQ)", "M26 (MCQ)"],
      why: "Mostly asked as MCQs; also feeds the ‘data capturing techniques’ 8-marker.",
      points: [
        "**Computer vision** takes **images and videos** as input and converts visual data into 3-D models for analysis; the key hardware component is an **image sensor/camera**.",
        "**Passive stereo (stereovision):** two cameras, like human eyes, using only ambient light. Drawback = **correspondence problem** (matching a point in image 1 to image 2).",
        "**Active stereo:** replace one camera with a controlled light source (usually a **laser**) → simpler correspondence and more accurate depth.",
        "Three families of active range imaging: **(1) Continuous-wave modulation** – measures phase difference between transmitted and returning wave (distance ∝ phase difference); **(2) Time-of-flight** – like radar, times a laser pulse out and back; needs very fast electronics; **(3) Structured-light triangulation** – depth from geometry of camera, object and light source."
      ]},
    { id: "u1-strategy", title: "RE strategy – factors before scanning", priority: 3, asked: [],
      why: "Not asked directly yet but good for 8-mark extension and quick MCQs.",
      points: [
        "Reason for reverse engineering the part",
        "Number of parts: single or multiple",
        "Part size: large or small; complexity: simple or complex",
        "Material: hard or soft; finish: shiny or dull",
        "Geometry: organic or prismatic; internal or external features",
        "Accuracy required: linear or volumetric",
        "Forward (CAE) vs Reverse (**CARE** = Computer-Aided Reverse Engineering)."
      ]}
  ],
  questions: [
    { q: "Explain the generic process of reverse engineering with a neat block diagram.", marks: 8, asked: ["N24", "J25", "N25"], prob: "Almost certain", refs: ["u1-generic"],
      outline: ["Define RE (physical → CAD).", "Draw 3-block flow: Scanning → Point processing → Geometric model development.", "Explain each phase with contact/non-contact, filters/registration, surface fitting.", "Mention tolerances (±0.01–0.02 mm contact; ±0.025–0.2 mm non-contact) and output formats."] },
    { q: "Compare forward engineering and reverse engineering in engineering design.", marks: 8, asked: ["N24", "N25", "M26"], prob: "Very high", refs: ["u1-fwd-rev"],
      outline: ["Define both.", "Table of 6+ differences.", "Why RE is used (5 reasons).", "One example each."] },
    { q: "Explain the scanner pipeline in reverse engineering.", marks: 8, asked: ["M26"], prob: "High", refs: ["u1-scanner-pipeline"],
      outline: ["Calibration (T: range image → point cloud).", "View registration (R, t) to remove occlusion.", "Mesh reconstruction.", "Surface fitting with feature detection & control grid.", "Sketch the four-box pipeline."] },
    { q: "Explain the concept of structured light / structured-light range imaging.", marks: 8, asked: ["J25", "M26"], prob: "High", refs: ["u1-structured-light", "u1-cv"],
      outline: ["Triangulation geometry: baseline, viewing angle, illumination angle.", "Point, sheet-of-light, coded-light scanners.", "Advantages vs laser; accuracy depends on camera resolution.", "Compare with time-of-flight if the question says ‘structured light and TOF’."] },
    { q: "Briefly discuss the need for reverse engineering.", marks: 8, asked: ["N24"], prob: "Medium", refs: ["u1-fwd-rev"],
      outline: ["Original manufacturer gone / data lost.", "Inspection & QC.", "Competitor analysis.", "Animation, medical prosthetics, surgical planning."] }
  ],
  mcqs: [
    { q: "The generic process of reverse engineering consists of how many phases?", o: ["Two", "Three", "Four", "Five"], a: 1, e: "Scanning, point processing, application-specific geometric model development.", tag: "Notes" },
    { q: "Which phase of reverse engineering involves understanding the system’s components and interrelationships?", o: ["Implementation", "Analysis", "Documentation", "Reconstruction"], a: 1, e: "Analysis phase. Asked in Nov 2024, Nov 2025, May 2026.", tag: "PYQ ×3" },
    { q: "Forward engineering is generally associated with ______.", o: ["Legacy systems", "System disassembly", "New product development", "Code analysis"], a: 2, e: "Forward engineering moves from requirements/design to a new product.", tag: "PYQ ×3" },
    { q: "The process of obtaining a geometric CAD model from 3-D points acquired by scanning/digitizing is called ______.", o: ["Forward engineering", "Reverse engineering", "Shop-floor engineering", "Data acquisition"], a: 1, e: "Definition of reverse engineering.", tag: "PYQ ×3" },
    { q: "The first stage of the scanner pipeline is ______.", o: ["Data processing", "Data acquisition (collection)", "Data storage", "Model reconstruction"], a: 1, e: "Data collection (calibration) comes first, then registration, mesh reconstruction, surface fitting.", tag: "PYQ ×2" },
    { q: "What is projected onto the object in structured-light range imaging?", o: ["Random dots", "Infrared radiation only", "Gamma rays", "Structured patterns of light"], a: 3, e: "Point, sheet/line, stripe or coded patterns.", tag: "PYQ ×3" },
    { q: "The accuracy of structured-light range imaging mainly depends on ______.", o: ["Light pattern / camera resolution", "Sound intensity", "Temperature of object", "Material tensile strength"], a: 0, e: "Camera resolution and illumination-pattern precision control the accuracy. (Option A is the only optical one.)", tag: "PYQ May 26" },
    { q: "The input commonly used in computer vision is ______.", o: ["Text files", "Sound waves", "Audio signals", "Images and videos"], a: 3, e: "Computer vision processes visual data.", tag: "PYQ May 26" },
    { q: "Which is a key component of computer-vision systems used for reverse engineering?", o: ["Image sensor", "Text editor", "Audio recorder", "Compiler"], a: 0, e: "Image sensor / camera captures the object.", tag: "PYQ Jul 25" },
    { q: "How does computer vision support reverse engineering?", o: ["Simulating thermal properties of metals", "Converting visual data into 3-D models for analysis", "Replacing CAD software completely", "Reducing weight of manufactured parts"], a: 1, e: "Images → 3-D models.", tag: "PYQ Nov 25" },
    { q: "Structured-light range imaging belongs to which category?", o: ["Additive manufacturing", "Non-contact 3-D scanning", "Subtractive machining", "Thermal scanning"], a: 1, e: "It is an optical non-contact method.", tag: "PYQ Nov 25" },
    { q: "Which technique uses a light source to measure the physical properties of an object without direct contact?", o: ["Coordinate measuring machine", "Ultrasonic testing", "Laser scanning", "X-ray radiography"], a: 2, e: "Laser scanning is optical, non-contact.", tag: "PYQ ×3" },
    { q: "Which technology is used in non-contact scanners to capture data points?", o: ["Touch probe", "Optics and laser", "Vernier caliper", "Trigger probe"], a: 1, e: "Lasers, optics and CCD sensors.", tag: "PYQ ×3" },
    { q: "The typical tolerance of contact (CMM-based) scanning is ______.", o: ["±0.01 to 0.02 mm", "±0.5 to 1 mm", "±1 to 2 mm", "±5 mm"], a: 0, e: "Contact probes are the most accurate; non-contact is ±0.025–0.2 mm.", tag: "Notes" },
    { q: "In the scanner pipeline, view registration is done to ______.", o: ["Remove colour", "Overcome occlusions by merging multiple views", "Print the model", "Reduce file size"], a: 1, e: "Rigid transform p′ = R·p + t aligns the scans.", tag: "Notes" },
    { q: "The correspondence problem is associated with ______.", o: ["Passive stereovision", "CT scanning", "Time-of-flight laser", "Destructive scanning"], a: 0, e: "Matching a point between two camera images.", tag: "Notes" },
    { q: "In structured-light range imaging, the range depends on all EXCEPT ______.", o: ["Baseline distance", "Viewing angle of camera", "Illumination angle of source", "Colour of the object"], a: 3, e: "Baseline, viewing angle and illumination angle.", tag: "Notes" },
    { q: "Which range-imaging method measures phase difference between transmitted and returned laser wave?", o: ["Continuous-wave modulation", "Structured-light triangulation", "Photogrammetry", "Destructive scanning"], a: 0, e: "Distance is proportional to phase difference.", tag: "Notes" },
    { q: "The output of the scanning phase is ______.", o: ["Point cloud data", "STL slices", "G-code", "Final prototype"], a: 0, e: "Scanners produce clouds of points.", tag: "Notes" },
    { q: "Which of the following is NOT an output file format of the geometric model phase?", o: ["IGES", "STL", "DXF", "MP3"], a: 3, e: "IGES, VDA, STL, DXF, OBJ, VRML, G-code are RE outputs.", tag: "Notes" },
    { q: "Why are shiny parts coated with a fine powder before non-contact scanning?", o: ["To make them heavier", "To avoid reflections that disturb the sensor", "To cool them", "To clean them"], a: 1, e: "Light on shiny surfaces gives bad readings.", tag: "Notes" },
    { q: "Which sheet-of-light scanner projects ______.", o: ["A single point", "A line of light", "A magnetic field", "Sound pulses"], a: 1, e: "A thin plane of light creates a line on the object.", tag: "Notes" }
  ]
});
