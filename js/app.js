/* =========================================================
   CRETECH SYSTEMS — site logic
   ========================================================= */

/* ---------- SETTINGS (edit these) ---------- */
// Paste your Formspree endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
// Leave it empty and the contact form sends messages through WhatsApp instead.
// (The old endpoint "mkgwqgwv" no longer exists on Formspree, which is why messages were failing.)
const FORMSPREE_ENDPOINT = "";
const WA_NUMBER = "254724083199";
const PHONE_DISPLAY = "+254 724 083 199";
const PHONE_TEL = "+254724083199";
const EMAIL = "info.creationstechsolutions254@gmail.com";

/* ---------- DATA ---------- */
const serviceData = [
    { name: "Hydraulic Road Bollards", short: "Road Bollards", desc: "High-security retractable bollards for vehicle control and perimeter protection.", icon: "fas fa-road-barrier", image: "images/images.jpg", tag: "Popular" },
    { name: "CCTV & Surveillance Rooms", short: "CCTV & Surveillance", desc: "Advanced CCTV systems and surveillance room setups for monitoring critical areas.", icon: "fas fa-video", image: "images/images1.jpg", tag: "Best Seller" },
    { name: "Full-Height Turnstiles & Access Control", short: "Access Control", desc: "Secure pedestrian access with full-height turnstiles and modern access control systems.", icon: "fas fa-door-open", image: "images/images2.jpg", tag: null },
    { name: "Smart Door Lock Systems", short: "Smart Door Locks", desc: "Automated door locks integrated with smart systems for offices, homes, and industrial facilities.", icon: "fas fa-lock", image: "images/images3.jpg", tag: "New" },
    { name: "ICT Networking & Telecommunication", short: "ICT Networking", desc: "Reliable network infrastructure design and installation for businesses.", icon: "fas fa-network-wired", image: "images/images4.jpg", tag: null },
    { name: "Home Automation & Smart Lighting", short: "Home Automation", desc: "Automated lighting, climate control, and smart home solutions for comfort and security.", icon: "fas fa-house-signal", image: "images/images5.jpg", tag: "Smart" },
    { name: "Solar Power Systems", short: "Solar Power", desc: "Renewable energy solutions including solar panels, inverters, and energy management.", icon: "fas fa-solar-panel", image: "images/images6.jpg", tag: "Eco" },
    { name: "Fire Alarms & Emergency Systems", short: "Fire Alarms", tagline: "Protecting What Matters Most, 24/7.", desc: "We specialize in the expert installation and management of fire alarm and emergency systems, backed by dedicated 24/7 emergency services. Whether you are outfitting a new building or need immediate support, our team delivers fast, reliable life-safety solutions you can count on day or night.", icon: "fas fa-fire-extinguisher", image: "images/fire-service.jpg", tag: "24/7" }
];

