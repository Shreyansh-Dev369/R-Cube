import { 
  INDUSTRIAL_MATERIAL_CATALOG, 
  buildStructuredGallery, 
  getCategoryFallbackImage 
} from "./materialImages";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export interface Category {
  id: string;
  slug: string;
  name: string;
  code: string;
  description: string;
  heroImage?: string;
  textureImage?: string;
  colorAccent?: string;
  regulatoryQualification?: string;
  legalTradingNote?: string;
  icon: string;
  carbon_intensity_factor: number;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  standard_grade?: string;
  typical_form?: string;
  pricing_unit: string;
  reference_benchmark_price?: number;
  image_url?: string;
  closeup_url?: string;
}

export interface ListingImageItem {
  id: string;
  image_url: string;
  is_primary: boolean;
  caption?: string;
  view_type?: "main" | "closeup" | "packaging" | "label" | "assay";
}

export interface Listing {
  id: string;
  listing_code: string;
  business_id: string;
  business_name?: string;
  business_verification?: string;
  category_id: string;
  subcategory_id: string;
  title: string;
  description: string;
  grade: string;
  purity_percentage: number;
  moisture_percentage: number;
  contamination_percentage: number;
  material_form: string;
  packaging_type: string;
  quantity_available: number;
  quantity_unit: string;
  min_order_quantity: number;
  unit_price: number;
  currency: string;
  pricing_model: string;
  facility_name: string;
  origin_city: string;
  origin_state: string;
  origin_country: string;
  incoterms_offered: string;
  ready_for_dispatch_days?: number;
  status: string;
  is_demo_seed?: boolean;
  ai_verified: boolean;
  ai_predicted_material?: string;
  ai_confidence_score?: number;
  has_laboratory_assay: boolean;
  assay_lab_name?: string;
  regulatory_qualification?: string;
  safety_transport_classification?: string;
  images: ListingImageItem[];
  created_at: string;
}

export interface RFQ {
  id: string;
  rfq_code: string;
  buyer_business_id: string;
  buyer_business_name?: string;
  title: string;
  target_delivery_city: string;
  target_delivery_country: string;
  requested_incoterm: string;
  status: string;
  items: {
    id: string;
    material_name: string;
    requested_quantity: number;
    quantity_unit: string;
    target_unit_price?: number;
  }[];
  offers: {
    id: string;
    offer_code: string;
    supplier_business_id: string;
    supplier_business_name?: string;
    offered_quantity: number;
    offered_unit_price: number;
    status: string;
    negotiation_events: {
      id: string;
      sender_business_name?: string;
      action_type: string;
      proposed_unit_price?: number;
      message_content?: string;
      created_at: string;
    }[];
  }[];
}

export interface Order {
  id: string;
  order_code: string;
  buyer_business_name?: string;
  seller_business_name?: string;
  material_title: string;
  final_quantity_mt: number;
  unit_price: number;
  subtotal_amount: number;
  platform_fee: number;
  tax_amount: number;
  total_amount: number;
  currency: string;
  status: string;
  escrow_status: string;
  digital_batch_id: string;
  chain_of_custody_hash?: string;
  co2_reduction_mt: number;
  created_at: string;
  inspection?: {
    weighbridge_ticket_id: string;
    net_weight_mt: number;
    verified_purity_percentage: number;
    passed: boolean;
  };
}

// Comprehensive 14 Categories with Real Industrial Visuals & Subcategories
export const FALLBACK_CATEGORIES: Category[] = INDUSTRIAL_MATERIAL_CATALOG.map((cat) => ({
  id: cat.id,
  slug: cat.slug,
  name: cat.name,
  code: cat.code,
  description: cat.description,
  heroImage: cat.heroImage,
  textureImage: cat.textureImage,
  colorAccent: cat.colorAccent,
  regulatoryQualification: cat.regulatoryQualification,
  legalTradingNote: cat.legalTradingNote,
  icon: "Layers",
  carbon_intensity_factor: cat.carbon_intensity_factor,
  subcategories: cat.subcategories.map((sub) => ({
    id: sub.id,
    slug: sub.slug,
    name: sub.name,
    standard_grade: sub.standard_grade,
    typical_form: sub.typical_form,
    pricing_unit: sub.pricing_unit,
    reference_benchmark_price: sub.reference_benchmark_price,
    image_url: sub.image_url,
    closeup_url: sub.closeup_url,
  }))
}));

