/* =========================================================
   CRETECH SYSTEMS — site logic
   ========================================================= */

/* ---------- SETTINGS (edit these) ---------- */
const WA_NUMBER = "254724083199";
const PHONE_DISPLAY = "+254 724 083 199";
const PHONE_TEL = "+254724083199";
const EMAIL = "info.creationstechsolutions254@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/creationstechsolutions?utm_source=qr&igsh=dWw2cTY1amJub2ox";
const FACEBOOK_URL = "https://www.facebook.com/share/1CzJatLrLb/";
// Quote requests, inquiry lists and newsletter signups are emailed through Web3Forms (web3forms.com, free).
// Get an access key: open web3forms.com, enter the email that should receive inquiries, and the key is
// emailed to you. Paste it below. While it is empty, the forms fall back to sending through WhatsApp.
const WEB3FORMS_KEY = "42eea3a1-7381-4cbb-b6eb-bd692c934119";
const FORM_ENDPOINT = WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : '';

/* Sends fields to the inbox. Resolves to { ok, message }; never throws. */
async function sendEmail(fields) {
    if (!FORM_ENDPOINT) return { ok: false };
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 20000);
    try {
        const res = await fetch(FORM_ENDPOINT, {
            method: 'POST', keepalive: true, signal: ctrl.signal,
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                access_key: WEB3FORMS_KEY, from_name: 'Cretech Systems website',
                subject: fields._subject, replyto: fields.email,
                ...Object.fromEntries(Object.entries(fields).filter(([k]) => k !== '_subject'))
            })
        });
        const data = await res.json().catch(() => ({}));
        const ok = res.ok && String(data.success) === 'true';
        // e.g. "This form needs Activation…" until the Activate Form email has been clicked.
        if (!ok) console.warn('Email not delivered:', res.status, data.message || data);  // reason from Web3Forms
        return { ok, message: data.message || '' };
    } catch (err) { console.warn('Email not delivered:', err.name === 'AbortError' ? 'timed out' : err.message); return { ok: false }; }
    finally { clearTimeout(timer); }
}

/* ---------- DATA ---------- */
const serviceData = [
    { name: "Hydraulic Road Bollards", short: "Controlled Parking", desc: "High-security retractable bollards for vehicle control and perimeter protection.", icon: "fas fa-road-barrier", image: "images/images.jpg", tag: "Popular" },
    { name: "CCTV & Surveillance Systems", short: "Security Control", desc: "Advanced HD dome, bullet and PTZ camera systems for monitoring critical areas, with remote viewing on your phone.", icon: "fas fa-video", image: "images/prod-cctv-dome.jpg", tag: "Best Seller" },
    { name: "Full-Height Turnstiles & Access Control", short: "Access Control", desc: "Secure pedestrian access with full-height turnstiles and modern access control systems.", icon: "fas fa-door-open", image: "images/images2.jpg", tag: null },
    { name: "Smart Door Lock Systems", short: "Smart Door Locks", desc: "Automated door locks integrated with smart systems for offices, homes, and industrial facilities.", icon: "fas fa-lock", image: "images/images3.jpg", tag: "New" },
    { name: "ICT Networking & Telecommunication", short: "ICT Networking", desc: "Reliable network infrastructure design and installation for businesses.", icon: "fas fa-network-wired", image: "images/images4.jpg", tag: null },
    { name: "Home Automation & Smart Lighting", short: "Home Automation", desc: "Automated lighting, climate control, and smart home solutions for comfort and security.", icon: "fas fa-house-signal", image: "images/images5.jpg", tag: "Smart" },
    { name: "Solar Power Systems", short: "Solar Power", desc: "Renewable energy solutions including solar panels, inverters, and energy management.", icon: "fas fa-solar-panel", image: "images/images6.jpg", tag: "Eco" },
    { name: "Fire Alarms & Emergency Systems", short: "Fire Alarms", tagline: "Protecting What Matters Most, 24/7.", desc: "We specialize in the expert installation and management of fire alarm and emergency systems, backed by dedicated 24/7 emergency services. Whether you are outfitting a new building or need immediate support, our team delivers fast, reliable life-safety solutions you can count on day or night.", icon: "fas fa-fire-extinguisher", image: "images/fire-service.jpg", tag: "24/7" },
    { name: "Surveillance Room Setup", short: "Surveillance Rooms", tagline: "One room. Every camera. Total control.", desc: "We design and build complete security control rooms — video walls, recorders, operator workstations, cabling and backup power — so your team can monitor every camera and alarm from one place.", icon: "fas fa-display", image: "images/images1.jpg", tag: "Complete solution" }
];
/* Display order for service grids: Surveillance Room Setup sits next to CCTV.
   (Indices in serviceData stay fixed because saved inquiry lists reference them.) */
const serviceOrder = [0, 1, 8, 2, 3, 4, 5, 6, 7];

/* Footer "Solutions" links → the service card they open on the Services page. */
const footerSolutions = [
    { label: "Controlled Parking", service: 0 },
    { label: "Security & Access Control", service: 1 },
    { label: "ICT Networking", service: 4 },
    { label: "Automation", service: 5 },
    { label: "Smart Lighting", service: 5 }
];