const industryData = [
    {
        slug: "government", name: "Government & Embassies", icon: "fas fa-landmark", image: "images/ind-government.jpg",
        short: "High-security vehicle barriers and controlled entry for sensitive sites.",
        tagline: "Layered, uncompromising protection for sensitive sites.",
        intro: "Government offices, embassies and diplomatic residences demand the highest level of physical security. We design layered protection — from anti-ram vehicle barriers at the perimeter to screened, audited entry at every door — so your facility stays secure without slowing down legitimate staff and visitors.",
        tags: ["Hostile-vehicle mitigation", "Visitor screening", "24/7 control room"],
        challenges: [
            { icon: "fas fa-truck-ramp-box", title: "Hostile vehicle threats", problem: "Unprotected gates and frontages are vulnerable to forced vehicle entry.", fix: "Hydraulic bollards & road blockers" },
            { icon: "fas fa-user-secret", title: "Unauthorised entry", problem: "Tailgating and untracked visitors put people and information at risk.", fix: "Turnstiles + biometric/card access" },
            { icon: "fas fa-eye-slash", title: "Perimeter blind spots", problem: "Long walls and dark corners are hard to watch around the clock.", fix: "HD & night-vision CCTV with central monitoring" },
            { icon: "fas fa-plug-circle-xmark", title: "Power interruptions", problem: "Outages can leave gates, cameras and alarms offline.", fix: "Solar & battery backup for critical systems" }
        ],
        solutions: [0, 1, 2, 3, 4, 6, 7],
        scope: ["Site security assessment & system design", "Anti-ram hydraulic bollards and vehicle barriers", "Visitor screening area & full-height turnstiles", "Biometric and card-based access control with audit trails", "CCTV control room design and installation", "Dedicated, secure network for security systems", "Solar and backup power for critical equipment", "Staff training, maintenance and 24/7 support"],
        gallery: [
            { src: "images/ind-government.jpg", cap: "Secured vehicle entrance with hydraulic bollards" },
            { src: "images/gov-perimeter.jpg", cap: "Floodlit perimeter with PTZ cameras" },
            { src: "images/gov-screening.jpg", cap: "Visitor screening & turnstile access" },
            { src: "images/images1.jpg", cap: "Central CCTV control room" },
            { src: "images/images.jpg", cap: "Retractable road bollards" },
            { src: "images/images2.jpg", cap: "Full-height turnstiles" }
        ],
        faqs: [
            { q: "Can you support our procurement or tender process?", a: "Yes. We prepare detailed technical proposals, equipment specifications and bills of quantities to support your procurement process, and we follow your site's security protocols during installation." },
            { q: "Do hydraulic bollards still work during a power outage?", a: "They can be specified with backup power and a manual override, so barriers remain operable even when mains power is down." },
            { q: "Can CCTV, access control and alarms be monitored from one place?", a: "Yes. We integrate cameras, door and turnstile access, and alarms so your security team can monitor everything from a single control room." }
        ]
    },
    {
        slug: "residential", name: "Residential Estates", icon: "fas fa-house-chimney", image: "images/ind-residential.jpg",
        short: "Gate automation, CCTV and smart locks that keep families and communities safe.",
        tagline: "Peace of mind for every home and every family.",
        intro: "From standalone homes to large gated communities, residents expect to feel safe without feeling locked in. We combine controlled gate access, round-the-clock CCTV, smart locks and reliable backup power to give estates security that works quietly in the background.",
        tags: ["Gate & visitor control", "Remote CCTV viewing", "Smart homes"],
        challenges: [
            { icon: "fas fa-door-closed", title: "Uncontrolled gate traffic", problem: "Guards can't reliably track every visitor, delivery and vehicle.", fix: "Automated gates, barriers & intercoms" },
            { icon: "fas fa-moon", title: "Night-time intrusions", problem: "Most break-ins happen when visibility is lowest.", fix: "Night-vision CCTV & smart lighting" },
            { icon: "fas fa-key", title: "Lost & copied keys", problem: "Physical keys are easy to lose, copy or forget.", fix: "Smart locks with PIN, card or phone access" },
            { icon: "fas fa-bolt", title: "Frequent power cuts", problem: "Outages switch off gates, cameras and lights.", fix: "Solar power with battery backup" }
        ],
        solutions: [1, 3, 5, 6, 2, 0, 7],
        scope: ["Estate security survey & design", "Gatehouse CCTV and perimeter cameras", "Automated gates, boom barriers & intercoms", "Smart door locks for individual homes", "Home automation & smart lighting", "Solar backup for gates, cameras and lighting", "Remote viewing on residents' phones", "Maintenance plans and 24/7 support"],
        gallery: [
            { src: "images/ind-residential.jpg", cap: "Gated estate entrance with guardhouse" },
            { src: "images/images5.jpg", cap: "Smart home control" },
            { src: "images/images3.jpg", cap: "Smart door lock" },
            { src: "images/team-install.jpg", cap: "CCTV camera installation" },
            { src: "images/images6.jpg", cap: "Rooftop solar power" }
        ],
        faqs: [
            { q: "Can residents view the cameras from their phones?", a: "Yes. The CCTV systems we install support secure remote viewing on smartphones, so you can check on your home from anywhere." },
            { q: "Can you secure a single home, not just a whole estate?", a: "Absolutely. We design systems for individual homes as well as entire gated communities." },
            { q: "Will my security keep working during a blackout?", a: "With a solar or battery backup system, your gate, cameras and key lights stay on during outages." }
        ]
    },
    {
        slug: "offices", name: "Commercial Offices", icon: "fas fa-building", image: "images/ind-office.jpg",
        short: "Access control, networking and surveillance for productive, secure workplaces.",
        tagline: "Secure, connected workplaces that just work.",
        intro: "Modern offices need security that protects people and data without getting in the way. We deliver access-controlled lobbies, smart door locks, CCTV and the structured network that ties everything together — so your team moves freely and your assets stay protected.",
        tags: ["Speed-gate lobbies", "Structured cabling", "Smart access"],
        challenges: [
            { icon: "fas fa-people-arrows", title: "Busy reception areas", problem: "Front desks struggle to verify every person entering.", fix: "Turnstiles with card or biometric access" },
            { icon: "fas fa-server", title: "Unreliable networks", problem: "Poor cabling causes slow, dropping connections.", fix: "Professionally designed structured cabling" },
            { icon: "fas fa-laptop", title: "Asset & data theft", problem: "Laptops and server rooms are high-value targets.", fix: "Restricted-zone access & CCTV" },
            { icon: "fas fa-clock", title: "After-hours security", problem: "Empty offices are vulnerable at night and weekends.", fix: "Remote monitoring & smart locks" }
        ],
        solutions: [2, 4, 1, 3, 6, 7],
        scope: ["Lobby turnstiles and visitor management", "Card, PIN and biometric door access", "Office-wide CCTV coverage", "Structured cabling, Wi-Fi and server rooms", "Smart locks for meeting rooms & stores", "Backup power for network & security", "Integration with existing systems", "Maintenance and support"],
        gallery: [
            { src: "images/ind-office.jpg", cap: "Office lobby with speed-gate turnstiles" },
            { src: "images/images4.jpg", cap: "Network & server installation" },
            { src: "images/images2.jpg", cap: "Turnstile access control" },
            { src: "images/images1.jpg", cap: "Security monitoring" },
            { src: "images/images3.jpg", cap: "Smart door access" }
        ],
        faqs: [
            { q: "Can access control work with our staff ID cards?", a: "In most cases, yes. We can specify readers that work with common card types, or issue new cards and fobs." },
            { q: "Do you handle both networking and security?", a: "Yes. We design and install the network infrastructure and the security systems that run on it, so one team is accountable for both." },
            { q: "Can we see who entered which door and when?", a: "Yes. Access control systems keep a log of entries that authorised managers can review." }
        ]
    },
    {
        slug: "industrial", name: "Industrial Facilities", icon: "fas fa-industry", image: "images/ind-industrial.jpg",
        short: "Perimeter protection, bollards and monitoring for plants and warehouses.",
        tagline: "Protect your stock, your people and your uptime.",
        intro: "Factories, warehouses and logistics yards cover large areas with many entry points. We secure them with monitored perimeters, vehicle control at the gates, access-controlled stores and a resilient network and power supply to keep operations running.",
        tags: ["Perimeter CCTV", "Vehicle control", "Backup power"],
        challenges: [
            { icon: "fas fa-boxes-stacked", title: "Stock theft", problem: "High-value goods and materials attract theft from outside and inside.", fix: "Wide-area CCTV & restricted stores" },
            { icon: "fas fa-truck", title: "Vehicle movement", problem: "Trucks entering and leaving are hard to control and log.", fix: "Boom barriers, bollards & gate cameras" },
            { icon: "fas fa-draw-polygon", title: "Large perimeters", problem: "Long fence lines are difficult to patrol.", fix: "Floodlit perimeter with smart cameras" },
            { icon: "fas fa-industry", title: "Costly downtime", problem: "Power and network failures halt production.", fix: "Solar backup & robust networking" }
        ],
        solutions: [1, 0, 2, 4, 6, 7],
        scope: ["Perimeter and yard CCTV coverage", "Vehicle gates, boom barriers & bollards", "Staff turnstiles and time-tracking access", "Restricted access to stores & control rooms", "Site-wide industrial networking", "Solar and backup power systems", "Central monitoring room", "Preventive maintenance & support"],
        gallery: [
            { src: "images/ind-industrial.jpg", cap: "Floodlit industrial perimeter" },
            { src: "images/images.jpg", cap: "Vehicle control bollards" },
            { src: "images/images2.jpg", cap: "Staff turnstile entry" },
            { src: "images/images4.jpg", cap: "Network infrastructure" },
            { src: "images/solar-install.jpg", cap: "Solar installation" }
        ],
        faqs: [
            { q: "Can cameras cover a large yard at night?", a: "Yes. We combine long-range and night-vision cameras with perimeter lighting to cover large areas after dark." },
            { q: "Can turnstiles record staff attendance?", a: "Access control systems can log entries and exits, which many clients use to support attendance tracking." },
            { q: "Can you work around our production schedule?", a: "Yes. We plan installation in phases to minimise disruption to your operations." }
        ]
    },
    {
        slug: "health-education", name: "Hospitals & Schools", icon: "fas fa-hospital", image: "images/ind-health.jpg",
        short: "Safe, monitored environments with reliable power backup.",
        tagline: "Safe spaces for patients, students and staff.",
        intro: "Hospitals and schools must stay open and welcoming while protecting vulnerable people. We provide controlled entry points, CCTV coverage of corridors and grounds, secure access to sensitive rooms, and backup power that keeps critical systems running.",
        tags: ["Controlled entry", "Campus CCTV", "Critical power"],
        challenges: [
            { icon: "fas fa-child-reaching", title: "Protecting the vulnerable", problem: "Patients and students need protection from unauthorised visitors.", fix: "Controlled gates & visitor access" },
            { icon: "fas fa-pills", title: "Sensitive rooms", problem: "Pharmacies, labs and records need restricted access.", fix: "Card or biometric door access" },
            { icon: "fas fa-map-location-dot", title: "Large campuses", problem: "Multiple buildings and open grounds are hard to monitor.", fix: "Campus-wide CCTV & networking" },
            { icon: "fas fa-heart-pulse", title: "Zero-downtime needs", problem: "Power cuts can affect critical equipment and safety.", fix: "Solar & battery backup systems" }
        ],
        solutions: [1, 2, 3, 4, 6, 7],
        scope: ["Gate and reception access control", "CCTV for corridors, wards, classrooms & grounds", "Restricted access for pharmacies, labs & offices", "Campus networking and Wi-Fi", "Smart locks for stores and staff rooms", "Solar and backup power", "Central monitoring", "Training and ongoing support"],
        gallery: [
            { src: "images/ind-health.jpg", cap: "Hospital entrance with dome cameras" },
            { src: "images/school-gate.jpg", cap: "School gate with card turnstile" },
            { src: "images/images1.jpg", cap: "Central CCTV monitoring" },
            { src: "images/images3.jpg", cap: "Restricted room access" },
            { src: "images/images6.jpg", cap: "Solar backup power" }
        ],
        faqs: [
            { q: "Can students and staff use cards to enter?", a: "Yes. Card-based turnstiles and door readers make entry fast for authorised people while keeping others out." },
            { q: "Can parents or visitors be managed at the gate?", a: "Yes. We can set up intercoms, visitor logs and controlled gates so every visitor is identified." },
            { q: "Can backup power support critical areas?", a: "We size solar and battery systems for the specific equipment and areas you need to keep running." }
        ]
    },
    {
        slug: "hospitality", name: "Hotels, Malls & Public Spaces", icon: "fas fa-store", image: "images/ind-hospitality.jpg",
        short: "Crowd-ready turnstiles, CCTV coverage and guest-friendly automation.",
        tagline: "Welcoming for guests. Unwelcoming for threats.",
        intro: "Hotels, malls and public venues need to feel open and inviting while handling large crowds safely. We deliver discreet CCTV, vehicle barriers at drop-off points, guest-friendly smart locks and automation that improves both security and experience.",
        tags: ["Discreet CCTV", "Drop-off bollards", "Smart guest rooms"],
        challenges: [
            { icon: "fas fa-people-group", title: "Large crowds", problem: "High footfall makes incidents hard to spot quickly.", fix: "Wide-coverage CCTV & monitoring" },
            { icon: "fas fa-car-burst", title: "Vehicle risks at entrances", problem: "Drop-off zones are exposed to vehicle threats.", fix: "Retractable bollards at driveways" },
            { icon: "fas fa-bed", title: "Guest room security", problem: "Traditional keys are easy to lose and copy.", fix: "Smart locks & access cards" },
            { icon: "fas fa-lightbulb", title: "Energy costs", problem: "Lighting and climate run around the clock.", fix: "Smart lighting & solar power" }
        ],
        solutions: [1, 0, 3, 5, 2, 6, 7],
        scope: ["Discreet CCTV for lobbies, parking & corridors", "Driveway and drop-off bollards", "Smart locks for guest rooms", "Staff-only zone access control", "Smart lighting and automation", "Guest and back-of-house networking", "Solar power to cut energy costs", "Maintenance and support"],
        gallery: [
            { src: "images/ind-hospitality.jpg", cap: "Hotel entrance with security bollards" },
            { src: "images/images1.jpg", cap: "CCTV monitoring" },
            { src: "images/images5.jpg", cap: "Smart automation" },
            { src: "images/images.jpg", cap: "Driveway bollards" },
            { src: "images/images3.jpg", cap: "Smart room locks" }
        ],
        faqs: [
            { q: "Can security be discreet so it doesn't put guests off?", a: "Yes. We choose and position equipment so it blends into your architecture while still providing strong coverage." },
            { q: "Can smart lighting reduce our electricity bill?", a: "Automated lighting and solar power can significantly reduce energy use, especially in common areas that run all day." },
            { q: "Can you secure parking areas too?", a: "Yes. We cover parking with CCTV and can add barriers and access control at entry and exit points." }
        ]
    },
    {
        slug: "transport", name: "Transport Hubs", icon: "fas fa-bus", image: "images/ind-transport.jpg",
        short: "Robust surveillance and access systems for high-traffic terminals.",
        tagline: "Keep people and operations moving — safely.",
        intro: "Bus terminals, rail stations, depots and airports see thousands of people every day. We deliver high-coverage surveillance, controlled passenger and staff gates, vehicle control and resilient networks built for constant, high-traffic use.",
        tags: ["Passenger gates", "High-coverage CCTV", "Depot security"],
        challenges: [
            { icon: "fas fa-person-walking-luggage", title: "Constant foot traffic", problem: "Thousands of passengers move through daily.", fix: "Turnstiles & high-coverage CCTV" },
            { icon: "fas fa-bus-simple", title: "Vehicle & depot security", problem: "Buses and depots need protection overnight.", fix: "Barriers, bollards & perimeter cameras" },
            { icon: "fas fa-id-badge", title: "Staff-only areas", problem: "Operations rooms must be restricted.", fix: "Card & biometric access control" },
            { icon: "fas fa-tower-broadcast", title: "Connectivity", problem: "Cameras and systems need a reliable network.", fix: "Robust ICT networking" }
        ],
        solutions: [1, 2, 0, 4, 6, 7],
        scope: ["Concourse and platform CCTV", "Passenger and staff turnstiles", "Vehicle barriers and bollards at depots", "Restricted access for operations rooms", "Terminal-wide networking", "Backup and solar power", "Central monitoring room", "Maintenance and 24/7 support"],
        gallery: [
            { src: "images/ind-transport.jpg", cap: "Terminal concourse with turnstiles" },
            { src: "images/images2.jpg", cap: "Full-height turnstile" },
            { src: "images/images1.jpg", cap: "Central monitoring room" },
            { src: "images/images4.jpg", cap: "Network infrastructure" },
            { src: "images/images.jpg", cap: "Depot vehicle control" }
        ],
        faqs: [
            { q: "Are turnstiles suitable for very high traffic?", a: "Yes. We specify turnstiles rated for heavy, continuous use and plan enough lanes for your peak passenger flow." },
            { q: "Can you secure bus depots overnight?", a: "Yes. Perimeter cameras, lighting and vehicle barriers keep depots protected after hours." },
            { q: "Can the system grow as the terminal expands?", a: "We design networks and security systems to be expandable, so you can add cameras and gates later." }
        ]
    }
];

