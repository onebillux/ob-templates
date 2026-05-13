/**
 * Route constants for this project.
 *
 * Add your feature routes here. Keep the structure:
 *   FEATURE: {
 *     MAIN: '/ops/feature',
 *     CREATE: '/ops/feature/create',
 *     LISTING: '/ops/feature/list',
 *     UPDATE: '/ops/feature/update',
 *   }
 *
 * Example of how pricing-studio does it:
 *   PRODUCT: {
 *     MAIN: '/ops/pricing/products',
 *     LISTING: '/ops/pricing/products/listing',
 *     CREATE: '/ops/pricing/products/create',
 *     UPDATE: '/ops/pricing/products/update',
 *     TABS: { PRODUCT_INFO: 'product/ProductSpecification' },
 *   }
 */
export const RouteConstants = Object.freeze({
  HOME: {
    MAIN: '/',
  },

  // Settlement / Commission Policy feature (pages under src/pages/SettlementPolicy).
  // Route family mirrors pricing-studio's SETTLEMENT_POLICY block — same paths
  // so you can copy pricing-studio code into this starter without path edits.
  SETTLEMENT_POLICY: {
    MAIN: '/ops/pricing/settlement',
    SETTLEMENT: {
      VIEW: '/ops/pricing/settlement/SettlementPolicy/view',
      CREATE: '/ops/pricing/settlement/SettlementPolicy/create',
    },
  },
});
