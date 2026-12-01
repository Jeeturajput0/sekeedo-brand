const aboutDetail = "/assets/about-detail.jpg";
const impactComplete = "/assets/impact/shoe-complete.png";
const impactInsole = "/assets/impact/shoe-insole.png";
const impactMidsole = "/assets/impact/shoe-midsole.png";
const impactOutsole = "/assets/impact/shoe-outsole.png";
const impactToeCap = "/assets/impact/shoe-toe-cap.png";
const impactUpper = "/assets/impact/shoe-upper.png";
const avatarDistributor = "/assets/avatar-distributor.jpg";
const avatarElectricalSafety = "/assets/avatar-electrical-safety.jpg";
const avatarFoundrySupervisor = "/assets/avatar-foundry-supervisor.jpg";
const avatarLogisticsCoordinator = "/assets/avatar-logistics-coordinator.jpg";
const avatarMaintenanceManager = "/assets/avatar-maintenance-manager.jpg";
const avatarOperationsHead = "/assets/avatar-operations-head.jpg";
const avatarPlantHead = "/assets/avatar-plant-head.jpg";
const avatarProcurementLead = "/assets/avatar-procurement-lead.jpg";
const avatarQualityManager = "/assets/avatar-quality-manager.jpg";
const avatarSafetyOfficer = "/assets/avatar-safety-officer.jpg";
const avatarSiteProcurement = "/assets/avatar-site-procurement.jpg";
const avatarTrainingCoordinator = "/assets/avatar-training-coordinator.jpg";
const avatarWarehouseManager = "/assets/avatar-warehouse-manager.jpg";
const aboutWorker = "/assets/about-worker.png";
const blogChoice = "/assets/blog-choice.jpg";
const blogProtection = "/assets/blog-protection.jpg";
const blogSafety = "/assets/blog-safety.jpg";
const catBoots = "/assets/cat-boots.jpg";
const catHigh = "/assets/cat-high.jpg";
const catLow = "/assets/cat-low.jpg";
const catShoes = "/assets/cat-shoes.jpg";
const catSpecial = "/assets/cat-special.jpg";
const cta = "/assets/cta.jpg";
const exploded = "/assets/exploded.jpg";
const hero = "/assets/hero.jpg";
const chemical = "/assets/ind-chemical.jpg";
const construction = "/assets/ind-construction.jpg";
const electrical = "/assets/ind-electrical.jpg";
const industryManufacturing = "/assets/ind-manufacturing.jpg";
const mining = "/assets/ind-mining.jpg";
const oilGas = "/assets/ind-oilgas.jpg";
const pharma = "/assets/ind-pharma.jpg";
const warehouse = "/assets/ind-warehouse.jpg";
const inspection = "/assets/inspection.jpg";
const logoDark = "/assets/logo-dark.webp";
const logoLight = "/assets/logo-light.webp";
const factoryLine = "/assets/manufacturing.jpg";
const prodBastionHigh = "/assets/prod-bastion-high.jpg";
const prodForgeMid = "/assets/prod-forge-mid.jpg";
const prodHydro = "/assets/prod-hydro.jpg";
const prodRigger = "/assets/prod-rigger.jpg";
const prodSentinelLow = "/assets/prod-sentinel-low.jpg";
const prodSentinelSuede = "/assets/prod-sentinel-suede.jpg";
const prodTerrain = "/assets/prod-terrain.jpg";
const prodVolt = "/assets/prod-volt.jpg";
const rnd = "/assets/rnd.jpg";
const techSole = "/assets/tech-sole.jpg";
const techToe = "/assets/tech-toe.jpg";
const why = "/assets/why.jpg";

export const images = {
  /* Brand */
  logoDark,
  logoLight,

  /* Homepage editorial */
  hero,
  aboutWorker,
  aboutDetail,
  why,
  factoryLine,
  inspection,
  rnd,
  cta,

  /* Technical / construction visuals */
  exploded,
  techToe,
  techSole,

  /**
   * Transparent construction layers cut from `exploded.jpg` (illustrative stock
   * artwork, not verified SKEEDO photography). Used only by the impact demo.
   */
  impact: {
    complete: impactComplete,
    upper: impactUpper,
    toeCap: impactToeCap,
    insole: impactInsole,
    midsole: impactMidsole,
    outsole: impactOutsole,
    /** Uploaded 200KG weight used by the impact demonstration. */
    anvil: "/impact/anvil-200kg.png",
    penetrationNail: "/impact/penetration-nail.png",
    penetrationWeight: "/impact/industrial-weight.png",
    uprightNailRow: "/impact/upright-nail-row.png",
    walkingSafetyShoe: "/impact/walking-safety-shoe.png",
  },

  /* Catalogue (SKEEDO placeholder products) */
  category: {
    shoes: catShoes,
    boots: catBoots,
    low: catLow,
    high: catHigh,
    special: catSpecial,
  },
  product: {
    sentinelLow: prodSentinelLow,
    sentinelSuede: prodSentinelSuede,
    bastionHigh: prodBastionHigh,
    forgeMid: prodForgeMid,
    rigger: prodRigger,
    hydro: prodHydro,
    terrain: prodTerrain,
    volt: prodVolt,
  },

  /* Industry cards — one unique photograph per industry */
  industry: {
    manufacturing: industryManufacturing,
    construction,
    warehouse,
    pharma,
    oilGas,
    mining,
    electrical,
    chemical,
  },

  /* Blog / insights — unique editorial images */
  blog: {
    safety: blogSafety,
    choice: blogChoice,
    protection: blogProtection,
    technology: techSole,
  },

  /* Testimonial portraits — illustrative placeholders, never real customers. */
  profile: {
    plantHead: avatarPlantHead,
    safetyOfficer: avatarSafetyOfficer,
    procurementLead: avatarProcurementLead,
    operationsHead: avatarOperationsHead,
    distributor: avatarDistributor,
    qualityManager: avatarQualityManager,
    siteProcurement: avatarSiteProcurement,
    warehouseManager: avatarWarehouseManager,
    trainingCoordinator: avatarTrainingCoordinator,
    maintenanceManager: avatarMaintenanceManager,
    foundrySupervisor: avatarFoundrySupervisor,
    electricalSafety: avatarElectricalSafety,
    logisticsCoordinator: avatarLogisticsCoordinator,
  },
} as const;

/** True where the visual is illustrative stock/sample rather than verified SKEEDO photography. */
export const imagesAreSamples = true;
