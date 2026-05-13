import { memo } from 'react';
import { Route, Routes } from 'react-router';

import SettlementPolicyMainView from '@/pages/SettlementPolicy/SettlementPolicyMainView';
import CreateSettlementPolicyMainView from '@/pages/SettlementPolicy/CreateSettlementPolicyMainView';

/**
 * Feature routing for the Settlement / Commission Policy pages.
 *
 * Mirrors pricing-studio's `src/Routes/SettlementPolicy/SettlementPolicyRouting.jsx`
 * so you can copy code between projects without path edits.
 *
 * Mounted under `ops/pricing/settlement/*` by `src/Routes/RootRouting.jsx`.
 * To gate this behind a permission (as pricing-studio does with
 * `SETTLEMENT_POLICY_MENU`), wrap the <Routes> block in:
 *   const ok = usePermission()('SETTLEMENT_POLICY_MENU', 'read');
 *   return ok ? <Routes>…</Routes> : <AccessDenied />;
 */
const SettlementPolicyRoute = () => (
  <Routes>
    <Route path="SettlementPolicy/view" element={<SettlementPolicyMainView />} />
    <Route
      path="SettlementPolicy/create"
      element={<CreateSettlementPolicyMainView />}
    />
  </Routes>
);

const SettlementPolicyRouting = memo(SettlementPolicyRoute);
export default SettlementPolicyRouting;
