/* ==========================================================================
   China Electric Sourcing Guide — Unified Guide Metadata
   Single source of truth for homepage selection and /guides/ directory.

   Allowed `category` values (strict enum):
     - 'Enclosures & Boxes'
     - 'Cable Management'
     - 'Accessories'
     - 'Sourcing & QC'
     - 'Electronics & Components'

   Fields per article:
     - slug:     folder name under /guides/<slug>/
     - title:    article headline
     - pubDate:  ISO date string (YYYY-MM-DD)
     - category: one of the 5 enum values above
     - views:    numeric weight for "Most Read" ranking (default: 0)
     - summary:  1-sentence concise summary
     - image:    relative path to thumbnail under assets/
     - imageAlt: accessible alt text for thumbnail
     - readTime: optional reading time label
   ========================================================================== */

(() => {
  'use strict';

  const CATEGORIES = [
    'Enclosures & Boxes',
    'Cable Management',
    'Accessories',
    'Sourcing & QC',
    'Electronics & Components',
  ];

  const GUIDES = [
    {
      slug: 'isolator-rotary-cam-switches',
      title:
        'Sourcing Isolator & Rotary Cam Switches in Yueqing, China: AC-23A Ratings, Contact Alloys & QC',
      pubDate: '2027-01-02',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify IEC 60947-3 AC-23A motor-load switching capacity, AgNi/AgSnO2 contacts, UL94 V-0 arc chambers, and padlockable IP65 door-interlock shafts before shipment.',
      image: 'assets/isolator-rotary-cam-switches-guide.jpg',
      imageAlt:
        'Isometric technical illustration of an IP65 padlockable enclosed rotary load-break isolator switch and an LW26 multi-stage rotary cam changeover switch beside internal cutaways showing EPDM shaft O-ring, quick-make/quick-break snap spring, PA66 arc chamber, POM cam disks, T2 copper double-break bridges, AgNi silver-alloy contacts, and copper jumper bars',
      readTime: '6 Min Read',
    },
    {
      slug: 'pushbutton-switches-pilot-lights',
      title:
        'Sourcing 22mm Pushbutton Switches, E-Stops & LED Pilot Lights in Yueqing, China: Contact Blocks, Anti-Ghosting & QC',
      pubDate: '2027-01-01',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify AgNi self-cleaning contact blocks, positive-opening IEC 60947-5-5 E-stops, anti-ghosting X2-capacitor LED pilot lights, and IP65 bezel seals before shipment.',
      image: 'assets/pushbutton-switches-pilot-lights-guide.jpg',
      imageAlt:
        'Isometric technical illustration of 22mm XB2 emergency-stop pushbutton switch with NO/NC contact blocks and AD16-22DS green LED pilot light beside internal cutaway showing EPDM and silicone seals, rigid positive-opening plunger, AgNi silver-alloy contacts, brass terminals, and anti-ghosting X2 safety capacitor PCB',
      readTime: '6 Min Read',
    },
    {
      slug: 'automatic-transfer-switches-ats',
      title:
        'Sourcing Automatic Transfer Switches (ATS) in Yueqing, China: PC vs. CB Class, Solenoid Coils & QC',
      pubDate: '2026-12-31',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Distinguish true IEC 60947-6-1 PC-Class solenoid ATS from dual-MCB CB-Class units, verify silver contacts and coil duty ratings, and catch controller board defects before shipment.',
      image: 'assets/automatic-transfer-switches-ats-guide.jpg',
      imageAlt:
        'Isometric technical illustration of a 4-pole dual-power Automatic Transfer Switch (ATS) with AUTO/MANUAL selector and internal cutaway showing T2 pure copper double-throw contact bridges, silver-alloy contact pads, steel de-ion arc chutes, dual copper solenoid coils with limit micro-switch and steel mechanical interlock, and isolated MOV-protected controller PCB',
      readTime: '6 Min Read',
    },
    {
      slug: 'surge-protection-devices-spd',
      title:
        'Sourcing Surge Protection Devices (SPDs) in Yueqing, China: MOV Grades, Thermal Disconnectors & QC',
      pubDate: '2026-12-30',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify genuine 34S/25S MOV varistor chips, low-melting-point thermal disconnectors, Type 1+2 vs. Type 2 wave ratings, UL94 V-0 PA66 housings, and surge-test QC before shipment.',
      image: 'assets/surge-protection-devices-spd-guide.jpg',
      imageAlt:
        'Isometric technical illustration of a 4-pole (3+1) DIN-rail modular Surge Protection Device (SPD) with plug-in cartridges and internal cutaway showing a 34S ZnO MOV varistor chip, spring-loaded thermal disconnector shutter, ceramic Gas Discharge Tube (GDT), and silver-plated T2 copper plug-in blades',
      readTime: '6 Min Read',
    },
    {
      slug: 'mccb-molded-case-circuit-breakers',
      title:
        'Sourcing MCCBs (Molded Case Circuit Breakers) in Yueqing, China: Copper Busbars, Icu/Ics Ratings & QC',
      pubDate: '2026-12-29',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify T2 pure copper conductive bars, AgW/AgC silver contacts, genuine Icu/Ics arc chutes, BMC thermoset housings, and micro-ohm & trip calibration QC before shipment.',
      image: 'assets/mccb-circuit-breakers-guide.jpg',
      imageAlt:
        'Isometric technical illustration of a 3-pole industrial Molded Case Circuit Breaker (MCCB) with interphase barriers and internal cutaway showing T2 pure copper conductive busbars, brazed silver-alloy contacts, steel de-ion arc chute plates, and thermal-magnetic trip mechanism',
      readTime: '6 Min Read',
    },
    {
      slug: 'ac-contactors-thermal-overload-relays',
      title:
        'Sourcing AC Contactors & Thermal Overload Relays in Yueqing, China: Silver Contacts, Coil Wire & QC',
      pubDate: '2026-12-28',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify AgSnO2/AgCdO silver contacts, pure copper coils, silicon steel shading rings, BMC/PA66 arc chambers, and 85%–110% Us pull-in QC before shipment.',
      image: 'assets/ac-contactors-overload-relays-guide.jpg',
      imageAlt:
        'Isometric technical illustration of a 3-pole DIN-rail AC contactor with plug-in thermal overload relay and internal cutaway showing pure copper coil, silicon steel E-core with shading rings, silver-alloy contacts, and steel arc splitter plates',
      readTime: '6 Min Read',
    },
    {
      slug: 'mcb-rccb-circuit-breakers',
      title:
        'Sourcing MCBs & RCCBs in Yueqing, China: Contact Alloys, Breaking Capacity (6kA/10kA) & QC',
      pubDate: '2026-12-27',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify AgSnO2/AgC silver contacts, 9–13 plate arc chutes, pure copper coils, genuine 6kA/10kA breaking ratings, and unit weight tolerances before shipment.',
      image: 'assets/mcb-rccb-circuit-breakers-guide.jpg',
      imageAlt:
        'Isometric technical illustration of 35mm DIN-rail RCCB and MCB circuit breakers with cutaway showing 11-plate de-ion arc chute, copper magnetic trip coil, braided copper shunt, and silver-alloy contacts',
      readTime: '6 Min Read',
    },
    {
      slug: 'din-rail-terminal-blocks',
      title:
        'Sourcing DIN-Rail Terminal Blocks in Yueqing, China: Clamp Metallurgy, PA66 Insulation & QC',
      pubDate: '2026-12-26',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify tin-plated copper conductor bars, hardened steel clamping yokes, virgin UL94 V-0 PA66 housings, and 10-pole jumper alignment before shipment.',
      image: 'assets/din-rail-terminal-blocks-guide.jpg',
      imageAlt:
        'Isometric technical illustration of 35mm DIN-rail terminal blocks showing PA66 grey, blue, and PE housings, jumper bridge, tin-plated copper conductor bar, and steel clamping yoke',
      readTime: '6 Min Read',
    },
    {
      slug: 'iec-60309-industrial-plugs-sockets',
      title:
        'Sourcing IEC 60309 Industrial Plugs & Sockets in Yueqing, China: Pin Alloys, IP67 Seals & QC',
      pubDate: '2026-12-25',
      category: 'Accessories',
      views: 0,
      summary:
        'Verify virgin PA66 vs. PP housings, HPb59-1 brass pin and sleeve tension rings, IP44 vs. IP67 bayonet seals, and cross-brand mating before shipment.',
      image: 'assets/iec-60309-industrial-plugs-sockets-guide.jpg',
      imageAlt:
        'Isometric technical illustration of an IEC 60309 32A IP67 industrial waterproof plug and flanged socket showing brass contact pins, bayonet O-ring seal, and compression cable gland',
      readTime: '6 Min Read',
    },
    {
      slug: 'ip68-waterproof-cable-glands',
      title:
        'Sourcing IP68 Waterproof Cable Glands in Yueqing, China: Nylon PA66 vs. Brass, Thread Standards & QC',
      pubDate: '2026-12-24',
      category: 'Accessories',
      views: 0,
      summary:
        'Verify virgin PA66 clamping claws over recycled blends, match EPDM vs. NBR seals to your environment, and prevent M/PG/NPT thread mismatches.',
      image: 'assets/ip68-waterproof-cable-glands-guide.jpg',
      imageAlt:
        'Exploded isometric technical illustration of nylon PA66 and nickel-plated brass IP68 waterproof cable glands showing clamping claws, EPDM rubber seal, metric threads, and locknut',
      readTime: '5 Min Read',
    },
    {
      slug: 'plastic-distribution-boxes',
      title:
        'Sourcing Plastic Distribution Boxes in Yueqing, China: DIN-Rail Specs, Flame Ratings & QC',
      pubDate: '2026-12-23',
      category: 'Enclosures & Boxes',
      views: 0,
      summary:
        'Spot ABS vs. PC-ABS flame-retardancy gaps, specify polycarbonate flip doors over brittle PS, and verify DIN-rail and brass bar specs.',
      image: 'assets/plastic-distribution-boxes-guide.jpg',
      imageAlt:
        'Open 12-way plastic MCB distribution box showing smoked polycarbonate flip door, 35mm DIN rail, brass terminal bars, and waterproof PU gasket',
      readTime: '5 Min Read',
    },
    {
      slug: 'enclosure-materials-comparison',
      title:
        'Metal vs. Aluminum vs. Plastic Waterproof Enclosures: A Yueqing Sourcing Guide',
      pubDate: '2026-12-11',
      category: 'Enclosures & Boxes',
      views: 0,
      summary:
        'Match powder-coated steel, 304/316 stainless, die-cast aluminum, and UV-stabilized ABS/PC to your site while catching gauge and grade swaps.',
      image: 'assets/enclosure-materials-comparison-guide.jpg',
      imageAlt:
        'Side-by-side comparison of sheet steel, stainless steel, die-cast aluminum, and ABS/PC waterproof enclosures',
      readTime: '6 Min Read',
    },
    {
      slug: 'yueqing-pre-shipment-inspection',
      title:
        'Pre-Shipment Inspection (PSI) in Yueqing: Managing Defect Rates, Spare Hardware & Contract Standards',
      pubDate: '2026-12-11',
      category: 'Sourcing & QC',
      views: 0,
      summary:
        'Align QC sampling math to order volume, add a spare hardware buffer to stop disputes, and lock three acceptance rules into your PO.',
      image: 'assets/yueqing-psi-inspection-guide.jpg',
      imageAlt:
        'Pre-shipment inspection setup showing export carton of electrical enclosures, vernier caliper, and spare hardware kit',
      readTime: '5 Min Read',
    },
    {
      slug: 'pvc-cable-trunking',
      title:
        'Sourcing PVC Cable Trunking from China: Batch Consistency, Freight Math & Real-World QC',
      pubDate: '2026-12-11',
      category: 'Cable Management',
      views: 0,
      summary:
        'Balance single-lot extrusion uniformity against CBM ocean freight math and verify flame retardancy with a warehouse blind-pull burn test.',
      image: 'assets/pvc-cable-trunking-guide.jpg',
      imageAlt:
        'Cutaway of slotted industrial PVC cable trunking showing wire slots, snap-on lid, and mounting holes',
      readTime: '5 Min Read',
    },
    {
      slug: 'abs-waterproof-enclosures',
      title:
        'Sourcing Outdoor ABS Waterproof Enclosures from China: 6 Insider Pitfalls Buyers Miss',
      pubDate: '2026-12-07',
      category: 'Enclosures & Boxes',
      views: 0,
      summary:
        'Avoid IP67 seal failures, PCB condensation, and thinned mounting lugs using a three-step Golden Sample and PO defect-clause protocol.',
      image: 'assets/abs-enclosure-seal-guide.jpg',
      imageAlt:
        'Cross-section of an outdoor ABS waterproof enclosure tongue-and-groove seal and PU gasket',
      readTime: '6 Min Read',
    },
  ];

  // Normalize defaults and validate category enum
  const normalizedGuides = GUIDES.map((item) => {
    const category = CATEGORIES.includes(item.category)
      ? item.category
      : 'Sourcing & QC';
    const views =
      typeof item.views === 'number' && Number.isFinite(item.views) && item.views >= 0
        ? item.views
        : 0;
    return {
      slug: item.slug,
      url: `/guides/${item.slug}/`,
      title: item.title,
      pubDate: item.pubDate || '2026-12-07',
      category,
      views,
      summary: item.summary || '',
      image: item.image || '',
      imageAlt: item.imageAlt || item.title,
      readTime: item.readTime || '',
    };
  });

  window.GUIDES_CATEGORIES = CATEGORIES;
  window.GUIDES_DATA = normalizedGuides;
})();