const portfolioData = [
    { title: "CCTV Command Center", place: "Westlands", cat: "Surveillance", desc: "4K surveillance system", img: "images/images1.jpg" },
    { title: "Hydraulic Bollards", place: "Gigiri", cat: "Perimeter", desc: "Vehicle access control", img: "images/images.jpg" },
    { title: "ICT Cabling", place: "CBD Office", cat: "Networking", desc: "Structured networking", img: "images/images4.jpg" },
    { title: "Smart Home Automation", place: "Runda", cat: "Automation", desc: "Lighting & security", img: "images/images5.jpg" },
    { title: "Turnstile Access Control", place: null, cat: "Access Control", desc: "Full-height pedestrian turnstiles", img: "images/images2.jpg" },
    { title: "Smart Door Locks", place: null, cat: "Access Control", desc: "Keypad & smart access", img: "images/images3.jpg" },
    { title: "Rooftop Solar Installation", place: null, cat: "Solar", desc: "Solar panels & inverter backup", img: "images/solar-install.jpg" },
    { title: "CCTV Camera Installation", place: null, cat: "Surveillance", desc: "Exterior dome cameras", img: "images/team-install.jpg" },
    { title: "Solar Power System", place: null, cat: "Solar", desc: "Residential solar array", img: "images/images6.jpg" }
];

/* Products — CCTV range first, the rest drawn from our services.
   `service` links each product to its service in serviceData. */
const productCategories = ["CCTV & Surveillance", "Fire & Emergency", "Access Control", "Smart Locks", "Perimeter Security", "Networking", "Home Automation", "Solar Power"];
const productData = [
    { id: "cctv-dome", cat: "CCTV & Surveillance", service: 1, name: "HD Dome Camera", img: "images/prod-cctv-dome.jpg", badge: "Popular",
      desc: "Discreet ceiling or wall-mounted camera for receptions, offices, shops and corridors.",
      features: ["High-definition video", "Infrared night vision", "Indoor & outdoor models"] },
    { id: "cctv-bullet", cat: "CCTV & Surveillance", service: 1, name: "Outdoor Bullet Camera", img: "images/gov-perimeter.jpg", badge: null,
      desc: "Weatherproof camera for gates, perimeters, parking and building exteriors.",
      features: ["Long-range night vision", "Weather-resistant housing", "Visible deterrent"] },
    { id: "cctv-ptz", cat: "CCTV & Surveillance", service: 1, name: "PTZ Camera", img: "images/ind-industrial.jpg", badge: null,
      desc: "Pan, tilt and zoom camera that covers large yards, car parks and compounds.",
      features: ["Remote pan, tilt & zoom", "Wide-area coverage", "Ideal for control rooms"] },
    { id: "cctv-nvr", cat: "CCTV & Surveillance", service: 1, name: "NVR / DVR Recorder", img: "images/images4.jpg", badge: null,
      desc: "Records and stores footage from all your cameras, with playback on your phone.",
      features: ["Continuous recording", "Remote viewing on mobile", "Expandable storage"] },
    { id: "cctv-room", cat: "CCTV & Surveillance", service: 1, name: "Surveillance Room Setup", img: "images/images1.jpg", badge: "Complete solution",
      desc: "Full monitoring room with screens, recorders and workstations for your security team.",
      features: ["Multi-screen video wall", "Central monitoring", "Design to installation"] },

    { id: "fire-panel", cat: "Fire & Emergency", service: 7, name: "Fire Alarm Control Panel", img: "images/fire-service.jpg", badge: "New",
      desc: "The heart of your fire alarm system — monitors every detector and triggers alarms instantly.",
      features: ["Zone & device status display", "Connects detectors & sounders", "Battery backup"] },
    { id: "fire-detectors", cat: "Fire & Emergency", service: 7, name: "Smoke & Heat Detectors", img: "images/fire-service.jpg", badge: null,
      desc: "Early warning detectors for offices, homes, kitchens, warehouses and plant rooms.",
      features: ["Smoke and heat detection", "Ceiling-mounted", "Linked to the alarm panel"] },
    { id: "fire-callpoints", cat: "Fire & Emergency", service: 7, name: "Call Points & Sounders", img: "images/fire-service.jpg", badge: null,
      desc: "Manual break-glass call points with loud sounders and strobes to alert everyone fast.",
      features: ["Manual alarm activation", "Audible & visual alerts", "Placed on escape routes"] },
    { id: "fire-emergency-light", cat: "Fire & Emergency", service: 7, name: "Emergency Lighting & Exit Signs", img: "images/fire-service.jpg", badge: null,
      desc: "Lights the way out when power fails, guiding people safely to exits.",
      features: ["Automatic on power failure", "Illuminated exit signs", "Escape-route coverage"] },

    { id: "turnstile", cat: "Access Control", service: 2, name: "Full-Height Turnstile", img: "images/images2.jpg", badge: null,
      desc: "Robust one-person-at-a-time entry for factories, estates, schools and terminals.",
      features: ["Anti-tailgating", "Card, PIN or biometric", "Heavy-duty steel"] },
    { id: "access-reader", cat: "Access Control", service: 2, name: "Biometric & Card Reader", img: "images/gov-screening.jpg", badge: null,
      desc: "Controls who opens which door, with a full log of every entry.",
      features: ["Fingerprint, card & PIN", "Entry logs & reports", "Works with turnstiles & doors"] },

    { id: "smart-lock", cat: "Smart Locks", service: 3, name: "Smart Door Lock", img: "images/images3.jpg", badge: "New",
      desc: "Keyless entry for homes, offices and hotel rooms — no more lost or copied keys.",
      features: ["PIN, card or phone access", "Auto-locking", "Access history"] },

    { id: "bollard", cat: "Perimeter Security", service: 0, name: "Hydraulic Road Bollard", img: "images/images.jpg", badge: "Popular",
      desc: "Retractable bollards that stop unauthorised vehicles at entrances and frontages.",
      features: ["Hydraulic rise & retract", "Vehicle access control", "Manual override options"] },
    { id: "boom-barrier", cat: "Perimeter Security", service: 0, name: "Automatic Boom Barrier", img: "images/ind-industrial.jpg", badge: null,
      desc: "Fast vehicle control for estates, car parks, depots and industrial gates.",
      features: ["Remote, card or button control", "Pairs with gate cameras", "Backup power ready"] },

    { id: "network", cat: "Networking", service: 4, name: "Network Cabinets & Cabling", img: "images/images4.jpg", badge: null,
      desc: "Structured cabling, network cabinets, switches and Wi-Fi for reliable connectivity.",
      features: ["Structured cabling", "Switches & Wi-Fi", "Server room setup"] },

    { id: "smart-home", cat: "Home Automation", service: 5, name: "Smart Lighting & Home Automation", img: "images/images5.jpg", badge: "Smart",
      desc: "Control lighting, climate and security from your phone or a wall panel.",
      features: ["App & voice control", "Scheduled scenes", "Energy savings"] },

    { id: "solar-panels", cat: "Solar Power", service: 6, name: "Solar Panels", img: "images/images6.jpg", badge: "Eco",
      desc: "Rooftop and ground-mounted solar arrays that cut your electricity bills.",
      features: ["Residential & commercial", "Professional mounting", "Lower power bills"] },
    { id: "solar-inverter", cat: "Solar Power", service: 6, name: "Inverters & Battery Backup", img: "images/solar-install.jpg", badge: null,
      desc: "Keeps your security systems, lights and essentials running through outages.",
      features: ["Automatic changeover", "Battery storage", "Powers security systems"] }
];

const generalFaqs = [
    { q: "How do I get a quote?", a: "Add the services you're interested in to your inquiry list and send it on WhatsApp, fill in our contact form, or call us. We'll arrange a site survey and send you a detailed quotation." },
    { q: "Do you offer maintenance and support after installation?", a: "Yes. We provide ongoing maintenance and 24/7 emergency support to keep your systems running." },
    { q: "Can I view my CCTV cameras on my phone?", a: "Yes. The CCTV systems we install support secure remote viewing, so you can check your property from anywhere." },
    { q: "Do you work outside Nairobi?", a: "We're based in Westlands, Nairobi, and serve clients across Nairobi and beyond. Contact us to discuss your location." },
    { q: "Can you integrate different systems together?", a: "Yes. CCTV, access control, alarms, automation and solar backup can be designed to work together as one system." }
];

/* ---------- HELPERS ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const isDesktop = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const waLink = (text) => `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
        const ta = Object.assign(document.createElement('textarea'), { value: text });
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
        ta.remove(); return ok;
    }
}

function showToast(msg, type = 'success') {
    $('.toast-msg')?.remove();
    const toast = document.createElement('div');
    toast.className = `toast-msg ${type === 'error' ? 'error' : ''}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<i class="fas ${type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i><span>${escapeHtml(msg)}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3800);
}

/* ---------- INQUIRY LIST (cart) ---------- */
let cart = [];

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cartBadge').textContent = totalItems;
    if (cart.length === 0) {
        $('#cartItems').innerHTML = '<div class="cart-empty"><i class="fas fa-clipboard-list"></i><strong>Your inquiry list is empty.</strong><br><span style="font-size:.9rem;">Add the services you\'re interested in and send them to us in one message.</span></div>';
        $('#cartFooter').style.display = 'none';
        return;
    }
    $('#cartFooter').style.display = 'block';
    $('#cartItems').innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div>
                <div class="cart-item-name">${escapeHtml(item.name)}</div>
                <div class="cart-item-price">Quote on request</div>
            </div>
            <div class="cart-item-qty">
                <button onclick="updateQuantity(${index}, -1)" aria-label="Decrease">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${index}, 1)" aria-label="Increase">+</button>
                <button class="rm" onclick="removeItem(${index})" aria-label="Remove"><i class="fas fa-trash-can"></i></button>
            </div>
        </div>`).join('');
    $('#cartTotal').textContent = totalItems;
}
function updateQuantity(index, change) {
    if (!cart[index]) return;
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    updateCartUI(); saveCart();
}
function removeItem(index) { cart.splice(index, 1); updateCartUI(); saveCart(); showToast('Item removed from your list'); }
function addService(index, btn) {
    const s = serviceData[index];
    const existing = cart.find(item => item.id === index);
    if (existing) existing.quantity += 1; else cart.push({ id: index, name: s.name, quantity: 1 });
    updateCartUI(); saveCart();
    const badge = $('#cartBadge');
    badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
    if (btn && !btn.dataset.busy) {
        const html = btn.innerHTML; btn.dataset.busy = '1';
        btn.classList.add('added'); btn.innerHTML = '<i class="fas fa-check"></i> Added';
        setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = html; delete btn.dataset.busy; }, 1600);
    }
    showToast(`${s.name} added to your inquiry list`);
}
function addProduct(id, btn) {
    const p = productData.find(x => x.id === id);
    const key = 'p:' + id;
    const existing = cart.find(item => item.id === key);
    if (existing) existing.quantity += 1; else cart.push({ id: key, name: p.name, quantity: 1 });
    updateCartUI(); saveCart();
    const badge = $('#cartBadge');
    badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
    if (btn && !btn.dataset.busy) {
        const html = btn.innerHTML; btn.dataset.busy = '1';
        btn.classList.add('added'); btn.innerHTML = '<i class="fas fa-check"></i> Added';
        setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = html; delete btn.dataset.busy; }, 1600);
    }
    showToast(`${p.name} added to your inquiry list`);
}
function saveCart() { localStorage.setItem('cretechCart', JSON.stringify(cart)); }
function loadCart() { try { cart = JSON.parse(localStorage.getItem('cretechCart')) || []; } catch (e) { cart = []; } updateCartUI(); }
function clearCart() { cart = []; updateCartUI(); saveCart(); showToast('Inquiry list cleared'); }
function checkout() {
    if (cart.length === 0) { showToast('Your inquiry list is empty', 'error'); return; }
    const items = cart.map(item => `• ${item.name} x${item.quantity}`).join('\n');
    window.open(waLink(`Hello Cretech Systems! I'd like to inquire about:\n\n${items}\n\nPlease contact me for installation details and pricing.`), '_blank');
    showToast('Opening WhatsApp with your inquiry…');
}
function toggleCart(force) {
    const open = typeof force === 'boolean' ? force : !$('#cartSidebar').classList.contains('open');
    $('#cartSidebar').classList.toggle('open', open);
    $('#cartOverlay').classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
}