// Comprehensive Multi-Image Structured Listings for All Core Materials
export const FALLBACK_LISTINGS: Listing[] = [
  // 1. COPPER MILLBERRY
  {
    id: "lot-cu-9921",
    listing_code: "LOT-2026-CU-9921",
    business_id: "biz-apex",
    business_name: "Apex Global Materials & Precision Foundry",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-non-ferrous",
    subcategory_id: "sub-cu-millberry",
    title: "Electrolytic Copper Millberry (Cu 99.98%)",
    description: "Electrolytically refined bright copper wire scrap, unalloyed, uncoated, and untinned. High thermal and electrical conductivity suitable for direct furnace induction melting and continuous rod casting.",
    grade: "ISRI Barley · Cu-ETP 99.98%",
    purity_percentage: 99.98,
    moisture_percentage: 0.02,
    contamination_percentage: 0.02,
    material_form: "Coiled Wire Bundles",
    packaging_type: "Steel Strapped Pallets (500 kg)",
    quantity_available: 24.5,
    quantity_unit: "MT",
    min_order_quantity: 5.0,
    unit_price: 8950.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Apex Foundry Yard 4",
    origin_city: "Navi Mumbai",
    origin_state: "Maharashtra",
    origin_country: "India",
    incoterms_offered: "FOB JNPT / CIF Global",
    ready_for_dispatch_days: 2,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Copper Millberry Barley",
    ai_confidence_score: 0.994,
    has_laboratory_assay: true,
    assay_lab_name: "SGS India Laboratories (ISO 17025)",
    regulatory_qualification: "Standard Non-Hazardous Metal Commodity",
    images: buildStructuredGallery(
      "non-ferrous-metals",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80",
      "Electrolytic Copper Millberry (Cu 99.98%)"
    ),
    created_at: "2026-11-01T10:00:00Z"
  },

  // 2. ALUMINIUM 6063
  {
    id: "lot-al-6063",
    listing_code: "LOT-2026-AL-6063",
    business_id: "biz-gulf",
    business_name: "Gulf Extrusions & Light Alloys LLC",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-non-ferrous",
    subcategory_id: "sub-al-extrusions",
    title: "Aerospace Aluminium 6063-T6 Extrusions",
    description: "Clean mill-finish cutoff profiles from aerospace and architectural extrusion manufacturing. Clean mill finish, zero thermal breaks, iron screws, or sealant residues. Ready for secondary billet re-melting.",
    grade: "ISRI Taste Clean · Al-6063",
    purity_percentage: 98.9,
    moisture_percentage: 0.05,
    contamination_percentage: 0.15,
    material_form: "Cut Profiles (1.2m)",
    packaging_type: "Bundled Wire Bales (400 kg)",
    quantity_available: 18.0,
    quantity_unit: "MT",
    min_order_quantity: 3.0,
    unit_price: 2250.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Jebel Ali Industrial Zone",
    origin_city: "Dubai",
    origin_state: "Dubai",
    origin_country: "UAE",
    incoterms_offered: "FOB Jebel Ali Port",
    ready_for_dispatch_days: 3,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Aluminium 6063 Taste Clean",
    ai_confidence_score: 0.988,
    has_laboratory_assay: true,
    assay_lab_name: "Bureau Veritas Gulf",
    regulatory_qualification: "Standard Non-Hazardous Metal Commodity",
    images: buildStructuredGallery(
      "non-ferrous-metals",
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80",
      "Aerospace Aluminium 6063 Extrusions"
    ),
    created_at: "2026-11-02T12:00:00Z"
  },

  // 3. STAINLESS STEEL 316L
  {
    id: "lot-ss-316",
    listing_code: "LOT-2026-SS-316L",
    business_id: "biz-euro",
    business_name: "Nordic Marine & Alloy Refining NV",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-ferrous",
    subcategory_id: "sub-ss-316",
    title: "Austenitic Stainless Steel 316L Solids",
    description: "Heavy laser-cut plates and sheared solids of marine-grade AISI 316L austenitic stainless steel. High molybdenum content for superior chemical corrosion resistance. Zero carbon steel mixing.",
    grade: "ISRI 316 Solids · AISI 316L",
    purity_percentage: 98.5,
    moisture_percentage: 0.01,
    contamination_percentage: 0.10,
    material_form: "Solid Plates & Discs",
    packaging_type: "Reinforced Wooden Crates",
    quantity_available: 35.0,
    quantity_unit: "MT",
    min_order_quantity: 5.0,
    unit_price: 1650.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Antwerp Marine Terminal 410",
    origin_city: "Antwerp",
    origin_state: "Flanders",
    origin_country: "Belgium",
    incoterms_offered: "CIF Global European Ports",
    ready_for_dispatch_days: 1,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Austenitic Stainless 316L",
    ai_confidence_score: 0.991,
    has_laboratory_assay: true,
    assay_lab_name: "SGS Belgium NV",
    regulatory_qualification: "Standard Non-Hazardous Alloy",
    images: buildStructuredGallery(
      "ferrous-metals",
      "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80",
      "Austenitic Stainless Steel 316L Solids"
    ),
    created_at: "2026-11-01T15:30:00Z"
  },

  // 4. CLEAR rPET FLAKES
  {
    id: "lot-pet-076",
    listing_code: "LOT-2026-PET-076",
    business_id: "biz-eco",
    business_name: "Gujarat Circular Resins Ltd",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-polymers",
    subcategory_id: "sub-rpet-flakes",
    title: "Hot Washed Clear rPET Flakes (<25ppm PVC)",
    description: "Optical sort bottle-to-bottle food-grade clear polyester flakes. Washed at 85°C with caustic soda, friction rinsed, and air classified. Intrinsic viscosity 0.76 dl/g with ultra-low moisture.",
    grade: "IV 0.76 dl/g · Bottle-to-Bottle",
    purity_percentage: 99.4,
    moisture_percentage: 0.45,
    contamination_percentage: 0.02,
    material_form: "Clean Flakes (10-12mm)",
    packaging_type: "1000kg Lined Jumbo Bags",
    quantity_available: 42.0,
    quantity_unit: "MT",
    min_order_quantity: 10.0,
    unit_price: 1150.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Ankleshwar Polymer Hub",
    origin_city: "Ankleshwar",
    origin_state: "Gujarat",
    origin_country: "India",
    incoterms_offered: "FOB Hazira Port / Ex-Works",
    ready_for_dispatch_days: 4,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Hot Washed rPET Flakes",
    ai_confidence_score: 0.995,
    has_laboratory_assay: true,
    assay_lab_name: "CIPET Accredited Testing Lab",
    regulatory_qualification: "Food Contact Grade · REACH Compliant",
    images: buildStructuredGallery(
      "plastics-and-polymers",
      "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=1200&q=80",
      "Hot Washed Clear rPET Flakes"
    ),
    created_at: "2026-11-02T08:00:00Z"
  },

  // 5. SERVER MOTHERBOARDS & GOLD FINGER E-WASTE
  {
    id: "lot-ewaste-88",
    listing_code: "LOT-2026-EWASTE-88",
    business_id: "biz-tech",
    business_name: "Penang IT Asset Disposition & Precious Recovery",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-ewaste",
    subcategory_id: "sub-server-pcb",
    title: "Populated High-Grade Server Motherboards",
    description: "High-yield enterprise decommissioned server mainboards. De-populated of heavy steel backplates and heat sinks; populated with original BGA chips, tantalum capacitors, and gold-plated busbars. Assayed gold yield 220g/MT.",
    grade: "Tier-1 Server Grade · R2v3 Certified",
    purity_percentage: 97.5,
    moisture_percentage: 0.10,
    contamination_percentage: 0.20,
    material_form: "Rigid Circuit Boards",
    packaging_type: "Anti-Static Gaylord Carts",
    quantity_available: 5.5,
    quantity_unit: "MT",
    min_order_quantity: 1.0,
    unit_price: 18500.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Bayan Lepas Free Trade Zone",
    origin_city: "Penang",
    origin_state: "Penang",
    origin_country: "Malaysia",
    incoterms_offered: "CIF Singapore / Penang",
    ready_for_dispatch_days: 2,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Server Motherboard Gold Finger",
    ai_confidence_score: 0.982,
    has_laboratory_assay: true,
    assay_lab_name: "Intertek Malaysia ITAD Lab",
    regulatory_qualification: "R2v3 Certified · Basel Annex VIII Compliant",
    images: buildStructuredGallery(
      "electronic-waste",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      "Populated High-Grade Server Motherboards"
    ),
    created_at: "2026-11-02T16:00:00Z"
  },

  // 6. EV LITHIUM-ION BATTERY MODULES (REGULATED COMMODITY)
  {
    id: "lot-batt-ev9",
    listing_code: "LOT-2026-BATT-EV9",
    business_id: "biz-volt",
    business_name: "Voltaic Energy Storage & Battery Recycling GmbH",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-batteries",
    subcategory_id: "sub-ev-modules",
    title: "Spent Automotive Lithium-Ion EV Pack Modules",
    description: "Automotive high-voltage EV battery modules (NMC chemistry). State of Health (SOH) tested between 72% and 78%. Discharged to transport safety baseline. Certified for hydrometallurgical recycling or second-life ESS stationary storage.",
    grade: "UN 3480 Class 9 · Automotive Grade",
    purity_percentage: 96.0,
    moisture_percentage: 0.05,
    contamination_percentage: 0.10,
    material_form: "Steel Enclosed Modules",
    packaging_type: "UN Crash-Tested Steel Cages",
    quantity_available: 12.0,
    quantity_unit: "MT",
    min_order_quantity: 2.0,
    unit_price: 4800.0,
    currency: "USD",
    pricing_model: "INDEX_LINKED",
    facility_name: "Stuttgart Clean Energy Dock",
    origin_city: "Stuttgart",
    origin_state: "Baden-Württemberg",
    origin_country: "Germany",
    incoterms_offered: "FOB Hamburg Port / ADR Road Transport",
    ready_for_dispatch_days: 5,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "NMC Lithium-Ion EV Battery Module",
    ai_confidence_score: 0.978,
    has_laboratory_assay: true,
    assay_lab_name: "TÜV SÜD Battery Testing Center",
    regulatory_qualification: "UN 3480 Class 9 Hazardous Cargo Certified",
    safety_transport_classification: "ADR Class 9 · Packaging Group II",
    images: buildStructuredGallery(
      "batteries-and-energy-storage",
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
      "Spent Automotive Lithium-Ion EV Modules"
    ),
    created_at: "2026-11-02T14:00:00Z"
  },

  // 7. OCC 11 CARDBOARD BALES
  {
    id: "lot-occ-11",
    listing_code: "LOT-2026-OCC-110",
    business_id: "biz-pulp",
    business_name: "Thames Valley Recycled Paper & Pulp Mills",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-paper-packaging",
    subcategory_id: "sub-occ-bales",
    title: "Old Corrugated Cardboard Bales (OCC 11 Export Grade)",
    description: "Double-sorted post-consumer and supermarket corrugated cardboard boxes. Free from wax, bitumen, plastic liners, and metal strapping. Compressed in high-density hydraulic continuous bales.",
    grade: "ISRI Grade 11 · Double Sorted OCC",
    purity_percentage: 98.8,
    moisture_percentage: 8.5,
    contamination_percentage: 0.8,
    material_form: "Hydraulic Wire-Tied Bales",
    packaging_type: "Export Wire-Strapped Bales (1 MT)",
    quantity_available: 85.0,
    quantity_unit: "MT",
    min_order_quantity: 20.0,
    unit_price: 195.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Tilbury Port Logistics Park",
    origin_city: "London",
    origin_state: "Essex",
    origin_country: "United Kingdom",
    incoterms_offered: "FOB Tilbury / CIF Global",
    ready_for_dispatch_days: 2,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "OCC Grade 11 Bales",
    ai_confidence_score: 0.993,
    has_laboratory_assay: true,
    assay_lab_name: "Smithers Pira Fibre Laboratory",
    regulatory_qualification: "Standard Paper & Packaging Commodity",
    images: buildStructuredGallery(
      "paper-and-fibre",
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80",
      "Old Corrugated Cardboard Bales (OCC 11)"
    ),
    created_at: "2026-11-01T11:00:00Z"
  },

  // 8. LOW-IRON FLOAT GLASS CULLET
  {
    id: "lot-glass-44",
    listing_code: "LOT-2026-GLASS-44",
    business_id: "biz-silica",
    business_name: "Flanders Circular Glass & Silica BV",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-glass",
    subcategory_id: "sub-flint-cullet",
    title: "Low-Iron Float Glass Cullet (SiO₂ 72.5%)",
    description: "Clean crushed architectural low-iron float glass. Ultra-low iron (Fe₂O₃ < 0.015%), perfectly suited for specialty solar glass manufacturing and high-end container batching.",
    grade: "ISRI Flint Silica · Low-Iron",
    purity_percentage: 99.2,
    moisture_percentage: 0.15,
    contamination_percentage: 0.05,
    material_form: "Crushed Aggregate (10-25mm)",
    packaging_type: "Bulk Tipper / 1.5MT Jumbo Bags",
    quantity_available: 120.0,
    quantity_unit: "MT",
    min_order_quantity: 25.0,
    unit_price: 145.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Ghent Glass Port Yard",
    origin_city: "Ghent",
    origin_state: "East Flanders",
    origin_country: "Belgium",
    incoterms_offered: "FOB Ghent / CIF Rotterdam",
    ready_for_dispatch_days: 1,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Silica Glass Cullet",
    ai_confidence_score: 0.989,
    has_laboratory_assay: true,
    assay_lab_name: "VITO Materials Verification",
    regulatory_qualification: "Standard Inert Mineral Commodity",
    images: buildStructuredGallery(
      "glass-and-ceramics",
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
      "Low-Iron Float Glass Cullet"
    ),
    created_at: "2026-11-01T09:00:00Z"
  },

  // 9. TITANIUM HEAT EXCHANGER SURPLUS TUBING
  {
    id: "lot-ti-mro",
    listing_code: "LOT-2026-SURP-091",
    business_id: "biz-surplus",
    business_name: "Rotterdam Marine MRO & Mechanical Surplus",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-surplus",
    subcategory_id: "sub-titanium-tubing",
    title: "Surplus Seamless Titanium Heat Exchanger Tubing",
    description: "Unused factory crated seamless Grade 2 titanium tubing (ASTM B338). Preserved with end caps and desiccants. Complete with original 3.1 mill test certificates and ultrasonic test reports.",
    grade: "ASTM B338 Grade 2 · MTR 3.1",
    purity_percentage: 99.5,
    moisture_percentage: 0.0,
    contamination_percentage: 0.0,
    material_form: "Seamless Tubing (6.0m)",
    packaging_type: "Vapor-Sealed Wooden Crates",
    quantity_available: 1.0,
    quantity_unit: "Lot (6 MT)",
    min_order_quantity: 1.0,
    unit_price: 14500.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Europoort Logistics Yard",
    origin_city: "Rotterdam",
    origin_state: "South Holland",
    origin_country: "Netherlands",
    incoterms_offered: "FOB Rotterdam",
    ready_for_dispatch_days: 2,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Titanium Tubing Surplus",
    ai_confidence_score: 0.992,
    has_laboratory_assay: true,
    assay_lab_name: "DNV GL Netherlands",
    regulatory_qualification: "MTR EN 10204 3.1 Certified Surplus",
    images: buildStructuredGallery(
      "industrial-surplus",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "Seamless Titanium Heat Exchanger Tubing"
    ),
    created_at: "2026-11-02T18:00:00Z"
  },

  // 10. RECLAIMED TENSILE REBAR Fe 500D
  {
    id: "lot-rebar-500",
    listing_code: "LOT-2026-REBAR-500",
    business_id: "biz-steel",
    business_name: "Surat Structural Recycling & Rolling Mills",
    business_verification: "VERIFIED_GSTIN",
    category_id: "cat-construction",
    subcategory_id: "sub-rebar",
    title: "Reclaimed Tensile Steel Rebar (Fe 500D)",
    description: "Reclaimed straightened high-yield deformed structural steel reinforcement bars (16mm and 20mm). Chemically assayed for carbon equivalent (CE &lt; 0.42%) and yield strength exceeding 500 MPa.",
    grade: "IS 1786 Fe 500D · Rebar",
    purity_percentage: 98.9,
    moisture_percentage: 0.05,
    contamination_percentage: 0.15,
    material_form: "Straightened Structural Bars",
    packaging_type: "Steel Strapped Bundles (6m)",
    quantity_available: 65.0,
    quantity_unit: "MT",
    min_order_quantity: 10.0,
    unit_price: 490.0,
    currency: "USD",
    pricing_model: "FIXED_SPOT",
    facility_name: "Hazira Structural Steel Yard",
    origin_city: "Surat",
    origin_state: "Gujarat",
    origin_country: "India",
    incoterms_offered: "FOB Hazira / Ex-Works",
    ready_for_dispatch_days: 2,
    status: "active",
    is_demo_seed: true,
    ai_verified: true,
    ai_predicted_material: "Structural Rebar Fe 500D",
    ai_confidence_score: 0.985,
    has_laboratory_assay: true,
    assay_lab_name: "NABL Accredited Metallurgy Lab",
    regulatory_qualification: "Standard Construction Steel Commodity",
    images: buildStructuredGallery(
      "construction-and-demolition",
      "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=1200&q=80",
      "Reclaimed Tensile Steel Rebar Fe 500D"
    ),
    created_at: "2026-11-01T14:00:00Z"
  }
];

