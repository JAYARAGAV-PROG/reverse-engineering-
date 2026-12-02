(window.UNITS = window.UNITS || []).push({
  id: "u3", no: 3, short: "Data Processing",
  title: "Data Processing",
  syllabus: "Selecting a Reverse Engineering System – The Selection Process, Point Capture Devices, and Post-processing the Captured Data – Case Studies in Post-processing of data.",
  partA: "3–5 of 20 MCQs", partB: "Q23 (8 marks, either/or) + Part C (15 marks) possible",
  sections: [
    { id: "u3-selection", title: "Selection process & criteria of RE systems for industries", priority: 1, asked: ["N24", "J25", "N25", "M26"],
      why: "ONLY question asked in all 4 papers for this unit. Guaranteed marks – learn the 8 steps.",
      points: [
        "**Aim:** reach a purchasing decision that satisfies as many stakeholder requirements as possible, as quickly as possible, accepting compromise (no system is a perfect fit).",
        "**Two components:** **Technical evaluation** (best hardware/software technically) and **Commercial evaluation** (vendor’s financial stability, reputation, local support).",
        "**Industry selection process – 8 steps:** (1) **Identify purpose** – legacy parts, competitor analysis, product improvement, digitalization, quality inspection. (2) **Select the component** – criticality, complexity, obsolescence, failure rate. (3) **Choose RE method** – manual measurement, 2D/3D scanning (CMM, laser, CT), photogrammetry, hybrid. (4) **Data acquisition** – geometry, material (spectroscopy/hardness), functional data. (5) **Data processing & CAD reconstruction** – clean cloud/mesh, build CAD in Geomagic/CATIA/SolidWorks, add design intent. (6) **Validation & testing** – deviation, FEA, prototype, functional test. (7) **Manufacturing & documentation** – drawings, CNC/AM/casting. (8) **Implementation & feedback**.",
        "**One-line flow:** Purpose → Product → Method → Capture → CAD → Validate → Manufacture → Document.",
        "**System selection team steps (Fig 4.1):** (i) team formation – ‘inner team’ full-time + ‘outer team’ of stakeholder reps; (ii) business opportunity & technical requirements, budget, buy vs lease, in-house vs service bureau; (iii) vendor & system information gathering; (iv) vendor short-listing; (v) visit short-listed vendors; (vi) detailed vendor assessment (rank-weighting grid); (vii) benchmarking; (viii) commercial evaluation of chosen vendor.",
        "**Selection criteria for a device:** accuracy (CMM > structured light > laser scanner > photogrammetry); speed (laser/structured light faster than CMM); surface type (shiny/transparent need spray); object size (small → CMM/structured light, large → photogrammetry/terrestrial laser); cost (photogrammetry lowest → CMM/structured light → CT highest).",
        "**Choose representation:** point cloud → polygon mesh → surface → solid/parametric model (STL for 3D printing, surface for visualisation, solid for manufacturing, parametric for redesign). Validate with dimensional inspection, deviation/colour maps, cross-sections, tolerance check."
      ]},
    { id: "u3-postprocessing", title: "Post-processing of captured data (steps + case study)", priority: 1, asked: ["J25 (8m + 15m)", "M26 (MCQ ×3)", "N25 (MCQ)"],
      why: "15-mark Part C in July 2025 and the most repeated MCQ concept (merge point clouds, mesh generation).",
      points: [
        "**Purpose:** enhance the captured data and convert it into a usable format (clean, align, mesh, surface, CAD).",
        "**Step 1 – Point-cloud processing:** noise reduction (reflections, vibration), outlier removal, **alignment/registration** of multiple scans into one coordinate system (reference markers or curvature-based algorithms).",
        "**Step 2 – Mesh generation:** triangulation (STL/OBJ, **Delaunay** algorithm gives connectivity), hole filling, mesh optimization/decimation.",
        "**Step 3 – Surface reconstruction:** curve & surface fitting with **NURBS**, smoothing, feature recognition (holes, slots, fillets, chamfers, threads).",
        "**Step 4 – CAD model creation:** import into SolidWorks/CATIA/NX/Creo and make a parametric model; verify against the point cloud.",
        "**Step 5 – Quality check & validation:** deviation analysis, tolerance verification, export for CNC / 3-D printing / FEA / CFD.",
        "**Common challenge:** aligning and merging multiple point clouds. Scanners produce millions of points so clean-up must be automated.",
        "**Inspection of RE model:** compare scanned cloud with CAD for first-article inspection, wear and deformation; align using ≥3 reference points or a ‘best-fit’ algorithm that minimizes error.",
        "**NURBS curves:** polynomial segments joined with tangent and curvature continuity, defined by control points."
      ]},
    { id: "u3-case", title: "Case study – post-processing a CT-based cranial implant (Mimics)", priority: 2, asked: ["N25 (15m)", "J25 (15m)"],
      why: "Use this as the ‘with a case study’ part of any 15-mark post-processing / implant question.",
      points: [
        "**Problem:** patient suffered blunt-force trauma to the right craniofacial region; a **cranial plate** was needed.",
        "**Capture:** skull scanned by **CT**; slices stored in **DICOM**.",
        "**Mimics steps:** import DICOM → load project, choose orientation → set threshold (default **226**) → first mask appears → select skull region and **region grow** (yellow mask, removes background noise) → **Calculate 3D** → edit mask → save **binary STL**.",
        "**Next:** STL cleaned/mirrored in RE/CAD software, implant designed to cover the defect, checked for fit, then built by RP/AM (SLS/SLM titanium) – see Unit 4 & 5.",
        "**Design checklist:** mechanical properties, **biocompatibility**, cost-effective manufacture, **geometric accuracy**."
      ]},
    { id: "u3-devices", title: "Point-capture devices – types, problems, tracking", priority: 2, asked: ["N24", "J25", "M26 (MCQ ×4)"],
      why: "Supplies the Part A MCQs (device function, reflective surfaces, contact vs non-contact).",
      points: [
        "**Point capture device:** tool that gathers 3-D coordinates (point cloud) from a physical object. Market splits into **contact** and **non-contact**; a 3rd ‘hybrid’ class mounts a non-contact scanner on a CMM head.",
        "**Contact:** (1) hard/manual probe – oldest, slowest; (2) touch-trigger probe – triggers automatically, LED/beep; (3) continuous analogue scanning (drag) probe – fastest contact, affected by surface finish and vibration; closed-loop systems adjust stylus.",
        "**Non-contact:** triangulation, time-of-flight/ranging, structured-light & stereoscopic imaging; medical: sound, X-ray, MRI.",
        "**Light-based problems:** **screening** (illuminated point not visible to receiver), **shading** (receiver sees point but light cannot reach), transparent objects, laser wavelength/power.",
        "**Tracking systems:** laser trackers with reflective markers (alignment of plant over large distances); LEDs tracked by cameras with unique modulated IDs.",
        "**Destructive systems:** embed in coloured resin, mill a slice, image, repeat – slow, destroys the original.",
        "**CMM configurations:** horizontal, vertical, gantry (gantry for large objects).",
        "**Software tools:** MeshLab, Geomagic Design X, PolyWorks, Rapidform (cloud & mesh); CATIA, SolidWorks, NX, Creo (CAD); ANSYS, Abaqus (analysis)."
      ]}
  ],
  questions: [
    { q: "Explain the selection process and its criteria of reverse engineering for industries.", marks: 8, asked: ["N24", "J25", "N25", "M26"], prob: "Certain", refs: ["u3-selection"],
      outline: ["Aim of selection – technical + commercial evaluation.", "8-step flow (Purpose → … → Feedback).", "Criteria: accuracy, speed, surface, size, cost.", "Draw the flow-chart."] },
    { q: "Discuss the post-processing of captured data in reverse engineering with an example / case study.", marks: 15, asked: ["J25 (Part C)", "J25 (8m)"], prob: "High", refs: ["u3-postprocessing", "u3-case"],
      outline: ["Purpose.", "5 steps: cloud → mesh → surface → CAD → validation.", "Algorithms: filters, ICP/registration, Delaunay, NURBS.", "Case: cranial plate from CT using Mimics (threshold 226, region grow, STL).", "Benefits and challenges."] },
    { q: "Describe the types of point-capture devices and the factors for choosing them.", marks: 8, asked: [], prob: "Medium (never asked yet)", refs: ["u3-devices", "u3-selection"],
      outline: ["Contact vs non-contact vs hybrid.", "Probe types.", "Shading/screening.", "Accuracy, speed, size, surface, cost table."] }
  ],
  mcqs: [
    { q: "A common challenge in post-processing captured data in reverse engineering is ______.", o: ["Selecting the correct material for the model", "Aligning and merging multiple point clouds", "Designing new features for the object", "Selecting the correct capture device"], a: 1, e: "Registration of scans is the classic problem.", tag: "PYQ ×4" },
    { q: "The main purpose of post-processing captured data is to ______.", o: ["Reduce the size of data", "Enhance the captured data and convert it into a usable format", "Capture additional points", "Print the data directly"], a: 1, e: "Clean + convert.", tag: "PYQ ×2" },
    { q: "Which software feature is essential for post-processing data in reverse engineering?", o: ["Real-time data capture", "Mesh generation and editing", "Rendering", "Alignment of system axis"], a: 1, e: "Mesh generation/editing.", tag: "PYQ ×2" },
    { q: "What is the primary function of a point-capture device?", o: ["Create a point on the object", "Capture surface data and convert it into a digital model", "Simulate object behaviour", "Locate (X,Y,Z) only"], a: 1, e: "It converts the surface into digital points.", tag: "PYQ ×2" },
    { q: "Which process is typically performed after initial data capture in RE?", o: ["Prototype making", "Data acquisition", "Surface modelling", "Material property assigning"], a: 2, e: "Capture → point processing → surface modelling.", tag: "PYQ N24" },
    { q: "In RE, the process of obtaining a meshed model from 3-D cloud points is called ______.", o: ["Scanning/digitizing method", "Forward engineering", "Reverse engineering", "Additive manufacturing"], a: 2, e: "Repeated PYQ definition.", tag: "PYQ ×3" },
    { q: "‘Screening’ in light-based scanners occurs when ______.", o: ["A point is illuminated but reflected light cannot reach the receiver", "The laser is too weak", "The object is wet", "The probe touches the part"], a: 0, e: "Shading is the reverse (receiver sees it, light cannot reach).", tag: "Notes" },
    { q: "Which probe is ‘dragged’ across the surface for continuous data?", o: ["Hard probe", "Touch-trigger probe", "Analogue scanning probe", "Photogrammetric probe"], a: 2, e: "Continuous analogue scanning (drag) probe.", tag: "Notes" },
    { q: "Which algorithm is mentioned for creating connectivity between scan points?", o: ["Delaunay", "Bubble sort", "Dijkstra", "Huffman"], a: 0, e: "Polygon topology via Delaunay triangulation.", tag: "Notes" },
    { q: "Rank accuracy (high→low) of point-capture technologies in the notes:", o: ["CMM > structured light > laser scanner > photogrammetry", "Photogrammetry > laser > structured light > CMM", "Laser > CMM > photogrammetry > structured light", "All are equal"], a: 0, e: "From the factor table.", tag: "Notes" },
    { q: "Which is the cheapest scanning approach and which the costliest?", o: ["CT cheapest; photogrammetry costliest", "Photogrammetry cheapest; CT costliest", "CMM cheapest; laser costliest", "All same"], a: 1, e: "Photogrammetry lowest → CT highest.", tag: "Notes" },
    { q: "A system selection team’s ‘outer team’ consists of ______.", o: ["Vendor staff", "Representatives of stakeholder groups", "Competitors", "Students"], a: 1, e: "They help define requirements and attend vendor events.", tag: "Notes" },
    { q: "Commercial evaluation of a vendor checks ______.", o: ["Laser wavelength", "Financial stability, reputation and local support", "File formats", "Scan speed"], a: 1, e: "Technical vs commercial evaluation.", tag: "Notes" },
    { q: "Which comes first in the industrial RE selection process?", o: ["Data acquisition", "Identify the purpose", "Validation", "Manufacturing"], a: 1, e: "Purpose → product → method → capture…", tag: "Notes" },
    { q: "Which representation is needed for 3-D printing?", o: ["STL/mesh", "Spreadsheet", "Parametric feature tree only", "Audio"], a: 0, e: "STL mesh for AM.", tag: "Notes" },
    { q: "In Mimics, the default threshold for the skull case study is ______.", o: ["100", "226", "512", "1000"], a: 1, e: "Threshold 226 and region grow.", tag: "Notes" },
    { q: "The file saved from Mimics for transfer is ______.", o: ["Binary STL", "DOCX", "MP4", "PDF"], a: 0, e: "Edited mask → Calculate 3D → binary STL.", tag: "Notes" },
    { q: "Hybrid point-capture devices are ______.", o: ["Non-contact scanners fixed on a CMM head", "Two CMMs", "Hand calipers", "Destructive machines"], a: 0, e: "Hybrid = contact + non-contact.", tag: "Notes" },
    { q: "Best-fit alignment of a scan to CAD is used for ______.", o: ["Inspection of the RE model", "Printing", "Painting", "Slicing"], a: 0, e: "Minimizes error between cloud and model.", tag: "Notes" },
    { q: "Hole filling closes gaps caused by ______.", o: ["Occluded or shadowed regions", "Nothing", "Excess light", "File size"], a: 0, e: "Mesh generation step.", tag: "Notes" }
  ]
});