/* ---------- CALL / EMAIL POP-UP ----------
   On phones, tel: and mailto: links open the dialer / mail app directly.
   On laptops/desktops those links often do nothing, so we show a pop-up
   with working options instead (copy, Gmail, WhatsApp). */
function openContactModal(kind) {
    const m = $('#cmodal');
    const isCall = kind === 'call';
    m.querySelector('.cm-icon').innerHTML = `<i class="fas ${isCall ? 'fa-phone' : 'fa-envelope'}"></i>`;
    m.querySelector('h3').textContent = isCall ? 'Call Cretech Systems' : 'Email Cretech Systems';
    m.querySelector('.cm-value').textContent = isCall ? PHONE_DISPLAY : EMAIL;
    m.querySelector('.cm-actions').innerHTML = isCall ? `
        <button class="btn btn-green" data-copy="${PHONE_TEL}"><i class="fas fa-copy"></i> Copy number</button>
        <a class="btn btn-navy" href="${waLink('Hello Cretech Systems, I would like to talk to you about a security solution.')}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Chat on WhatsApp instead</a>
        <a class="btn btn-outline" href="tel:${PHONE_TEL}" data-direct="1"><i class="fas fa-phone"></i> Open in calling app</a>` : `
        <a class="btn btn-green" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent('Inquiry from website')}" target="_blank" rel="noopener"><i class="fas fa-envelope-open-text"></i> Write in Gmail</a>
        <a class="btn btn-navy" href="mailto:${EMAIL}?subject=${encodeURIComponent('Inquiry from website')}" data-direct="1"><i class="fas fa-paper-plane"></i> Open my email app</a>
        <button class="btn btn-outline" data-copy="${EMAIL}"><i class="fas fa-copy"></i> Copy email address</button>`;
    m.querySelector('.cm-note').textContent = isCall ? 'Mon–Fri 8am–6pm · 24/7 for emergencies' : 'We usually reply within one business day.';
    m.classList.add('open');
}
function closeContactModal() { $('#cmodal').classList.remove('open'); }

/* ---------- CONTACT FORM ---------- */
function validateForm(form) {
    let ok = true;
    const rules = {
        name: v => v.length >= 2 || 'Please enter your name.',
        email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
        message: v => v.length >= 5 || 'Please tell us a little about your needs.'
    };
    Object.entries(rules).forEach(([field, test]) => {
        const input = form[field], wrap = input.closest('.field'), res = test(input.value.trim());
        wrap.classList.toggle('invalid', res !== true);
        wrap.querySelector('.err').textContent = res === true ? '' : res;
        if (res !== true && ok) { input.focus(); ok = false; }
    });
    return ok;
}
function buildMessage(d) {
    return `Hello Cretech Systems,\n\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || 'Not provided'}\nService: ${d.service || 'Not specified'}\n\n${d.message}`;
}
function showFormSuccess(d, via) {
    const box = $('#contactFormBox');
    const viaText = via === 'email'
        ? `Thanks ${escapeHtml(d.name)}! Your message has been sent. We'll get back to you shortly.`
        : `Thanks ${escapeHtml(d.name)}! WhatsApp has opened with your message ready — just tap <strong>Send</strong>.`;
    box.innerHTML = `
        <div class="form-success">
            <div class="fs-icon"><i class="fas fa-check"></i></div>
            <h3>${via === 'email' ? 'Message sent!' : 'Almost there!'}</h3>
            <p>${viaText}</p>
            <div class="fs-actions">
                ${via === 'email' ? '' : `<a class="btn btn-green" href="${waLink(buildMessage(d))}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Open WhatsApp again</a>`}
                <button class="btn btn-outline" onclick="renderPage('contact')">Send another message</button>
            </div>
        </div>`;
}
async function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    if (!validateForm(form)) { showToast('Please check the highlighted fields.', 'error'); return; }
    const d = {
        name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
        service: form.service.value, message: form.message.value.trim()
    };

    // No Formspree form configured: send through WhatsApp (opened right away so browsers don't block it).
    if (!FORMSPREE_ENDPOINT) {
        window.open(waLink(buildMessage(d)), '_blank');
        showFormSuccess(d, 'whatsapp');
        return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    const fd = new FormData();
    fd.append('name', d.name); fd.append('email', d.email);
    fd.append('message', `Phone: ${d.phone || 'Not provided'}\nService: ${d.service || 'Not specified'}\n\nMessage: ${d.message}`);
    fd.append('_subject', `Cretech Contact - ${d.name}`);
    let ok = false;
    try { ok = (await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })).ok; } catch (_) {}
    if (ok) { showFormSuccess(d, 'email'); return; }
    btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    $('#formFallback').innerHTML = `<div class="form-note" style="color:#C0392B;"><i class="fas fa-circle-exclamation" style="color:#C0392B;"></i> We couldn't send by email right now.</div>
        <a class="btn btn-green btn-block" style="margin-top:10px;" href="${waLink(buildMessage(d))}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Send this message on WhatsApp instead</a>`;
}

/* ---------- REUSABLE BLOCKS ---------- */
const circuitSVG = `
    <svg class="circuit" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path class="base" d="M0 620 H260 L330 550 H560"/><path d="M0 620 H260 L330 550 H560"/>
        <path class="base" d="M1440 140 H1180 L1110 210 H900"/><path d="M1440 140 H1180 L1110 210 H900" style="animation-delay:-2s"/>
        <path class="base" d="M1440 700 H1240 L1170 630 H1020 L980 590"/><path d="M1440 700 H1240 L1170 630 H1020 L980 590" style="animation-delay:-4s"/>
        <path class="base" d="M0 120 H140 L200 180 H380"/><path d="M0 120 H140 L200 180 H380" style="animation-delay:-3s"/>
        <circle cx="560" cy="550" r="4"/><circle cx="900" cy="210" r="4"/><circle cx="980" cy="590" r="4"/><circle cx="380" cy="180" r="4"/>
    </svg>`;

function serviceCard(s, index, delay) {
    const num = String(index + 1).padStart(2, '0');
    return `
    <article class="service-card reveal" data-delay="${delay}">
        <div class="service-image">
            ${s.tag ? `<span class="service-tag">${s.tag}</span>` : ''}
            <img src="${s.image}" alt="${escapeHtml(s.name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('i'),{className:'${s.icon} fallback-icon'}))">
            <span class="service-num">${num}</span>
            <span class="service-icon"><i class="${s.icon}"></i></span>
        </div>
        <div class="service-body">
            <h3>${s.name}</h3>
            ${s.tagline ? `<p class="service-tagline">${s.tagline}</p>` : ''}
            <p>${s.desc}</p>
            <button class="btn btn-navy btn-sm add-to-cart" onclick="addService(${index}, this)"><i class="fas fa-plus"></i> Add to Inquiry</button>
        </div>
    </article>`;
}