export async function fetchCategories(): Promise<Category[]> {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(`${API_BASE}/materials/categories`, { 
      cache: "no-store",
      signal: controller.signal 
    });
    clearTimeout(id);
    if (!res.ok) throw new Error("Failed to fetch categories");
    const data = await res.json();
    const sourceData = data && data.length > 0 ? data : FALLBACK_CATEGORIES;
    return sourceData.map((cat: any) => {
      const catalogItem = INDUSTRIAL_MATERIAL_CATALOG.find(
        (c) => c.slug === cat.slug || c.id === cat.id || c.name.toLowerCase() === (cat.name || "").toLowerCase()
      );
      return {
        ...cat,
        heroImage: cat.heroImage || catalogItem?.heroImage || INDUSTRIAL_MATERIAL_CATALOG[0].heroImage,
        textureImage: cat.textureImage || catalogItem?.textureImage || INDUSTRIAL_MATERIAL_CATALOG[0].textureImage,
        regulatoryQualification: cat.regulatoryQualification || catalogItem?.regulatoryQualification || "ISRI Circular Standard",
        colorAccent: cat.colorAccent || catalogItem?.colorAccent || "#D97253",
        subcategories: (cat.subcategories && cat.subcategories.length > 0) ? cat.subcategories : (catalogItem?.subcategories || [])
      };
    });
  } catch (err) {
    return FALLBACK_CATEGORIES;
  }
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await fetchCategories();
  return categories.find((c) => c.slug === slug || c.id === slug) || null;
}

