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
    heroImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#D97253",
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
        image_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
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
        image_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"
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
    tagline: "Structural Heavy Melting Steel & Austenitic Alloys",
    description: "Heavy melting steel (HMS 1/2), austenitic stainless steel 304/316 plate off-cuts, rolled steel coils, auto cast iron, and briquetted turnings.",
    heroImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#8A96A6",
    carbon_intensity_factor: 1.9,
    regulatoryQualification: "ISRI 200-206 Grade Standard · ASTM A370",
    subcategories: [
      {
        id: "sub-ss-316",
        slug: "stainless-steel-scrap",
        name: "Austenitic Stainless Steel 316/304",
        standard_grade: "AISI 316L / 1.4404",
        typical_form: "Laser Cut Plates & Solids",
        purity_benchmark: "Fe 68% · Cr 18% · Ni 12%",
        reference_benchmark_price: 1650.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-hms",
        slug: "heavy-melting-steel-hms",
        name: "Heavy Melting Steel (HMS 1/2 80:20)",
        standard_grade: "ISRI 200-202",
        typical_form: "Sheared & Baled Steel",
        purity_benchmark: "Thickness > 6mm",
        reference_benchmark_price: 420.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-steel-coils",
        slug: "cold-rolled-steel-coils",
        name: "Prime Surplus Cold Rolled Steel Coils",
        standard_grade: "EN 10130 DC01",
        typical_form: "Slit Coils & Master Coils",
        purity_benchmark: "Prime Mill Overstock",
        reference_benchmark_price: 780.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 3. PRECIOUS & SPECIALTY METALS
  {
    id: "cat-precious-specialty",
    slug: "precious-and-specialty-metals",
    name: "Precious & Specialty Metals",
    code: "PREC-SPEC",
    tagline: "Aerospace Titanium, Silver Contacts & Superalloys",
    description: "Vacuum-melted titanium Ti-6Al-4V turnings, high-purity electrical silver contact rivets, tungsten carbide tooling inserts, and cobalt alloys.",
    heroImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#C59B27",
    carbon_intensity_factor: 12.5,
    regulatoryQualification: "ISO 9001 / AS9100 Aerospace Assay Certified",
    subcategories: [
      {
        id: "sub-ti-gr5",
        slug: "titanium-grade-5-scrap",
        name: "Titanium Grade 5 (Ti-6Al-4V)",
        standard_grade: "AMS 4911 Aerospace",
        typical_form: "Turnings & Solids",
        purity_benchmark: "Ti 90% · Al 6% · V 4%",
        reference_benchmark_price: 11200.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-ag-contacts",
        slug: "industrial-silver-contacts",
        name: "Industrial Silver Contacts (Ag 90%)",
        standard_grade: "Bimetallic Rivets",
        typical_form: "Sealed Steel Drums",
        purity_benchmark: "Fine Silver 90.0%",
        reference_benchmark_price: 780000.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 4. PLASTICS & POLYMERS
  {
    id: "cat-polymers",
    slug: "plastics-and-polymers",
    name: "Plastics & Polymers",
    code: "POLY",
    tagline: "Translucent Crystalline Resins & Hot-Washed Flakes",
    description: "Hot-washed clear rPET bottle flakes (<25ppm PVC), injection-molding grade blue HDPE drum regrind, LDPE film bales, and ABS purge.",
    heroImage: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#3D7863",
    carbon_intensity_factor: 1.4,
    regulatoryQualification: "CIPET / ISO 15270 Mechanical Recycling Standard",
    subcategories: [
      {
        id: "sub-rpet-flakes",
        slug: "rpet-clear-flakes",
        name: "Hot Washed Clear rPET Flakes",
        standard_grade: "Bottle-to-Bottle IV 0.76",
        typical_form: "Flakes (10-12mm)",
        purity_benchmark: "PVC < 25 ppm · Moisture < 0.5%",
        reference_benchmark_price: 1150.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-hdpe-regrind",
        slug: "hdpe-drum-regrind",
        name: "HDPE Blue Drum Regrind Granules",
        standard_grade: "Blow Molding MFI 0.05",
        typical_form: "Regrind Granules",
        purity_benchmark: "Density 0.952 g/cm³",
        reference_benchmark_price: 980.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-ldpe-film",
        slug: "ldpe-grade-a-film",
        name: "LDPE Grade-A Clean Film Bales",
        standard_grade: "98/2 Natural Translucent",
        typical_form: "Hydraulic Bales",
        purity_benchmark: "Post-Industrial 99%",
        reference_benchmark_price: 740.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 5. ELECTRONIC WASTE & IT ASSETS
  {
    id: "cat-ewaste",
    slug: "electronic-waste",
    name: "Electronics & E-Waste",
    code: "E-WASTE",
    tagline: "Datacenter Hardware, Gold-Finger PCBs & Telecom Racks",
    description: "Populated multi-socket server motherboards, enterprise networking chassis, gold contact RAM modules, and telecom switching boards.",
    heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#E6C65A",
    carbon_intensity_factor: 6.2,
    regulatoryQualification: "R2v3 Certified · Basel Convention Annex VIII Compliant",
    subcategories: [
      {
        id: "sub-server-pcb",
        slug: "server-motherboards-high-grade",
        name: "Populated Enterprise Server Motherboards",
        standard_grade: "Tier-1 Multi-Socket Gold",
        typical_form: "Crated Gaylord Carts",
        purity_benchmark: "Au 180-240 g/MT Yield",
        reference_benchmark_price: 18500.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-server-racks",
        slug: "datacenter-server-racks",
        name: "Enterprise Server Racks & Network Switchgear",
        standard_grade: "Complete ITAD Decommissioned",
        typical_form: "Crated 42U Cabinets",
        purity_benchmark: "Dual Xeon / EPYC Substrates",
        reference_benchmark_price: 14200.0,
        pricing_unit: "Lot",
        image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-gold-ram",
        slug: "gold-finger-ram-memory",
        name: "Gold Finger RAM Modules (DDR3/DDR4)",
        standard_grade: "ISRI High-Grade Memory",
        typical_form: "ESD Trays in Drums",
        purity_benchmark: "Au 450 g/MT Yield",
        reference_benchmark_price: 32000.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80",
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
    textureImage: "https://images.unsplash.com/photo-1545208942-e1c9c916524b?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#F59E0B",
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
        closeup_url: "https://images.unsplash.com/photo-1545208942-e1c9c916524b?auto=format&fit=crop&w=800&q=80"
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
        image_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-solar-pv",
        slug: "solar-pv-modules",
        name: "Decommissioned Commercial Solar PV Modules",
        standard_grade: "Monocrystalline Tier-1",
        typical_form: "Strapped Wood Pallets",
        purity_benchmark: "Silicon Cells & Al Frame",
        reference_benchmark_price: 38.0,
        pricing_unit: "Unit",
        image_url: "https://images.unsplash.com/photo-1545208942-e1c9c916524b?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80"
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
    heroImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#A38257",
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
        image_url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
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
        closeup_url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 8. GLASS & CERAMICS
  {
    id: "cat-glass",
    slug: "glass-and-ceramics",
    name: "Glass & Ceramics",
    code: "GLASS",
    tagline: "Low-Iron Float Cullet & Refractory Aggregates",
    description: "Colour-sorted flint clear glass cullet, sorted amber container cullet, architectural float off-cuts, and technical ceramic scrap.",
    heroImage: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#8EE5E8",
    carbon_intensity_factor: 0.6,
    regulatoryQualification: "ISRI Flint Silica Standard · ISO 14021",
    subcategories: [
      {
        id: "sub-flint-cullet",
        slug: "clear-flint-glass-cullet",
        name: "Low-Iron Float Glass Cullet",
        standard_grade: "ISRI Flint Clean Cullet",
        typical_form: "Crushed 10-25mm Aggregate",
        purity_benchmark: "Fe₂O₃ < 0.015% · SiO₂ 72.5%",
        reference_benchmark_price: 145.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 9. RUBBER & TYRES
  {
    id: "cat-rubber",
    slug: "rubber-and-tyres",
    name: "Rubber & Tyres",
    code: "RUBBER",
    tagline: "Ambient Crumb Rubber & Conveyor Compounds",
    description: "Ambient granulated crumb rubber (30 mesh in 1 MT jumbo bags), shredded tyre TDF chips, and cured multi-ply steel cord conveyor belts.",
    heroImage: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#5A6474",
    carbon_intensity_factor: 1.1,
    regulatoryQualification: "ASTM D5603 Rubber Recycling Standard",
    subcategories: [
      {
        id: "sub-crumb-rubber",
        slug: "ambient-crumb-rubber-30mesh",
        name: "Ambient Crumb Rubber (30 Mesh)",
        standard_grade: "Wire-Free 99.9%",
        typical_form: "1 MT Super Sacks",
        purity_benchmark: "Ash < 8% · Natural Polymer > 45%",
        reference_benchmark_price: 410.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 10. TEXTILES & FIBRES
  {
    id: "cat-textiles",
    slug: "textiles-and-leather",
    name: "Textiles & Industrial Fibres",
    code: "TEXTILE",
    tagline: "100% Cotton Knitting Clips & Synthetic Waste",
    description: "Post-industrial white combed cotton clips, polyester staple yarn spinning off-cuts, and reusable technical industrial filter media.",
    heroImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1528458876861-544fd1761a91?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#847577",
    carbon_intensity_factor: 2.2,
    regulatoryQualification: "OEKO-TEX Standard 100 Recycled Feedstock",
    subcategories: [
      {
        id: "sub-cotton-clips",
        slug: "cotton-knitting-clips",
        name: "Post-Industrial 100% White Cotton Clips",
        standard_grade: "Undyed Combed Cotton",
        typical_form: "Hydraulic Textile Bales",
        purity_benchmark: "Zero Synthetic Blends",
        reference_benchmark_price: 820.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1528458876861-544fd1761a91?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 11. WOOD & BIOMASS
  {
    id: "cat-wood",
    slug: "wood-and-biomass",
    name: "Wood & Biomass",
    code: "BIOMASS",
    tagline: "Industrial EPAL Hardwood Pallets & Fuel Pellets",
    description: "Reclaimed EPAL/Euro timber pallets, compressed biomass wood pellets (ENplus-A1), plywood off-cuts, and sawmill residue.",
    heroImage: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#B08968",
    carbon_intensity_factor: 0.8,
    regulatoryQualification: "FSC Controlled Wood · ENplus A1 Certified",
    subcategories: [
      {
        id: "sub-wood-pallets",
        slug: "epal-hardwood-pallets",
        name: "Reconditioned EPAL Hardwood Pallets",
        standard_grade: "Grade A Heat-Treated ISPM-15",
        typical_form: "Stacked Columns (25 Pallets)",
        purity_benchmark: "1200x800mm Standard",
        reference_benchmark_price: 14.5,
        pricing_unit: "Unit",
        image_url: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 12. INDUSTRIAL MACHINERY & EQUIPMENT
  {
    id: "cat-machinery",
    slug: "industrial-and-reusable-equipment",
    name: "Industrial Machinery & Equipment",
    code: "EQUIP",
    tagline: "Heavy Electric Motors, CNC Lathes & Step-Down Transformers",
    description: "Refurbished and decommissioned AC induction electric motors (ISRI Elmo), step-down oil transformers, CNC milling centers, and centrifugal pumps.",
    heroImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#4A6FA5",
    carbon_intensity_factor: 3.5,
    regulatoryQualification: "IEC 60034 Standard · Factory Decommissioned",
    subcategories: [
      {
        id: "sub-electric-motors",
        slug: "electric-motors-elmo",
        name: "Heavy AC Electric Motors (ISRI Elmo)",
        standard_grade: "Copper-Wound Induction",
        typical_form: "Crated on Heavy Skids",
        purity_benchmark: "Cu Core 12-16% · Steel Stator",
        reference_benchmark_price: 950.0,
        pricing_unit: "MT",
        image_url: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "sub-cnc-lathe",
        slug: "cnc-machining-lathes",
        name: "Surplus 5-Axis CNC Milling Centers",
        standard_grade: "Working Tested Condition",
        typical_form: "Heavy Crated Machine Tool",
        purity_benchmark: "Original Mill Test & Hours Log",
        reference_benchmark_price: 48500.0,
        pricing_unit: "Unit",
        image_url: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  // 13. INDUSTRIAL SURPLUS, MRO & COMPONENTS
  {
    id: "cat-surplus",
    slug: "industrial-surplus",
    name: "Industrial Surplus & MRO",
    code: "SURPLUS",
    tagline: "Titanium Tubing, ASME Flanged Valves & Roller Bearings",
    description: "Factory overstock seamless titanium heat exchanger tubing, ASME Class 300 stainless flanged valves, and precision spherical roller bearings.",
    heroImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    textureImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    colorAccent: "#DE856A",
    carbon_intensity_factor: 2.2,
    regulatoryQualification: "Mill Test Reports (MTR) EN 10204 3.1 Certified",
    subcategories: [
      {
        id: "sub-titanium-tubing",
        slug: "precision-valves-tubing",
        name: "Seamless Titanium Heat Exchanger Tubing",
        standard_grade: "ASTM B338 Grade 2",
        typical_form: "Crated Wood Bundles",
        purity_benchmark: "MTR 3.1 Heat Certified",
        reference_benchmark_price: 14500.0,
        pricing_unit: "Lot",
        image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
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
    colorAccent: "#E5989B",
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
        image_url: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=800&q=80",
        closeup_url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];

// Helper: Category-specific fallback image
export function getCategoryFallbackImage(categorySlug?: string): string {
  if (!categorySlug) return INDUSTRIAL_MATERIAL_CATALOG[0].heroImage;
  const match = INDUSTRIAL_MATERIAL_CATALOG.find(
    (c) => c.slug === categorySlug || c.id === categorySlug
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
      image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      view_type: "assay",
      caption: "Accredited Laboratory Assay Documentation & Spectrometry Slip",
      is_primary: false
    }
  ];
}