function productCard(p, delay) {
    return `
    <article class="product-card reveal" data-delay="${delay}" data-cat="${p.cat}" data-search="${escapeHtml((p.name + ' ' + p.cat + ' ' + p.desc + ' ' + p.features.join(' ')).toLowerCase())}">
        <div class="product-img">
            ${p.badge ? `<span class="service-tag">${p.badge}</span>` : ''}
            <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
        </div>
        <div class="product-body">
            <span class="product-cat"><i class="${serviceData[p.service].icon}"></i> ${p.cat}</span>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <ul class="product-feats">${p.features.map(f => `<li><i class="fas fa-check"></i>${f}</li>`).join('')}</ul>
            <div class="product-actions">
                <button class="btn btn-navy btn-sm" onclick="addProduct('${p.id}', this)"><i class="fas fa-plus"></i> Add to Inquiry</button>
                <a class="btn btn-outline btn-sm" href="${waLink(`Hello Cretech Systems, I'd like a price for: ${p.name}`)}" target="_blank" rel="noopener" aria-label="Ask about ${escapeHtml(p.name)} on WhatsApp"><i class="fab fa-whatsapp"></i> Get price</a>
            </div>
        </div>
    </article>`;
}

function renderProducts() {
    return `
    ${pageHero('Our <span style="color:var(--glow)">Products</span>', 'Quality security, fire safety, automation and energy equipment — supplied, installed and supported by our engineers.', ['Products'], { image: 'images/images1.jpg', tags: ['Professional installation', 'Prices on request', 'After-sales support'] })}
    <section class="block bg-surface">
        <div class="container">
            <div class="product-toolbar reveal">
                <div class="product-search"><i class="fas fa-magnifying-glass"></i><input id="productSearch" type="search" placeholder="Search products, e.g. camera, solar, smoke detector" aria-label="Search products"></div>
                <div class="filters product-filters">${['All', ...productCategories].map((c, i) => `<button class="${i === 0 ? 'active' : ''}" data-pfilter="${c}">${c}</button>`).join('')}</div>
            </div>
            <p class="product-count" id="productCount"></p>
            <div class="product-grid">${productData.map((p, i) => productCard(p, i % 3 + 1)).join('')}</div>
            <div class="product-empty" id="productEmpty"><i class="fas fa-box-open"></i><p>No products match your search.</p><a class="btn btn-green btn-sm" href="${waLink('Hello Cretech Systems, I am looking for a product that is not on your website.')}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Ask us on WhatsApp</a></div>
            <div class="service-cta reveal" style="margin-top:40px;">
                <i class="fas fa-boxes-stacked sc-bg"></i>
                <span class="kicker" style="color:var(--glow)">Can't find it?</span>
                <h3>We supply more than we list here.</h3>
                <p>Tell us what you need and we'll recommend the right equipment, then install and support it.</p>
                <div class="sc-actions">
                    <a class="btn btn-green" data-page="contact" href="#contact">Request a Quote <i class="fas fa-arrow-right"></i></a>
                    <button class="btn btn-ghost" onclick="toggleCart(true)"><i class="fas fa-clipboard-list"></i> View inquiry list</button>
                </div>
            </div>
        </div>
    </section>
    ${ctaBand()}`;
}

function initProductFilters() {
    // Only the Products page has the search box; the home page teaser reuses the grid without it.
    const grid = $('.product-grid'); if (!grid || !$('#productSearch')) return;
    let cat = 'All';
    const apply = () => {
        const q = $('#productSearch').value.trim().toLowerCase();
        let shown = 0;
        $$('.product-card', grid).forEach(card => {
            const ok = (cat === 'All' || card.dataset.cat === cat) && (!q || q.split(/\s+/).every(w => card.dataset.search.includes(w)));
            card.classList.toggle('hide', !ok); if (ok) { shown++; card.classList.add('in'); }
        });
        $('#productCount').textContent = `Showing ${shown} of ${productData.length} products`;
        $('#productEmpty').style.display = shown ? 'none' : 'block';
    };
    $$('[data-pfilter]').forEach(b => b.addEventListener('click', () => {
        cat = b.dataset.pfilter; $$('[data-pfilter]').forEach(x => x.classList.toggle('active', x === b)); apply();
    }));
    $('#productSearch').addEventListener('input', apply);
    apply();
}

function serviceCta() {
    return `
    <div class="service-cta reveal" data-delay="2">
        <i class="fas fa-shield-halved sc-bg"></i>
        <span class="kicker" style="color:var(--glow)">Not sure what you need?</span>
        <h3>Get a custom security plan for your site.</h3>
        <p>Our engineers will assess your premises and recommend the right mix of systems for your needs and budget.</p>
        <div class="sc-actions">
            <a class="btn btn-green" data-page="contact" href="#contact">Book a Site Survey <i class="fas fa-arrow-right"></i></a>
            <a class="btn btn-ghost" href="${waLink()}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp</a>
        </div>
    </div>`;
}

function ctaBand() {
    return `
    <section class="block" style="padding-top:0;">
        <div class="container">
            <div class="cta-band reveal">
                <div>
                    <span class="kicker" style="color:var(--glow)">Site assessment</span>
                    <h2>Ready to secure what matters most?</h2>
                    <p>Talk to our security experts today. We'll survey your site, recommend the right system and give you a clear quotation.</p>
                    <div class="hero-ctas" style="margin:28px 0 0;">
                        <a class="btn btn-green" data-page="contact" href="#contact">Request a Quote <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
                <div class="cta-contacts">
                    <a class="cta-line" href="tel:${PHONE_TEL}"><i class="fas fa-phone-alt"></i><span><small>Call us</small>${PHONE_DISPLAY}</span></a>
                    <a class="cta-line" href="${waLink('Hello Cretech Systems, I would like to talk to an expert.')}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i><span><small>WhatsApp</small>Chat with an expert</span></a>
                    <a class="cta-line" href="mailto:${EMAIL}"><i class="fas fa-envelope"></i><span><small>Email</small>${EMAIL}</span></a>
                </div>
            </div>
        </div>
    </section>`;
}

function pageHero(title, sub, crumbs, opts = {}) {
    const crumbHtml = crumbs.map(c => Array.isArray(c) ? `<a data-page="${c[1]}" href="#${c[1]}">${c[0]}</a>` : c).join(' &nbsp;/&nbsp; ');
    return `
    <section class="page-hero ${opts.tall ? 'tall' : ''}">
        ${opts.image ? `<div class="ph-bg" style="background-image:url('${opts.image}')"></div>` : ''}
        <div class="hero-grid-bg"></div>
        ${circuitSVG}
        <div class="container">
            <div class="crumbs"><a data-page="home" href="#home">Home</a> &nbsp;/&nbsp; ${crumbHtml}</div>
            <h1>${title}</h1>
            <p>${sub}</p>
            ${opts.tags ? `<div class="ph-tags">${opts.tags.map(t => `<span><i class="fas fa-check"></i>${t}</span>`).join('')}</div>` : ''}
            ${opts.ctas ? `<div class="ph-ctas">${opts.ctas}</div>` : ''}
        </div>
    </section>`;
}

function industryTiles() {
    return `<div class="ind-tiles">${industryData.map((ind, i) => `
        <a class="ind-tile reveal ${i === 0 ? 'wide' : ''}" data-delay="${i % 4 + 1}" data-page="industry-${ind.slug}" href="#industry-${ind.slug}">
            <img src="${ind.image}" alt="${ind.name}" loading="lazy">
            <div class="it-body">
                <div class="it-icon"><i class="${ind.icon}"></i></div>
                <h3>${ind.name}</h3>
                <p>${ind.short}</p>
                <span class="it-link">View solutions <i class="fas fa-arrow-right"></i></span>
            </div>
        </a>`).join('')}</div>`;
}

function faqBlock(faqs) {
    return `<div class="faq">${faqs.map((f, i) => `
        <details class="reveal" data-delay="${i % 4 + 1}" ${i === 0 ? 'open' : ''}>
            <summary>${f.q}</summary>
            <p>${f.a}</p>
        </details>`).join('')}</div>`;
}

function galleryBlock(items, group) {
    return `<div class="gallery">${items.map((g, i) => `
        <figure class="reveal" data-delay="${i % 4 + 1}" data-lb-group="${group}" data-lb-index="${i}">
            <img src="${g.src}" alt="${escapeHtml(g.cap)}" loading="lazy">
            <figcaption>${g.cap}</figcaption>
        </figure>`).join('')}</div>`;
}

/* ---------- PAGES ---------- */
const heroSlides = [
    { src: "images/images1.jpg", cap: "CCTV & Surveillance", label: "LIVE · CAM 04" },
    { src: "images/ind-government.jpg", cap: "Hydraulic Road Bollards", label: "LIVE · GATE 01" },
    { src: "images/ind-office.jpg", cap: "Access Control", label: "LIVE · LOBBY 02" },
    { src: "images/solar-install.jpg", cap: "Solar Power Systems", label: "LIVE · ROOF 03" }
];

function renderHome() {
    const marqueeItems = serviceData.map(s => `<span class="marquee-item"><i class="${s.icon}"></i>${s.short}</span>`).join('');
    return `
    <section class="hero">
        <div class="hero-grid-bg"></div>
        ${circuitSVG}
        <div class="container">
            <div>
                <span class="eyebrow reveal"><i class="fas fa-shield-halved"></i> Trusted Security Partner Since 2020</span>
                <h1 class="reveal" data-delay="1">Technology built<br>for the <span class="hl">future.<svg viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M2 10 C 50 2, 150 2, 198 8"/></svg></span></h1>
                <p class="lead reveal" data-delay="2">Integrated security, automation, ICT and solar solutions that protect your people, property and business — designed, installed and supported by certified engineers in Nairobi.</p>
                <div class="hero-ctas reveal" data-delay="3">
                    <a class="btn btn-green" data-page="contact" href="#contact"><i class="fas fa-file-signature"></i> Request a Quote</a>
                    <a class="btn btn-ghost" data-page="services" href="#services">Explore Services <i class="fas fa-arrow-right"></i></a>
                </div>
                <div class="hero-trust reveal" data-delay="4">
                    <div><strong>24/7</strong><span>Support &amp; monitoring</span></div>
                    <div><strong>${serviceData.length}</strong><span>Core solutions</span></div>
                    <div><strong>2020</strong><span>Protecting since</span></div>
                </div>
            </div>
            <div class="hero-visual reveal" data-delay="2">
                <div class="hero-img" id="heroSlider">
                    ${heroSlides.map((s, i) => `<img class="slide ${i === 0 ? 'active' : ''}" src="${s.src}" alt="${s.cap}" ${i ? 'loading="lazy"' : ''}>`).join('')}
                    <div class="scanline"></div>
                    <span class="rec"><i class="fas fa-circle"></i> <span id="slideLabel">${heroSlides[0].label}</span></span>
                    <div class="slide-caption"><small>Featured solution</small><span id="slideCap">${heroSlides[0].cap}</span></div>
                    <div class="slide-dots">${heroSlides.map((_, i) => `<button class="${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Show slide ${i + 1}"></button>`).join('')}</div>
                </div>
                <div class="float-card fc-2"><span class="fc-icon"><i class="fas fa-lock"></i></span><div><strong>All zones secured</strong><span>Access control active</span></div></div>
                <div class="float-card fc-1"><span class="fc-icon"><i class="fas fa-headset"></i></span><div><strong>24/7 Monitoring</strong><span>Engineers on standby</span></div></div>
            </div>
        </div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">${marqueeItems}${marqueeItems}</div></div>

    <section class="block" style="padding-top:0;padding-bottom:0;">
        <div class="container" style="padding-top:90px;">
            <div class="promise reveal">
                <div><i class="fas fa-clipboard-check"></i><span><strong>Site survey</strong><span>We assess before we quote</span></span></div>
                <div><i class="fas fa-user-gear"></i><span><strong>Certified engineers</strong><span>Experienced installers</span></span></div>
                <div><i class="fas fa-certificate"></i><span><strong>Quality equipment</strong><span>International standards</span></span></div>
                <div><i class="fas fa-headset"></i><span><strong>24/7 support</strong><span>Emergency response</span></span></div>
            </div>
        </div>
    </section>

    <section class="block">
        <div class="container split">
            <div class="about-media reveal">
                <div class="m1"><img src="images/team-install.jpg" alt="Cretech technician installing a CCTV camera" loading="lazy"></div>
                <div class="m2"><img src="images/images3.jpg" alt="Smart door lock" loading="lazy"></div>
                <div class="about-badge"><i class="fas fa-award"></i><div><strong>Certified Engineers</strong><span>International standards</span></div></div>
            </div>
            <div class="about-copy">
                <span class="kicker reveal">About Cretech</span>
                <h2 class="section-title reveal" data-delay="1">Physical &amp; digital security, engineered as one system.</h2>
                <p class="reveal" data-delay="2">Cretech Systems Limited is a forward-thinking security and technology solutions provider specializing in advanced facility protection systems, intelligent surveillance, smart automation, ICT networking, and solar energy solutions for modern environments.</p>
                <ul class="check-list reveal" data-delay="3">
                    <li><i class="fas fa-circle-check"></i> Integrated physical &amp; digital security</li>
                    <li><i class="fas fa-circle-check"></i> Experienced, certified technicians</li>
                    <li><i class="fas fa-circle-check"></i> International standards compliance</li>
                    <li><i class="fas fa-circle-check"></i> 24/7 support &amp; maintenance</li>
                </ul>
                <a class="btn btn-navy reveal" data-delay="4" data-page="about" href="#about">Learn More About Us <i class="fas fa-arrow-right"></i></a>
            </div>
        </div>
    </section>

    <section class="block bg-surface">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">What we do</span>
                <h2 class="section-title reveal" data-delay="1">Our Core Services</h2>
                <p class="section-subtitle reveal" data-delay="2">Professional security and automation solutions tailored to your site. Add the ones you need to your inquiry list and send them to us in one message.</p>
            </div>
            <div class="grid">${serviceData.map((s, i) => serviceCard(s, i, i % 3 + 1)).join('')}${serviceCta()}</div>
        </div>
    </section>

    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Products</span>
                <h2 class="section-title reveal" data-delay="1">Featured CCTV products</h2>
                <p class="section-subtitle reveal" data-delay="2">Professional cameras and recorders, supplied and installed by our engineers.</p>
            </div>
            <div class="product-grid four">${productData.filter(p => p.cat === 'CCTV & Surveillance').slice(0, 4).map((p, i) => productCard(p, i + 1)).join('')}</div>
            <div style="text-align:center;margin-top:40px;" class="reveal"><a class="btn btn-green" data-page="products" href="#products">View all ${productData.length} products <i class="fas fa-arrow-right"></i></a></div>
        </div>
    </section>

    <section class="block bg-surface">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Industries</span>
                <h2 class="section-title reveal" data-delay="1">Solutions built for your sector</h2>
                <p class="section-subtitle reveal" data-delay="2">Every environment has different risks. Choose your industry to see how we protect it.</p>
            </div>
            ${industryTiles()}
        </div>
    </section>

    <section class="block bg-dark" style="overflow:hidden;">
        <div class="hero-grid-bg"></div>
        <div class="container" style="position:relative;">
            <div class="stats reveal">
                <div class="stat"><strong>24<em>/</em>7</strong><span>Emergency support</span></div>
                <div class="stat"><strong data-count="${serviceData.length}">0</strong><span>Integrated solutions</span></div>
                <div class="stat"><strong data-count="${industryData.length}">0</strong><span>Industries served</span></div>
                <div class="stat"><strong>2020</strong><span>Protecting Kenya since</span></div>
            </div>
            <div class="features">
                <div class="feature reveal" data-delay="1"><div class="f-icon"><i class="fas fa-shield-halved"></i></div><h3>Integrated Security</h3><p>CCTV, access control, barriers and networks designed to work together — one partner, one system.</p></div>
                <div class="feature reveal" data-delay="2"><div class="f-icon"><i class="fas fa-user-gear"></i></div><h3>Expert Engineers</h3><p>Experienced, certified technicians who get it right the first time, on schedule.</p></div>
                <div class="feature reveal" data-delay="3"><div class="f-icon"><i class="fas fa-certificate"></i></div><h3>Global Standards</h3><p>Equipment and installations that meet international security and safety standards.</p></div>
                <div class="feature reveal" data-delay="4"><div class="f-icon"><i class="fas fa-headset"></i></div><h3>24/7 Support</h3><p>Round-the-clock maintenance and emergency response so your systems never sleep.</p></div>
            </div>
        </div>
    </section>

    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">How it works</span>
                <h2 class="section-title reveal" data-delay="1">From first call to full protection</h2>
                <p class="section-subtitle reveal" data-delay="2">A simple, transparent process that keeps you informed at every step.</p>
            </div>
            <div class="process">
                <div class="step reveal" data-delay="1"><div class="s-num">01</div><h3>Consultation</h3><p>Tell us about your site and security goals — by phone, WhatsApp or our form.</p></div>
                <div class="step reveal" data-delay="2"><div class="s-num">02</div><h3>Site Survey</h3><p>Our engineers assess your premises and design the right solution.</p></div>
                <div class="step reveal" data-delay="3"><div class="s-num">03</div><h3>Installation</h3><p>Professional, clean installation and full testing of every component.</p></div>
                <div class="step reveal" data-delay="4"><div class="s-num">04</div><h3>Support</h3><p>Training, maintenance and 24/7 support long after handover.</p></div>
            </div>
        </div>
    </section>

    <section class="block bg-surface">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Testimonials</span>
                <h2 class="section-title reveal" data-delay="1">What Our Clients Say</h2>
                <p class="section-subtitle reveal" data-delay="2">Real feedback from real customers.</p>
            </div>
            <div class="grid">
                <div class="testimonial-card reveal" data-delay="1"><i class="fas fa-quote-right quote-mark"></i><div class="stars">★★★★★</div><p class="testimonial-text">"Cretech installed our full CCTV and access control system. Professional, timely, and excellent after-sales support. Highly recommended!"</p><div class="testimonial-header"><div class="testimonial-avatar">JM</div><div><p class="testimonial-author">James Mwangi</p><p class="testimonial-company">Gigiri Heights Estate</p></div></div></div>
                <div class="testimonial-card reveal" data-delay="2"><i class="fas fa-quote-right quote-mark"></i><div class="stars">★★★★★</div><p class="testimonial-text">"The hydraulic bollards and smart door locks have transformed our security. Very responsive team with great attention to detail."</p><div class="testimonial-header"><div class="testimonial-avatar">SW</div><div><p class="testimonial-author">Sarah Wanjiku</p><p class="testimonial-company">Nairobi Business Park</p></div></div></div>
                <div class="testimonial-card reveal" data-delay="3"><i class="fas fa-quote-right quote-mark"></i><div class="stars">★★★★★</div><p class="testimonial-text">"Reliable ICT networking and surveillance solutions. Their solar backup integration is top-notch and works flawlessly."</p><div class="testimonial-header"><div class="testimonial-avatar">DO</div><div><p class="testimonial-author">David Omondi</p><p class="testimonial-company">Sunrise Hospital</p></div></div></div>
            </div>
        </div>
    </section>

    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">FAQ</span>
                <h2 class="section-title reveal" data-delay="1">Questions we often hear</h2>
            </div>
            ${faqBlock(generalFaqs)}
        </div>
    </section>
    ${ctaBand()}`;
}

function renderAbout() {
    const values = [['fas fa-handshake', 'Trust & Integrity'], ['fas fa-lightbulb', 'Innovation & Excellence'], ['fas fa-heart', 'Customer-Centric Service'], ['fas fa-user-shield', 'Professionalism & Reliability']];
    return `
    ${pageHero('Protecting what matters, <span style="color:var(--glow)">since 2020.</span>', 'We combine engineering expertise with modern technology to deliver security and automation you can depend on.', ['About'], { image: 'images/team-install.jpg' })}
    <section class="block">
        <div class="container split">
            <div class="about-copy">
                <span class="kicker reveal">Company overview</span>
                <h2 class="section-title reveal" data-delay="1">Who we are</h2>
                <p class="reveal" data-delay="2">Cretech Systems Limited is a forward-thinking security and technology solutions provider specializing in advanced facility protection systems, intelligent surveillance, smart automation, ICT networking, and solar energy solutions for modern environments.</p>
                <ul class="check-list reveal" data-delay="3">
                    <li><i class="fas fa-circle-check"></i> Based in Westlands, Nairobi</li>
                    <li><i class="fas fa-circle-check"></i> Residential to government projects</li>
                    <li><i class="fas fa-circle-check"></i> End-to-end design &amp; installation</li>
                    <li><i class="fas fa-circle-check"></i> 24/7 emergency support</li>
                </ul>
            </div>
            <div class="about-media reveal" data-delay="2">
                <div class="m1"><img src="images/solar-install.jpg" alt="Cretech solar installation team" loading="lazy"></div>
                <div class="m2"><img src="images/images4.jpg" alt="ICT networking installation" loading="lazy"></div>
            </div>
        </div>
    </section>
    <section class="block bg-surface">
        <div class="container">
            <div class="mv-grid">
                <div class="mv-card navy reveal" data-delay="1"><i class="fas fa-bullseye mv-bg"></i><div class="mv-icon"><i class="fas fa-bullseye"></i></div><h3>Our Mission</h3><p>To deliver superior physical and digital security systems through professional engineering, modern technology, and customer-centric service.</p></div>
                <div class="mv-card green reveal" data-delay="2"><i class="fas fa-eye mv-bg"></i><div class="mv-icon"><i class="fas fa-eye"></i></div><h3>Our Vision</h3><p>To be the leading provider of innovative, dependable, and fully integrated security solutions that safeguard facilities and empower safer communities.</p></div>
            </div>
        </div>
    </section>
    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">What drives us</span>
                <h2 class="section-title reveal" data-delay="1">Our Core Values</h2>
            </div>
            <div class="values">${values.map(([ic, v], i) => `<div class="value reveal" data-delay="${i + 1}"><i class="${ic}"></i><h4>${v}</h4></div>`).join('')}</div>
        </div>
    </section>
    <section class="block bg-surface">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Who we serve</span>
                <h2 class="section-title reveal" data-delay="1">Trusted across industries</h2>
            </div>
            ${industryTiles()}
        </div>
    </section>
    ${ctaBand()}`;
}

function renderServices() {
    return `
    ${pageHero('Our <span style="color:var(--glow)">Expertise</span>', 'A comprehensive range of security, automation and energy solutions — designed and installed by certified engineers.', ['Services'], { image: 'images/images1.jpg' })}
    <section class="block bg-surface">
        <div class="container">
            <div class="grid">${serviceData.map((s, i) => serviceCard(s, i, i % 3 + 1)).join('')}${serviceCta()}</div>
        </div>
    </section>
    ${ctaBand()}`;
}

function renderIndustries() {
    return `
    ${pageHero('Industries <span style="color:var(--glow)">We Serve</span>', 'Tailored security and automation solutions for every sector. Choose an industry to see the full scope of work we deliver.', ['Industries'], { image: 'images/ind-industrial.jpg' })}
    <section class="block">
        <div class="container">${industryTiles()}</div>
    </section>
    ${ctaBand()}`;
}

function renderIndustryDetail(slug) {
    const ind = industryData.find(i => i.slug === slug);
    if (!ind) return renderIndustries();
    const others = industryData.filter(i => i.slug !== slug);
    return `
    ${pageHero(ind.name, ind.tagline, [['Industries', 'industries'], ind.name], {
        image: ind.image, tall: true, tags: ind.tags,
        ctas: `<a class="btn btn-green" data-page="contact" href="#contact"><i class="fas fa-file-signature"></i> Request a Quote</a>
               <a class="btn btn-ghost" href="${waLink(`Hello Cretech Systems, I'd like to discuss security for a ${ind.name.toLowerCase()} project.`)}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Talk to an expert</a>`
    })}

    <section class="block">
        <div class="container split">
            <div class="about-copy">
                <span class="kicker reveal">Overview</span>
                <h2 class="section-title reveal" data-delay="1">Security designed for ${ind.name.toLowerCase()}</h2>
                <p class="reveal" data-delay="2">${ind.intro}</p>
                <div class="hero-ctas reveal" data-delay="3" style="margin-bottom:0;">
                    <a class="btn btn-navy" href="#scope" onclick="event.preventDefault();document.getElementById('scope').scrollIntoView({behavior:'smooth'})">See full scope of work <i class="fas fa-arrow-down"></i></a>
                </div>
            </div>
            <div class="about-media reveal" data-delay="2">
                <div class="m1"><img src="${ind.gallery[1].src}" alt="${escapeHtml(ind.gallery[1].cap)}"></div>
                <div class="m2"><img src="${ind.gallery[2].src}" alt="${escapeHtml(ind.gallery[2].cap)}"></div>
                <div class="about-badge"><i class="${ind.icon}"></i><div><strong>${ind.name}</strong><span>Specialist solutions</span></div></div>
            </div>
        </div>
    </section>

    <section class="block bg-surface">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Challenges we solve</span>
                <h2 class="section-title reveal" data-delay="1">Risks we protect you from</h2>
            </div>
            <div class="challenge-grid">${ind.challenges.map((c, i) => `
                <div class="challenge reveal" data-delay="${i + 1}">
                    <div class="c-icon"><i class="${c.icon}"></i></div>
                    <h3>${c.title}</h3>
                    <p class="c-problem">${c.problem}</p>
                    <div class="c-fix"><i class="fas fa-shield-halved"></i><span>${c.fix}</span></div>
                </div>`).join('')}
            </div>
        </div>
    </section>

    <section class="block bg-dark" id="scope" style="overflow:hidden;">
        <div class="hero-grid-bg"></div>
        <div class="container split" style="position:relative;align-items:start;">
            <div>
                <span class="kicker reveal">Full scope of work</span>
                <h2 class="section-title reveal" data-delay="1">What we deliver for ${ind.name.toLowerCase()}</h2>
                <p class="section-subtitle reveal" data-delay="2" style="margin-bottom:30px;">Every project starts with a site survey. From there we design, supply, install, test and support a complete system — so you deal with one accountable partner from start to finish.</p>
                <div class="process" style="grid-template-columns:repeat(2,1fr);row-gap:30px;">
                    ${[['Survey', 'On-site risk assessment'], ['Design', 'System plan & quotation'], ['Install', 'Clean, tested installation'], ['Support', 'Training & 24/7 support']].map(([t, d], i) => `
                    <div class="step reveal" data-delay="${i + 1}" style="text-align:left;"><div class="s-num" style="margin:0 0 14px;background:transparent;color:var(--glow);border-color:rgba(61,220,132,.4);">0${i + 1}</div><h3 style="color:#fff;">${t}</h3><p style="color:#9FB0C8;margin:0;">${d}</p></div>`).join('')}
                </div>
            </div>
            <ul class="scope-list reveal" data-delay="2">${ind.scope.map(s => `<li><i class="fas fa-circle-check"></i><span>${s}</span></li>`).join('')}</ul>
        </div>
    </section>

    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Solutions used</span>
                <h2 class="section-title reveal" data-delay="1">Systems we install for this sector</h2>
                <p class="section-subtitle reveal" data-delay="2">Add any of these to your inquiry list and we'll include them in your quote.</p>
            </div>
            <div class="mini-services">${ind.solutions.map((si, i) => { const s = serviceData[si]; return `
                <div class="mini-service reveal" data-delay="${i % 3 + 1}">
                    <img src="${s.image}" alt="${escapeHtml(s.name)}" loading="lazy">
                    <div><h4>${s.name}</h4><button onclick="addService(${si}, this)"><i class="fas fa-plus"></i> Add to inquiry</button></div>
                </div>`; }).join('')}
            </div>
        </div>
    </section>

    <section class="block bg-surface">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Gallery</span>
                <h2 class="section-title reveal" data-delay="1">See the work</h2>
                <p class="section-subtitle reveal" data-delay="2">Click any image to view it full screen.</p>
            </div>
            ${galleryBlock(ind.gallery, ind.slug)}
        </div>
    </section>

    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">FAQ</span>
                <h2 class="section-title reveal" data-delay="1">${ind.name}: common questions</h2>
            </div>
            ${faqBlock(ind.faqs)}
        </div>
    </section>

    <section class="block" style="padding-top:0;">
        <div class="container">
            <div class="section-head" style="margin-bottom:30px;"><h3 class="reveal" style="font-size:1.4rem;">Explore other industries</h3></div>
            <div class="other-inds reveal">${others.map(o => `<a data-page="industry-${o.slug}" href="#industry-${o.slug}"><i class="${o.icon}"></i>${o.name}</a>`).join('')}</div>
        </div>
    </section>
    ${ctaBand()}`;
}

function renderPortfolio() {
    const cats = ['All', ...new Set(portfolioData.map(p => p.cat))];
    return `
    ${pageHero('Recent <span style="color:var(--glow)">Projects</span>', 'Real installations across Nairobi and beyond. Click any project to view it full screen.', ['Portfolio'], { image: 'images/ind-government.jpg' })}
    <section class="block">
        <div class="container">
            <div class="filters reveal">${cats.map((c, i) => `<button class="${i === 0 ? 'active' : ''}" data-filter="${c}">${c}</button>`).join('')}</div>
            <div class="portfolio-grid three">${portfolioData.map((p, i) => `
                <div class="portfolio-item reveal" data-delay="${i % 3 + 1}" data-cat="${p.cat}" data-lb-group="portfolio" data-lb-index="${i}">
                    <img src="${p.img}" alt="${p.title}${p.place ? ' - ' + p.place : ''}" loading="lazy">
                    <div class="portfolio-caption">
                        <span class="p-cat">${p.cat}</span>
                        <h3>${p.title}${p.place ? ' — ' + p.place : ''}</h3>
                        <p>${p.desc}</p>
                    </div>
                </div>`).join('')}
            </div>
            <p class="reveal" style="text-align:center;margin-top:44px;color:var(--ink-2);"><i class="fas fa-helmet-safety" style="color:var(--green);margin-right:8px;"></i>Want detailed case studies? <a data-page="contact" href="#contact" style="color:var(--green);font-weight:600;">Contact us</a></p>
        </div>
    </section>
    ${ctaBand()}`;
}

function renderContact() {
    return `
    ${pageHero('Let\'s talk <span style="color:var(--glow)">security.</span>', 'Tell us about your site and we\'ll recommend the right solution with a clear quotation.', ['Contact'], { image: 'images/nairobi-skyline.jpg' })}
    <section class="block bg-surface">
        <div class="container contact-grid">
            <div class="contact-info reveal">
                <h3>Get in touch</h3>
                <p>Our team typically responds within one business day.</p>
                <div class="c-item"><i class="fas fa-location-dot"></i><div><small>Visit us</small><span>Westlands, Nairobi, Kenya</span></div></div>
                <div class="c-item"><i class="fas fa-phone"></i><div><small>Call</small><a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a></div></div>
                <div class="c-item"><i class="fab fa-whatsapp"></i><div><small>WhatsApp</small><a href="${waLink('Hello Cretech Systems!')}" target="_blank" rel="noopener">Chat with us now</a></div></div>
                <div class="c-item"><i class="fas fa-envelope"></i><div><small>Email</small><a href="mailto:${EMAIL}">${EMAIL}</a></div></div>
                <div class="c-item"><i class="fas fa-clock"></i><div><small>Office hours</small><span>Mon–Fri: 8am – 6pm · 24/7 emergency</span></div></div>
                <div class="map-container"><iframe title="Cretech Systems location" src="https://maps.google.com/maps?q=Westlands%2C%20Nairobi%2C%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed" allowfullscreen loading="lazy"></iframe></div>
            </div>
            <div class="contact-form reveal" data-delay="2" id="contactFormBox">
                <h3>Request a quote</h3>
                <p>Fields marked * are required.</p>
                <form id="mainContactForm" novalidate>
                    <div class="form-row">
                        <div class="field"><label for="cf-name">Full name *</label><input id="cf-name" type="text" name="name" placeholder="Jane Doe" autocomplete="name"><div class="err"></div></div>
                        <div class="field"><label for="cf-email">Email address *</label><input id="cf-email" type="email" name="email" placeholder="jane@company.com" autocomplete="email"><div class="err"></div></div>
                    </div>
                    <div class="form-row">
                        <div class="field"><label for="cf-phone">Phone number</label><input id="cf-phone" type="tel" name="phone" placeholder="+254 7XX XXX XXX" autocomplete="tel"></div>
                        <div class="field"><label for="cf-service">Service of interest</label>
                            <select id="cf-service" name="service"><option value="">Select a service</option>${serviceData.map(s => `<option>${s.name}</option>`).join('')}<option>Other / Not sure</option></select>
                        </div>
                    </div>
                    <div class="field"><label for="cf-msg">Tell us about your needs *</label><textarea id="cf-msg" name="message" rows="5" placeholder="Site type, size, what you'd like to secure or automate..."></textarea><div class="err"></div></div>
                    <button type="submit" class="btn btn-green btn-block"><i class="fas fa-paper-plane"></i> Send Message</button>
                    <div id="formFallback"></div>
                    <p class="form-note"><i class="fas fa-lock"></i> ${FORMSPREE_ENDPOINT ? 'Your details are only used to respond to your inquiry.' : 'Your message will open in WhatsApp, ready to send to our team.'}</p>
                </form>
            </div>
        </div>
    </section>
    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">FAQ</span>
                <h2 class="section-title reveal" data-delay="1">Before you get in touch</h2>
            </div>
            ${faqBlock(generalFaqs)}
        </div>
    </section>`;
}

/* ---------- EFFECTS ---------- */
let revealObserver, slideTimer;
function initReveal() {
    const els = $$('#app-root .reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    revealObserver?.disconnect();
    revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            entry.target.querySelectorAll('[data-count]').forEach(countUp);
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => revealObserver.observe(el));
}
function countUp(el) {
    const target = +el.dataset.count, dur = 1400, start = performance.now();
    const tick = now => { const p = Math.min((now - start) / dur, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
}
function initSlider() {
    clearInterval(slideTimer);
    const slider = $('#heroSlider'); if (!slider) return;
    let current = 0;
    const show = i => {
        current = (i + heroSlides.length) % heroSlides.length;
        $$('.slide', slider).forEach((s, j) => s.classList.toggle('active', j === current));
        $$('.slide-dots button', slider).forEach((b, j) => b.classList.toggle('active', j === current));
        $('#slideCap').textContent = heroSlides[current].cap;
        $('#slideLabel').textContent = heroSlides[current].label;
    };
    $$('.slide-dots button', slider).forEach(b => b.addEventListener('click', () => { show(+b.dataset.slide); restart(); }));
    const restart = () => { clearInterval(slideTimer); slideTimer = setInterval(() => show(current + 1), 5000); };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) restart();
}
function initPortfolioFilters() {
    $$('.filters button').forEach(btn => btn.addEventListener('click', () => {
        $$('.filters button').forEach(b => b.classList.toggle('active', b === btn));
        const f = btn.dataset.filter;
        $$('.portfolio-item').forEach(it => it.classList.toggle('hide', f !== 'All' && it.dataset.cat !== f));
    }));
}

/* ---------- LIGHTBOX ---------- */
let lbItems = [], lbIndex = 0;
function openLightbox(group, index) {
    lbItems = $$(`[data-lb-group="${group}"]`).filter(el => !el.classList.contains('hide')).map(el => ({
        src: el.querySelector('img').src,
        cap: el.querySelector('figcaption, .portfolio-caption h3')?.textContent || el.querySelector('img').alt
    }));
    const clicked = $(`[data-lb-group="${group}"][data-lb-index="${index}"] img`).src;
    lbIndex = Math.max(0, lbItems.findIndex(x => x.src === clicked));
    showLb(); $('#lightbox').classList.add('open'); document.body.style.overflow = 'hidden';
}
function showLb() { const it = lbItems[lbIndex]; $('#lbImg').src = it.src; $('#lbImg').alt = it.cap; $('#lbCap').textContent = `${it.cap}  ·  ${lbIndex + 1} / ${lbItems.length}`; }
function stepLb(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); }
function closeLightbox() { $('#lightbox').classList.remove('open'); document.body.style.overflow = ''; }

/* ---------- ROUTING ---------- */
const PAGES = { home: renderHome, about: renderAbout, services: renderServices, products: renderProducts, industries: renderIndustries, portfolio: renderPortfolio, contact: renderContact };
function resolvePage(page) {
    if (PAGES[page]) return { html: PAGES[page](), nav: page, title: page };
    if (page.startsWith('industry-')) {
        const ind = industryData.find(i => i.slug === page.slice(9));
        if (ind) return { html: renderIndustryDetail(ind.slug), nav: 'industries', title: ind.name };
    }
    return { html: renderHome(), nav: 'home', title: 'home' };
}
function renderPage(page) {
    const app = $('#app-root');
    const r = resolvePage(page);
    app.style.animation = 'none'; void app.offsetWidth; app.style.animation = '';
    app.innerHTML = r.html;
    $$('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.page === r.nav));
    document.title = r.title === 'home'
        ? 'Cretech Systems | Technology Built for the Future | Security & Automation Experts Nairobi'
        : `${r.title.charAt(0).toUpperCase() + r.title.slice(1)} | Cretech Systems`;
    $('#mainContactForm')?.addEventListener('submit', handleContactSubmit);
    $$('#mainContactForm input, #mainContactForm textarea').forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('invalid')));
    initReveal(); initSlider(); initPortfolioFilters(); initProductFilters();
}
function navigateTo(page) {
    closeMenu();
    if (location.hash.slice(1) !== page) history.pushState({ page }, '', `#${page}`);
    renderPage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
}
function handleHashChange() { renderPage(location.hash.slice(1) || 'home'); window.scrollTo({ top: 0, behavior: 'auto' }); }

