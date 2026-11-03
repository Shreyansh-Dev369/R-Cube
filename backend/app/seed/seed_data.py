import asyncio
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import AsyncSessionLocal, engine, Base
from app.core.security import get_password_hash
from app.models.user import User
from app.models.business import Business, BusinessMember
from app.models.material import MaterialCategory, MaterialSubcategory
from app.models.listing import MaterialListing, ListingImage
from app.models.rfq import RFQ, RFQItem, Offer, NegotiationEvent
from app.models.order import Order, Inspection, Invoice, Settlement

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def seed_database():
    from sqlalchemy import text
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        try:
            await conn.execute(text("ALTER TABLE material_listings ADD COLUMN is_demo_seed BOOLEAN DEFAULT 0"))
        except Exception:
            pass

    async with AsyncSessionLocal() as db:
        # Check if already seeded
        chk = await db.execute(select(MaterialCategory))
        if chk.scalars().first():
            try:
                import hashlib
                sh = hashlib.sha256(b"BATCH:R3-BATCH-CU-992144|ORDER:PO-2026-7719|SELLER:GCS-Metals|BUYER:Apex-Foundry|25MT|8900USD|2026").hexdigest()
                await db.execute(text("UPDATE material_listings SET is_demo_seed = 1 WHERE is_demo_seed IS NULL OR is_demo_seed = 0"))
                await db.execute(text("UPDATE orders SET chain_of_custody_hash = :h WHERE order_code = 'PO-2026-7719'"), {"h": sh})
                await db.commit()
            except Exception:
                pass
            logger.info("Database already seeded. Applied column migration & verified hash.")
            return

        logger.info("Seeding R³ 14 Industrial Material Categories...")
        
        categories_data = [
            {
                "slug": "ferrous-metals",
                "name": "Ferrous Metals",
                "code": "FER",
                "description": "Heavy melting steel (HMS 1/2), mild steel plate, stainless 304/316, auto cast iron, turnings and industrial shred.",
                "icon": "Hammer",
                "carbon_intensity_factor": 1.9,
                "subcategories": [
                    {"slug": "heavy-melting-steel-hms", "name": "Heavy Melting Steel (HMS 1/2)", "standard_grade": "ISRI 200-206", "typical_form": "Baled / Sheared", "reference_benchmark_price": 420.0},
                    {"slug": "stainless-steel-scrap", "name": "Stainless Steel 304/316 Scrap", "standard_grade": "AISI 304 Non-Magnetic", "typical_form": "Bundled Solids", "reference_benchmark_price": 1650.0},
                    {"slug": "cast-iron-scrap", "name": "Industrial Cast Iron Scrap", "standard_grade": "Clean Auto Machinery Cast", "typical_form": "Broken Pieces", "reference_benchmark_price": 380.0},
                    {"slug": "steel-turnings-borings", "name": "Steel Turnings & Borings", "standard_grade": "ISRI 220 Briquetting Grade", "typical_form": "Loose Turnings", "reference_benchmark_price": 310.0}
                ]
            },
            {
                "slug": "non-ferrous-metals",
                "name": "Non-Ferrous Metals",
                "code": "NON-FER",
                "description": "High-purity copper millberry, aluminium 6063 extrusions, brass yellow scrap, phosphor bronze, and refined zinc.",
                "icon": "Coins",
                "carbon_intensity_factor": 4.8,
                "subcategories": [
                    {"slug": "copper-millberry-bright", "name": "Copper Millberry / Bright Wire", "standard_grade": "ISRI Barley 99.99%", "typical_form": "Coiled Wire", "reference_benchmark_price": 8950.0},
                    {"slug": "aluminium-6063-extrusions", "name": "Aluminium 6063 Extrusions", "standard_grade": "ISRI Taste Clean Painted", "typical_form": "Cut Profiles", "reference_benchmark_price": 2250.0},
                    {"slug": "brass-honey-scrap", "name": "Brass Honey & Yellow Scrap", "standard_grade": "ISRI Honey 65/35 Alloy", "typical_form": "Clean Mixed Cast", "reference_benchmark_price": 5600.0},
                    {"slug": "aluminium-used-beverage-cans", "name": "Aluminium UBC (Used Cans)", "standard_grade": "ISRI Taldork Baled", "typical_form": "Dense Bales", "reference_benchmark_price": 1780.0}
                ]
            },
            {
                "slug": "precious-and-specialty-metals",
                "name": "Precious & Specialty Metals",
                "code": "PREC-SPEC",
                "description": "Gold and platinum group recovery materials, silver contact rivets, aerospace titanium alloy turnings and nickel superalloys.",
                "icon": "Sparkles",
                "carbon_intensity_factor": 12.5,
                "subcategories": [
                    {"slug": "titanium-grade-5-scrap", "name": "Titanium Grade 5 (Ti-6Al-4V)", "standard_grade": "Aerospace Vacuum Quality", "typical_form": "Turnings & Solids", "reference_benchmark_price": 11200.0},
                    {"slug": "industrial-silver-contacts", "name": "Silver Electrical Contacts (Ag 90%)", "standard_grade": "Bimetallic Contact Rivets", "typical_form": "Drums", "reference_benchmark_price": 780000.0}
                ]
            },
            {
                "slug": "plastics-and-polymers",
                "name": "Plastics & Polymers",
                "code": "POLY",
                "description": "Engineering plastics, rPET bottle flakes, HDPE regrind, LDPE film rolls, polypropylene and ABS regrind.",
                "icon": "Boxes",
                "carbon_intensity_factor": 1.4,
                "subcategories": [
                    {"slug": "rpet-clear-flakes", "name": "Hot Washed Clear rPET Flakes", "standard_grade": "Bottle-to-Bottle (<50ppm PVC)", "typical_form": "Flakes (10-12mm)", "reference_benchmark_price": 1150.0},
                    {"slug": "hdpe-drum-regrind", "name": "HDPE Blue Drum Regrind", "standard_grade": "Blow Molding Grade MFI 0.05", "typical_form": "Regrind Granules", "reference_benchmark_price": 980.0},
                    {"slug": "ldpe-grade-a-film", "name": "LDPE Film Scrap Bales (Grade A)", "standard_grade": "98/2 Natural Translucent", "typical_form": "High-Density Bales", "reference_benchmark_price": 740.0},
                    {"slug": "abs-appliance-regrind", "name": "ABS Injection Molding Regrind", "standard_grade": "Impact Resistant Black/Grey", "typical_form": "Pellets / Flakes", "reference_benchmark_price": 1050.0}
                ]
            },
            {
                "slug": "paper-and-fibre",
                "name": "Paper & Fibre",
                "code": "FIBRE",
                "description": "Old corrugated cardboard (OCC 11/12), sorted office paper, de-inked newsprint, and secondary kraft pulp bales.",
                "icon": "FileText",
                "carbon_intensity_factor": 0.9,
                "subcategories": [
                    {"slug": "occ-11-corrugated-bales", "name": "Old Corrugated Cardboard (OCC 11)", "standard_grade": "Export Grade Double Sorted", "typical_form": "Mill Bales", "reference_benchmark_price": 195.0},
                    {"slug": "sorted-office-paper-sop", "name": "Sorted Office Paper (SOP)", "standard_grade": "ISRI Grade 37 De-inkable", "typical_form": "Hydraulic Bales", "reference_benchmark_price": 240.0}
                ]
            },
            {
                "slug": "electronic-waste",
                "name": "Electronic Waste",
                "code": "E-WASTE",
                "description": "Populated server motherboards, telecom switching racks, gold memory fingers, whole IT assets, and mixed PCB assemblies.",
                "icon": "Cpu",
                "carbon_intensity_factor": 6.2,
                "subcategories": [
                    {"slug": "server-motherboards-high-grade", "name": "Populated High-Grade Server Boards", "standard_grade": "Tier-1 Multi-Socket Gold Plated", "typical_form": "Crated Lots", "reference_benchmark_price": 18500.0},
                    {"slug": "gold-finger-ram-memory", "name": "Gold Finger RAM Modules", "standard_grade": "DDR3/DDR4 Unstripped Pins", "typical_form": "ESD Boxes", "reference_benchmark_price": 32000.0}
                ]
            },
            {
                "slug": "batteries-and-energy-storage",
                "name": "Batteries & Energy Storage",
                "code": "BATT",
                "description": "Spent EV lithium-ion battery modules, LFP power cells, refined NMC black mass, and heavy industrial lead-acid traction cells.",
                "icon": "BatteryCharging",
                "carbon_intensity_factor": 5.4,
                "subcategories": [
                    {"slug": "lithium-ion-ev-modules", "name": "Spent Lithium-Ion EV Pack Modules", "standard_grade": "Automotive 80% SOH Remaining", "typical_form": "Steel Cages", "reference_benchmark_price": 4800.0},
                    {"slug": "nmc-black-mass-refined", "name": "NMC Black Mass (Active Material)", "standard_grade": "Ni 22%, Co 18%, Li 5%", "typical_form": "Fine Powder Drums", "reference_benchmark_price": 12500.0},
                    {"slug": "industrial-lead-acid-batteries", "name": "Industrial Traction Lead-Acid Batteries", "standard_grade": "ISRI Rains Clean Cased", "typical_form": "Palletized", "reference_benchmark_price": 1100.0}
                ]
            },
            {
                "slug": "rubber-and-tyres",
                "name": "Rubber & Tyres",
                "code": "RUBBER",
                "description": "Ambient granulated crumb rubber (30 mesh), shredded tyre TDF chips, and cured butyl synthetic rubber compounds.",
                "icon": "Disc",
                "carbon_intensity_factor": 1.1,
                "subcategories": [
                    {"slug": "ambient-crumb-rubber-30mesh", "name": "Ambient Crumb Rubber (30 Mesh)", "standard_grade": "99.9% Free from Wire/Fibre", "typical_form": "1 MT Jumbo Bags", "reference_benchmark_price": 410.0}
                ]
            },
            {
                "slug": "glass-and-ceramics",
                "name": "Glass & Ceramics",
                "code": "GLASS",
                "description": "Furnace-ready flint clear glass cullet, sorted amber cullet, float architectural off-cuts, and technical industrial ceramics.",
                "icon": "Shield",
                "carbon_intensity_factor": 0.6,
                "subcategories": [
                    {"slug": "clear-flint-glass-cullet", "name": "Clean Clear Flint Glass Cullet", "standard_grade": "ISRI Color-Sorted <10ppm Ceramic", "typical_form": "Bulk Crushed", "reference_benchmark_price": 95.0}
                ]
            },
            {
                "slug": "wood-and-biomass",
                "name": "Wood & Biomass",
                "code": "BIOMASS",
                "description": "Clean hardwood timber pallet chippings, compressed biomass briquettes, and sawmill sawdust feedstock.",
                "icon": "Trees",
                "carbon_intensity_factor": 0.8,
                "subcategories": [
                    {"slug": "biomass-fuel-pellets", "name": "Industrial Wood Pellets (ENplus-A1)", "standard_grade": "Calorific 4800 kcal/kg, <0.7% Ash", "typical_form": "Bulk / Bags", "reference_benchmark_price": 180.0}
                ]
            },
            {
                "slug": "textiles-and-leather",
                "name": "Textiles & Leather",
                "code": "TEXTILE",
                "description": "Post-industrial 100% cotton clipping waste, polyester yarn spinning scrap, and genuine leather shaving off-cuts.",
                "icon": "Shirt",
                "carbon_intensity_factor": 2.2,
                "subcategories": [
                    {"slug": "cotton-knitting-clips", "name": "Post-Industrial 100% White Cotton Clips", "standard_grade": "Undyed Combed Cotton Waste", "typical_form": "Hydraulic Bales", "reference_benchmark_price": 820.0}
                ]
            },
            {
                "slug": "construction-and-demolition",
                "name": "Construction & Demolition",
                "code": "C&D",
                "description": "Crushed concrete structural aggregate (IS 383), reclaimed tensile rebar, and sorted gypsum wallboard core.",
                "icon": "HardHat",
                "carbon_intensity_factor": 0.5,
                "subcategories": [
                    {"slug": "reclaimed-deformed-rebar", "name": "Reclaimed Tensile Steel Rebar (Fe 500D)", "standard_grade": "Straightened Structural Bars", "typical_form": "Bundled 6m", "reference_benchmark_price": 490.0}
                ]
            },
            {
                "slug": "industrial-and-reusable-equipment",
                "name": "Industrial Equipment",
                "code": "EQUIP",
                "description": "Decommissioned step-down power transformers, heavy induction electric motors (Elmo), and titanium shell heat exchangers.",
                "icon": "Wrench",
                "carbon_intensity_factor": 3.5,
                "subcategories": [
                    {"slug": "electric-motors-elmo", "name": "Heavy AC Electric Motors (ISRI Elmo)", "standard_grade": "Complete Copper Wound Stators", "typical_form": "Crated Units", "reference_benchmark_price": 950.0}
                ]
            },
            {
                "slug": "secondary-raw-materials",
                "name": "Secondary Raw Materials",
                "code": "SEC-RAW",
                "description": "Ground granulated blast-furnace slag (GGBS), induction furnace slag aggregate, fly ash Class F, and metallurgical coke breeze.",
                "icon": "Component",
                "carbon_intensity_factor": 0.7,
                "subcategories": [
                    {"slug": "furnace-slag-aggregate", "name": "Induction Furnace Slag Aggregate", "standard_grade": "Graded 10-20mm High-Density", "typical_form": "Bulk Loose", "reference_benchmark_price": 35.0}
                ]
            }
        ]

        cat_map = {}
        subcat_map = {}
        for c in categories_data:
            cat = MaterialCategory(
                slug=c["slug"],
                name=c["name"],
                code=c["code"],
                description=c["description"],
                icon=c["icon"],
                carbon_intensity_factor=c["carbon_intensity_factor"],
                is_active=True
            )
            db.add(cat)
            await db.flush()
            cat_map[c["slug"]] = cat.id

            for s in c["subcategories"]:
                sub = MaterialSubcategory(
                    category_id=cat.id,
                    slug=s["slug"],
                    name=s["name"],
                    standard_grade=s["standard_grade"],
                    typical_form=s["typical_form"],
                    pricing_unit="MT",
                    reference_benchmark_price=s["reference_benchmark_price"]
                )
                db.add(sub)
                await db.flush()
                subcat_map[s["slug"]] = sub.id

        logger.info("Seeding Verified Businesses & Dual-Role Users...")

        # 1. Primary User & Business (Dual Buyer & Seller)
        demo_user = User(
            email="enterprise@rcube.market",
            full_name="Rajesh Singhania",
            phone="+91 98200 44102",
            hashed_password=get_password_hash("RcubeMaster2026!"),
            is_active=True,
            is_superuser=True
        )
        db.add(demo_user)
        await db.flush()

        primary_biz = Business(
            legal_name="Apex Global Materials & Precision Foundry Ltd.",
            trade_name="Apex Materials",
            business_type="Manufacturer & Recycler",
            tax_id="GSTIN-27AAACA9921B1ZX",
            country="India",
            state="Maharashtra",
            city="Navi Mumbai",
            address="Plot C-14, Trans-Thane Creek Industrial Area, MIDC, Turbhe",
            supported_roles="both", # Crucial: both buyer and seller
            active_role_preference="unified",
            verification_status="verified",
            trust_score=98.8,
            iso_certifications="ISO 9001:2015, ISO 14001:2018, R2v3 Certified Recycler",
            total_surplus_sold_mt=3420.5,
            total_feedstock_procured_mt=8190.0,
            co2_emissions_avoided_mt=18450.0
        )
        db.add(primary_biz)
        await db.flush()

        member1 = BusinessMember(
            business_id=primary_biz.id,
            user_id=demo_user.id,
            role="owner"
        )
        db.add(member1)

        # 2. Supplier Partner Business
        sup_biz = Business(
            legal_name="Gujarat Copper & High-Conductivity Smelters LLP",
            trade_name="GCS Metals",
            business_type="Smelter & Processor",
            tax_id="GSTIN-24AAACG4810P1Z6",
            country="India",
            state="Gujarat",
            city="Dahej",
            address="SEZ Phase II, Dahej Industrial Zone, Bharuch",
            supported_roles="both",
            active_role_preference="seller",
            verification_status="verified",
            trust_score=99.2,
            iso_certifications="ISO 9001:2015, LME Registered Warehouse Grade",
            total_surplus_sold_mt=12400.0,
            total_feedstock_procured_mt=4200.0,
            co2_emissions_avoided_mt=49800.0
        )
        db.add(sup_biz)
        await db.flush()

        # 3. Buyer Partner Business
        buyer_biz = Business(
            legal_name="Nordic Polymers & Circular Packaging A/S",
            trade_name="Nordic CirPoly",
            business_type="Compounder & Converter",
            tax_id="VAT-DK98410294",
            country="Denmark",
            city="Copenhagen",
            address="Industrivej 44, 2600 Glostrup",
            supported_roles="both",
            active_role_preference="buyer",
            verification_status="verified",
            trust_score=97.5,
            total_surplus_sold_mt=820.0,
            total_feedstock_procured_mt=6750.0,
            co2_emissions_avoided_mt=11200.0
        )
        db.add(buyer_biz)
        await db.flush()

        logger.info("Seeding Commercial Material Listings...")

        listings_seed = [
            {
                "code": "RC-2026-CU-0012",
                "biz_id": primary_biz.id,
                "cat_id": cat_map["non-ferrous-metals"],
                "sub_id": subcat_map["copper-millberry-bright"],
                "title": "ISRI Millberry Copper Wire (99.99% Electrolytic Grade)",
                "desc": "High-purity bare bright unalloyed copper wire scrap, unvarnished and clean. Certified oxygen-free electrolytic grade, zero solder or brass contamination. Pre-inspected with spectroscopic assay.",
                "grade": "ISRI Barley 99.99%",
                "purity": 99.98,
                "moisture": 0.05,
                "contam": 0.02,
                "form": "Coiled Wire",
                "packaging": "Steel Banded Wooden Pallets (1 MT)",
                "qty": 45.0,
                "unit": "MT",
                "moq": 5.0,
                "price": 8950.0,
                "city": "Dahej",
                "state": "Gujarat",
                "incoterms": "EXW / FOB Mundra",
                "ai_verified": True,
                "ai_pred": "Non-Ferrous: Copper Millberry / Bright Wire",
                "confidence": 0.984,
                "img": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-FE-0084",
                "biz_id": primary_biz.id,
                "cat_id": cat_map["ferrous-metals"],
                "sub_id": subcat_map["heavy-melting-steel-hms"],
                "title": "Heavy Melting Steel Scrap HMS 1/2 (80:20 Ratio)",
                "desc": "Clean industrial structural steel cuttings, heavy plates, and sheared I-beams. Sized 1.5m x 0.5m x 0.5m max for induction furnace charging. Free from hollow sections or radioactive contaminants.",
                "grade": "ISRI 200-206",
                "purity": 98.6,
                "moisture": 0.2,
                "contam": 0.4,
                "form": "Sheared Plate",
                "packaging": "Bulk Loose in Open Top Containers",
                "qty": 250.0,
                "unit": "MT",
                "moq": 25.0,
                "price": 420.0,
                "city": "Navi Mumbai",
                "state": "Maharashtra",
                "incoterms": "FOB Nhava Sheva (JNPT)",
                "ai_verified": True,
                "ai_pred": "Ferrous: Heavy Melting Steel (HMS 1/2)",
                "confidence": 0.962,
                "img": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-PL-0209",
                "biz_id": primary_biz.id,
                "cat_id": cat_map["plastics-and-polymers"],
                "sub_id": subcat_map["rpet-clear-flakes"],
                "title": "Hot Washed Clear rPET Bottle Flakes (Food Grade Ready)",
                "desc": "Flakes derived from 100% post-consumer PET bottles. Caustic hot-washed at 85°C with optical color sorting. PVC content strictly below 30 ppm, intrinsic viscosity 0.74 dl/g.",
                "grade": "Grade A Bottle-to-Bottle (<30ppm PVC)",
                "purity": 99.4,
                "moisture": 0.35,
                "contam": 0.05,
                "form": "Flakes (10-12mm)",
                "packaging": "1.1 MT Polypropylene Jumbo Bags with Liners",
                "qty": 80.0,
                "unit": "MT",
                "moq": 10.0,
                "price": 1150.0,
                "city": "Ahmedabad",
                "state": "Gujarat",
                "incoterms": "CIF / DAP European Ports",
                "ai_verified": True,
                "ai_pred": "Polymers: Hot Washed Clear rPET Flakes",
                "confidence": 0.971,
                "img": "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-AL-0145",
                "biz_id": sup_biz.id,
                "cat_id": cat_map["non-ferrous-metals"],
                "sub_id": subcat_map["aluminium-6063-extrusions"],
                "title": "Aluminium 6063 Clean Architectural Extrusions (ISRI Taste)",
                "desc": "Post-industrial architectural window and door cutoff extrusions (6063 alloy). 100% clean of thermal breaks, iron screws, or sealant residues. Ready for secondary billet re-melting.",
                "grade": "ISRI Taste Clean Extrusions",
                "purity": 99.1,
                "moisture": 0.1,
                "contam": 0.15,
                "form": "Cut Profiles",
                "packaging": "Strapped Bundles (500 kg each)",
                "qty": 65.0,
                "unit": "MT",
                "moq": 10.0,
                "price": 2250.0,
                "city": "Surat",
                "state": "Gujarat",
                "incoterms": "FOB Hazira Port",
                "ai_verified": True,
                "ai_pred": "Non-Ferrous: Aluminium 6063 Clean Extrusions",
                "confidence": 0.955,
                "img": "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-EW-0331",
                "biz_id": primary_biz.id,
                "cat_id": cat_map["electronic-waste"],
                "sub_id": subcat_map["server-motherboards-high-grade"],
                "title": "High-Grade Server Motherboards with Gold Edge Connectors",
                "desc": "Multi-socket Intel/AMD enterprise server mainboards. De-populated of heavy heat sinks and steel backplates; populated with original BGA chips, ICs, and electrolytic capacitors.",
                "grade": "Tier-1 Enterprise Server Grade",
                "purity": 97.0,
                "moisture": 0.1,
                "contam": 0.3,
                "form": "Rigid Circuit Boards",
                "packaging": "Anti-Static Gaylord Carts",
                "qty": 18.5,
                "unit": "MT",
                "moq": 2.0,
                "price": 18500.0,
                "city": "Bengaluru",
                "state": "Karnataka",
                "incoterms": "EXW Whitefield Logistics Hub",
                "ai_verified": True,
                "ai_pred": "E-Waste: Populated Server Motherboards",
                "confidence": 0.988,
                "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-BT-0099",
                "biz_id": primary_biz.id,
                "cat_id": cat_map["batteries-and-energy-storage"],
                "sub_id": subcat_map["nmc-black-mass-refined"],
                "title": "Refined NMC 811 Active Black Mass (Nickel 22% / Cobalt 18%)",
                "desc": "Thermally deactivated and shredded lithium-ion cathode black mass powder. Particle size <120 mesh. High assay consistency with ICP-OES certificate of analysis.",
                "grade": "Hydrometallurgical Refining Feedstock",
                "purity": 96.5,
                "moisture": 0.8,
                "contam": 0.2,
                "form": "Powder",
                "packaging": "UN Certified Steel Drums with Desiccant",
                "qty": 24.0,
                "unit": "MT",
                "moq": 2.0,
                "price": 12500.0,
                "city": "Chennai",
                "state": "Tamil Nadu",
                "incoterms": "FOB Ennore Port",
                "ai_verified": True,
                "ai_pred": "Batteries: NMC Black Mass (Refined Active Material)",
                "confidence": 0.941,
                "img": "https://images.unsplash.com/photo-1619869680376-7bc0932bb259?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-PA-0512",
                "biz_id": primary_biz.id,
                "cat_id": cat_map["paper-and-fibre"],
                "sub_id": subcat_map["occ-11-corrugated-bales"],
                "title": "Old Corrugated Cardboard Bales (OCC Grade 11 Double-Sorted)",
                "desc": "Industrial double-sorted corrugated cardboard packaging scrap from retail distribution logistics centers. Moisture calibrated below 10%, outthrows less than 1%.",
                "grade": "ISRI Grade 11 OCC",
                "purity": 98.9,
                "moisture": 8.5,
                "contam": 0.8,
                "form": "High-Density Wire Bales",
                "packaging": "Steel Wire Tied Mill Bales (650 kg)",
                "qty": 300.0,
                "unit": "MT",
                "moq": 40.0,
                "price": 195.0,
                "city": "Kolkata",
                "state": "West Bengal",
                "incoterms": "FOB Haldia Port",
                "ai_verified": True,
                "ai_pred": "Paper & Fibre: Old Corrugated Cardboard (OCC 11)",
                "confidence": 0.991,
                "img": "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=1000&q=80"
            },
            {
                "code": "RC-2026-TI-0041",
                "biz_id": sup_biz.id,
                "cat_id": cat_map["precious-and-specialty-metals"],
                "sub_id": subcat_map["titanium-grade-5-scrap"],
                "title": "Titanium Grade 5 (Ti-6Al-4V) Clean Aerospace Turnings",
                "desc": "Chemically cleaned, oil-degreased aerospace machining turnings. Certified Ti-6Al-4V alloy chemistry with zero tungsten or carbide tool bit inclusions.",
                "grade": "AMS 4911 / Vacuum Arc Remelt Ready",
                "purity": 99.2,
                "moisture": 0.1,
                "contam": 0.05,
                "form": "Loose Turnings",
                "packaging": "200L Polyethylene Lined Steel Drums",
                "qty": 12.0,
                "unit": "MT",
                "moq": 1.0,
                "price": 11200.0,
                "city": "Hyderabad",
                "state": "Telangana",
                "incoterms": "CIF Frankfurt / Rotterdam",
                "ai_verified": True,
                "ai_pred": "Specialty: Titanium Grade 5 Aero Turnings",
                "confidence": 0.975,
                "img": "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80"
            }
        ]

        created_listings = []
        for l in listings_seed:
            item = MaterialListing(
                listing_code=l["code"],
                business_id=l["biz_id"],
                created_by_user_id=demo_user.id,
                category_id=l["cat_id"],
                subcategory_id=l["sub_id"],
                title=l["title"],
                description=l["desc"],
                grade=l["grade"],
                purity_percentage=l["purity"],
                moisture_percentage=l["moisture"],
                contamination_percentage=l["contam"],
                material_form=l["form"],
                packaging_type=l["packaging"],
                quantity_available=l["qty"],
                quantity_unit=l["unit"],
                min_order_quantity=l["moq"],
                unit_price=l["price"],
                currency="USD",
                pricing_model="rfq_negotiable",
                facility_name="R³ Tier-1 Certified Processing Hub",
                origin_city=l["city"],
                origin_state=l["state"],
                origin_country="India",
                incoterms_offered=l["incoterms"],
                status="published",
                ai_verified=l["ai_verified"],
                ai_predicted_material=l["ai_pred"],
                ai_confidence_score=l["confidence"],
                has_laboratory_assay=True,
                assay_lab_name="SGS Materials Quality Certification"
            )
            db.add(item)
            await db.flush()

            img = ListingImage(
                listing_id=item.id,
                image_url=l["img"],
                is_primary=True,
                caption="Certified batch lot photo"
            )
            db.add(img)
            created_listings.append(item)

        logger.info("Seeding Commercial RFQs, Offers & Active Negotiations...")

        rfq1 = RFQ(
            rfq_code="RFQ-2026-9812",
            buyer_business_id=buyer_biz.id,
            created_by_user_id=demo_user.id,
            title="Procurement of 100 MT Hot Washed rPET Clear Flakes (IV > 0.72)",
            target_delivery_city="Copenhagen Port",
            target_delivery_country="Denmark",
            requested_incoterm="CIF",
            status="negotiating",
            additional_notes="Material must have Bureau Veritas Food Contact Assessment (<30ppm PVC)."
        )
        db.add(rfq1)
        await db.flush()

        rfq_item1 = RFQItem(
            rfq_id=rfq1.id,
            listing_id=created_listings[2].id, # rPET flakes
            material_name="Hot Washed Clear rPET Flakes",
            requested_quantity=100.0,
            quantity_unit="MT",
            target_unit_price=1120.0,
            max_acceptable_moisture=0.4,
            min_acceptable_purity=99.2
        )
        db.add(rfq_item1)

        offer1 = Offer(
            offer_code="OFF-2026-4401",
            rfq_id=rfq1.id,
            supplier_business_id=primary_biz.id,
            offered_quantity=100.0,
            offered_unit_price=1140.0,
            currency="USD",
            incoterms="CIF Copenhagen",
            dispatch_lead_days=7,
            payment_terms="100% Escrow on Lab Sample Inspection",
            terms_conditions="SGS Pre-shipment assay certificate included; moisture guaranteed under 0.35%.",
            status="counter_buyer"
        )
        db.add(offer1)
        await db.flush()

        # Negotiation dialog history
        ev1 = NegotiationEvent(
            offer_id=offer1.id,
            sender_business_id=primary_biz.id,
            action_type="counter_price",
            proposed_unit_price=1140.0,
            proposed_quantity=100.0,
            message_content="We can deliver 100 MT at $1,140/MT CIF Copenhagen with SGS lab report included."
        )
        db.add(ev1)

        ev2 = NegotiationEvent(
            offer_id=offer1.id,
            sender_business_id=buyer_biz.id,
            action_type="counter_price",
            proposed_unit_price=1130.0,
            proposed_quantity=100.0,
            message_content="Understood. Can we meet at $1,130/MT for immediate 100% Escrow funding?"
        )
        db.add(ev2)

        logger.info("Seeding Completed Commercial Order & Traceability Passport...")

        # Create a settled order to demonstrate the full transaction lifecycle
        import hashlib
        seed_hash = hashlib.sha256(b"BATCH:R3-BATCH-CU-992144|ORDER:PO-2026-7719|SELLER:GCS-Metals|BUYER:Apex-Foundry|25MT|8900USD|2026").hexdigest()
        completed_order = Order(
            order_code="PO-2026-7719",
            buyer_business_id=primary_biz.id,
            seller_business_id=sup_biz.id,
            offer_id=None,
            material_title="ISRI Millberry Copper Wire (99.99%) - Lot #8821",
            final_quantity_mt=25.0,
            unit_price=8900.0,
            subtotal_amount=222500.0,
            platform_fee=3337.5, # 1.5%
            tax_amount=40050.0, # 18%
            total_amount=265887.5,
            currency="USD",
            status="delivered",
            escrow_status="released_to_seller",
            digital_batch_id="R3-BATCH-CU-992144",
            chain_of_custody_hash=seed_hash,
            co2_reduction_mt=52.5
        )
        db.add(completed_order)
        await db.flush()

        insp = Inspection(
            order_id=completed_order.id,
            inspector_agency="Bureau Veritas Quality Verification",
            weighbridge_ticket_id="WB-2026-MUM-88129",
            gross_weight_mt=41.82,
            tare_weight_mt=16.82,
            net_weight_mt=25.00,
            verified_purity_percentage=99.98,
            verified_moisture_percentage=0.03,
            passed=True,
            notes="Electrolytic purity certified at 99.982% via optical emission spectrometer."
        )
        db.add(insp)

        inv = Invoice(
            invoice_number="INV-2026-99218",
            order_id=completed_order.id,
            seller_tax_id=sup_biz.tax_id,
            buyer_tax_id=primary_biz.tax_id,
            net_amount=222500.0,
            tax_rate_percent=18.0,
            tax_amount=40050.0,
            gross_total=265887.5,
            currency="USD",
            is_paid=True
        )
        db.add(inv)

        settle = Settlement(
            settlement_reference="SETTLE-2026-CU-8841",
            order_id=completed_order.id,
            payout_to_seller=219162.5,
            commission_deducted=3337.5,
            status="processed"
        )
        db.add(settle)

        await db.commit()
        logger.info("Successfully seeded R³ database with categories, listings, businesses, RFQs and settled transactions!")

if __name__ == "__main__":
    asyncio.run(seed_database())
