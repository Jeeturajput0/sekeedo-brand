import aboutDetail from "@/assets/about-detail.jpg";
import impactComplete from "@/assets/impact/shoe-complete.png";
import impactInsole from "@/assets/impact/shoe-insole.png";
import impactMidsole from "@/assets/impact/shoe-midsole.png";
import impactOutsole from "@/assets/impact/shoe-outsole.png";
import impactToeCap from "@/assets/impact/shoe-toe-cap.png";
import impactUpper from "@/assets/impact/shoe-upper.png";
import avatarDistributor from "@/assets/avatar-distributor.jpg";
import avatarElectricalSafety from "@/assets/avatar-electrical-safety.jpg";
import avatarFoundrySupervisor from "@/assets/avatar-foundry-supervisor.jpg";
import avatarLogisticsCoordinator from "@/assets/avatar-logistics-coordinator.jpg";
import avatarMaintenanceManager from "@/assets/avatar-maintenance-manager.jpg";
import avatarOperationsHead from "@/assets/avatar-operations-head.jpg";
import avatarPlantHead from "@/assets/avatar-plant-head.jpg";
import avatarProcurementLead from "@/assets/avatar-procurement-lead.jpg";
import avatarQualityManager from "@/assets/avatar-quality-manager.jpg";
import avatarSafetyOfficer from "@/assets/avatar-safety-officer.jpg";
import avatarSiteProcurement from "@/assets/avatar-site-procurement.jpg";
import avatarTrainingCoordinator from "@/assets/avatar-training-coordinator.jpg";
import avatarWarehouseManager from "@/assets/avatar-warehouse-manager.jpg";
import aboutWorker from "@/assets/about-worker.png";
import blogChoice from "@/assets/blog-choice.jpg";
import blogProtection from "@/assets/blog-protection.jpg";
import blogSafety from "@/assets/blog-safety.jpg";
import catBoots from "@/assets/cat-boots.jpg";
import catHigh from "@/assets/cat-high.jpg";
import catLow from "@/assets/cat-low.jpg";
import catShoes from "@/assets/cat-shoes.jpg";
import catSpecial from "@/assets/cat-special.jpg";
import cta from "@/assets/cta.jpg";
import exploded from "@/assets/exploded.jpg";
import hero from "@/assets/hero.jpg";
import chemical from "@/assets/ind-chemical.jpg";
import construction from "@/assets/ind-construction.jpg";
import electrical from "@/assets/ind-electrical.jpg";
import industryManufacturing from "@/assets/ind-manufacturing.jpg";
import mining from "@/assets/ind-mining.jpg";
import oilGas from "@/assets/ind-oilgas.jpg";
import pharma from "@/assets/ind-pharma.jpg";
import warehouse from "@/assets/ind-warehouse.jpg";
import inspection from "@/assets/inspection.jpg";
import logoDark from "@/assets/logo-dark.webp";
import logoLight from "@/assets/logo-light.webp";
import factoryLine from "@/assets/manufacturing.jpg";
import prodBastionHigh from "@/assets/prod-bastion-high.jpg";
import prodForgeMid from "@/assets/prod-forge-mid.jpg";
import prodHydro from "@/assets/prod-hydro.jpg";
import prodRigger from "@/assets/prod-rigger.jpg";
import prodSentinelLow from "@/assets/prod-sentinel-low.jpg";
import prodSentinelSuede from "@/assets/prod-sentinel-suede.jpg";
import prodTerrain from "@/assets/prod-terrain.jpg";
import prodVolt from "@/assets/prod-volt.jpg";
import rnd from "@/assets/rnd.jpg";
import techSole from "@/assets/tech-sole.jpg";
import techToe from "@/assets/tech-toe.jpg";
import why from "@/assets/why.jpg";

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