/* ---------- MENU / HEADER ---------- */
function closeMenu() {
    $('#mainNav').classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    $('#menuToggle i').className = 'fas fa-bars';
}

/* ---------- GLOBAL EVENTS ---------- */
document.addEventListener('click', e => {
    // Internal page links
    const pageLink = e.target.closest('[data-page]');
    if (pageLink) { e.preventDefault(); navigateTo(pageLink.dataset.page); return; }

    // Copy buttons in the call/email pop-up
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
        copyText(copyBtn.dataset.copy).then(ok => showToast(ok ? `Copied: ${copyBtn.dataset.copy}` : 'Could not copy — please copy it manually', ok ? 'success' : 'error'));
        return;
    }

    // Call & email links: on desktops, show the pop-up with options that always work
    const contactLink = e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (contactLink && !contactLink.dataset.direct && isDesktop()) {
        e.preventDefault();
        openContactModal(contactLink.getAttribute('href').startsWith('tel:') ? 'call' : 'email');
        return;
    }
    if (contactLink?.dataset.direct) setTimeout(closeContactModal, 300);

    // Lightbox
    const lbItem = e.target.closest('[data-lb-group]');
    if (lbItem) { openLightbox(lbItem.dataset.lbGroup, lbItem.dataset.lbIndex); return; }
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { toggleCart(false); closeLightbox(); closeContactModal(); }
    if ($('#lightbox').classList.contains('open')) { if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1); }
});

