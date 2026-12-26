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
      slug: 'din-rail-terminal-blocks',
      title:
        'Sourcing DIN-Rail Terminal Blocks in Yueqing, China: Clamp Metallurgy, PA66 Insulation & QC',
      pubDate: '2026-12-26',
      category: 'Electronics & Components',
      views: 0,
      summary:
        'Verify tin-plated copper conductor bars, hardened steel clamping yokes, virgin UL94 V-0 PA66 housings, and 10-pole jumper alignment before shipment.',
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
      readTime: item.readTime || '',
    };
  });

  window.GUIDES_CATEGORIES = CATEGORIES;
  window.GUIDES_DATA = normalizedGuides;
})();