export async function fetchListings(params: Record<string, any> = {}): Promise<Listing[]> {
  let allItems = [...FALLBACK_LISTINGS];
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2000);
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/listings?${query}`, { 
      cache: "no-store",
      signal: controller.signal 
    });
    clearTimeout(id);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const enriched = data.map((item: any) => ({
          ...item,
          images: (item.images && item.images.length >= 4)
            ? item.images
            : buildStructuredGallery(item.category_id || "non-ferrous-metals", item.images?.[0]?.image_url || "", item.title)
        }));
        const existingIds = new Set(enriched.map((x: any) => x.id));
        allItems = [...enriched, ...FALLBACK_LISTINGS.filter((f) => !existingIds.has(f.id))];
      }
    }
  } catch (err) {
    // fallback to FALLBACK_LISTINGS
  }

  let result = allItems;
  if (params.category) {
    const cat = params.category.toLowerCase();
    result = result.filter((l) => 
      (l.category_id && l.category_id.toLowerCase().includes(cat)) || 
      (l.title && l.title.toLowerCase().includes(cat)) ||
      (l.grade && l.grade.toLowerCase().includes(cat))
    );
  }
  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter((l) => 
      (l.title && l.title.toLowerCase().includes(q)) || 
      (l.grade && l.grade.toLowerCase().includes(q)) || 
      (l.origin_city && l.origin_city.toLowerCase().includes(q))
    );
  }
  if (params.limit && typeof params.limit === "number") {
    result = result.slice(0, params.limit);
  }
  return result;
}

export async function fetchListingById(id: string): Promise<Listing | null> {
  const localMatch = FALLBACK_LISTINGS.find((l) => l.id === id || l.listing_code === id);
  if (localMatch) {
    return localMatch;
  }
  try {
    const controller = new AbortController();
    const tId = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(`${API_BASE}/listings/${id}`, { 
      cache: "no-store",
      signal: controller.signal 
    });
    clearTimeout(tId);
    if (!res.ok) throw new Error("Failed to fetch listing");
    const data = await res.json();
    if (data && (!data.images || data.images.length < 4)) {
      data.images = buildStructuredGallery(data.category_id || "non-ferrous-metals", data.images?.[0]?.image_url || "", data.title);
    }
    return data;
  } catch (err) {
    return FALLBACK_LISTINGS[0];
  }
}

export async function fetchAnalyticsSummary(): Promise<any> {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(`${API_BASE}/analytics/summary`, { 
      cache: "no-store",
      signal: controller.signal 
    });
    clearTimeout(id);
    if (!res.ok) throw new Error("Failed to fetch analytics");
    return await res.json();
  } catch (err) {
    return {
      active_listings_count: 48,
      verified_enterprises_count: 126,
      total_material_traded_mt: 14820.0,
      total_gmv_usd: 8425000.0,
      total_co2_abated_mt: 31122.0
    };
  }
}