window.addEventListener('scroll', () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $('#siteHeader').classList.toggle('scrolled', y > 20);
    $('#scrollProgress').style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
    $('#toTop').classList.toggle('show', y > 700);
}, { passive: true });

window.addEventListener('DOMContentLoaded', () => {
    $('#footerServices').innerHTML = serviceData.slice(0, 5).map(s => `<li><a data-page="services" href="#services">${s.short}</a></li>`).join('');
    $('#footerIndustries').innerHTML = industryData.slice(0, 5).map(i => `<li><a data-page="industry-${i.slug}" href="#industry-${i.slug}">${i.name}</a></li>`).join('');

    $('#cartIcon').addEventListener('click', () => toggleCart());
    $('#cartIcon').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCart(); } });
    $('#cartClose').addEventListener('click', () => toggleCart(false));
    $('#cartOverlay').addEventListener('click', () => toggleCart(false));
    $('#clearCart').addEventListener('click', clearCart);
    $('#checkoutBtn').addEventListener('click', checkout);

    $('#menuToggle').addEventListener('click', () => {
        const open = $('#mainNav').classList.toggle('open');
        $('#menuToggle').setAttribute('aria-expanded', String(open));
        $('#menuToggle i').className = open ? 'fas fa-xmark' : 'fas fa-bars';
    });

    $('#cmodal').addEventListener('click', e => { if (e.target.id === 'cmodal' || e.target.closest('.cm-close')) closeContactModal(); });
    $('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
    $('.lb-close').addEventListener('click', closeLightbox);
    $('.lb-prev').addEventListener('click', () => stepLb(-1));
    $('.lb-next').addEventListener('click', () => stepLb(1));
    $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Newsletter: there is no mailing-list service behind this, so signups are sent
    // to you through Formspree (if set) or WhatsApp — never silently dropped.
    $('#newsletterBtn').addEventListener('click', async () => {
        const input = $('#newsletterEmail'), email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email', 'error'); return; }
        if (!FORMSPREE_ENDPOINT) {
            window.open(waLink(`Hello Cretech Systems, please add me to your updates list: ${email}`), '_blank');
            showToast('WhatsApp opened — tap Send to subscribe'); input.value = ''; return;
        }
        const fd = new FormData(); fd.append('email', email); fd.append('_subject', 'Newsletter signup'); fd.append('message', `Newsletter signup: ${email}`);
        let ok = false;
        try { ok = (await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })).ok; } catch (_) {}
        if (ok) { showToast('Subscribed! Stay tuned for updates.'); input.value = ''; }
        else showToast('Could not subscribe right now — please try WhatsApp', 'error');
    });

    loadCart();
    handleHashChange();
    window.addEventListener('popstate', handleHashChange);
});
