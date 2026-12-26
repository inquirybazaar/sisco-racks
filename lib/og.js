// Open Graph tags, taken from the SEO sheet.
const SITE_URL = "https://www.siscosteelproducts.com"
const BRAND = "Sisco Steel Products"

const imageAlt = {
  "/sm/wooden_storage_racks.webp": "Wooden storage racks for neat retail shop and store display",
  "/warehouse_racks_.webp": "Heavy duty warehouse racks for organised bulk industrial goods storage",
  "/sm/warehouse_mezzanine.webp": "Warehouse mezzanine floor creating a second level for stock storage",
  "/sm/wall_mounted_supermarket.webp": "Wall mounted supermarket rack for displaying grocery and retail products",
  "/sm/wall_mounted_display_rack.webp": "Wall mounted display rack for retail shops and showroom products",
  "/sm/toy_display_racks.webp": "Toy display racks for organised presentation in retail toy stores",
  "/sm/supermarket_storage_display_.webp": "Supermarket storage and display racks for organised grocery product aisles",
  "/sm/supermarket_rack_red.webp": "Red supermarket display rack with shelves for retail store products",
  "/sm/end_display_rack.webp": "Steel end display rack placed at retail store aisle corners",
  "/store_display_racks.webp": "Store display racks for arranging products neatly in retail shops",
  "/mezzanine.webp": "Steel mezzanine floor adding extra storage space inside a warehouse",
  "/slotted_angle_rack_.webp": "Slotted angle rack with adjustable shelves for flexible item storage",
  "/shelving_rack.webp": "Steel shelving rack for office, shop and warehouse storage needs",
  "/section_panel.webp": "Section panel rack with compartments for organised parts and files",
  "/sm/slotted_angle_category.webp": "Slotted angle racks category showing Sisco adjustable steel storage range",
  "/slotted_angle_commercial_rack.webp": "Commercial slotted angle rack for shops, offices and storage rooms",
  "/slotted_angle_warehouse_racks.webp": "Slotted angle warehouse racks for systematic storage of cartons, stock",
  "/partition_rack.webp": "Steel partition rack with separate sections for sorted item storage",
  "/sm/slotted_angle_mezzanine_black_.webp": "Black slotted angle mezzanine floor for compact multi level storage",
  "/personal_care_display_rack.webp": "Personal care display rack for cosmetics and toiletries in stores",
  "/multi_duty_rack_.webp": "Multi duty steel rack for storing assorted goods and materials",
  "/ms_slotted_angle_rack.webp": "Mild steel slotted angle rack for strong and durable storage",
  "/sm/ms_mezzanine_red.webp": "Red mild steel mezzanine floor for industrial storage space expansion",
  "/modular_mezzanine_floor.webp": "Modular mezzanine floor with steel structure for expandable storage space",
  "/mild_steel_heavy_duty.webp": "Mild steel heavy duty rack for strong industrial load storage",
  "/sm/industrial_storage_mezzanine_rack.webp": "Industrial storage mezzanine rack combining shelving with an upper floor",
  "/sm/mezzanine_category.webp": "Mezzanine floor category showing Sisco multi level steel storage solutions",
  "/sm/mezzanine_floor_storage_.webp": "Mezzanine floor storage system with racks across two usable levels",
  "/metal_mezzanine_floor_raw_u.webp": "Metal mezzanine floor structure with steel columns, beams and decking",
  "/industrial-ms-storage-rack_.webp": "Industrial mild steel storage rack for factory and warehouse materials",
  "/iron_rack_raw.webp": "Sturdy iron rack for keeping goods in shops and godowns",
  "/industrial-store-rack.webp": "Industrial store rack for organised keeping of tools and spares",
  "/sm/mezzanine_industrial.webp": "Industrial mezzanine floor for extra working and storage area indoors",
  "/industrial_slotted_angle_warehouse.webp": "Industrial slotted angle warehouse racking for factory inventory and materials",
  "/sm/industrial_heavy_duty_rack.webp": "Industrial heavy duty rack built to hold large, weighty loads",
  "/sm/hypermarket_display_raw.webp": "Hypermarket display rack for large volume retail product merchandising needs",
  "/heavy_duty_warehouse_rack.webp": "Heavy duty warehouse rack for pallets and bulk material storage",
  "/sm/heavy_duty_mezanine.webp": "Heavy duty mezzanine floor for supporting large industrial storage loads",
  "/sm/factory_mezzanine_black.webp": "Black factory mezzanine floor providing additional space above work areas",
  "/end_display_rack_.webp": "End display rack for highlighting offers at supermarket aisle ends",
  "/double_sided_racks.webp": "Double sided display racks for supermarket aisles and retail stores",
  "/sm/double_decker_mezzanine_.webp": "Double decker mezzanine floor doubling storage capacity within same area",
  "/departmental_racks.webp": "Departmental store racks for organised display of multiple product categories",
  "/cold_mezzanine_storage.webp": "Cold storage mezzanine floor for multi level temperature controlled warehousing",
  "/catwalk_storage_system.webp": "Catwalk storage system with raised walkways between tall steel racks",
  "/adjustable_slotted_angle_rack.webp": "Adjustable slotted angle rack with height changeable steel storage shelves",
  "/hero_1400.webp": "Sisco industrial storage racking solutions for warehouses, factories and stores",
  "/about_bg_.webp": "Background image showing Sisco Steel Products storage rack manufacturing business",
  "/sisco_logo_transparent.webp": "Sisco Steel Products company logo, manufacturer of storage racking systems",
}

