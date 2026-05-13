/**
 * Translation keys used only by the sample pages.
 *
 * Merged into the bundled en_US messages by `useTranslation.js`. Kept separate
 * so the main translations file (`translations/en_US.json`) remains untouched
 * and you can delete the samples folder without editing shared files.
 */
const sampleMessages_en_US = {
  // Tab / page titles
  _Samples_: 'Samples',
  _Figma_: 'Figma',
  _Users_: 'Users',
  _Invite_: 'Invite user',
  _Onboard_: 'Onboarding',
  _Gallery_: 'Component gallery',
  _ProductsCatalog_: 'Products catalog',

  // Main-tab labels
  _All_: 'All',
  _Active_: 'Active',
  _YetToStart_: 'Yet to start',
  _Expired_: 'Expired',
  _InActive_: 'Inactive',

  // Tab-based form step labels (used by ObLayout.TabList in TabbedFormPage)
  _Identity_: 'Identity',
  _PlanStep_: 'Plan',
  _NotesStep_: 'Notes',

  // Common field labels used across the samples
  _FullName_: 'Full name',
  _EmailLabel_: 'Email',
  _RoleLabel_: 'Role',
  _RegionLabel_: 'Region',
  _SeatsLabel_: 'Seats',
  _BioLabel_: 'Bio',

  // Status values (re-exported for the samples so the StatusBadge
  // labels render in the current locale).
  _StatusActive_: 'Active',
  _StatusInactive_: 'Inactive',
  _StatusYetToStart_: 'Yet to start',
  _StatusExpired_: 'Expired',

  // -------------------------------------------------------------------
  // Figma-derived pages — Commission Policy / Create Settlement Policy
  // -------------------------------------------------------------------
  _CommissionPolicy_: 'Commission Policy',
  _CreateSettlementPolicy_: 'Create Settlement Policy',
  _CreatePolicy_: 'Create Policy',
  _SavePolicy_: 'Save Policy',
  _Help_: 'Help',
  _Partner_: 'Partner',
  _Agent_: 'Agent',
  _Position_: 'Position',
  _Type_: 'Type',
  _RuleType_: 'Rule Type',
  _RuleValue_: 'Rule Value',
  _Prorate_: 'Prorate',
  _ApplyRetailDiscount_: 'Apply Retail Discount',
  _Optional_: 'Optional',
  _ActivateAfter_: 'Activate after',
  _ExpiresAfter_: 'Expires after',
  _PolicyName_: 'Policy Name',
  _PolicyNamePlaceholder_: 'olivia@untitledui.com',
  _Description_: 'Description',
  _DescriptionPlaceholder_: 'Enter a description...',
  _RuleConfiguration_: 'Rule Configuration',
  _ApplicabilityRule_: 'Applicability Rule',
  _SetupRule_: 'Setup Rule',
  _SelectRules_: 'Select Rules',
  _RuleControlsEligibility_:
    'This rule controls the eligibility criteria for commission payout',
  _Select_: 'Select',
  _ActivatesAfter_: 'Activates After',
  _EnterNumber_: 'Enter number',
  _AdvancedCommissionSettings_: 'Advanced Commission Settings',
  _SPIFFRule_: 'SPIFF Rule',
  _EffectiveFrom_: 'Effective From',
  _EffectiveTo_: 'Effective To',
  _SkipProrateFor_: 'Skip Prorate For',
  _OneTimeCommissioning_: 'One-Time Commissioning',
};

export default sampleMessages_en_US;