const industryData = [
    {
        slug: "corporate", aliases: ["government"], name: "Corporate", icon: "fas fa-landmark", image: "images/ind-government.jpg",
        short: "High-security vehicle barriers and controlled entry for corporate headquarters and sensitive sites.",
        tagline: "Layered, uncompromising protection for corporate sites.",
        intro: "Corporate headquarters, banks, institutions and other high-profile sites demand the highest level of physical security. We design layered protection — from anti-ram vehicle barriers at the perimeter to screened, audited entry at every door — so your facility stays secure without slowing down legitimate staff and visitors.",
        tags: ["Hostile-vehicle mitigation", "Visitor screening", "24/7 control room"],
        challenges: [
            { icon: "fas fa-truck-ramp-box", title: "Hostile vehicle threats", problem: "Unprotected gates and frontages are vulnerable to forced vehicle entry.", fix: "Hydraulic bollards & road blockers" },
            { icon: "fas fa-user-secret", title: "Unauthorised entry", problem: "Tailgating and untracked visitors put people and information at risk.", fix: "Turnstiles + biometric/card access" },
            { icon: "fas fa-eye-slash", title: "Perimeter blind spots", problem: "Long walls and dark corners are hard to watch around the clock.", fix: "HD & night-vision CCTV with central monitoring" },
            { icon: "fas fa-plug-circle-xmark", title: "Power interruptions", problem: "Outages can leave gates, cameras and alarms offline.", fix: "Solar & battery backup for critical systems" }
        ],
        solutions: [0, 1, 8, 2, 3, 4, 6, 7],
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
        solutions: [1, 8, 2, 0, 4, 6, 7],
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

/* Products — grouped into main categories. Each category has its own page
   (#products-<slug>). `service` links each product to its service in serviceData. */
const productCategories = [
    { slug: "camera", name: "Camera", icon: "fas fa-video", img: "images/prod-cctv-dome.jpg",
      intro: "HD dome, outdoor bullet and PTZ cameras for every corner of your site — supplied, installed and configured for remote viewing by our engineers." },
    { slug: "fire-emergency", name: "Fire & Emergency", icon: "fas fa-fire-extinguisher", img: "images/prod-fire-panel.jpg",
      intro: "Fire alarm panels, detectors, call points, sounders and emergency lighting — installed to protect lives and property." },
    { slug: "access-control", name: "Access Control", icon: "fas fa-door-open", img: "images/prod-access-reader.jpg",
      intro: "Biometric and card readers and smart door locks that control who goes where, with a log of every entry." },
    { slug: "turnstiles", name: "Turnstiles", icon: "fas fa-person-walking-arrow-right", img: "images/images2.jpg",
      intro: "Full-height turnstiles that let one authorised person through at a time — for factories, estates, schools and terminals." },
    { slug: "perimeter-security", name: "Perimeter Security", icon: "fas fa-road-barrier", img: "images/images.jpg",
      intro: "Hydraulic bollards and boom barriers for controlled parking and vehicle access." },
    { slug: "networking", name: "Networking", icon: "fas fa-network-wired", img: "images/products/network-1.jpg",
      intro: "Structured cabling, network cabinets and recorders that keep your systems connected." },
    { slug: "home-automation", name: "Home Automation", icon: "fas fa-house-signal", img: "images/images5.jpg",
      intro: "Smart lighting and automation you control from your phone or a wall panel." },
    { slug: "solar-power", name: "Solar Power", icon: "fas fa-solar-panel", img: "images/images6.jpg",
      intro: "Solar panels, inverters and battery backup that keep you running through outages." }
];
const productCat = name => productCategories.find(c => c.name === name);
/* Products. Cards show `desc` only; the product page (#product-<id>) shows everything:
   `overview`, `features`, `specs`, `idealFor` and the `gallery` (first image = card image). */
const G = 'images/products/';
const productData = [
    { id: "cctv-dome", cat: "Camera", service: 1, name: "HD Dome Camera", img: "images/prod-cctv-dome.jpg", badge: "Popular",
      desc: "Discreet ceiling or wall-mounted camera for indoor spaces.",
      overview: "Our HD dome cameras give clear, high-definition coverage of receptions, offices, shops, corridors and hallways while staying discreet. The dome housing hides which way the lens is pointing and resists tampering, and built-in infrared lets the camera see in complete darkness. We position every camera for the best coverage, connect it to your recorder and set up secure viewing on your phone.",
      features: ["High-definition video", "Infrared night vision", "Indoor & outdoor models"],
      specs: ["Full HD to 4K resolution options", "Infrared night vision up to 30 m", "Vandal-resistant dome housing", "Wide-angle or varifocal lens", "Power over Ethernet (PoE) — one cable for power & data", "Works with NVR/DVR recorders and mobile apps"],
      idealFor: ["Receptions & lobbies", "Offices & corridors", "Shops & supermarkets", "Hospitals & schools"],
      gallery: ["images/prod-cctv-dome.jpg", G + "cctv-dome-2.jpg", "images/ind-health.jpg", "images/gov-screening.jpg"] },
    { id: "cctv-bullet", cat: "Camera", service: 1, name: "Outdoor Bullet Camera", img: "images/prod-cctv-bullet.jpg", badge: null,
      desc: "Weatherproof camera for gates, perimeters and parking.",
      overview: "Bullet cameras are built for the outdoors. Their long, weatherproof housing protects the lens from rain, dust and sun, and their visible shape is itself a deterrent to intruders. With long-range infrared they watch gates, fences, driveways and car parks day and night. We mount them at the right height and angle to capture faces and number plates clearly.",
      features: ["Long-range night vision", "Weather-resistant housing", "Visible deterrent"],
      specs: ["Full HD to 4K resolution options", "Infrared night vision up to 50 m", "IP66/IP67 weatherproof housing", "Fixed or motorised varifocal lens", "Motion detection & alerts to your phone", "PoE or standard power options"],
      idealFor: ["Gates & entrances", "Perimeter walls & fences", "Car parks & driveways", "Building exteriors"],
      gallery: ["images/prod-cctv-bullet.jpg", G + "cctv-bullet-2.jpg", G + "cctv-bullet-3.jpg", "images/ind-industrial.jpg"] },
    { id: "cctv-ptz", cat: "Camera", service: 1, name: "PTZ Camera", img: "images/prod-cctv-ptz.jpg", badge: null,
      desc: "Pan, tilt and zoom camera for large open areas.",
      overview: "A PTZ (pan-tilt-zoom) camera can turn 360°, tilt up and down and zoom in on distant detail — so one camera can cover an area that would otherwise need several. Operators can control it live from a control room or phone, or set it to patrol automatically between preset positions. Solar and 4G models are available for sites without power or internet.",
      features: ["Remote pan, tilt & zoom", "Wide-area coverage", "Ideal for control rooms"],
      specs: ["360° continuous pan and tilt", "Optical zoom for distant detail", "Preset positions & automatic patrol tours", "Long-range infrared night vision", "Weatherproof outdoor housing", "Solar & 4G models for remote sites"],
      idealFor: ["Large yards & compounds", "Car parks", "Industrial sites & farms", "Control-room monitoring"],
      gallery: ["images/prod-cctv-ptz.jpg", G + "cctv-ptz-2.jpg", "images/gov-perimeter.jpg"] },

    { id: "fire-panel", cat: "Fire & Emergency", service: 7, name: "Fire Alarm Control Panel", img: "images/prod-fire-panel.jpg", badge: "New",
      desc: "The heart of your fire alarm system.",
      overview: "The fire alarm control panel monitors every detector, call point and sounder in your building. The moment a device is triggered it sounds the alarm, shows exactly which zone or device raised it, and can signal other systems such as door releases. We supply conventional panels for smaller sites and addressable panels that pinpoint the exact device in larger buildings.",
      features: ["Zone & device status display", "Connects detectors & sounders", "Battery backup"],
      specs: ["Conventional and addressable models", "Clear zone/device fault and fire indication", "Standby battery backup", "Outputs for sounders, strobes & door releases", "Event log for inspections", "Installed and commissioned by our engineers"],
      idealFor: ["Offices & commercial buildings", "Schools & hospitals", "Hotels & apartments", "Warehouses & factories"],
      gallery: ["images/prod-fire-panel.jpg", G + "fire-panel-2.jpg", G + "fire-panel-3.jpg"] },
    { id: "fire-detectors", cat: "Fire & Emergency", service: 7, name: "Smoke & Heat Detectors", img: "images/prod-fire-detector.jpg", badge: null,
      desc: "Early-warning detectors for every room.",
      overview: "Smoke detectors give the earliest warning in offices, bedrooms and corridors, while heat detectors suit kitchens, plant rooms and dusty areas where smoke detectors would cause false alarms. Every detector is linked to the alarm panel so a fire in one room alerts the whole building.",
      features: ["Smoke and heat detection", "Ceiling-mounted", "Linked to the alarm panel"],
      specs: ["Optical smoke detectors", "Fixed-temperature & rate-of-rise heat detectors", "Multi-sensor options", "LED status indicator", "Conventional or addressable", "Regular testing & maintenance available"],
      idealFor: ["Offices & bedrooms", "Kitchens & canteens", "Plant & server rooms", "Warehouses"],
      gallery: ["images/prod-fire-detector.jpg", G + "fire-detectors-2.jpg", G + "fire-detectors-3.jpg"] },
    { id: "fire-callpoints", cat: "Fire & Emergency", service: 7, name: "Call Points & Sounders", img: "images/prod-fire-callpoint.jpg", badge: null,
      desc: "Manual call points with loud sounders and strobes.",
      overview: "Manual call points let anyone raise the alarm instantly by pressing the break-glass element. Sounders and strobes then alert everyone in the building — with loud tones for most areas and flashing beacons for noisy spaces and people with hearing impairments. We place them on escape routes and at exits as fire safety guidance requires.",
      features: ["Manual alarm activation", "Audible & visual alerts", "Placed on escape routes"],
      specs: ["Resettable break-glass call points", "Wall and ceiling sounders", "Combined sounder-strobe beacons", "Indoor and weatherproof versions", "Linked to the fire alarm panel", "Positioned at exits & on escape routes"],
      idealFor: ["Exits & stairwells", "Corridors & escape routes", "Noisy plant areas", "Public buildings"],
      gallery: ["images/prod-fire-callpoint.jpg", G + "fire-callpoints-2.jpg", G + "fire-callpoints-3.jpg", G + "fire-callpoints-4.jpg"] },
    { id: "fire-emergency-light", cat: "Fire & Emergency", service: 7, name: "Emergency Lighting & Exit Signs", img: "images/prod-fire-emergency-light.jpg", badge: null,
      desc: "Lights the way out when the power fails.",
      overview: "When mains power fails, emergency lights switch on automatically and illuminated exit signs show the way out, so people can leave safely even in smoke or darkness. Batteries keep them running for hours. We plan coverage of every escape route, stairwell and exit.",
      features: ["Automatic on power failure", "Illuminated exit signs", "Escape-route coverage"],
      specs: ["Maintained and non-maintained fittings", "Running-man illuminated exit signs", "Twin-spot emergency lights", "Battery backup for hours of operation", "Self-test options", "Installation to escape-route plans"],
      idealFor: ["Corridors & stairwells", "Exits & fire doors", "Basements & car parks", "Halls & auditoriums"],
      gallery: ["images/prod-fire-emergency-light.jpg", G + "fire-emergency-light-2.jpg", G + "fire-emergency-light-3.jpg"] },

    { id: "access-reader", cat: "Access Control", service: 2, name: "Biometric & Card Reader", img: "images/prod-access-reader.jpg", badge: null,
      desc: "Controls who opens which door, with an entry log.",
      overview: "Biometric and card readers decide who can open each door, gate or turnstile — by fingerprint, access card, PIN or a combination. Every entry is logged, so managers can see who went where and when, and access for a lost card or a former employee can be removed in seconds.",
      features: ["Fingerprint, card & PIN", "Entry logs & reports", "Works with turnstiles & doors"],
      specs: ["Fingerprint, RFID card and PIN options", "Thousands of users per reader", "Entry logs & attendance reports", "Time-based access rules", "Works with magnetic locks, gates & turnstiles", "Indoor and weatherproof models"],
      idealFor: ["Office & server-room doors", "Staff entrances", "Pharmacies & labs", "Estate & school gates"],
      gallery: ["images/prod-access-reader.jpg", G + "access-reader-2.jpg", G + "access-reader-3.jpg"] },
    { id: "smart-lock", cat: "Access Control", service: 3, name: "Smart Door Lock", img: "images/images3.jpg", badge: "New",
      desc: "Keyless entry for homes, offices and hotel rooms.",
      overview: "Smart door locks replace keys with a PIN, card, fingerprint or your phone — no more lost or copied keys. Give family, staff or guests their own codes, remove them any time, and see a history of who unlocked the door. The lock relocks itself automatically.",
      features: ["PIN, card or phone access", "Auto-locking", "Access history"],
      specs: ["PIN, card, fingerprint & app unlocking", "Temporary codes for guests & workers", "Auto-lock and tamper alarm", "Access history on your phone", "Mechanical key override", "Battery powered with low-battery warning"],
      idealFor: ["Homes & apartments", "Offices & meeting rooms", "Hotels & short-stay rentals", "Stores & cabinets"],
      gallery: ["images/images3.jpg", G + "smart-lock-2.jpg", G + "smart-lock-4.jpg"] },

    { id: "turnstile", cat: "Turnstiles", service: 2, name: "Full-Height Turnstile", img: "images/images2.jpg", badge: null,
      desc: "One-person-at-a-time entry for high-security sites.",
      overview: "Full-height turnstiles allow exactly one authorised person through at a time and are almost impossible to climb over or tailgate through. Linked to card, PIN, fingerprint or face readers, they control staff and visitor entry around the clock without a guard at every gate. Every passage is logged, and the turnstile unlocks automatically for emergency evacuation.",
      features: ["Anti-tailgating", "Card, PIN or biometric", "Heavy-duty steel"],
      specs: ["Single or double-lane models", "Galvanised or stainless steel construction", "Card, PIN, fingerprint & face reader integration", "Entry & exit logging", "Fail-safe unlocking for emergency evacuation", "Indoor and outdoor installation"],
      idealFor: ["Factories & warehouses", "Estates & compounds", "Schools & universities", "Stadiums & transport terminals"],
      gallery: ["images/images2.jpg", "images/school-gate.jpg", "images/gov-screening.jpg"] },

    { id: "bollard", cat: "Perimeter Security", service: 0, name: "Hydraulic Road Bollard", img: "images/images.jpg", badge: "Popular",
      desc: "Retractable bollards that stop unauthorised vehicles.",
      overview: "Hydraulic bollards rise from the ground to stop unauthorised vehicles and retract to let approved traffic through. They protect entrances, frontages and pedestrian areas from vehicle attacks and are controlled by remote, card reader, number-plate recognition or a guard's push button.",
      features: ["Hydraulic rise & retract", "Vehicle access control", "Manual override options"],
      specs: ["Hydraulic automatic operation", "High-impact-resistant steel", "LED warning lights", "Remote, card or ANPR control", "Manual override & backup power options", "Fixed bollards available to complete the line"],
      idealFor: ["Embassies & corporate HQs", "Hotel & mall driveways", "Controlled parking", "Pedestrian zones"],
      gallery: ["images/images.jpg", "images/ind-government.jpg", "images/ind-hospitality.jpg"] },
    { id: "boom-barrier", cat: "Perimeter Security", service: 0, name: "Automatic Boom Barrier", img: G + "boom-barrier-1.jpg", badge: null,
      desc: "Fast vehicle control for gates and car parks.",
      overview: "Automatic boom barriers control vehicles at estate gates, car parks, depots and industrial sites. They open in seconds by remote, card, ticket or number-plate recognition and close behind each vehicle, with safety sensors to stop the arm coming down on a car.",
      features: ["Remote, card or button control", "Pairs with gate cameras", "Backup power ready"],
      specs: ["Fast-opening motorised arm", "Safety loop & photocell sensors", "Remote, card, ticket or ANPR control", "LED arm lights", "Manual release for power cuts", "Battery or solar backup options"],
      idealFor: ["Estate & compound gates", "Car parks", "Depots & warehouses", "Toll & checkpoints"],
      gallery: [G + "boom-barrier-1.jpg", G + "boom-barrier-2.jpg"] },

    { id: "network", cat: "Networking", service: 4, name: "Network Cabinets & Cabling", img: G + "network-1.jpg", badge: null,
      desc: "Structured cabling, cabinets, switches and Wi-Fi.",
      overview: "A reliable network starts with tidy, well-designed cabling. We install structured Cat6 and fibre cabling, wall-mounted and floor-standing network cabinets, patch panels, switches and Wi-Fi, all labelled and tested — the backbone your computers, cameras and access control depend on.",
      features: ["Structured cabling", "Switches & Wi-Fi", "Server room setup"],
      specs: ["Cat6/Cat6A and fibre cabling", "Wall-mount and floor-standing cabinets", "Patch panels & cable management", "Managed & PoE switches", "Office-wide Wi-Fi", "Labelling, testing & documentation"],
      idealFor: ["Offices & server rooms", "Schools & hospitals", "CCTV & access control networks", "Warehouses"],
      gallery: [G + "network-1.jpg", G + "network-2.jpg", G + "network-3.jpg"] },
    { id: "cctv-nvr", cat: "Networking", service: 1, name: "NVR / DVR Recorder", img: G + "cctv-nvr-1.jpg", badge: null,
      desc: "Records footage from all your cameras.",
      overview: "The recorder is where all your CCTV footage is stored. Network video recorders (NVRs) work with IP cameras and DVRs with analogue cameras. Both record around the clock or on motion, let you search and play back footage quickly, and stream live and recorded video to your phone.",
      features: ["Continuous recording", "Remote viewing on mobile", "Expandable storage"],
      specs: ["4 to 64+ camera channels", "Built-in PoE ports on NVR models", "Continuous, scheduled or motion recording", "Expandable hard-drive storage", "Smart search & quick playback", "Live and recorded viewing on mobile"],
      idealFor: ["Homes & small businesses", "Offices & shops", "Estates & schools", "Control rooms"],
      gallery: [G + "cctv-nvr-1.jpg", G + "cctv-nvr-2.jpg"] },

    { id: "smart-home", cat: "Home Automation", service: 5, name: "Smart Lighting & Home Automation", img: "images/images5.jpg", badge: "Smart",
      desc: "Control lights, climate and security from your phone.",
      overview: "Control your lighting, climate, curtains and security from your phone, a wall panel or your voice. Set scenes for mornings, evenings and holidays, switch off forgotten lights remotely and let the house look lived-in while you are away — saving energy and adding security.",
      features: ["App & voice control", "Scheduled scenes", "Energy savings"],
      specs: ["Smart switches, dimmers & bulbs", "Scenes & schedules", "App and voice-assistant control", "Smart thermostats & sensors", "Integration with CCTV & alarms", "Wireless retrofits for existing homes"],
      idealFor: ["Homes & apartments", "Hotels & guest rooms", "Offices & meeting rooms", "Common areas"],
      gallery: ["images/images5.jpg", G + "smart-home-2.jpg", G + "smart-home-3.jpg", G + "smart-home-4.jpg"] },

    { id: "solar-panels", cat: "Solar Power", service: 6, name: "Solar Panels", img: "images/images6.jpg", badge: "Eco",
      desc: "Solar arrays that cut your electricity bills.",
      overview: "Solar panels turn sunlight into electricity for your home or business. We design rooftop and ground-mounted systems sized to your energy use, install them on secure mounting and connect them to inverters and batteries — cutting power bills and keeping you running during outages.",
      features: ["Residential & commercial", "Professional mounting", "Lower power bills"],
      specs: ["High-efficiency monocrystalline panels", "Rooftop & ground-mount structures", "System sizing from your energy bills", "On-grid, off-grid & hybrid systems", "Performance monitoring", "Cleaning & maintenance plans"],
      idealFor: ["Homes", "Offices & commercial buildings", "Schools & hospitals", "Farms & remote sites"],
      gallery: ["images/images6.jpg", "images/solar-install.jpg"] },
    { id: "solar-inverter", cat: "Solar Power", service: 6, name: "Inverters & Battery Backup", img: "images/solar-install.jpg", badge: null,
      desc: "Keeps your essentials running through outages.",
      overview: "Inverters and batteries store power from your solar panels or the grid and switch over automatically when the mains fails — so your security systems, lights, internet and essentials keep running. We size the system to the loads you need to keep on and for how long.",
      features: ["Automatic changeover", "Battery storage", "Powers security systems"],
      specs: ["Hybrid and off-grid inverters", "Lithium & deep-cycle battery banks", "Solar charge controllers", "Automatic changeover on outage", "Remote monitoring", "Backup for CCTV, gates & alarms"],
      idealFor: ["Homes & offices", "Security systems & gates", "Server rooms", "Clinics & schools"],
      gallery: ["images/solar-install.jpg", G + "solar-inverter-2.jpg"] }
];

const generalFaqs = [
    { q: "How do I get a quote?", a: "Add the services you're interested in to your inquiry list and send it on WhatsApp, fill in our contact form, or call us. We'll arrange a site survey and send you a detailed quotation." },
    { q: "Do you offer maintenance and support after installation?", a: "Yes. We provide ongoing maintenance and 24/7 emergency support to keep your systems running." },
    { q: "Can I view my CCTV cameras on my phone?", a: "Yes. The CCTV systems we install support secure remote viewing, so you can check your property from anywhere." },
    { q: "Do you work outside Nairobi?", a: "Yes. We're based in Westlands, Nairobi, and serve clients across Kenya and Africa. Contact us to discuss your location." },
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
    $('#inquiryError').innerHTML = '';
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
const cartItemsText = () => cart.map(item => `• ${item.name} x${item.quantity}`).join('\n');
// "Send Inquiry": validates the contact fields and emails the list to the inbox.
async function checkout(e) {
    e?.preventDefault();
    if (cart.length === 0) { showToast('Your inquiry list is empty', 'error'); return; }
    if (!FORM_ENDPOINT) { waInquiry(); return; }
    const f = $('#inquiryForm');
    const d = { name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), note: f.note.value.trim() };
    const bad = [
        d.name.length < 2 && f.name,
        d.phone.replace(/\D/g, '').length < 7 && f.phone,
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) && f.email
    ].filter(Boolean);
    $$('input', f).forEach(i => i.classList.toggle('invalid', bad.includes(i)));
    if (bad.length) { bad[0].focus(); showToast('Please enter your name, phone and email', 'error'); return; }

    // Confirm straight away and send in the background (the email service can take a few seconds).
    const fields = {
        _subject: `New inquiry list from ${d.name}`,
        name: d.name, email: d.email, phone: d.phone,
        items: cartItemsText(), notes: d.note || 'None',
        total_items: String(cart.reduce((n, i) => n + i.quantity, 0))
    };
    const saved = cart.map(i => ({ ...i }));
    cart = []; saveCart(); updateCartUI(); f.reset();
    $('#cartItems').innerHTML = `<div class="cart-empty cart-sent"><i class="fas fa-circle-check"></i><strong>Inquiry sent!</strong><br><span style="font-size:.9rem;">Thanks ${escapeHtml(d.name)}. Our team will contact you on ${escapeHtml(d.phone)} or by email shortly.</span></div>`;
    showToast('Inquiry sent. We\'ll be in touch shortly');

    const r = await sendEmail(fields);
    if (r.ok) return;
    // Not delivered: put the list and details back so nothing is lost.
    cart = saved.concat(cart.filter(i => !saved.some(s => s.id === i.id))); saveCart(); updateCartUI();
    f.name.value = d.name; f.phone.value = d.phone; f.email.value = d.email; f.note.value = d.note;
    $('#inquiryError').innerHTML = '<i class="fas fa-circle-exclamation"></i> Sorry, your inquiry didn\'t go through. Please press Send Inquiry again, or send it on WhatsApp below.';
    toggleCart(true);
    showToast('Your inquiry was not sent. Please try again', 'error');
}
// Optional: send the same list through WhatsApp instead.
function waInquiry() {
    if (cart.length === 0) { showToast('Your inquiry list is empty', 'error'); return; }
    window.open(waLink(`Hello Cretech Systems! I'd like to inquire about:\n\n${cartItemsText()}`), '_blank');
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
    return `Hello Cretech Systems,\n\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || 'Not provided'}\nService: ${d.service || 'Not specified'}\n\n${d.message || ''}`;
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

    // No email endpoint configured: send through WhatsApp (opened right away so browsers don't block it).
    if (!FORM_ENDPOINT) {
        window.open(waLink(buildMessage(d)), '_blank');
        showFormSuccess(d, 'whatsapp');
        return;
    }

    sendQuote(d);
}
// Shows "Message sent!" at once and emails in the background; if delivery fails the
// success card is replaced with a retry / WhatsApp card (only if it is still on screen).
let quoteRetry = null;
async function sendQuote(d) {
    showFormSuccess(d, 'email');
    const card = $('#contactFormBox .form-success');
    const { ok } = await sendEmail({
        _subject: `New quote request from ${d.name}`,
        name: d.name, email: d.email, phone: d.phone || 'Not provided',
        service: d.service || 'Not specified', message: d.message || 'Not provided'
    });
    if (ok || !card || !card.isConnected) { if (!ok) showToast('Your quote request was not sent. Please try again', 'error'); return; }
    quoteRetry = d;
    card.innerHTML = `
        <div class="fs-icon" style="background:#C0392B;"><i class="fas fa-exclamation"></i></div>
        <h3>Not sent yet</h3>
        <p>Sorry ${escapeHtml(d.name)}, your request didn't go through. Please try again, or send it to us on WhatsApp.</p>
        <div class="fs-actions">
            <button class="btn btn-green" onclick="sendQuote(quoteRetry)"><i class="fas fa-rotate-right"></i> Try again</button>
            <a class="btn btn-outline" href="${waLink(buildMessage(d))}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Send on WhatsApp</a>
        </div>`;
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

// index = position in serviceData (used by the inquiry list); pos = display position (card number).
function serviceCard(s, index, delay, pos = index) {
    const num = String(pos + 1).padStart(2, '0');
    return `
    <article class="service-card reveal" id="service-${index}" data-delay="${delay}">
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

function serviceGrid() {
    return serviceOrder.map((si, pos) => serviceCard(serviceData[si], si, pos % 3 + 1, pos)).join('');
}

function productActions(p) {
    return `<div class="product-actions">
                <button class="btn btn-navy btn-sm" onclick="addProduct('${p.id}', this)"><i class="fas fa-plus"></i> Add to Inquiry</button>
                <a class="btn btn-outline btn-sm" href="${waLink(`Hello Cretech Systems, I'd like a price for: ${p.name}`)}" target="_blank" rel="noopener" aria-label="Ask about ${escapeHtml(p.name)} on WhatsApp"><i class="fab fa-whatsapp"></i> Get price</a>
            </div>`;
}

// Short card: image and name open the product page; the two action buttons stay on the card.
function productCard(p, delay) {
    const link = `data-page="product-${p.id}" href="#product-${p.id}"`;
    return `
    <article class="product-card reveal" data-delay="${delay}" data-cat="${p.cat}" data-search="${escapeHtml((p.name + ' ' + p.cat + ' ' + p.desc + ' ' + p.features.join(' ')).toLowerCase())}">
        <a class="product-img" ${link} aria-label="View ${escapeHtml(p.name)} details">
            ${p.badge ? `<span class="service-tag">${p.badge}</span>` : ''}
            <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
            ${p.gallery.length > 1 ? `<span class="product-photos"><i class="fas fa-images"></i> ${p.gallery.length}</span>` : ''}
        </a>
        <div class="product-body">
            <a class="product-cat" data-page="products-${productCat(p.cat).slug}" href="#products-${productCat(p.cat).slug}"><i class="${productCat(p.cat).icon}"></i> ${p.cat}</a>
            <h3><a ${link}>${p.name}</a></h3>
            <p>${p.desc}</p>
            <a class="product-more" ${link}>View details <i class="fas fa-arrow-right"></i></a>
            ${productActions(p)}
        </div>
    </article>`;
}

function renderProductDetail(id) {
    const p = productData.find(x => x.id === id);
    const cat = productCat(p.cat);
    const related = productData.filter(x => x.cat === p.cat && x.id !== p.id);
    return `
    ${pageHero(p.name, p.desc, [['Products', 'products'], [cat.name, `products-${cat.slug}`], p.name], { image: cat.img })}
    <section class="block bg-surface">
        <div class="container pd-grid">
            <div class="pd-gallery reveal">
                <div class="pd-main" data-lb-group="pd-${p.id}" data-lb-index="0">
                    ${p.badge ? `<span class="service-tag">${p.badge}</span>` : ''}
                    <img id="pdMainImg" src="${p.gallery[0]}" alt="${escapeHtml(p.name)}">
                    <span class="pd-zoom"><i class="fas fa-expand"></i></span>
                </div>
                ${p.gallery.length > 1 ? `<div class="pd-thumbs">${p.gallery.map((src, i) => `
                    <button class="${i === 0 ? 'active' : ''}" data-pd-thumb="${i}" aria-label="Show photo ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
                <div hidden>${p.gallery.map((src, i) => `<figure data-lb-group="pd-${p.id}-all" data-lb-index="${i}"><img src="${src}" alt="${escapeHtml(p.name)}: photo ${i + 1}"></figure>`).join('')}</div>
            </div>
            <div class="pd-info reveal" data-delay="2">
                <a class="product-cat" data-page="products-${cat.slug}" href="#products-${cat.slug}"><i class="${cat.icon}"></i> ${cat.name}</a>
                <h2>${p.name}</h2>
                <p class="pd-overview">${p.overview}</p>
                <ul class="product-feats pd-key">${p.features.map(f => `<li><i class="fas fa-check"></i>${f}</li>`).join('')}</ul>
                ${productActions(p)}
                <a class="pd-quote" data-page="contact" href="#contact"><i class="fas fa-file-signature"></i> Request a site survey &amp; quotation</a>
            </div>
        </div>
        <div class="container pd-more">
            <div class="pd-box reveal"><h3><i class="fas fa-list-check"></i> Features &amp; specifications</h3>
                <ul class="pd-specs">${p.specs.map(x => `<li><i class="fas fa-circle-check"></i><span>${x}</span></li>`).join('')}</ul></div>
            <div class="pd-box reveal" data-delay="2"><h3><i class="fas fa-building"></i> Ideal for</h3>
                <ul class="pd-ideal">${p.idealFor.map(x => `<li>${x}</li>`).join('')}</ul>
                <h3 style="margin-top:26px;"><i class="fas fa-screwdriver-wrench"></i> Included with installation</h3>
                <ul class="pd-ideal pd-incl"><li>Site survey</li><li>Professional installation</li><li>Testing &amp; handover training</li><li>After-sales support</li></ul></div>
        </div>
    </section>
    ${related.length ? `
    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">More in ${cat.name}</span>
                <h2 class="section-title reveal" data-delay="1">Related products</h2>
            </div>
            <div class="product-grid">${related.map((r, i) => productCard(r, i % 3 + 1)).join('')}</div>
        </div>
    </section>` : ''}
    ${ctaBand()}`;
}

function initProductDetail() {
    const main = $('#pdMainImg'); if (!main) return;
    $$('[data-pd-thumb]').forEach(b => b.addEventListener('click', () => {
        main.src = b.querySelector('img').src;
        main.closest('.pd-main').dataset.lbIndex = b.dataset.pdThumb;
        $$('[data-pd-thumb]').forEach(x => x.classList.toggle('active', x === b));
    }));
}

function categoryTiles() {
    return `<div class="cat-tiles reveal">${productCategories.map(c => {
        const n = productData.filter(p => p.cat === c.name).length;
        return `<a class="cat-tile" data-page="products-${c.slug}" href="#products-${c.slug}">
            <span class="ct-img"><img src="${c.img}" alt="${escapeHtml(c.name)}" loading="lazy"></span>
            <span class="ct-body"><strong>${c.name}</strong><small>${n} product${n === 1 ? '' : 's'}</small></span>
            <i class="fas fa-arrow-right ct-go"></i>
        </a>`; }).join('')}</div>`;
}

// catSlug is empty for the full catalogue, or a category slug for that category's own page.
function renderProducts(catSlug) {
    const cat = productCategories.find(c => c.slug === catSlug);
    const items = cat ? productData.filter(p => p.cat === cat.name) : productData;
    const hero = cat
        ? pageHero(`${cat.name} <span style="color:var(--glow)">Products</span>`, cat.intro, [['Products', 'products'], cat.name], { image: cat.img, tags: ['Professional installation', 'Prices on request', 'After-sales support'] })
        : pageHero('Our <span style="color:var(--glow)">Products</span>', 'Quality security, fire safety, automation and energy equipment — supplied, installed and supported by our engineers.', ['Products'], { image: 'images/images1.jpg', tags: ['Professional installation', 'Prices on request', 'After-sales support'] });
    return `
    ${hero}
    <section class="block bg-surface">
        <div class="container">
            ${cat ? '' : `<div class="section-head" style="margin-bottom:28px;"><span class="kicker reveal">Browse by category</span></div>${categoryTiles()}`}
            <div class="product-toolbar reveal">
                <div class="product-search"><i class="fas fa-magnifying-glass"></i><input id="productSearch" type="search" placeholder="${cat ? `Search ${escapeHtml(cat.name.toLowerCase())} products` : 'Search products, e.g. camera, solar, smoke detector'}" aria-label="Search products"></div>
                <div class="filters product-filters">
                    <a class="${cat ? '' : 'active'}" data-page="products" href="#products">All</a>
                    ${productCategories.map(c => `<a class="${c === cat ? 'active' : ''}" data-page="products-${c.slug}" href="#products-${c.slug}">${c.name}</a>`).join('')}
                </div>
            </div>
            <p class="product-count" id="productCount"></p>
            <div class="product-grid" data-total="${items.length}">${items.map((p, i) => productCard(p, i % 3 + 1)).join('')}</div>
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
    // Category filtering is done by the page itself (each category has its own page); this handles search.
    const grid = $('.product-grid'); if (!grid || !$('#productSearch')) return;
    const total = +grid.dataset.total;
    const apply = () => {
        const q = $('#productSearch').value.trim().toLowerCase();
        let shown = 0;
        $$('.product-card', grid).forEach(card => {
            const ok = !q || q.split(/\s+/).every(w => card.dataset.search.includes(w));
            card.classList.toggle('hide', !ok); if (ok) { shown++; card.classList.add('in'); }
        });
        $('#productCount').textContent = `Showing ${shown} of ${total} product${total === 1 ? '' : 's'}`;
        $('#productEmpty').style.display = shown ? 'none' : 'block';
    };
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
                <p class="lead reveal" data-delay="2">Integrated security, automation, ICT and solar solutions that protect your people, property and business — designed, installed and supported by certified engineers.</p>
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
            <div class="grid">${serviceGrid()}${serviceCta()}</div>
        </div>
    </section>

    <section class="block">
        <div class="container">
            <div class="section-head">
                <span class="kicker reveal">Products</span>
                <h2 class="section-title reveal" data-delay="1">Featured cameras</h2>
                <p class="section-subtitle reveal" data-delay="2">HD dome, outdoor bullet and PTZ cameras, supplied and installed by our engineers.</p>
            </div>
            <div class="product-grid">${productData.filter(p => p.cat === 'Camera').map((p, i) => productCard(p, i + 1)).join('')}</div>
            <div style="text-align:center;margin-top:40px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;" class="reveal">
                <a class="btn btn-navy" data-page="products-camera" href="#products-camera">View cameras <i class="fas fa-video"></i></a>
                <a class="btn btn-green" data-page="products" href="#products">View all ${productData.length} products <i class="fas fa-arrow-right"></i></a>
            </div>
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
            <div class="grid">${serviceGrid()}${serviceCta()}</div>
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
                <div class="c-item"><i class="fab fa-instagram"></i><div><small>Instagram</small><a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">@creationstechsolutions</a></div></div>
                <div class="c-item"><i class="fab fa-facebook-f"></i><div><small>Facebook</small><a href="${FACEBOOK_URL}" target="_blank" rel="noopener">${FACEBOOK_URL}</a></div></div>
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
                    <div class="field"><label for="cf-msg">Tell us about your needs <span class="optional">(optional)</span></label><textarea id="cf-msg" name="message" rows="5" placeholder="Site type, size, what you'd like to secure or automate..."></textarea><div class="err"></div></div>
                    <button type="submit" class="btn btn-green btn-block"><i class="fas fa-paper-plane"></i> Send Message</button>
                    <div id="formFallback"></div>
                    <p class="form-note"><i class="fas fa-lock"></i> ${FORM_ENDPOINT ? 'Your request is sent straight to our team by email. Your details are only used to respond to it.' : 'Your message will open in WhatsApp, ready to send to our team.'}</p>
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
const PAGES = { home: renderHome, about: renderAbout, services: renderServices, products: () => renderProducts(), industries: renderIndustries, portfolio: renderPortfolio, contact: renderContact };
function resolvePage(page) {
    if (PAGES[page]) return { html: PAGES[page](), nav: page, title: page };
    if (page.startsWith('industry-')) {
        const slug = page.slice(9);
        const ind = industryData.find(i => i.slug === slug || i.aliases?.includes(slug));
        if (ind) return { html: renderIndustryDetail(ind.slug), nav: 'industries', title: ind.name };
    }
    if (page.startsWith('products-')) {
        const cat = productCategories.find(c => c.slug === page.slice(9));
        if (cat) return { html: renderProducts(cat.slug), nav: 'products', title: `${cat.name} Products` };
    }
    if (page.startsWith('product-')) {
        const p = productData.find(x => x.id === page.slice(8));
        if (p) return { html: renderProductDetail(p.id), nav: 'products', title: p.name };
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
    initReveal(); initSlider(); initPortfolioFilters(); initProductFilters(); initProductDetail();
}
// target: optional element id on the new page to scroll to (e.g. a service card from the footer).
function navigateTo(page, target) {
    closeMenu();
    if (location.hash.slice(1) !== page) history.pushState({ page }, '', `#${page}`);
    renderPage(page);
    const el = target && document.getElementById(target);
    if (!el) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    el.classList.add('in');
    const top = el.getBoundingClientRect().top + window.scrollY - ($('#siteHeader').offsetHeight + 24);
    window.scrollTo({ top, behavior: 'instant' });
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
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
    if (pageLink) { e.preventDefault(); navigateTo(pageLink.dataset.page, pageLink.dataset.target); return; }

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
    if (lbItem) {
        // The product-page main photo opens the whole product gallery at the photo being shown.
        const g = lbItem.classList.contains('pd-main') ? lbItem.dataset.lbGroup + '-all' : lbItem.dataset.lbGroup;
        openLightbox(g, lbItem.dataset.lbIndex); return;
    }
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
    $('#footerServices').innerHTML = footerSolutions.map(f => `<li><a data-page="services" data-target="service-${f.service}" href="#services">${f.label}</a></li>`).join('');
    $('#footerIndustries').innerHTML = industryData.slice(0, 5).map(i => `<li><a data-page="industry-${i.slug}" href="#industry-${i.slug}">${i.name}</a></li>`).join('');

    $('#cartIcon').addEventListener('click', () => toggleCart());
    $('#cartIcon').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCart(); } });
    $('#cartClose').addEventListener('click', () => toggleCart(false));
    $('#cartOverlay').addEventListener('click', () => toggleCart(false));
    $('#clearCart').addEventListener('click', clearCart);
    $('#inquiryForm').addEventListener('submit', checkout);
    $('#waInquiryBtn').addEventListener('click', waInquiry);
    $$('#inquiryForm input').forEach(i => i.addEventListener('input', () => i.classList.remove('invalid')));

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
    // to your inbox through Web3Forms. Without WEB3FORMS_KEY they cannot be delivered,
    // so the visitor is told signup is unavailable rather than shown a false success.
    $('#newsletterBtn').addEventListener('click', async () => {
        const input = $('#newsletterEmail'), email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email', 'error'); return; }
        if (!FORM_ENDPOINT) { showToast('Email signup is not available yet. Please check back soon', 'error'); return; }
        const btn = $('#newsletterBtn');
        btn.disabled = true;
        const { ok } = await sendEmail({ _subject: 'New newsletter signup', email, message: `Please add ${email} to the updates list.` });
        btn.disabled = false;
        if (!ok) { showToast('Could not subscribe right now. Please try again', 'error'); return; }
        showToast('Subscribed! Stay tuned for updates.'); input.value = '';
    });

    loadCart();
    handleHashChange();
    window.addEventListener('popstate', handleHashChange);
});