// /products/<slug>: [name, image]
const productOgData = {
  "wooden-center-rack": ["Wooden Center Rack", "/sm/wooden_storage_racks.webp"],
  "warehouse-racks": ["Warehouse Racks", "/warehouse_racks_.webp"],
  "warehouse-mezzanine-floor": ["Warehouse Mezzanine Floor", "/sm/warehouse_mezzanine.webp"],
  "wall-mounted-supermarket-wall-racks": ["Wall Mounted Supermarket Racks", "/sm/wall_mounted_supermarket.webp"],
  "wall-mounted-display-rack": ["Wall Mounted Display Rack", "/sm/wall_mounted_display_rack.webp"],
  "toy-display-rack": ["Toy Display Rack", "/sm/toy_display_racks.webp"],
  "supermarket-storage-racks": ["Supermarket Storage Racks", "/sm/supermarket_storage_display_.webp"],
  "supermarket-storage-rack": ["Supermarket Storage Rack", "/sm/supermarket_storage_display_.webp"],
  "supermarket-racks": ["Supermarket Racks", "/sm/supermarket_rack_red.webp"],
  "supermarket-corner-display-rack": ["Supermarket Corner Display Rack", "/sm/end_display_rack.webp"],
  "store-display-racks": ["Store Display Racks", "/store_display_racks.webp"],
  "steel-mezzanine-floor": ["Steel Mezzanine Floor", "/mezzanine.webp"],
  "slotted-angle-storage-rack": ["Slotted Angle Storage Rack", "/slotted_angle_rack_.webp"],
  "slotted-angle-shelving-rack": ["Slotted Angle Shelving Rack", "/shelving_rack.webp"],
  "slotted-angle-section-panel-rack": ["Slotted Angle Section Panel Rack", "/section_panel.webp"],
  "slotted-angle-racks": ["Slotted Angle Racks", "/sm/slotted_angle_category.webp"],
  "slotted-angle-rack-manufacturer": ["Slotted Angle Rack Manufacturer", "/slotted_angle_commercial_rack.webp"],
  "slotted-angle-rack-for-warehouse": ["Slotted Angle Rack for Warehouse", "/slotted_angle_warehouse_racks.webp"],
  "slotted-angle-partition-rack": ["Slotted Angle Partition Rack", "/partition_rack.webp"],
  "slotted-angle-mezzanine-floor": ["Slotted Angle Mezzanine Floor", "/sm/slotted_angle_mezzanine_black_.webp"],
  "shelving-rack": ["Shelving Rack", "/shelving_rack.webp"],
  "personal-care-display-racks": ["Personal Care Display Racks", "/personal_care_display_rack.webp"],
  "multi-duty-rack": ["Multi Duty Rack", "/multi_duty_rack_.webp"],
  "ms-slotted-angle-rack": ["MS Slotted Angle Rack", "/ms_slotted_angle_rack.webp"],
  "ms-mezzanine-floor": ["MS Mezzanine Floor", "/sm/ms_mezzanine_red.webp"],
  "modular-mezzanine-floor": ["Modular Mezzanine Floor", "/modular_mezzanine_floor.webp"],
  "mild-steel-mezzanine-floor": ["Mild Steel Mezzanine Floor", "/sm/ms_mezzanine_red.webp"],
  "mild-steel-heavy-duty-racks": ["Mild Steel Heavy Duty Racks", "/mild_steel_heavy_duty.webp"],
  "mezzanine-floors-racks": ["Mezzanine Floor Racks", "/sm/industrial_storage_mezzanine_rack.webp"],
  "mezzanine-floor-storage-system": ["Mezzanine Floor Storage System", "/sm/mezzanine_floor_storage_.webp"],
  "mezzanine-floor": ["Mezzanine Floor", "/mezzanine.webp"],
  "metal-slotted-angle-rack": ["Metal Slotted Angle Rack", "/slotted_angle_rack_.webp"],
  "metal-mezzanine-floor": ["Metal Mezzanine Floor", "/metal_mezzanine_floor_raw_u.webp"],
  "m-s-rack": ["MS Rack", "/industrial-ms-storage-rack_.webp"],
  "iron-rack": ["Iron Rack", "/iron_rack_raw.webp"],
  "industrial-store-rack": ["Industrial Store Rack", "/industrial-store-rack.webp"],
  "industrial-storage-mezzanine-floor": ["Industrial Storage Mezzanine Floor", "/sm/mezzanine_industrial.webp"],
  "industrial-slotted-angle-storage-rack": ["Industrial Slotted Angle Storage Rack", "/industrial_slotted_angle_warehouse.webp"],
  "industrial-heavy-duty-rack": ["Industrial Heavy Duty Rack", "/sm/industrial_heavy_duty_rack.webp"],
  "hypermarket-display-rack": ["Hypermarket Display Rack", "/sm/hypermarket_display_raw.webp"],
  "heavy-duty-warehouse-rack": ["Heavy Duty Warehouse Rack", "/heavy_duty_warehouse_rack.webp"],
  "heavy-duty-slotted-angle-rack": ["Heavy Duty Slotted Angle Rack", "/slotted_angle_warehouse_racks.webp"],
  "heavy-duty-racks": ["Heavy Duty Racks", "/heavy_duty_warehouse_rack.webp"],
  "heavy-duty-rack-manufacturer": ["Heavy Duty Rack Manufacturer", "/sm/industrial_heavy_duty_rack.webp"],
  "heavy-duty-mezzanine-floor": ["Heavy Duty Mezzanine Floor", "/sm/heavy_duty_mezanine.webp"],
  "factory-mezzanine-floor": ["Factory Mezzanine Floor", "/sm/factory_mezzanine_black.webp"],
  "end-display-rack": ["End Display Rack", "/end_display_rack_.webp"],
  "double-sided-display-rack": ["Double Sided Display Rack", "/double_sided_racks.webp"],
  "double-decker-mezzanine-floor": ["Double Decker Mezzanine Floor", "/sm/double_decker_mezzanine_.webp"],
  "departmental-store-rack": ["Departmental Store Rack", "/departmental_racks.webp"],
  "commercial-slotted-angle-rack": ["Commercial Slotted Angle Rack", "/slotted_angle_commercial_rack.webp"],
  "cold-storage-mezzanine-floor": ["Cold Storage Mezzanine Floor", "/cold_mezzanine_storage.webp"],
  "catwalk-storage-system": ["Catwalk Storage System", "/catwalk_storage_system.webp"],
  "adjustable-slotted-angle-rack": ["Adjustable Slotted Angle Rack", "/adjustable_slotted_angle_rack.webp"],
}

