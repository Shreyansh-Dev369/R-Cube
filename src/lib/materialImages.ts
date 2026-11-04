// R³ — Comprehensive Industrial Material Image Library & Asset Architecture
// Photorealistic industrial photography, macro textures, packaging lots, and regulatory compliance assets.

export interface SubcategoryImageData {
  id: string;
  slug: string;
  name: string;
  standard_grade: string;
  typical_form: string;
  purity_benchmark: string;
  reference_benchmark_price: number;
  pricing_unit: string;
  image_url: string;
  closeup_url: string;
}

export interface CategoryImageData {
  id: string;
  slug: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  heroImage: string;
  textureImage: string;
  colorAccent: string;
  carbon_intensity_factor: number;
  regulatoryQualification: string;
  legalTradingNote?: string;
  subcategories: SubcategoryImageData[];
}

export const INDUSTRIAL_MATERIAL_CATALOG: CategoryImageData[] = [
  // 1. NON-FERROUS METALS
  {
    id: "cat-non-ferrous",
    slug: "non-ferrous-metals",
    name: "Non-Ferrous Metals",
    code: "NON-FER",
    tagline: "High-Conductivity & Precision Non-Ferrous Alloys",
    description: "Electrolytically refined copper cathodes, bare bright millberry coils, 6063 clean architectural extrusions, brass yellow scrap, and zinc anodes.",
    heroImage: "/images/materials/copper-rod.jpg",
    textureImage: "/images/materials/copper-coil.jpg",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 4.8,
    regulatoryQualification: "ISRI Circular Standard · REACH / RoHS Compliant",
    subcategories: [
      {
        id: "sub-cu-millberry",
        slug: "copper-millberry-bright",
        name: "Copper Millberry / Bare Bright Wire",
        standard_grade: "ISRI Barley 99.99%",
        typical_form: "Coiled Wire Bundles",
        purity_benchmark: "99.98% - 99.99% Cu",
        reference_benchmark_price: 8950.0,
        pricing_unit: "MT",
        image_url: "/images/materials/copper-rod.jpg",
        closeup_url: "/images/materials/copper-wire-millberry.jpg"
      },
      {
        id: "sub-al-extrusions",
        slug: "aluminium-6063-extrusions",
        name: "Aluminium 6063 Architectural Extrusions",
        standard_grade: "ISRI Taste Clean",
        typical_form: "Cut Profiles (1.2m)",
        purity_benchmark: "98.9% Al",
        reference_benchmark_price: 2250.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-brass-honey",
        slug: "brass-honey-scrap",
        name: "Brass Honey & Yellow Scrap",
        standard_grade: "ISRI Honey 65/35",
        typical_form: "Clean Solids & Fittings",
        purity_benchmark: "Cu 65% / Zn 35%",
        reference_benchmark_price: 5600.0,
        pricing_unit: "MT",
        image_url: "/images/materials/copper-scrap-raw.jpg",
        closeup_url: "/images/materials/copper-rod.jpg"
      },
      {
        id: "sub-al-ubc",
        slug: "aluminium-used-beverage-cans",
        name: "Aluminium UBC (Used Cans)",
        standard_grade: "ISRI Taldork Baled",
        typical_form: "High-Density Bales",
        purity_benchmark: "96.5% Al Recovery",
        reference_benchmark_price: 1780.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 2. FERROUS METALS
  {
    id: "cat-ferrous",
    slug: "ferrous-metals",
    name: "Ferrous Metals",
    code: "FER",
    tagline: "High-Melting Steel Scrap, Plate & Marine Turnings",
    description: "Heavy melting steel (HMS 1/2), 316L/304 marine grade stainless scrap, carbon steel punchings, and clean ductile iron turnings.",
    heroImage: "/images/materials/steel-scrap-compacted.jpg",
    textureImage: "/images/materials/rebar-mesh.jpg",
    colorAccent: "#8A94A6",
    carbon_intensity_factor: 1.6,
    regulatoryQualification: "ISRI 200-206 Certified Heavy Melting Steel",
    subcategories: [
      {
        id: "sub-hms-12",
        slug: "heavy-melting-steel-hms",
        name: "Heavy Melting Steel (HMS 1/2 80:20)",
        standard_grade: "ISRI 200-202",
        typical_form: "Cut Plate / Structural Scrap",
        purity_benchmark: "Fe > 92% · S < 0.05%",
        reference_benchmark_price: 420.0,
        pricing_unit: "MT",
        image_url: "/images/materials/steel-scrap-compacted.jpg",
        closeup_url: "/images/materials/rebar-mesh.jpg"
      },
      {
        id: "sub-ss-316",
        slug: "stainless-steel-316-turnings",
        name: "Stainless Steel 316L Marine Turnings",
        standard_grade: "AISI 316L / DIN 1.4404",
        typical_form: "Baled / Loose Turnings",
        purity_benchmark: "Cr 16-18% · Ni 10-14% · Mo 2-3%",
        reference_benchmark_price: 2650.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 3. PRECIOUS & SPECIALTY METALS
  {
    id: "cat-precious-specialty",
    slug: "precious-and-specialty-metals",
    name: "Precious & Specialty Metals",
    code: "PREC-SPEC",
    tagline: "Aerospace Titanium, Platinum Group Slimes & Catalyst Beads",
    description: "Ti-6Al-4V aerospace turnings, tantalum capacitors, spent petrochemical reforming catalysts with high platinum/palladium assay.",
    heroImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 12.4,
    regulatoryQualification: "Dual ICP-OES Assayed · Basel Annex VIII Conforming",
    subcategories: [
      {
        id: "sub-ti-6al4v",
        slug: "titanium-grade-5-scrap",
        name: "Titanium Grade 5 (Ti-6Al-4V) Turnings",
        standard_grade: "AMS 4911 Clean",
        typical_form: "Degreased Loose Turnings",
        purity_benchmark: "Ti 90% · Al 6% · V 4%",
        reference_benchmark_price: 11200.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 4. PLASTICS & POLYMERS
  {
    id: "cat-polymers",
    slug: "plastics-and-polymers",
    name: "Plastics & Polymers",
    code: "POLY",
    tagline: "Food-Grade rPET Flakes, Regrind & Technical Resins",
    description: "Hot washed clear rPET bottle flakes (<30ppm PVC), injection-grade HDPE natural regrind, polypropylene copolymer granulates, and post-consumer LDPE film.",
    heroImage: "https://images.unsplash.com/photo-1526951521990-620dc14c214b?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#183D30",
    carbon_intensity_factor: 1.2,
    regulatoryQualification: "EFSA / FDA Non-Objection Letter Approved for Bottle-to-Bottle",
    subcategories: [
      {
        id: "sub-rpet-clear",
        slug: "clear-rpet-bottle-flakes",
        name: "Clear Hot-Washed rPET Flakes",
        standard_grade: "Food Contact Grade (IV 0.74)",
        typical_form: "Flakes (10-12mm)",
        purity_benchmark: "PVC < 25 ppm · Moisture < 0.8%",
        reference_benchmark_price: 1150.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1526951521990-620dc14c214b?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-hdpe-blow",
        slug: "hdpe-blow-moulding-regrind",
        name: "HDPE Drum & Bottle Regrind",
        standard_grade: "Natural Blow Grade (MFI 0.3)",
        typical_form: "Regrind Chips (8mm)",
        purity_benchmark: "Purity > 99.2%",
        reference_benchmark_price: 890.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1526951521990-620dc14c214b?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 5. ELECTRONIC WASTE & IT ASSETS
  {
    id: "cat-ewaste",
    slug: "electronic-waste-and-it-hardware",
    name: "Electronic Waste",
    code: "E-WASTE",
    tagline: "Decommissioned Server Racks, High-Grade Motherboards & IC Chips",
    description: "Enterprise tier-1 data centre server motherboards, multi-layer telecom backplanes, gold-pinned IC chips, and populated memory modules.",
    heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#183D30",
    carbon_intensity_factor: 18.5,
    regulatoryQualification: "R2v3 Certified · WEEE Directive Annex VII Compliant",
    subcategories: [
      {
        id: "sub-server-mb",
        slug: "high-grade-server-motherboards",
        name: "High-Grade Enterprise Server Motherboards",
        standard_grade: "Tier-1 Clean (No Heat Sinks)",
        typical_form: "Crated Gaylords (500 kg)",
        purity_benchmark: "Gold > 280 g/MT · Silver > 650 g/MT",
        reference_benchmark_price: 18500.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-gold-ram",
        slug: "gold-edge-ram-memory-modules",
        name: "DDR4 / DDR5 Gold Edge RAM Modules",
        standard_grade: "Clean Unbroken Sticks",
        typical_form: "ESD Sealed Drums",
        purity_benchmark: "Gold Recovery > 420 g/MT",
        reference_benchmark_price: 32000.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 6. BATTERIES & ENERGY EQUIPMENT (REGULATED COMMODITIES)
  {
    id: "cat-batteries",
    slug: "batteries-and-energy-storage",
    name: "Batteries & Energy Storage",
    code: "BATT",
    tagline: "Spent EV Lithium-Ion Modules, Solar PV & Black Mass",
    description: "Automotive EV battery packs, NMC black mass active powder, decommissioned industrial lead-acid traction cells, and commercial solar PV modules.",
    heroImage: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 5.4,
    regulatoryQualification: "UN 3480 / UN 3481 Class 9 Hazardous Cargo Certified",
    legalTradingNote: "SAFETY NOTICE: Restricted to licensed hazardous waste handlers. Transport requires UN-certified crash-tested steel cages and ADR transit manifests.",
    subcategories: [
      {
        id: "sub-ev-modules",
        slug: "lithium-ion-ev-modules",
        name: "Spent EV Lithium-Ion Pack Modules",
        standard_grade: "UN 3480 Class 9 Certified",
        typical_form: "Shock-Isolated Steel Cages",
        purity_benchmark: "Ni 60% · Co 20% · Mn 20%",
        reference_benchmark_price: 4800.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-black-mass",
        slug: "nmc-black-mass-refined",
        name: "NMC Black Mass Refined Powder",
        standard_grade: "Battery Hydro Refined",
        typical_form: "UN-Rated Steel Drums",
        purity_benchmark: "Ni 22%, Co 18%, Li 5%",
        reference_benchmark_price: 12500.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 7. PAPER, CARDBOARD & PACKAGING
  {
    id: "cat-paper-packaging",
    slug: "paper-and-fibre",
    name: "Paper & Packaging Fibre",
    code: "FIBRE",
    tagline: "Hydraulic Export OCC Bales & Kraft Mill Reels",
    description: "Old corrugated cardboard (OCC 11/12), double-sorted sorted office paper (SOP), de-inked newsprint, and secondary kraft pulp reels.",
    heroImage: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 0.9,
    regulatoryQualification: "ISRI Grade 11 OCC · EN 643 Certified",
    subcategories: [
      {
        id: "sub-occ-bales",
        slug: "occ-11-corrugated-bales",
        name: "Old Corrugated Cardboard (OCC 11)",
        standard_grade: "Export Double-Sorted",
        typical_form: "Wire-Tied Mill Bales (1 MT)",
        purity_benchmark: "Moisture < 10% · Prohibitives < 1%",
        reference_benchmark_price: 195.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-kraft-reels",
        slug: "kraft-paper-mill-reels",
        name: "Secondary Kraft Paper Mill Reels",
        standard_grade: "Virgin/Recycled Blend",
        typical_form: "Spool Wound Reels",
        purity_benchmark: "Burst Index > 2.8 kPa",
        reference_benchmark_price: 340.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 8. GLASS & CERAMICS
  {
    id: "cat-glass",
    slug: "glass-and-ceramics",
    name: "Glass & Ceramics",
    code: "GLASS",
    tagline: "Colour-Sorted Flint, Amber & Green Furnace Cullet",
    description: "Industrial container glass cullet, optical float glass cut-offs, crushed furnace feedstock (<25mm), and refractory ceramic tiles.",
    heroImage: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#183D30",
    carbon_intensity_factor: 0.4,
    regulatoryQualification: "ISRI Clean Cullet Standard · Zero Ceramic CSP",
    subcategories: [
      {
        id: "sub-flint-cullet",
        slug: "flint-clear-cullet",
        name: "Flint Clear Glass Cullet",
        standard_grade: "ISRI Flint Furnaceready",
        typical_form: "Crushed Aggregates (10-25mm)",
        purity_benchmark: "Non-Glass Residue < 0.05%",
        reference_benchmark_price: 110.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 9. RUBBER & TYRES
  {
    id: "cat-rubber",
    slug: "rubber-and-elastomers",
    name: "Rubber & Elastomers",
    code: "RUBBER",
    tagline: "Steel-Free Crumb Rubber, Shreds & Devulcanized Reclaim",
    description: "Ambient mechanical crumb rubber mesh 30-40, high-torque industrial tyre shreds (TDF), and unvulcanized natural rubber compound scrap.",
    heroImage: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#6E706A",
    carbon_intensity_factor: 1.8,
    regulatoryQualification: "ASTM D5603 Rubber Particle Size Qualified",
    subcategories: [
      {
        id: "sub-crumb-30",
        slug: "crumb-rubber-mesh-30",
        name: "Steel-Free Crumb Rubber (Mesh 30)",
        standard_grade: "ASTM Grade 1 Reclaim",
        typical_form: "1 MT Super Sacks",
        purity_benchmark: "Fiber < 0.2% · Magnetics < 0.01%",
        reference_benchmark_price: 360.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 10. TEXTILES & FIBRES
  {
    id: "cat-textiles",
    slug: "textiles-and-fibres",
    name: "Textiles & Fibres",
    code: "TEXTILE",
    tagline: "Pre-Consumer Cotton Yarn Waste, Denim Clips & Recycled Polyester",
    description: "Spinning mill roving waste, 100% cotton comber noil, high-tenacity post-consumer rPET textile staple fibre, and wool shoddy.",
    heroImage: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 2.1,
    regulatoryQualification: "Global Recycled Standard (GRS 4.0) Certified",
    subcategories: [
      {
        id: "sub-cotton-clips",
        slug: "pre-consumer-cotton-clips",
        name: "100% White Cotton Comber Noil",
        standard_grade: "Export Spinning Quality",
        typical_form: "Hydraulic Compressed Bales",
        purity_benchmark: "Staple Length 22-24mm",
        reference_benchmark_price: 1350.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 11. WOOD & BIOMASS
  {
    id: "cat-wood",
    slug: "wood-and-biomass",
    name: "Wood & Biomass",
    code: "WOOD",
    tagline: "Kiln-Dried Hardwood Offcuts, Untreated Sawdust & Wood Pellets",
    description: "Industrial timber manufacturing offcuts, chemical-free oak/pine planer shavings, ENplus-A1 certified wood pellets, and bark mulch.",
    heroImage: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#8A94A6",
    carbon_intensity_factor: -0.8,
    regulatoryQualification: "FSC Recycled 100% · ENplus A1 Certified",
    subcategories: [
      {
        id: "sub-hardwood-chips",
        slug: "kiln-dried-hardwood-chips",
        name: "Untreated Hardwood Processing Chips",
        standard_grade: "FSC Controlled Wood",
        typical_form: "Bulk Walking Floor Loads",
        purity_benchmark: "Moisture < 12% · Ash < 0.5%",
        reference_benchmark_price: 145.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 12. INDUSTRIAL MACHINERY & EQUIPMENT
  {
    id: "cat-machinery",
    slug: "machinery-and-equipment",
    name: "Machinery & Equipment",
    code: "MACH",
    tagline: "Decommissioned CNC Machine Tools, Turbines & Hydraulic Presses",
    description: "Precision 5-axis CNC machining centers, hydraulic extrusion presses, electric induction melt furnaces, and plant sub-stations.",
    heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 3.2,
    regulatoryQualification: "CE Marked · Machinery Directive 2006/42/EC Validated",
    subcategories: [
      {
        id: "sub-cnc-mill",
        slug: "5-axis-cnc-vertical-mill",
        name: "DMG Mori 5-Axis CNC Machining Center",
        standard_grade: "Operational / Serviced 2024",
        typical_form: "Skidded Rigged Unit",
        purity_benchmark: "Spindle Runout < 0.003mm",
        reference_benchmark_price: 78000.0,
        pricing_unit: "Unit",
        image_url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 13. INDUSTRIAL SURPLUS, MRO & COMPONENTS
  {
    id: "cat-surplus",
    slug: "industrial-surplus-and-mro",
    name: "Industrial Surplus & MRO",
    code: "SURP",
    tagline: "ANSI Gate Valves, Electric Motors & Flanged Pipe Assemblies",
    description: "Unused surplus Class 300 cast steel gate valves, 75 kW high-efficiency electric motors, ANSI flanged piping spools, and pneumatic actuators.",
    heroImage: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#183D30",
    carbon_intensity_factor: 2.4,
    regulatoryQualification: "Original OEM Mill Test Certificates (EN 10204 3.1)",
    subcategories: [
      {
        id: "sub-gate-valves",
        slug: "ansi-class-300-gate-valves",
        name: "Class 300 WCB Flanged Gate Valves",
        standard_grade: "ASME B16.34 Unused",
        typical_form: "Palletized Wooden Crates",
        purity_benchmark: "Hydrostatic Shell Tested (1100 PSI)",
        reference_benchmark_price: 640.0,
        pricing_unit: "Unit",
        image_url: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 14. CONSTRUCTION & INFRASTRUCTURE MATERIALS
  {
    id: "cat-construction",
    slug: "construction-and-demolition",
    name: "Construction & Demolition",
    code: "C&D",
    tagline: "Tensile Rebar Fe 500D, Structural Girders & Aggregate",
    description: "Reclaimed high-tensile deformed steel rebar, structural H-beams, crushed concrete aggregates (IS 383), and demolition copper wiring.",
    heroImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D47C5C",
    carbon_intensity_factor: 0.5,
    regulatoryQualification: "IS 1786 / ASTM A615 Certified Rebar",
    subcategories: [
      {
        id: "sub-rebar",
        slug: "reclaimed-deformed-rebar",
        name: "Reclaimed Tensile Steel Rebar (Fe 500D)",
        standard_grade: "IS 1786 High-Yield",
        typical_form: "Strapped 6m Bundles",
        purity_benchmark: "Yield Strength > 500 MPa",
        reference_benchmark_price: 490.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];

// Helper: Category-specific fallback image
export function getCategoryFallbackImage(categorySlug?: string): string {
  if (!categorySlug) return INDUSTRIAL_MATERIAL_CATALOG[0].heroImage;
  const s = categorySlug.toLowerCase().replace(/^cat-/, "");
  
  // 1. Exact match by slug or ID (prevents "ferrous" matching "non-ferrous")
  const exact = INDUSTRIAL_MATERIAL_CATALOG.find(
    (c) => c.slug === categorySlug || 
           c.id === categorySlug || 
           c.slug === s || 
           c.id.replace(/^cat-/, "") === s ||
           c.name.toLowerCase() === s
  );
  if (exact) return exact.heroImage;

  // 2. Specific guard for ferrous vs non-ferrous
  if (s === "ferrous" || s === "ferrous-metals") {
    const fer = INDUSTRIAL_MATERIAL_CATALOG.find((c) => c.slug === "ferrous-metals");
    if (fer) return fer.heroImage;
  }

  // 3. Fallback prefix/substring match
  const match = INDUSTRIAL_MATERIAL_CATALOG.find(
    (c) => (!s.startsWith("ferrous") && c.slug.includes(s)) || 
           c.id.toLowerCase().includes(s) || 
           s.includes(c.slug) || 
           c.name.toLowerCase().includes(s)
  );
  return match ? match.heroImage : INDUSTRIAL_MATERIAL_CATALOG[0].heroImage;
}

// Helper: Structured 5-View Gallery for any Listing
export interface StructuredGalleryImage {
  id: string;
  image_url: string;
  view_type: "main" | "closeup" | "packaging" | "label" | "assay";
  caption: string;
  is_primary: boolean;
}

export function buildStructuredGallery(
  categorySlug: string,
  primaryUrl: string,
  title: string
): StructuredGalleryImage[] {
  const cat = INDUSTRIAL_MATERIAL_CATALOG.find((c) => c.slug === categorySlug || c.id === categorySlug) || INDUSTRIAL_MATERIAL_CATALOG[0];

  return [
    {
      id: "img-main",
      image_url: primaryUrl || cat.heroImage,
      view_type: "main",
      caption: `Certified Material Lot — ${title}`,
      is_primary: true
    },
    {
      id: "img-closeup",
      image_url: cat.textureImage,
      view_type: "closeup",
      caption: `Surface Metallurgy & Physical Grain Analysis (${cat.name})`,
      is_primary: false
    },
    {
      id: "img-packaging",
      image_url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      view_type: "packaging",
      caption: "Warehouse Logistics Yard & Palletized Storage Configuration",
      is_primary: false
    },
    {
      id: "img-label",
      image_url: cat.subcategories[0]?.image_url || cat.heroImage,
      view_type: "label",
      caption: `Material Stencil & Grade Code: ${cat.subcategories[0]?.standard_grade || cat.regulatoryQualification}`,
      is_primary: false
    },
    {
      id: "img-assay",
      image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      view_type: "assay",
      caption: "Accredited Laboratory Assay Documentation & Spectrometry Verification",
      is_primary: false
    }
  ];
}