// /<city>/<type>: [name, description lead, image]
const cityOgData = {
  "mezzanine-floors": ["Mezzanine Floors", "Mezzanine floor solutions", "/sm/mezzanine_category.webp"],
  "supermarket-racks": ["Supermarket Racks", "Supermarket racks", "/sm/supermarket_rack_red.webp"],
  "slotted-angle-racks": ["Slotted Angle Racks", "Slotted angle racks", "/sm/slotted_angle_category.webp"],
}

const og = (path, title, description, image) => ({
  type: "website",
  ...(path && { url: `${SITE_URL}${path}` }),
  title,
  description,
  images: [{ url: `${SITE_URL}${image}`, alt: imageAlt[image] }],
})

// Returns undefined for products that are not in the SEO sheet.
export function productOg(slug) {
  const entry = productOgData[slug]
  if (!entry) return undefined
  const [name, image] = entry
  return og(
    `/products/${slug}`,
    `${name} | ${BRAND}`,
    `Explore ${name} from ${BRAND}. Durable steel storage solutions for your business. Enquire today.`,
    image
  )
}

export function cityOg(type, location, city) {
  const [name, lead, image] = cityOgData[type]
  return og(`/${location}/${type}`, `${name} in ${city} | ${BRAND}`, `${lead} in ${city} from ${BRAND}. Enquire today.`, image)
}

export const pageOg = {
  // No url here: Next 14 drops the trailing slash, so components/HomeCanonical.jsx renders the homepage og:url.
  home: og(null, `${BRAND} | Storage Racks and Mezzanine Floors`, `Steel storage racks, slotted angle racks, supermarket racks and mezzanine floors from ${BRAND}.`, "/hero_1400.webp"),
  about: og("/about", `About Us | ${BRAND}`, `Learn about ${BRAND} and our steel storage solutions.`, "/about_bg_.webp"),
  contact: og("/contact", `Contact Us | ${BRAND}`, `Contact ${BRAND} for racks and mezzanine floor enquiries.`, "/hero_1400.webp"),
  products: og("/products", `Our Products | ${BRAND}`, `Browse racks, shelving and mezzanine floors from ${BRAND}.`, "/hero_1400.webp"),
  blogs: og("/blogs", `Blog | ${BRAND}`, `Read storage and racking tips from ${BRAND}.`, "/hero_1400.webp"),
  terms: og("/terms-and-conditions", `Terms and Conditions | ${BRAND}`, `Read the terms and conditions of ${BRAND}.`, "/sisco_logo_transparent.webp"),
  privacy: og("/privacy-policy", `Privacy Policy | ${BRAND}`, `Read how ${BRAND} handles your information.`, "/sisco_logo_transparent.webp"),
  shipping: og("/shipping-policy", `Shipping Policy | ${BRAND}`, `Read the shipping policy of ${BRAND}.`, "/sisco_logo_transparent.webp"),
  refund: og("/refund-and-return-policy", `Refund and Return Policy | ${BRAND}`, `Read the refund and return policy of ${BRAND}.`, "/sisco_logo_transparent.webp"),
}
