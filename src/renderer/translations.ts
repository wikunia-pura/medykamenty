import type { Lang } from '../shared/types';

export interface T {
  appName: string;
  language: string;
  darkMode: string;
  // Navigation
  dashboard: string;
  products: string;
  rawMaterials: string;
  components: string;
  outerPackaging: string;
  outerPackagingPropagate: string;
  outerPackagingPropagateTitle: string;
  outerPackagingPropagateHint: string;
  outerPackagingPropagateConfirm: string;
  outerPackagingPropagateSuccess: string;
  outerPackagingPropagateNeedCapacity: string;
  outerPackagingPropagateInProgress: string;
  suppliers: string;
  stockImport: string;
  stock: string;
  stockSync: string;
  stockSyncHint: string;
  stockSyncPending: string;
  stockSyncInProgress: string;
  stockSyncDone: string;
  stockSourceLabel: string;
  stockSourceManual: string;
  stockSourceImport: string;
  stockUpdatedAt: string;
  stockNote: string;
  stockEditManual: string;
  stockConflictTitle: string;
  stockConflictSubtitle: string;
  stockConflictKeepAll: string;
  stockConflictTakeAll: string;
  stockConflictCurrent: string;
  stockConflictImported: string;
  stockConflictDecision: string;
  stockConflictKeep: string;
  stockConflictTake: string;
  stockConflictApply: string;
  productionPlan: string;
  shortageReport: string;
  emailGenerator: string;
  costCalculator: string;
  maxProducible: string;
  settings: string;
  // Common
  add: string;
  edit: string;
  delete: string;
  deleteAll: string;
  deleteAllConfirm: string;
  deleteAllSuccess: string;
  deleteAllPartial: string;
  deleteAllInProgress: string;
  deleteBlockedTitle: string;
  deleteBlockedByRawMaterials: string;
  deleteBlockedByComponents: string;
  deleteBlockedByProducts: string;
  deleteBlockedByPlans: string;
  blockedByTitle: string;
  blockedBySubtitle: string;
  loaderImporting: string;
  loaderExporting: string;
  loaderComputing: string;
  loaderGenerating: string;
  loaderProcessing: string;
  loaderWiping: string;
  loaderSeeding: string;
  save: string;
  cancel: string;
  close: string;
  sidebarExpand: string;
  sidebarCollapse: string;
  sidebarDropHere: string;
  signOut: string;
  searchClear: string;
  search: string;
  loading: string;
  noData: string;
  yes: string;
  no: string;
  confirm: string;
  copy: string;
  copied: string;
  copyFailed: string;
  duplicate: string;
  error: string;
  warning: string;
  reset: string;
  columns: string;
  columnsConfigure: string;
  columnResetWidth: string;
  columnResetWidthShort: string;
  preview: string;
  previewMode: string;
  editMode: string;
  finishEditing: string;
  backToList: string;
  // Common fields
  name: string;
  email: string;
  phone: string;
  notes: string;
  symbol: string;
  unit: string;
  quantity: string;
  price: string;
  currency: string;
  moq: string;
  leadTime: string;
  shelfLife: string;
  factorySupplied: string;
  supplier: string;
  preferredSupplier: string;
  alternativeSuppliers: string;
  preferredEmailLanguage: string;
  supplierType: string;
  supplierTypeRaw: string;
  supplierTypeComponent: string;
  contactPerson: string;
  paymentTerms: string;
  packageSize: string;
  // Raw materials XLSX import (Plik z surowcami)
  rawMaterialsImportXlsx: string;
  rawMaterialsImportXlsxHint: string;
  rawMaterialsImportSummary: string;
  rawMaterialsImportRawCreated: string;
  rawMaterialsImportRawUpdated: string;
  rawMaterialsImportRawSkipped: string;
  rawMaterialsImportRawDeleted: string;
  rawMaterialsImportSuppliersCreated: string;
  rawMaterialsImportSuppliersUpdated: string;
  rawMaterialsImportWarnings: string;
  rawMaterialsImportFailed: string;
  rawMaterialsImportDialogTitle: string;
  rawMaterialsImportModeMerge: string;
  rawMaterialsImportModeMergeDesc: string;
  rawMaterialsImportModeOverwrite: string;
  rawMaterialsImportModeOverwriteDesc: string;
  rawMaterialsImportConfirm: string;
  componentsImportXlsx: string;
  componentsImportXlsxHint: string;
  componentsImportSummary: string;
  componentsImportComponentsCreated: string;
  componentsImportComponentsUpdated: string;
  componentsImportComponentsSkipped: string;
  componentsImportComponentsDeleted: string;
  componentsImportSuppliersCreated: string;
  componentsImportSuppliersUpdated: string;
  componentsImportWarnings: string;
  componentsImportFailed: string;
  componentsImportDialogTitle: string;
  componentsImportModeMerge: string;
  componentsImportModeMergeDesc: string;
  componentsImportModeOverwrite: string;
  componentsImportModeOverwriteDesc: string;
  componentsImportConfirm: string;
  // Warehouse ("Magazyn") stock import
  magazynStockImport: string;
  magazynStockImportHint: string;
  magazynStockImportFailed: string;
  magazynStockNoMatches: string;
  magazynStockDiffTitle: string;
  magazynStockDiffIntro: string;
  magazynStockColItem: string;
  magazynStockColCurrent: string;
  magazynStockColExcel: string;
  magazynStockColDecision: string;
  magazynStockKeep: string;
  magazynStockTake: string;
  magazynStockKeepAll: string;
  magazynStockTakeAll: string;
  magazynStockApply: string;
  magazynStockSummary: string;
  magazynStockSummaryIgnored: string;
  magazynStockSummaryCreated: string;
  magazynStockUnmatchedIntro: string;
  // Banner above the stock-difference table pointing at the new-item section
  // further down the same dialog, so it isn't missed when the table is long.
  magazynStockUnmatchedNotice: string;
  magazynStockCreate: string;
  magazynStockIgnore: string;
  magazynStockCreateAll: string;
  magazynStockIgnoreAll: string;
  applyToAllLabel: string;
  // Warehouse raw-stock import (batches / expiry)
  rawStockImportHint: string;
  rawStockImportFailed: string;
  rawStockImportSummary: string;
  rawStockDiffTitle: string;
  rawStockDiffIntro: string;
  rawStockBatchSum: string;
  rawStockReportedTotal: string;
  rawStockTake: string;
  rawStockReject: string;
  rawStockTakeAll: string;
  rawStockRejectAll: string;
  // Expiry / batches (catalog + calculators)
  stockBatches: string;
  stockBatchCount1: string;
  stockBatchCount2: string;
  stockBatchCount5: string;
  stockTotal: string;
  stockBatchesEditHint: string;
  stockBatchAdd: string;
  expiryRetest: string;
  maxProducibleExpiredExcluded: string;
  expiredReportPanelHint: string;
  expiredReportRegenerate: string;
  expiry: string;
  expiryOriginal: string;
  expired: string;
  expiresInDays: string;
  noExpiry: string;
  expiryFilterAll: string;
  expiryFilterExpired: string;
  expiryFilterExpiring: string;
  expiryFilterWithinDays: string;
  expiredStockTitle: string;
  expiredStockIntro: string;
  expiredStockSkipAll: string;
  expiredStockIncludeAll: string;
  expiredStockDecision: string;
  expiredStockSkip: string;
  expiredStockInclude: string;
  expiredStockContinue: string;
  // Products
  capacityMl: string;
  density: string;
  laborCost: string;
  ingredients: string;
  packaging: string;
  percentage: string;
  qtyPerUnit: string;
  packingScheme: string;
  packingSchemeHint: string;
  packingCapacity: string;
  packingCapacityUnit: string;
  packingCapacityMissing: string;
  packingConsumption: string;
  packingConsumptionOverride: string;
  packingPerProduct: string;
  packingScope: string;
  packingScopePerUnit: string;
  packingScopePerBulk: string;
  packingBulkUnitInvalid: string;
  packagingKind: string;
  packagingKindProduct: string;
  packagingKindMass: string;
  packingFixedOneUnit: string;
  packingMassPerPiece: string;
  depShortageTitle: string;
  depShortageIntro: string;
  depShortageConsumedBy: string;
  depShortageCount: string;
  depShortageAccept: string;
  depShortageContinue: string;
  depShortageDetailReport: string;
  depShortageDetailMax: string;
  depShortageSubstitute: string;
  depShortageSubstitutePick: string;
  depShortagePanelHint: string;
  depShortageSubstitutedWith: string;
  productTabBasics: string;
  componentDependencies: string;
  componentDependenciesHint: string;
  componentDependenciesConsumed: string;
  componentDependenciesAmount: string;
  unitUnits: string;
  moqUnits: string;
  planItemBelowMoqWarning: string;
  sachetMassKg: string;
  sachetsCount: string;
  recipeSumWarning: string;
  recipeSumError: string;
  // Recipe XLSX import/export (Plik z recepturami)
  recipesImportXlsx: string;
  recipesExportXlsx: string;
  recipesImportDialogTitle: string;
  recipesImportModeMerge: string;
  recipesImportModeMergeDesc: string;
  recipesImportModeOverwrite: string;
  recipesImportModeOverwriteDesc: string;
  recipesImportConfirm: string;
  recipesImportSummaryTitle: string;
  recipesImportProductsCreated: string;
  recipesImportProductsUpdated: string;
  recipesImportProductsSkipped: string;
  recipesImportRawCreated: string;
  recipesImportComponentsCreated: string;
  recipesImportQtyReviewNote: string;
  recipesImportWarnings: string;
  recipesImportPerProductTitle: string;
  recipesImportActionCreated: string;
  recipesImportActionUpdated: string;
  recipesImportActionSkipped: string;
  recipesExportSuccess: string;
  recipesExportFailed: string;
  recipesImportFailed: string;
  // Recipe import — unresolved items modal (analyze → resolve → commit)
  recipeUnresolvedTitle: string;
  recipeUnresolvedSubtitle: string;
  recipeUnresolvedSectionRaws: string;
  recipeUnresolvedSectionComponents: string;
  recipeUnresolvedColName: string;
  recipeUnresolvedColUsedIn: string;
  recipeUnresolvedAnalyzing: string;
  recipeUnresolvedCommitting: string;
  recipeUnresolvedApplyAll: string;
  recipeUnresolvedCancelAbort: string;
  recipeUnresolvedExpand: string;
  recipeUnresolvedNoneTitle: string;
  recipeUnresolvedNoneSubtitle: string;
  recipeUnresolvedRequiresTarget: string;
  // Stock import
  selectXlsxFiles: string;
  importStockFiles: string;
  rawXlsxLabel: string;
  componentXlsxLabel: string;
  rowsImported: string;
  rowsMatched: string;
  rowsAmbiguous: string;
  rowsUnmatched: string;
  noStockYet: string;
  resolveAmbiguity: string;
  stockWarehouse: string;
  stockNetUnit: string;
  stockVatUnit: string;
  stockGrossUnit: string;
  stockNetTotal: string;
  stockVatTotal: string;
  stockGrossTotal: string;
  stockManufacturer: string;
  stockMpFirmaId: string;
  stockEditRow: string;
  stockDeleteRow: string;
  stockDeleteSnapshot: string;
  stockDeleteSnapshotConfirm: string;
  stockSnapshotImported: string;
  stockSourceFile: string;
  stockUnmatchedOnly: string;
  stockAllMatched: string;
  // BSX integration
  bsxIntegration: string;
  bsxImportButton: string;
  bsxCloudKey: string;
  bsxUsername: string;
  bsxPassword: string;
  bsxPasswordStored: string;
  bsxPasswordNotStored: string;
  bsxSetPassword: string;
  bsxClearPassword: string;
  bsxRawIdstock: string;
  bsxComponentIdstock: string;
  bsxTestConnection: string;
  bsxConnectionOk: string;
  bsxConnectionFailed: string;
  bsxMissingConfig: string;
  bsxImporting: string;
  bsxShowWarehouses: string;
  bsxWarehousesHint: string;
  bsxLastFetched: string;
  bsxFetchStock: string;
  bsxFetchStockSubtitle: string;
  bsxNotConfigured: string;
  manualXlsxImport: string;
  manualXlsxImportHint: string;
  show: string;
  hide: string;
  bsxPricesLoading: string;
  bsxPricesLoadingHint: string;
  bsxPricesFailed: string;
  // Production plan
  planName: string;
  reportName: string;
  selectedPlan: string;
  planItems: string;
  bulkMass: string;
  computeShortages: string;
  computeCost: string;
  generateEmails: string;
  supplierMail: string;
  planStatusDraft: string;
  planStatusComputed: string;
  planStatusArchived: string;
  planStatusDraftTooltip: string;
  planStatusComputedTooltip: string;
  planStatusArchivedTooltip: string;
  duplicatePlan: string;
  planCreatedAt: string;
  planUpdatedAt: string;
  planLinkedReports: string;
  planLinkedShortageReports: string;
  planLinkedEmailBatches: string;
  planNoLinkedReports: string;
  // Shortage report
  required: string;
  available: string;
  shortage: string;
  suggestedOrder: string;
  bySupplier: string;
  noShortages: string;
  readyForProduction: string;
  warnings: string;
  // Full requirement — every item of the plan, not just the shortages
  shortagesBySupplierTitle: string;
  fullRequirementTitle: string;
  fullRequirementHint: string;
  fullRequirementFilterAll: string;
  fullRequirementFilterShort: string;
  fullRequirementLeftOver: string;
  fullRequirementNothingShort: string;
  itemKind: string;
  itemKindRaw: string;
  itemKindComponent: string;
  // Warehouse pick-list mail ("przygotujcie na dzień X")
  warehouseMail: string;
  warehouseMailSent: string;
  warehouseMailHint: string;
  warehousePrepareFor: string;
  warehousePickDateFirst: string;
  warehouseEmail: string;
  warehouseEmailHint: string;
  warehouseStatus: string;
  warehouseComplete: string;
  warehouseCompleteBanner: string;
  warehouseAwaiting: string;
  warehouseAwaitingBanner: string;
  warehouseSentTag: string;
  warehouseMailTooLong: string;
  emailTo: string;
  emailSubject: string;
  emailBody: string;
  // Email generator
  emailLanguage: string;
  refineWithAI: string;
  aiUnavailable: string;
  openInMailClient: string;
  // Cost
  unitCost: string;
  totalPlanCost: string;
  missingPrices: string;
  costCalculatorHeroHint: string;
  costCalculatorSelectPlans: string;
  missingPricesTooltipHeader: string;
  missingPricesTooltipExplain: string;
  missingPricesAllPriced: string;
  bulkPackagingCost: string;
  costItems: string;
  costItemsHint: string;
  costItemQty: string;
  costItemUnitPrice: string;
  costItemCost: string;
  costItemNoPrice: string;
  costItemViaDependency: string;
  // Price history
  priceHistory: string;
  priceHistoryEmpty: string;
  priceHistoryCurrent: string;
  priceSourceManual: string;
  priceSourceImport: string;
  priceEdit: string;
  priceNotSet: string;
  // Settings
  settingsLanguage: string;
  settingsDarkMode: string;
  settingsLightMode: string;
  settingsWasteFactor: string;
  // Per-item overage ("naddatek")
  overage: string;
  overageInherited: string;
  overageInheritedTooltip: string;
  overageEdit: string;
  overageInheritHint: string;
  overageDefaultRaw: string;
  overageDefaultComponent: string;
  overageSetForAll: string;
  overageSetForAllHint: string;
  overageSetForAllConfirm: string;
  overageSetForAllDone: string;
  overageResetToDefault: string;
  overageResetAll: string;
  overageResetAllHint: string;
  overageResetAllConfirm: string;
  overageResetAllDone: string;
  settingsDefaultCurrency: string;
  settingsDefaultEmailLanguage: string;
  settingsLLM: string;
  settingsLLMDefault: string;
  settingsLLMStatus: string;
  settingsBackup: string;
  exportData: string;
  importData: string;
  importDataMerge: string;
  importDataReplace: string;
  backupStatusLine: string;
  backupStatusNone: string;
  backupOffsiteOn: string;
  backupOffsiteOff: string;
  backupOpenFolder: string;
  backupExported: string;
  backupImported: string;
  backupImportConfirmMerge: string;
  backupImportConfirmReplace1: string;
  backupImportConfirmReplace2: string;
  backupError: string;
  backupAutoCreated: string;
  backupExitCreated: string;
  backupExitInProgress: string;
  backupExitFailed: string;
  backupOffsiteOk: string;
  backupOffsiteFailed: string;
  about: string;
  appVersion: string;
  checkForUpdates: string;
  download: string;
  // Misc
  version: string;
  selectProduct: string;
  selectSupplier: string;
  assignSupplier: string;
  changeSupplier: string;
  unassignedSupplier: string;
  unitsShort: string;
  // Max producible
  maxProducibleHero: string;
  maxProducibleHeroHint: string;
  maxProducibleEmptyRecipe: string;
  maxProducibleNoLimit: string;
  maxProducibleLimitedBy: string;
  maxProducibleWhyHeader: string;
  maxProducibleZeroStock: string;
  maxProducibleSelectProducts: string;
  maxProducibleSelectAll: string;
  maxProducibleClearSelection: string;
  maxProducibleSelectedCount: string;
  maxProducibleRefresh: string;
  maxProducibleShowDetails: string;
  maxProducibleHideDetails: string;
  bottleneckTag: string;
  perUnitLabel: string;
  enoughFor: string;
  compute: string;
  // Dashboard
  dashboardStartStep: string;
  dashboardStartCta: string;
  dashboardStartHint: string;
  dashboardYourData: string;
  dashboardMissingItems: string;
  dashboardNoMissing: string;
  dashboardNoReportYet: string;
  dashboardLastReport: string;
  dashboardSeeFullReport: string;
  dashboardShortageBy: string;
  dashboardOrder: string;
  dashboardWelcomeEyebrow: string;
  dashboardWelcomeMorning: string;
  dashboardWelcomeAfternoon: string;
  dashboardWelcomeEvening: string;
  dashboardWelcomeNight: string;
  dashboardWelcomeTagline: string;
  dashboardWelcomeMottoIntro: string;
  dashboardWelcomeMotto: string;
  dashboardActiveOrders: string;
  dashboardActiveOrdersHint: string;
  dashboardNoActiveOrders: string;
  dashboardOrdersSeeAll: string;
  dashboardOrderNoTasks: string;
  // Demo
  loadDemoTitle: string;
  loadDemoBody: string;
  loadDemoButton: string;
  loadDemoConfirm: string;
  loadDemoSuccess: string;
  wipeDataTitle: string;
  wipeDataBody: string;
  wipeDataButton: string;
  wipeDataConfirm: string;
  wipeDataSuccess: string;
  // Adopt unmatched
  adoptAsRaw: string;
  adoptAsComponent: string;
  adoptAllUnmatched: string;
  adoptAllConfirm: string;
  // Unmatched row resolution modal (smart match)
  resolveRowTitle: string;
  resolveRowSubtitleRaw: string;
  resolveRowSubtitleComponent: string;
  resolveRowFromImport: string;
  resolveRowSuggestions: string;
  resolveRowNoSuggestions: string;
  resolveRowSuggestionConfidence: string;
  resolveRowActionUseOnce: string;
  resolveRowActionUseOnceHint: string;
  resolveRowActionSaveAlias: string;
  resolveRowActionSaveAliasHint: string;
  resolveRowActionRename: string;
  resolveRowActionRenameHint: string;
  resolveRowActionAddNew: string;
  resolveRowActionAddNewHint: string;
  resolveRowChooseSuggestion: string;
  resolveRowPickAction: string;
  resolveRowProgress: string;
  resolveRowSkip: string;
  resolveRowDone: string;
  resolveRowAliasAdded: string;
  resolveRowRenameConfirm: string;
  // Bulk unmatched modal
  bulkResolveTitle: string;
  bulkSetAll: string;
  bulkColMapTo: string;
  bulkColAction: string;
  bulkPickTarget: string;
  bulkSkipRow: string;
  bulkUnskip: string;
  bulkSkipped: string;
  bulkApplyAll: string;
  // Drop zone / actions
  dropZoneTitle: string;
  dropZoneSubtitle: string;
  dropZoneDragOver: string;
  actionsHeader: string;
  removeFile: string;
  // Footer
  zoom: string;
  zoomIn: string;
  zoomOut: string;
  zoomReset: string;
  updateAvailable: string;
  upToDate: string;
  // Per-view export/import
  exportCsv: string;
  importCsv: string;
  exportJson: string;
  importJson: string;
  exportLabel: string;
  importLabel: string;
  exportEmpty: string;
  importInvalidFile: string;
  // Workflow / wizard
  nextStep: string;
  goToShortageReport: string;
  goToEmailGenerator: string;
  selectPlanFirst: string;
  noPlansYet: string;
  addPlanCta: string;
  addFirstPlanHint: string;
  noProductsYet: string;
  defineProductsFirstHint: string;
  goToProductsCta: string;
  // Shortage report history
  olderReportsTitle: string;
  olderReportsHint: string;
  computedAtLabel: string;
  deleteReportConfirm: string;
  archiveReport: string;
  unarchiveReport: string;
  archivedTag: string;
  archivedField: string;
  showArchived: string;
  // Email generator
  emailGeneratorHeroTitle: string;
  emailGeneratorHeroHint: string;
  selectShortageReportFirst: string;
  noShortageReportsYet: string;
  goToShortageReportToCompute: string;
  shortageReportNoGroups: string;
  olderEmailBatchesTitle: string;
  olderEmailBatchesHint: string;
  generatedAtLabel: string;
  emailsCount: string;
  sentCount: string;
  markSent: string;
  unmarkSent: string;
  sentAtLabel: string;
  sentBadge: string;
  mailSentBadge: string;
  markReceived: string;
  unmarkReceived: string;
  receivedAtLabel: string;
  receivedBadge: string;
  deleteBatchConfirm: string;
  emailBatchTitle: string;
  existingBatchChooserTitle: string;
  existingBatchChooserHint: string;
  existingBatchChooserHintOne: string;
  existingBatchOpenAction: string;
  existingBatchOpenLatestAction: string;
  existingBatchCreateNewAction: string;
  existingBatchCancelAction: string;
  // Navigation history
  navBack: string;
  navForward: string;
  navHistory: string;
  openPlan: string;
  linkedPlanDeleted: string;
  linkedReportDeleted: string;
  linkedPlanDeletedTag: string;
  linkedReportDeletedTag: string;
  // Orders + workflows
  orders: string;
  ordersEmpty: string;
  orderNew: string;
  orderName: string;
  orderStartDate: string;
  orderStatus: string;
  orderStatusDraft: string;
  orderStatusInProgress: string;
  orderStatusCompleted: string;
  orderStatusCancelled: string;
  orderNotes: string;
  orderDetails: string;
  confirmDeleteOrder: string;
  workflowTemplates: string;
  workflowTemplatesEmpty: string;
  workflowTemplateNew: string;
  workflowTemplateNamePlaceholder: string;
  workflowTemplateNoTasks: string;
  workflowTemplateNameRequired: string;
  confirmDeleteWorkflowTemplate: string;
  attachWorkflow: string;
  detachWorkflow: string;
  confirmDetachWorkflow: string;
  selectWorkflowTemplate: string;
  noWorkflowAttached: string;
  workflow: string;
  workflowTasks: string;
  tasks: string;
  addTask: string;
  taskNamePlaceholder: string;
  taskType: string;
  taskTypeCustom: string;
  taskTypeImportStock: string;
  taskTypeGenerateShortage: string;
  taskTypeGenerateEmails: string;
  taskStatusTodo: string;
  taskStatusInProgress: string;
  taskStatusDone: string;
  tasksDoneOf: string;
  taskStartDate: string;
  taskEndDate: string;
  taskDuration: string;
  taskNote: string;
  taskNotePlaceholder: string;
  taskAddNote: string;
  taskEditNote: string;
  totalDuration: string;
  days: string;
  markInProgress: string;
  markDone: string;
  markTodo: string;
  taskSkipWarning: string;
  ordersReports: string;
  ordersReportsEmpty: string;
  newReport: string;
  selectPlan: string;
  backToOrder: string;
  taskInProgressNote: string;
  taskAlreadyDoneNote: string;
  markTaskDone: string;
  reopenTask: string;
  openScreen: string;
  orderTemplate: string;
  orderEndDate: string;
  changeStatus: string;
  workflowTemplatePreview: string;
  workflowTemplateDeleted: string;
  orderDeleted: string;
  orderDeletedTag: string;
  goToReportsView: string;
  linkOrder: string;
  unlinkOrder: string;
  pickReportToOpen: string;
  pickEmailBatchToOpen: string;
  batchName: string;
  // --- audit fixes: reports/email/stock ---
  reportLabelNoShortages: string;
  loadReportsFailed: string;
  loadEmailBatchesFailed: string;
  loadDataFailed: string;
  emailBatchMissing: string;
  emailBodySaving: string;
  emailBodySaveFailed: string;
  emailLanguageLabel: string;
  reportRenameUnsaved: string;
  stockMatchColumn: string;
  stockNoSnapshot: string;
  stockImportSubtitle: string;
  bulkApplyFailedRows: string;
  actionFailed: string;
  aiStatusLoadFailed: string;
  settingsLoadFailed: string;
  emailBatchesCheckFailed: string;
  taskStatusUpdateFailed: string;
  taskNoteSaveFailed: string;
  migrationBannerText: string;
  migrationBannerButton: string;
  migrationDoneTitle: string;
  migrationDoneDetails: string;
  migrationFailedTitle: string;
  errorBoundaryTitle: string;
  errorBoundaryHint: string;
  errorBoundaryReload: string;
  dashboardMoreItems1: string;
  dashboardMoreItems2: string;
  dashboardMoreItems5: string;
  emailCount1: string;
  emailCount2: string;
  emailCount5: string;
  missingItemsCount1: string;
  missingItemsCount2: string;
  missingItemsCount5: string;
  supplierCount1: string;
  supplierCount2: string;
  supplierCount5: string;
  itemCount1: string;
  itemCount2: string;
  itemCount5: string;
  // --- audit fixes: catalog ---
  loadFailed: string;
  importSaveFailed: string;
  settingsSaveFailed: string;
  componentTypeLabel: string;
  componentNoCapacityWarning: string;
  componentNoCapacityTooltip: string;
  rawStockDecisionTitle: string;
  rawStockManualConflictIntro: string;
  rawStockReasonCol: string;
  rawStockReasonManual: string;
  rawStockReasonSumMismatch: string;
  planStatusColumn: string;
  planEditorSubtitle: string;
  planNoItemsHint: string;
  planNoBulkHint: string;
  qtyPerPackUnit: string;
  consumptionPerKgMass: string;
  consumptionPerPiece: string;
  recipesImportCapacityReview: string;
  calcWarningsTitle: string;
  costItemsOverageNote: string;
  costBulkItemsHint: string;
  costBulkMassKg: string;
  costPerKg: string;
  costItemQtyPerKg: string;
  costBulkTotal: string;
  rawStockParseWarnings: string;
  recipeImportWarningsIntro: string;
  recipeImportContinue: string;
}

const pl: T = {
  appName: 'Cutis Production Planner',
  language: 'Język',
  darkMode: 'Ciemny motyw',
  dashboard: 'Pulpit',
  products: 'Produkty',
  rawMaterials: 'Surowce',
  components: 'Komponenty',
  outerPackaging: 'Opakowania zbiorcze',
  outerPackagingPropagate: 'Propaguj do {products} produktów ({tiers} tier.)',
  outerPackagingPropagateTitle:
    "Zapisuje komponent i nadpisuje pojemność na wszystkich tier'ach produktów używających tego komponentu.",
  outerPackagingPropagateHint:
    'Nadpisuje obecne pojemności na produktach. Edycje per produkt zostaną zastąpione.',
  outerPackagingPropagateConfirm:
    'Zastąpić pojemność na {tiers} tier(ach) w {products} produktach wartością {capacity} {unit} (komponent „{name}")? Indywidualne edycje na produktach zostaną nadpisane.',
  outerPackagingPropagateSuccess: 'Zaktualizowano {tiers} tier(ów) w {products} produktach.',
  outerPackagingPropagateNeedCapacity: 'Ustaw pojemność > 0 zanim propagujesz.',
  outerPackagingPropagateInProgress: 'Propagowanie do produktów…',
  suppliers: 'Dostawcy',
  stockImport: 'Import stanów',
  stock: 'Stan',
  stockSync: 'Zapisz stany do katalogu',
  stockSyncHint: 'Zapisz stany z ostatniego importu do katalogu surowców i komponentów.',
  stockSyncPending:
    'Pobrane stany nie są jeszcze zapisane w katalogu — raporty liczą ze starych. Sprawdź dopasowania poniżej i kliknij „Zapisz stany do katalogu”.',
  stockSyncInProgress: 'Synchronizacja stanów…',
  stockSyncDone: 'Zaktualizowano stany w katalogu: {n}.',
  stockSourceLabel: 'Źródło',
  stockSourceManual: 'ręcznie',
  stockSourceImport: 'import',
  stockUpdatedAt: 'Aktualizacja stanu',
  stockNote: 'Uwagi magazynowe',
  stockEditManual: 'Edytuj stan (ręcznie)',
  stockConflictTitle: 'Konflikty stanów magazynowych',
  stockConflictSubtitle:
    'Te pozycje były zmienione ręcznie, a import podaje inny stan ({n}). Zdecyduj, który zachować.',
  stockConflictKeepAll: 'Zostaw wszystkie obecne',
  stockConflictTakeAll: 'Weź wszystkie z importu',
  stockConflictCurrent: 'Obecny (ręczny)',
  stockConflictImported: 'Z importu',
  stockConflictDecision: 'Decyzja',
  stockConflictKeep: 'Zostaw obecny',
  stockConflictTake: 'Weź z importu',
  stockConflictApply: 'Zastosuj decyzje',
  productionPlan: 'Plan produkcji',
  shortageReport: 'Raport zapotrzebowania',
  emailGenerator: 'Generator maili',
  costCalculator: 'Kalkulator kosztów',
  maxProducible: 'Ile mogę wyprodukować',
  settings: 'Ustawienia',
  add: 'Dodaj',
  edit: 'Edytuj',
  delete: 'Usuń',
  deleteAll: 'Usuń wszystkie',
  deleteAllConfirm: 'Tej operacji nie można cofnąć. Usunąć wszystkie pozycje ({n}) z tego widoku?',
  deleteAllSuccess: 'Usunięto wszystkie pozycje ({n}).',
  deleteAllPartial:
    'Usunięto {n} z {total}. {blocked} nie można usunąć — są powiązane z innymi pozycjami.',
  deleteAllInProgress: 'Usuwanie pozycji…',
  deleteBlockedTitle: 'Nie można usunąć — pozycja jest powiązana z:',
  deleteBlockedByRawMaterials: 'Surowce',
  deleteBlockedByComponents: 'Komponenty',
  deleteBlockedByProducts: 'Produkty',
  deleteBlockedByPlans: 'Plany produkcji',
  blockedByTitle: 'Nie można usunąć',
  blockedBySubtitle:
    'Pozycja jest używana w innych miejscach ({n}). Usuń lub odepnij powiązania, aby kontynuować.',
  loaderImporting: 'Importowanie…',
  loaderExporting: 'Eksportowanie…',
  loaderComputing: 'Obliczanie…',
  loaderGenerating: 'Generowanie…',
  loaderProcessing: 'Przetwarzanie…',
  loaderWiping: 'Czyszczenie danych…',
  loaderSeeding: 'Wczytywanie danych demo…',
  save: 'Zapisz',
  cancel: 'Anuluj',
  close: 'Zamknij',
  sidebarExpand: 'Rozwiń menu',
  sidebarCollapse: 'Zwiń menu',
  sidebarDropHere: 'Przeciągnij tutaj',
  signOut: 'Wyloguj',
  searchClear: 'Wyczyść',
  search: 'Szukaj',
  loading: 'Ładowanie...',
  noData: 'Brak danych',
  yes: 'Tak',
  no: 'Nie',
  confirm: 'Potwierdź',
  copy: 'Kopiuj',
  copied: 'Skopiowano',
  copyFailed: 'Nie udało się skopiować',
  duplicate: 'Duplikuj',
  reset: 'Resetuj',
  columns: 'Kolumny',
  columnsConfigure: 'Skonfiguruj widoczne kolumny',
  columnResetWidth: 'Przywróć domyślną szerokość kolumny',
  columnResetWidthShort: 'szer.',
  preview: 'Podgląd',
  previewMode: 'Tryb podglądu',
  editMode: 'Tryb edycji',
  finishEditing: 'Zakończ edycję',
  backToList: 'Wróć',
  error: 'Błąd',
  warning: 'Ostrzeżenie',
  name: 'Nazwa',
  email: 'E-mail',
  phone: 'Telefon',
  notes: 'Uwagi',
  symbol: 'Symbol MP Firma',
  unit: 'Jednostka',
  quantity: 'Ilość',
  price: 'Cena (netto, ostatnia)',
  currency: 'Waluta',
  moq: 'Min. zamówienie',
  leadTime: 'Czas dostawy (dni)',
  shelfLife: 'Termin ważności (mies.)',
  factorySupplied: 'Dostarczane przez fabrykę',
  supplier: 'Dostawca',
  preferredSupplier: 'Preferowany dostawca',
  alternativeSuppliers: 'Alternatywni dostawcy',
  preferredEmailLanguage: 'Domyślny język maili',
  supplierType: 'Typ dostawcy',
  supplierTypeRaw: 'Surowce',
  supplierTypeComponent: 'Komponenty',
  contactPerson: 'Osoba kontaktowa',
  paymentTerms: 'Warunki płatności',
  packageSize: 'Wielkość opakowania [kg]',
  rawMaterialsImportXlsx: 'Importuj plik z surowcami (xlsx)',
  rawMaterialsImportXlsxHint:
    'Wczyta arkusz z listą surowców (kolumny: nazwa, dostawca, kontakt, mail, telefon, wielkość opakowania, warunki płatności, ONetto, uwagi). Aplikacja utworzy/zaktualizuje dostawców i surowce; ręcznie wpisane pola pozostaną nietknięte.',
  rawMaterialsImportSummary: 'Import zakończony',
  rawMaterialsImportRawCreated: 'Surowce utworzone',
  rawMaterialsImportRawUpdated: 'Surowce zaktualizowane',
  rawMaterialsImportRawSkipped: 'Surowce pominięte',
  rawMaterialsImportRawDeleted: 'Surowce usunięte',
  rawMaterialsImportSuppliersCreated: 'Dostawcy utworzeni',
  rawMaterialsImportSuppliersUpdated: 'Dostawcy zaktualizowani',
  rawMaterialsImportWarnings: 'Ostrzeżenia',
  rawMaterialsImportFailed: 'Nie udało się zaimportować pliku',
  rawMaterialsImportDialogTitle: 'Import surowców z pliku XLSX',
  rawMaterialsImportModeMerge: 'Scal (aktualizuj istniejące)',
  rawMaterialsImportModeMergeDesc:
    'Aktualizuje surowce, które już są w bazie (zachowuje ręcznie wprowadzone pola, odświeża cenę, walutę, MOQ i preferowanego dostawcę), dodaje nowe. Surowce spoza pliku pozostają nietknięte.',
  rawMaterialsImportModeOverwrite: 'Zastąp (plik = źródło prawdy)',
  rawMaterialsImportModeOverwriteDesc:
    'Plik staje się źródłem prawdy: usuwa z bazy surowce, których nie ma w pliku, oraz nadpisuje pola z pliku dla pozostałych (cena, waluta, MOQ, dostawca, notatki). Dostawcy są zachowywani w obu trybach.',
  rawMaterialsImportConfirm: 'Importuj',
  componentsImportXlsx: 'Importuj plik z komponentami (xlsx)',
  componentsImportXlsxHint:
    'Wczyta arkusz z listą komponentów (kolumny: nazwa, dostawca, kontakt, mail, telefon, ilość, czas oczekiwania, warunki płatności, termin płatności, uwagi). Aplikacja utworzy/zaktualizuje dostawców i komponenty; typ komponentu zostanie rozpoznany z nazwy, a ręcznie wpisane pola pozostaną nietknięte.',
  componentsImportSummary: 'Import zakończony',
  componentsImportComponentsCreated: 'Komponenty utworzone',
  componentsImportComponentsUpdated: 'Komponenty zaktualizowane',
  componentsImportComponentsSkipped: 'Komponenty pominięte',
  componentsImportComponentsDeleted: 'Komponenty usunięte',
  componentsImportSuppliersCreated: 'Dostawcy utworzeni',
  componentsImportSuppliersUpdated: 'Dostawcy zaktualizowani',
  componentsImportWarnings: 'Ostrzeżenia',
  componentsImportFailed: 'Nie udało się zaimportować pliku',
  componentsImportDialogTitle: 'Import komponentów z pliku XLSX',
  componentsImportModeMerge: 'Scal (aktualizuj istniejące)',
  componentsImportModeMergeDesc:
    'Aktualizuje komponenty, które już są w bazie (zachowuje ręcznie wprowadzone pola, odświeża ilość/MOQ, czas oczekiwania i preferowanego dostawcę), dodaje nowe. Komponenty spoza pliku pozostają nietknięte.',
  componentsImportModeOverwrite: 'Zastąp (plik = źródło prawdy)',
  componentsImportModeOverwriteDesc:
    'Plik staje się źródłem prawdy: usuwa z bazy komponenty, których nie ma w pliku, oraz nadpisuje pola z pliku dla pozostałych (MOQ, czas oczekiwania, dostawca, notatki). Dostawcy są zachowywani w obu trybach.',
  componentsImportConfirm: 'Importuj',
  // Warehouse ("Magazyn") stock import
  magazynStockImport: 'Importuj stany z GD',
  magazynStockImportHint:
    'Wczytuje stany z pliku magazynu (zakładka „{tab}”). Dopasowuje pozycje katalogu po nazwie — kolumna C (stan) i kolumna E (uwagi). Nowe pozycje z pliku możesz utworzyć lub pominąć w oknie decyzji.',
  magazynStockImportFailed: 'Nie udało się zaimportować stanów z magazynu',
  magazynStockNoMatches: 'Nie dopasowano żadnej pozycji z pliku do katalogu.',
  magazynStockDiffTitle: 'Import stanów z magazynu',
  magazynStockDiffIntro:
    'Poniższe pozycje mają w pliku inny stan niż w katalogu. Wybierz dla każdej, czy zostawić obecny stan, czy nadpisać wartością z Excela.',
  magazynStockColItem: 'Pozycja',
  magazynStockColCurrent: 'Stan w katalogu',
  magazynStockColExcel: 'Stan z Excela',
  magazynStockColDecision: 'Decyzja',
  magazynStockKeep: 'Zostaw obecny',
  magazynStockTake: 'Nadpisz z Excela',
  magazynStockKeepAll: 'Zostaw wszystkie',
  magazynStockTakeAll: 'Nadpisz wszystkie z Excela',
  magazynStockApply: 'Zastosuj',
  magazynStockSummary:
    'Zaktualizowano stany: {stock}, uwagi: {notes}, pozostawiono bez zmian: {kept}.',
  magazynStockSummaryIgnored: 'Pominięto {n} pozycji.',
  magazynStockSummaryCreated: 'Utworzono nowych: {n}.',
  magazynStockUnmatchedIntro:
    'W pliku jest {n} pozycji, których nie ma w katalogu. Zdecyduj, czy utworzyć je jako nowe pozycje, czy pominąć — pojedynczo lub zbiorczo.',
  magazynStockUnmatchedNotice:
    'Uwaga: w pliku jest też {n} nowych pozycji, których nie ma w katalogu — decyzja niżej w tym oknie.',
  magazynStockCreate: 'Utwórz',
  magazynStockIgnore: 'Pomiń',
  magazynStockCreateAll: 'Utwórz wszystkie',
  magazynStockIgnoreAll: 'Pomiń wszystkie',
  applyToAllLabel: 'Dla wszystkich:',
  // Warehouse raw-stock import (batches / expiry)
  rawStockImportHint:
    'Wczytuje stany surowców z pliku magazynu (zakładka „Stan surowców”). Dopasowuje surowce po nazwie. Stan może być rozbity na partie z różnymi datami ważności (kolumna F, a po reteście kolumna H). Nowe pozycje z pliku możesz utworzyć lub pominąć w oknie decyzji.',
  rawStockImportFailed: 'Nie udało się zaimportować stanów surowców',
  rawStockImportSummary: 'Zaimportowano surowców: {imported}, odrzucono: {rejected}.',
  rawStockDiffTitle: 'Import stanów surowców — niezgodne sumy',
  rawStockDiffIntro:
    'Dla poniższych surowców partie z pliku („Stan potwierdzony przez magazyn”) nie sumują się do wartości sumarycznej z pliku („Stan MP Firma GD”). Zdecyduj, czy zaimportować dane z pliku, czy odrzucić (zostawić obecny stan w katalogu).',
  rawStockBatchSum: 'Stan potwierdzony przez magazyn',
  rawStockReportedTotal: 'Stan MP Firma GD',
  rawStockTake: 'Importuj z pliku',
  rawStockReject: 'Odrzuć',
  rawStockTakeAll: 'Importuj wszystkie',
  rawStockRejectAll: 'Odrzuć wszystkie',
  // Expiry / batches (catalog + calculators)
  stockBatches: 'Partie / daty ważności',
  stockBatchCount1: '{n} partia',
  stockBatchCount2: '{n} partie',
  stockBatchCount5: '{n} partii',
  stockTotal: 'Razem',
  stockBatchesEditHint:
    'Dodaj partie ze stanem i datą ważności. Data po reteście (fiz.-chem.) nadpisuje pierwotną. Zapisanie zmian oznacza stan jako ustawiony ręcznie.',
  stockBatchAdd: 'Dodaj partię',
  expiryRetest: 'Ważność po reteście',
  maxProducibleExpiredExcluded: 'pominięto {n} (przeterminowane)',
  expiredReportPanelHint:
    'Poniższe partie są przeterminowane. Zaznacz te, które chcesz uznać za dostępne, i przegeneruj raport.',
  expiredReportRegenerate: 'Przegeneruj raport',
  expiry: 'Ważność',
  expiryOriginal: 'pierwotna',
  expired: 'przeterminowane',
  expiresInDays: 'za {n} dni',
  noExpiry: 'bez daty ważności',
  expiryFilterAll: 'Wszystkie',
  expiryFilterExpired: 'Przeterminowane',
  expiryFilterExpiring: 'Kończy się wkrótce',
  expiryFilterWithinDays: 'Ważność kończy się w ciągu',
  expiredStockTitle: 'Przeterminowany zapas',
  expiredStockIntro:
    'Poniższe partie są przeterminowane (minęła data ważności). Zdecyduj, czy uznać je za ważne (dostępne) w tej kalkulacji. Domyślnie są pomijane.',
  expiredStockSkipAll: 'Pomiń wszystkie',
  expiredStockIncludeAll: 'Uwzględnij wszystkie',
  expiredStockDecision: 'Decyzja',
  expiredStockSkip: 'Pomiń',
  expiredStockInclude: 'Uwzględnij',
  expiredStockContinue: 'Kontynuuj kalkulację',
  capacityMl: 'Pojemność (ml)',
  density: 'Gęstość (g/ml)',
  laborCost: 'Koszt konfekcji (zł/szt.)',
  ingredients: 'Surowce',
  packaging: 'Komponenty',
  percentage: 'Udział (%)',
  qtyPerUnit: 'Ilość / opakowanie',
  packingScheme: 'Opakowanie zbiorcze',
  packingSchemeHint: 'Pojemność na komponencie, zużycie per produkt na tier.',
  packingCapacity: 'Pojemność',
  packingCapacityUnit: 'Jednostka',
  packingCapacityMissing:
    'Komponent „{name}" nie ma ustawionej pojemności — kalkulacje będą puste.',
  packingConsumption: 'Zużycie',
  packingConsumptionOverride: 'Nadpisz ręcznie',
  packingPerProduct: 'Per produkt',
  packingScope: 'Powiązanie',
  packingScopePerUnit: 'Do produktu',
  packingScopePerBulk: 'Do masy własnej',
  packingBulkUnitInvalid: 'Powiązanie z masą wymaga jednostki kg lub l.',
  packagingKind: 'Typ opakowania',
  packagingKindProduct: 'Produkt',
  packagingKindMass: 'Masa',
  packingFixedOneUnit: 'Produkt zawsze zajmuje 1 szt.',
  packingMassPerPiece: 'mieści ≈ {kg} kg masy / 1 szt.',
  depShortageTitle: 'Braki opakowań zbiorczych',
  depShortageIntro:
    'Tych opakowań zbiorczych zabraknie. Zdecyduj dla każdego: licz brak normalnie (trafi do zamówienia), zaakceptuj brak (komponent zostanie pominięty w tym wyliczeniu), albo podmień na inne opakowanie na czas tego wyliczenia.',
  depShortageConsumedBy: 'Zużywane przez',
  depShortageCount: 'Licz brak',
  depShortageAccept: 'Zaakceptuj brak',
  depShortageContinue: 'Kontynuuj',
  depShortageDetailReport: 'potrzeba {required} szt., stan {available} szt., brak {shortage} szt.',
  depShortageDetailMax: 'stan {available} szt. — ogranicza produkcję do {maxUnits} szt.',
  depShortageSubstitute: 'Podmień',
  depShortageSubstitutePick: 'Wybierz zamiennik',
  depShortagePanelHint:
    'Poniżej Twoje decyzje o brakach opakowań zbiorczych z tego wyliczenia. Zmień je i przegeneruj raport.',
  depShortageSubstitutedWith: 'podmieniono na „{name}"',
  productTabBasics: 'Podstawowe dane',
  componentDependencies: 'Zużywa',
  componentDependenciesHint:
    '1 sztuka tego komponentu pociąga za sobą zużycie poniższych komponentów. Wartości w jednostkach pojemności komponentu zużywanego.',
  componentDependenciesConsumed: 'Komponent',
  componentDependenciesAmount: 'Ilość',
  unitUnits: 'szt.',
  moqUnits: 'MOQ produktu (szt.)',
  planItemBelowMoqWarning:
    'Ilość poniżej MOQ produktu ({moq} szt.) — fabryka może nie przyjąć zamówienia.',
  sachetMassKg: 'Masa na saszetki (kg)',
  sachetsCount: 'Liczba saszetek (z masy)',
  recipeSumWarning: 'Suma % poniżej 100 — woda dolewana do 100% jest pomijana w kalkulacji.',
  recipeSumError: 'Suma % przekracza 100 — popraw recepturę.',
  recipesImportXlsx: 'Importuj receptury (xlsx)',
  recipesExportXlsx: 'Eksportuj receptury (xlsx)',
  recipesImportDialogTitle: 'Import receptur z pliku XLSX',
  recipesImportModeMerge: 'Scal (aktualizuj istniejące)',
  recipesImportModeMergeDesc:
    'Aktualizuje receptury produktów, które już są w bazie (zastępuje surowce i komponenty), dodaje nowe produkty. Produkty spoza pliku pozostają nietknięte.',
  recipesImportModeOverwrite: 'Zastąp (plik = źródło prawdy)',
  recipesImportModeOverwriteDesc:
    'Plik staje się źródłem prawdy: usuwa z bazy wszystkie produkty, których nie ma w pliku, oraz nadpisuje istniejące. Brakujące surowce i komponenty są tworzone w katalogu w obu trybach.',
  recipesImportConfirm: 'Importuj',
  recipesImportSummaryTitle: 'Podsumowanie importu',
  recipesImportProductsCreated: 'Utworzone produkty',
  recipesImportProductsUpdated: 'Zaktualizowane produkty',
  recipesImportProductsSkipped: 'Pominięte produkty',
  recipesImportRawCreated: 'Nowe surowce w katalogu',
  recipesImportComponentsCreated: 'Nowe komponenty w katalogu',
  recipesImportQtyReviewNote:
    'Kartony zbiorcze, taśmy, beczki i worki trafiły do "Opakowania zbiorczego" z pojemnością 1 — uzupełnij faktyczne pojemności (np. 50 produktów / karton) w edytorze produktu.',
  recipesImportWarnings: 'Ostrzeżenia',
  recipesImportPerProductTitle: 'Szczegóły per produkt',
  recipesImportActionCreated: 'utworzony',
  recipesImportActionUpdated: 'zaktualizowany',
  recipesImportActionSkipped: 'pominięty',
  recipesExportSuccess: 'Wyeksportowano receptury do pliku',
  recipesExportFailed: 'Eksport nie powiódł się',
  recipesImportFailed: 'Import nie powiódł się',
  recipeUnresolvedTitle: 'Nierozpoznane pozycje z pliku ({n})',
  recipeUnresolvedSubtitle:
    'Plik odwołuje się do surowców lub komponentów, których nie ma w katalogu. Wybierz, co zrobić z każdą pozycją zanim zaimportujemy produkty.',
  recipeUnresolvedSectionRaws: 'Surowce',
  recipeUnresolvedSectionComponents: 'Komponenty',
  recipeUnresolvedColName: 'Z pliku',
  recipeUnresolvedColUsedIn: 'Użyte w produktach',
  recipeUnresolvedAnalyzing: 'Analizuję plik…',
  recipeUnresolvedCommitting: 'Importuję produkty…',
  recipeUnresolvedApplyAll: 'Zastosuj i zaimportuj',
  recipeUnresolvedCancelAbort: 'Anuluj import',
  recipeUnresolvedExpand: 'Rozwiń pojedynczo',
  recipeUnresolvedNoneTitle: 'Wszystko jest już w katalogu',
  recipeUnresolvedNoneSubtitle: 'Możesz od razu kontynuować import.',
  recipeUnresolvedRequiresTarget:
    'Aby zapisać alias lub zmienić nazwę, najpierw wybierz dopasowanie z katalogu.',
  selectXlsxFiles: 'Wybierz pliki xlsx',
  importStockFiles: 'Importuj stany',
  rawXlsxLabel: 'Eksport surowców (xlsx)',
  componentXlsxLabel: 'Eksport komponentów (xlsx)',
  rowsImported: 'Zaimportowane wiersze',
  rowsMatched: 'Dopasowane',
  rowsAmbiguous: 'Wieloznaczne',
  rowsUnmatched: 'Niedopasowane',
  noStockYet: 'Brak zaimportowanych stanów. Zaimportuj pliki xlsx z MP Firma.',
  resolveAmbiguity: 'Rozstrzygnij',
  stockWarehouse: 'Magazyn',
  stockNetUnit: 'Cena netto',
  stockVatUnit: 'VAT',
  stockGrossUnit: 'Cena brutto',
  stockNetTotal: 'Wartość netto',
  stockVatTotal: 'VAT (suma)',
  stockGrossTotal: 'Wartość brutto',
  stockManufacturer: 'Symbol producenta',
  stockMpFirmaId: 'ID',
  stockEditRow: 'Edytuj wiersz',
  stockDeleteRow: 'Usuń wiersz',
  stockDeleteSnapshot: 'Usuń import',
  stockDeleteSnapshotConfirm:
    'Usunąć cały zaimportowany stan ({kind})? Tej operacji nie można cofnąć.',
  stockSnapshotImported: 'Zaimportowano',
  stockSourceFile: 'Plik źródłowy',
  stockUnmatchedOnly: 'Tylko niedopasowane',
  stockAllMatched: 'Wszystkie pozycje zostały dopasowane.',
  bsxIntegration: 'Integracja z BSX',
  bsxImportButton: 'Pobierz z BSX',
  bsxCloudKey: 'Klucz do chmury',
  bsxUsername: 'Login (e-mail)',
  bsxPassword: 'Hasło',
  bsxPasswordStored: 'Hasło zapisane (zaszyfrowane lokalnie)',
  bsxPasswordNotStored: 'Brak hasła',
  bsxSetPassword: 'Zapisz hasło',
  bsxClearPassword: 'Usuń hasło',
  bsxRawIdstock: 'ID magazynu surowców',
  bsxComponentIdstock: 'ID magazynu komponentów',
  bsxTestConnection: 'Testuj połączenie',
  bsxConnectionOk: 'Połączenie OK',
  bsxConnectionFailed: 'Błąd połączenia',
  bsxMissingConfig: 'Najpierw uzupełnij dane BSX w Ustawieniach.',
  bsxImporting: 'Pobieranie z BSX…',
  bsxShowWarehouses: 'Pokaż dostępne magazyny',
  bsxWarehousesHint:
    'Przypisz właściwe ID poniżej. Dla większości użytkowników magazyn surowców to ID 6, komponentów to ID 7.',
  bsxLastFetched: 'Ostatnio pobrano',
  bsxFetchStock: 'Pobierz stany',
  bsxFetchStockSubtitle:
    'Połącz się z BSX i pobierz aktualne stany magazynowe surowców oraz komponentów',
  bsxNotConfigured:
    'Skonfiguruj integrację z BSX w Ustawieniach, aby pobierać stany automatycznie.',
  manualXlsxImport: 'Import ręczny z pliku xlsx',
  manualXlsxImportHint:
    'Alternatywne źródło — jeżeli BSX jest niedostępne lub chcesz wczytać snapshot z pliku.',
  show: 'Pokaż',
  hide: 'Ukryj',
  bsxPricesLoading: 'Doładowywanie cen z PZ…',
  bsxPricesLoadingHint:
    'Stany są już widoczne. Ceny netto/VAT/brutto pojawią się za ~30-60 sekund. Możesz w tym czasie rozstrzygać dopasowania.',
  bsxPricesFailed: 'Błąd pobierania cen',
  planName: 'Nazwa planu',
  reportName: 'Nazwa raportu',
  selectedPlan: 'Wybrany plan',
  planItems: 'Pozycje planu',
  bulkMass: 'Masa luzem (kg, do saszetek)',
  computeShortages: 'Oblicz zapotrzebowanie',
  computeCost: 'Oblicz koszt',
  generateEmails: 'Wygeneruj maile',
  supplierMail: 'Mail do dostawców',
  planStatusDraft: 'Szkic',
  planStatusComputed: 'Policzony',
  planStatusArchived: 'Zarchiwizowany',
  planStatusDraftTooltip:
    'Plan utworzony, ale jeszcze nie policzono zapotrzebowania surowców i komponentów.',
  planStatusComputedTooltip:
    'Zapotrzebowanie zostało policzone — można wygenerować raport braków, koszt i maile RFQ.',
  planStatusArchivedTooltip: 'Plan zarchiwizowany — pozostawiony do historii.',
  duplicatePlan: 'Duplikuj plan',
  planCreatedAt: 'Utworzono',
  planUpdatedAt: 'Ostatnia edycja',
  planLinkedReports: 'Powiązane raporty',
  planLinkedShortageReports: 'Raporty braków',
  planLinkedEmailBatches: 'Wygenerowane maile',
  planNoLinkedReports: 'Brak powiązanych raportów',
  required: 'Potrzeba',
  available: 'Stan',
  shortage: 'Brak',
  suggestedOrder: 'Do zamówienia',
  bySupplier: 'Wg dostawcy',
  noShortages: 'Brak braków — można uruchamiać produkcję.',
  readyForProduction: 'Można uruchamiać produkcję',
  warnings: 'Ostrzeżenia',
  shortagesBySupplierTitle: 'Braki wg dostawców',
  fullRequirementTitle: 'Pełne zapotrzebowanie',
  fullRequirementHint:
    'Wszystkie surowce i komponenty tego planu, także te, których nie brakuje: stan → potrzeba → ile zostanie po produkcji (ujemne = brak).',
  fullRequirementFilterAll: 'Wszystko',
  fullRequirementFilterShort: 'Tylko braki',
  fullRequirementLeftOver: 'Zostanie',
  fullRequirementNothingShort: 'Niczego nie brakuje — wszystko jest na stanie.',
  itemKind: 'Typ',
  itemKindRaw: 'surowiec',
  itemKindComponent: 'komponent',
  warehouseMail: 'Mail do magazynu',
  warehouseMailSent: 'Wysłano do magazynu',
  warehouseMailHint:
    'Wszystkie surowce i komponenty z tego raportu w pełnej potrzebnej ilości (z naddatkiem) — do przygotowania przez magazyn na wybrany dzień.',
  warehousePrepareFor: 'Przygotować na dzień',
  warehousePickDateFirst: 'Wybierz dzień, a treść maila uzupełni się sama.',
  warehouseEmail: 'Adres e-mail magazynu',
  warehouseEmailHint:
    'Podpowiadany w „Mail do magazynu” w raporcie zapotrzebowania. Zapisywany na tym komputerze.',
  warehouseStatus: 'Magazyn',
  warehouseComplete: 'wszystko skompletowane',
  warehouseCompleteBanner: 'Wszystko skompletowane — można wysłać listę do magazynu.',
  warehouseAwaiting: 'czeka na dostawy ({n})',
  warehouseAwaitingBanner:
    'Jeszcze nie wszystko skompletowane — brak potwierdzenia dostawy od: {names}. Mail można wysłać mimo to.',
  warehouseSentTag: 'wysłano — na {date}',
  warehouseMailTooLong:
    'Lista jest długa — program pocztowy może uciąć treść otwartą przez „{open}”. Użyj „{copy}” i wklej ją do maila.',
  emailTo: 'Do',
  emailSubject: 'Temat',
  emailBody: 'Treść',
  emailLanguage: 'Język maila',
  refineWithAI: 'Popraw z AI',
  aiUnavailable: 'AI niedostępne — brak klucza w buildzie',
  openInMailClient: 'Otwórz w mailu',
  unitCost: 'Koszt jednostkowy',
  totalPlanCost: 'Łączny koszt planu',
  missingPrices: 'Brak cen dla',
  costCalculatorHeroHint:
    'Wybierz jeden lub kilka planów, aby policzyć koszt jednostkowy każdego produktu i sumę całego planu.',
  costCalculatorSelectPlans: 'Wybierz plany',
  missingPricesTooltipHeader: 'Pozycje bez ceny zakupu',
  missingPricesTooltipExplain:
    'Te surowce / komponenty są w recepturze, ale nie mają zapisanej ostatniej ceny zakupu netto. Koszt jednostkowy i łączny są zaniżone — uzupełnij ceny w widoku Surowce lub Komponenty (pole „Ostatnia cena zakupu") albo zaimportuj dostawę.',
  missingPricesAllPriced:
    'Wszystkie surowce i komponenty mają zapisaną cenę — koszt jest kompletny.',
  bulkPackagingCost: 'Opakowania zbiorcze',
  costItems: 'Składowe kosztu',
  costItemsHint:
    'Wszystko, co składa się na koszt 1 szt. produktu. Cenę można poprawić na miejscu — zapisuje się w katalogu surowców / komponentów i przelicza plan.',
  costItemQty: 'Zużycie / szt.',
  costItemUnitPrice: 'Cena jedn.',
  costItemCost: 'Koszt / szt.',
  costItemNoPrice: 'brak ceny',
  costItemViaDependency: 'przez zużycie',
  priceHistory: 'Historia zmian ceny',
  priceHistoryEmpty: 'Brak zapisanych zmian ceny.',
  priceHistoryCurrent: 'aktualna',
  priceSourceManual: 'ręcznie',
  priceSourceImport: 'import',
  priceEdit: 'Edytuj cenę',
  priceNotSet: 'brak ceny',
  settingsLanguage: 'Język aplikacji',
  settingsDarkMode: 'Ciemny motyw',
  settingsLightMode: 'Jasny motyw',
  settingsWasteFactor: 'Naddatek na straty (×)',
  overage: 'Naddatek',
  overageInherited: 'auto',
  overageInheritedTooltip: 'Dziedziczy wartość domyślną',
  overageEdit: 'Edytuj naddatek',
  overageInheritHint: 'Puste = dziedziczy domyślny ({n}%)',
  overageDefaultRaw: 'Domyślny naddatek — surowce (%)',
  overageDefaultComponent: 'Domyślny naddatek — komponenty (%)',
  overageSetForAll: 'Ustaw dla wszystkich',
  overageSetForAllHint:
    'Wpisuje podaną wartość jako indywidualny naddatek do każdej pozycji (kasuje dziedziczenie).',
  overageSetForAllConfirm:
    'Ustawić naddatek {pct}% dla wszystkich {n} pozycji? Nadpisze to indywidualne wartości.',
  overageSetForAllDone: 'Ustawiono naddatek dla {n} pozycji.',
  overageResetToDefault: 'Przywróć dziedziczenie (domyślny)',
  overageResetAll: 'Przywróć dziedziczenie dla wszystkich',
  overageResetAllHint:
    'Kasuje indywidualny naddatek na każdej pozycji — wszystkie wrócą do wartości domyślnej.',
  overageResetAllConfirm:
    'Przywrócić dziedziczenie domyślnego naddatku dla wszystkich {n} pozycji? Skasuje to indywidualne wartości.',
  overageResetAllDone: 'Przywrócono dziedziczenie dla {n} pozycji.',
  settingsDefaultCurrency: 'Domyślna waluta',
  settingsDefaultEmailLanguage: 'Domyślny język maili RFQ',
  settingsLLM: 'AI / LLM',
  settingsLLMDefault: 'Domyślnie używaj AI w funkcjach AI-zdolnych',
  settingsLLMStatus: 'Status AI',
  settingsBackup: 'Kopia danych',
  exportData: 'Eksportuj dane',
  importData: 'Importuj dane',
  importDataMerge: 'Importuj (scal)',
  importDataReplace: 'Importuj (zastąp)',
  backupStatusLine: 'Ostatnia automatyczna kopia: {date} • plików w folderze: {count}',
  backupStatusNone: 'Nie zapisano jeszcze automatycznej kopii.',
  backupOffsiteOn: 'Kopia do prywatnego repozytorium GitHub: włączona.',
  backupOffsiteOff:
    'Kopia do GitHub: nieskonfigurowana na tej maszynie (opcjonalne — patrz config/backup-config.example.yml).',
  backupOpenFolder: 'Otwórz folder kopii',
  backupExported: 'Zapisano kopię: {path}',
  backupImported: 'Przywrócono dane ({applied} rekordów).',
  backupImportConfirmMerge:
    'Import scali dane z pliku z obecnymi (nadpisze rekordy o tych samych identyfikatorach). Kontynuować?',
  backupImportConfirmReplace1:
    'Import w trybie ZASTĄP usunie WSZYSTKIE obecne dane (u każdego użytkownika tej bazy!) i wstawi dane z pliku. Kontynuować?',
  backupImportConfirmReplace2:
    'Na pewno? Przed importem zapisze się kopia bezpieczeństwa obecnego stanu w folderze kopii.',
  backupError: 'Błąd kopii zapasowej',
  backupAutoCreated: 'Automatyczna kopia danych z {date} zapisana.{offsite}',
  backupExitCreated: 'Kopia danych odświeżona przy zamykaniu ({date}).{offsite}',
  backupExitInProgress: 'Tworzę kopię zapasową danych — zamykam aplikację…',
  backupExitFailed:
    'Nie udało się utworzyć kopii zapasowej przy zamykaniu (szczegóły w logu aplikacji).',
  backupOffsiteOk: ' Wysłano też do repozytorium GitHub.',
  backupOffsiteFailed: ' Nie udało się wysłać do GitHub — kopia tylko lokalna.',
  about: 'Informacje',
  appVersion: 'Wersja aplikacji',
  checkForUpdates: 'Sprawdź aktualizacje',
  download: 'Pobierz',
  version: 'wersja',
  selectProduct: 'Wybierz produkt',
  selectSupplier: 'Wybierz dostawcę',
  assignSupplier: 'Przypisz dostawcę',
  changeSupplier: 'Zmień dostawcę',
  unassignedSupplier: 'Bez przypisanego dostawcy',
  unitsShort: 'szt.',
  maxProducibleHero: 'Możesz wyprodukować',
  maxProducibleHeroHint:
    'Wybierz jeden lub kilka produktów, aby zobaczyć ile sztuk można złożyć z aktualnych stanów.',
  maxProducibleEmptyRecipe: 'Produkt nie ma receptury — uzupełnij surowce i komponenty.',
  maxProducibleNoLimit:
    'Wszystkie pozycje są dostarczane przez fabrykę — brak ograniczeń materiałowych.',
  maxProducibleLimitedBy: 'Limituje',
  maxProducibleWhyHeader: 'Dlaczego nie więcej',
  maxProducibleZeroStock: 'Brak stanu — żadnej sztuki nie da się złożyć z aktualnymi danymi.',
  maxProducibleSelectProducts: 'Wybierz produkty',
  maxProducibleSelectAll: 'Zaznacz wszystkie',
  maxProducibleClearSelection: 'Wyczyść',
  maxProducibleSelectedCount: 'wybrano',
  maxProducibleRefresh: 'Odśwież',
  maxProducibleShowDetails: 'Pokaż szczegóły',
  maxProducibleHideDetails: 'Ukryj szczegóły',
  bottleneckTag: 'wąskie gardło',
  perUnitLabel: 'Na 1 szt.',
  enoughFor: 'Wystarczy na',
  compute: 'Oblicz',
  dashboardStartStep: 'Krok 1',
  dashboardStartCta: 'Importuj stany magazynowe',
  dashboardStartHint: 'Wczytaj eksporty xlsx z MP Firma — to punkt startowy całego procesu.',
  dashboardYourData: 'Twoje dane',
  dashboardMissingItems: 'Brakujące pozycje',
  dashboardNoMissing: 'Brak braków — wszystko jest na stanie.',
  dashboardNoReportYet: 'Brak raportu zapotrzebowania. Utwórz plan i policz braki.',
  dashboardLastReport: 'Ostatni raport',
  dashboardSeeFullReport: 'Pokaż pełny raport',
  dashboardShortageBy: 'Wg dostawcy',
  dashboardOrder: 'Do zamówienia',
  dashboardWelcomeEyebrow: 'Cutis Production Planner',
  dashboardWelcomeMorning: 'Dzień dobry',
  dashboardWelcomeAfternoon: 'Miłego dnia',
  dashboardWelcomeEvening: 'Dobry wieczór',
  dashboardWelcomeNight: 'Pracujesz po nocy?',
  dashboardWelcomeTagline:
    'Zaplanuj produkcję, sprawdź braki, wyślij maile RFQ — wszystko w jednym miejscu.',
  dashboardWelcomeMottoIntro: 'Pracuj z uśmiechem i powtarzaj nasze motto:',
  dashboardWelcomeMotto: 'Od jednego strzała jeszcze nikt się nie uzależnił',
  dashboardActiveOrders: 'Aktywne zamówienia',
  dashboardActiveOrdersHint: 'Postęp prac dla każdego zamówienia w toku',
  dashboardNoActiveOrders: 'Brak aktywnych zamówień.',
  dashboardOrdersSeeAll: 'Wszystkie zamówienia',
  dashboardOrderNoTasks: 'Brak zadań w workflow',
  loadDemoTitle: 'Dane demo',
  loadDemoBody:
    'Wczytuje fikcyjną firmę: 4 dostawców, 7 surowców (z jednym fabrycznym i jednym pustym), 3 komponenty, jeden produkt z recepturą, gotowy plan na 1000 sztuk i stany magazynowe. Po wczytaniu od razu można obliczyć zapotrzebowanie i wygenerować maile.',
  loadDemoButton: 'Wczytaj dane demo',
  loadDemoConfirm:
    'To zastąpi WSZYSTKIE obecne dane (dostawcy, surowce, komponenty, produkty, plany, stany). Ustawienia zostają. Kontynuować?',
  loadDemoSuccess:
    'Wczytano dane demo. Przejdź do „Plan produkcji" i kliknij „Oblicz zapotrzebowanie".',
  wipeDataTitle: 'Wyczyść dane',
  wipeDataBody:
    'Usuwa WSZYSTKIE dane biznesowe (dostawcy, surowce, komponenty, produkty, plany, stany magazynowe). Ustawienia aplikacji zostają. Użyj, gdy chcesz wyjść z trybu demo i zacząć z czystym kontem.',
  wipeDataButton: 'Wyczyść wszystkie dane',
  wipeDataConfirm:
    'Tej operacji nie można cofnąć. Usunąć wszystkich dostawców, surowce, komponenty, produkty, plany i stany magazynowe? Ustawienia zostaną zachowane.',
  wipeDataSuccess:
    'Dane wyczyszczone. Możesz teraz dodać własnych dostawców, surowce i produkty albo zaimportować backup.',
  adoptAsRaw: 'Dodaj jako surowiec',
  adoptAsComponent: 'Dodaj jako komponent',
  adoptAllUnmatched: 'Dodaj wszystkie nierozpoznane ({n})',
  adoptAllConfirm:
    'Utworzyć {n} nowych pozycji w katalogu na podstawie nierozpoznanych wierszy? Domyślne wartości: jednostka „kg" dla surowców, typ „other" dla komponentów; bez dostawcy. Możesz później dopiąć szczegóły w widokach Surowce/Komponenty.',
  resolveRowTitle: 'Nierozpoznana pozycja',
  resolveRowSubtitleRaw: 'Surowiec z importu — wybierz, jak go dopasować do katalogu.',
  resolveRowSubtitleComponent: 'Komponent z importu — wybierz, jak go dopasować do katalogu.',
  resolveRowFromImport: 'Z importu',
  resolveRowSuggestions: 'Podobne w bazie',
  resolveRowNoSuggestions: 'Nie znalazłem żadnych zbliżonych pozycji w bazie.',
  resolveRowSuggestionConfidence: 'podobieństwo',
  resolveRowActionUseOnce: 'Użyj tylko w tym imporcie',
  resolveRowActionUseOnceHint:
    'Powiąż ten wiersz z wybraną pozycją katalogu, ale bez zapisu na stałe.',
  resolveRowActionSaveAlias: 'Zapisz alias na stałe',
  resolveRowActionSaveAliasHint:
    'Zapamiętaj „{import}" jako alias „{catalog}". Kolejne importy z tą nazwą będą dopasowane automatycznie.',
  resolveRowActionRename: 'Zmień nazwę w bazie',
  resolveRowActionRenameHint:
    'Przepisz nazwę katalogową „{catalog}" na „{import}" (z importu). Dotychczasowa nazwa zostanie zapisana jako alias, więc stare powiązania działają dalej.',
  resolveRowActionAddNew: 'Dodaj jako nową pozycję',
  resolveRowActionAddNewHint: 'Utwórz nowy wpis w katalogu z nazwą z importu.',
  resolveRowChooseSuggestion: 'Wybierz pozycję z bazy, do której pasuje ten wiersz.',
  resolveRowPickAction: 'Wybierz akcję.',
  resolveRowProgress: 'Pozycja {n} z {total}',
  resolveRowSkip: 'Pomiń',
  resolveRowDone: 'Gotowe',
  resolveRowAliasAdded: 'Zapisano alias.',
  resolveRowRenameConfirm:
    'Zmienić nazwę katalogową „{catalog}" na „{import}"? Stara nazwa zostanie zachowana jako alias.',
  bulkResolveTitle: 'Nierozpoznane pozycje ({n})',
  bulkSetAll: 'Ustaw wszystkim:',
  bulkColMapTo: 'Dopasuj do (z bazy)',
  bulkColAction: 'Akcja',
  bulkPickTarget: '— wybierz —',
  bulkSkipRow: 'Pomiń ten wiersz (zostaje nierozpoznany)',
  bulkUnskip: 'Przywróć',
  bulkSkipped: 'Pominięte',
  bulkApplyAll: 'Zastosuj wszystkie ({n})',
  dropZoneTitle: 'Przeciągnij i upuść pliki xlsx',
  dropZoneSubtitle:
    'lub kliknij, aby wybrać. Akceptujemy eksporty MP Firma — surowce i komponenty.',
  dropZoneDragOver: 'Upuść pliki tutaj',
  actionsHeader: 'Akcje',
  removeFile: 'Usuń plik',
  zoom: 'Powiększenie',
  zoomIn: 'Powiększ',
  zoomOut: 'Pomniejsz',
  zoomReset: 'Resetuj powiększenie',
  updateAvailable: 'dostępna do pobrania',
  upToDate: 'Masz najnowszą wersję',
  exportCsv: 'Eksport CSV',
  importCsv: 'Import CSV',
  exportJson: 'Eksport JSON',
  importJson: 'Import JSON',
  exportLabel: 'Eksport',
  importLabel: 'Import',
  exportEmpty: 'Brak danych do eksportu',
  importInvalidFile: 'Nie udało się wczytać pliku',
  nextStep: 'Następny krok',
  goToShortageReport: 'Przejdź do raportu zapotrzebowania',
  goToEmailGenerator: 'Przejdź do generatora maili',
  selectPlanFirst: 'Wybierz plan, aby obliczyć zapotrzebowanie',
  noPlansYet: 'Brak planów produkcji',
  addPlanCta: 'Dodaj plan produkcji',
  addFirstPlanHint: 'Utwórz pierwszy plan produkcji, aby zaplanować surowce i komponenty.',
  noProductsYet: 'Brak produktów',
  defineProductsFirstHint:
    'Najpierw zdefiniuj produkty (z recepturami), aby móc utworzyć plan produkcji.',
  goToProductsCta: 'Przejdź do produktów',
  olderReportsTitle: 'Raporty',
  olderReportsHint: 'Historia obliczonych zapotrzebowań',
  computedAtLabel: 'Obliczono',
  deleteReportConfirm: 'Usunąć raport',
  archiveReport: 'Archiwizuj',
  unarchiveReport: 'Przywróć z archiwum',
  archivedTag: 'archiwalny',
  archivedField: 'Archiwalne',
  showArchived: 'Pokaż archiwalne',
  emailGeneratorHeroTitle: 'Wygeneruj maile RFQ',
  emailGeneratorHeroHint:
    'Wybierz raport zapotrzebowania — to on wskazuje dostawców, do których wyślesz zapytania.',
  selectShortageReportFirst: 'Wybierz raport zapotrzebowania',
  noShortageReportsYet: 'Brak raportów zapotrzebowania',
  goToShortageReportToCompute: 'Przejdź do raportu zapotrzebowania',
  shortageReportNoGroups: 'Brak braków — nie ma do kogo wysyłać maili.',
  olderEmailBatchesTitle: 'Wysłane partie maili',
  olderEmailBatchesHint: 'Historia wygenerowanych zapytań RFQ',
  generatedAtLabel: 'Wygenerowano',
  emailsCount: 'maili',
  sentCount: 'wysłane',
  markSent: 'Oznacz jako wysłany',
  unmarkSent: 'Cofnij maila',
  sentAtLabel: 'Wysłano',
  sentBadge: 'wysłany',
  mailSentBadge: 'mail wysłany',
  markReceived: 'Oznacz jako otrzymane',
  unmarkReceived: 'Cofnij otrzymanie',
  receivedAtLabel: 'Otrzymano',
  receivedBadge: 'otrzymane',
  deleteBatchConfirm: 'Usunąć partię maili',
  emailBatchTitle: 'Maile RFQ',
  existingBatchChooserTitle: 'Paczka maili już istnieje',
  existingBatchChooserHint:
    'Dla tego raportu istnieją już paczki maili RFQ. Otwórz wybraną lub wygeneruj nową.',
  existingBatchChooserHintOne:
    'Dla tego raportu istnieje już paczka maili RFQ. Otwórz ją lub wygeneruj nową.',
  existingBatchOpenAction: 'Otwórz tę paczkę',
  existingBatchOpenLatestAction: 'Otwórz najnowszą',
  existingBatchCreateNewAction: 'Wygeneruj nową paczkę',
  existingBatchCancelAction: 'Anuluj',
  navBack: 'Wstecz',
  navForward: 'Naprzód',
  navHistory: 'Nawigacja',
  openPlan: 'Otwórz plan',
  linkedPlanDeleted: 'Powiązany plan został usunięty i nie jest już dostępny.',
  linkedReportDeleted: 'Powiązany raport zapotrzebowania został usunięty i nie jest już dostępny.',
  linkedPlanDeletedTag: 'plan usunięty',
  linkedReportDeletedTag: 'raport usunięty',
  orders: 'Zamówienia',
  ordersEmpty: 'Brak zamówień. Utwórz pierwsze zamówienie, aby rozpocząć.',
  orderNew: 'Nowe zamówienie',
  orderName: 'Nazwa zamówienia',
  orderStartDate: 'Data startu',
  orderStatus: 'Status',
  orderStatusDraft: 'Szkic',
  orderStatusInProgress: 'W realizacji',
  orderStatusCompleted: 'Zakończone',
  orderStatusCancelled: 'Anulowane',
  orderNotes: 'Notatki',
  orderDetails: 'Szczegóły zamówienia',
  confirmDeleteOrder: 'Usunąć zamówienie?',
  workflowTemplates: 'Szablony workflow',
  workflowTemplatesEmpty: 'Brak szablonów. Utwórz pierwszy, aby przyspieszyć obsługę zamówień.',
  workflowTemplateNew: 'Nowy szablon',
  workflowTemplateNamePlaceholder: 'np. Standardowy proces zamówienia',
  workflowTemplateNoTasks: 'Dodaj zadania do szablonu.',
  workflowTemplateNameRequired: 'Podaj nazwę szablonu.',
  confirmDeleteWorkflowTemplate: 'Usunąć szablon workflow?',
  attachWorkflow: 'Podepnij workflow',
  detachWorkflow: 'Odepnij workflow',
  confirmDetachWorkflow: 'Odpiąć workflow od zamówienia? Postęp zadań zostanie usunięty.',
  selectWorkflowTemplate: 'Wybierz szablon workflow',
  noWorkflowAttached: 'Brak podpiętego workflow. Wybierz szablon, aby rozpocząć.',
  workflow: 'Workflow',
  workflowTasks: 'Zadania workflow',
  tasks: 'Zadania',
  addTask: 'Dodaj zadanie',
  taskNamePlaceholder: 'Nazwa zadania',
  taskType: 'Typ',
  taskTypeCustom: 'Własne',
  taskTypeImportStock: 'Import stanów magazynowych',
  taskTypeGenerateShortage: 'Generowanie raportu zapotrzebowania',
  taskTypeGenerateEmails: 'Generowanie maili do dostawców',
  taskStatusTodo: 'Do zrobienia',
  taskStatusInProgress: 'W trakcie',
  taskStatusDone: 'Zrobione',
  tasksDoneOf: 'Ukończono {done} z {total}',
  taskStartDate: 'Start',
  taskEndDate: 'Koniec',
  taskDuration: 'Czas trwania',
  taskNote: 'Notatka',
  taskNotePlaceholder: 'Dodatkowe informacje dla tego zadania (opcjonalne)',
  taskAddNote: 'Dodaj notatkę',
  taskEditNote: 'Edytuj notatkę',
  totalDuration: 'Łącznie',
  days: 'dni',
  markInProgress: 'Rozpocznij',
  markDone: 'Zakończ',
  markTodo: 'Cofnij',
  taskSkipWarning: 'Poprzednie zadania nie zostały ukończone. Kontynuować?',
  ordersReports: 'Raporty zapotrzebowania',
  ordersReportsEmpty: 'Brak raportów dla tego zamówienia.',
  newReport: 'Powiąż raport',
  selectPlan: 'Wybierz plan produkcyjny',
  backToOrder: 'Wróć do zamówienia',
  taskInProgressNote: 'Zadanie z workflow zamówienia jest w trakcie realizacji.',
  taskAlreadyDoneNote: 'To zadanie z workflow zamówienia jest już oznaczone jako zrobione.',
  markTaskDone: 'Oznacz zadanie jako zrobione',
  reopenTask: 'Przywróć do realizacji',
  openScreen: 'Wykonaj',
  orderTemplate: 'Szablon',
  orderEndDate: 'Data zakończenia',
  changeStatus: 'Zmień status',
  workflowTemplatePreview: 'Podgląd szablonu',
  workflowTemplateDeleted: 'Szablon został usunięty',
  orderDeleted: 'Powiązane zamówienie zostało usunięte',
  orderDeletedTag: 'zamówienie usunięte',
  goToReportsView: 'Otwórz widok raportów',
  linkOrder: 'Powiąż z zamówieniem',
  unlinkOrder: 'Odepnij zamówienie',
  pickReportToOpen: 'Wybierz raport do otwarcia',
  pickEmailBatchToOpen: 'Wybierz wpis mailowy do otwarcia',
  batchName: 'Nazwa paczki',
  // --- audit fixes: reports/email/stock ---
  reportLabelNoShortages: 'brak braków',
  loadReportsFailed: 'Nie udało się wczytać raportów.',
  loadEmailBatchesFailed: 'Nie udało się wczytać wysyłek maili.',
  loadDataFailed: 'Nie udało się wczytać danych: {error}',
  emailBatchMissing: 'Ta wysyłka maili już nie istnieje.',
  emailBodySaving: 'Zapisywanie…',
  emailBodySaveFailed: 'Treść nie została zapisana: {error}. Zapis zostanie ponowiony przy kolejnej zmianie lub po kliknięciu poza polem.',
  emailLanguageLabel: 'Język maila',
  reportRenameUnsaved: 'Nie można zmienić nazwy raportu, który nie został jeszcze zapisany.',
  stockMatchColumn: 'Dopasowanie',
  stockNoSnapshot: 'Brak zaimportowanego stanu, do którego można przypisać pozycję.',
  stockImportSubtitle: 'Import xlsx z MP Firma. Aplikacja dopasuje pozycje do istniejących surowców i komponentów po symbolu lub nazwie. Pozycje wieloznaczne lub nierozpoznane można rozstrzygnąć ręcznie.',
  bulkApplyFailedRows: 'Nie udało się zastosować {n} pozycji — pozostały na liście, pozostałe zostały zapisane:',
  actionFailed: 'Operacja nie powiodła się: {error}',
  aiStatusLoadFailed: 'Nie udało się sprawdzić dostępności AI: {error}',
  settingsLoadFailed: 'Nie udało się wczytać ustawień: {error}',
  emailBatchesCheckFailed: 'Nie udało się sprawdzić istniejących wysyłek maili ({error}) — utworzono nową.',
  taskStatusUpdateFailed: 'Nie udało się zmienić statusu zadania: {error}',
  taskNoteSaveFailed: 'Nie udało się zapisać notatki: {error}',
  migrationBannerText: 'Wykryto dane z poprzedniej wersji aplikacji. Prześlij je raz do chmury, aby były współdzielone z innymi użytkownikami.',
  migrationBannerButton: 'Prześlij dane do chmury',
  migrationDoneTitle: 'Przeniesiono do chmury',
  migrationDoneDetails: '• Dostawcy: {suppliers}\n• Surowce: {rawMaterials}\n• Komponenty: {components}\n• Produkty: {products}\n• Plany: {plans}\n• Stany magazynowe: {snapshots}\n• Raporty: {reports}\n• Maile RFQ: {emailBatches}',
  migrationFailedTitle: 'Błąd migracji',
  errorBoundaryTitle: 'Coś poszło nie tak',
  errorBoundaryHint: 'Ten ekran napotkał błąd. Przeładuj aplikację — zapisane dane są bezpieczne.',
  errorBoundaryReload: 'Przeładuj',
  dashboardMoreItems1: '+ {n} pozycja',
  dashboardMoreItems2: '+ {n} pozycje',
  dashboardMoreItems5: '+ {n} pozycji',
  emailCount1: '{n} email',
  emailCount2: '{n} emaile',
  emailCount5: '{n} emaili',
  missingItemsCount1: 'brakująca pozycja',
  missingItemsCount2: 'brakujące pozycje',
  missingItemsCount5: 'brakujących pozycji',
  supplierCount1: '{n} dostawca',
  supplierCount2: '{n} dostawców',
  supplierCount5: '{n} dostawców',
  itemCount1: '{n} pozycja',
  itemCount2: '{n} pozycje',
  itemCount5: '{n} pozycji',
  // --- audit fixes: catalog ---
  loadFailed: 'Nie udało się wczytać danych',
  importSaveFailed:
    'Plik wczytany, ale zapis importu się nie powiódł — część wierszy mogła zostać zapisana',
  settingsSaveFailed: 'Nie udało się zapisać ustawień',
  componentTypeLabel: 'Typ',
  componentNoCapacityWarning:
    'Bez pojemności ten komponent jest pomijany we wszystkich kalkulatorach (koszt, braki, maksymalna produkcja). Uzupełnij pojemność.',
  componentNoCapacityTooltip: 'Brak pojemności — kalkulatory pomijają ten komponent.',
  rawStockDecisionTitle: 'Import stanów surowców — wymagana decyzja',
  rawStockManualConflictIntro:
    'Stan części surowców ustawiono ręcznie, a plik magazynowy by go zmienił. Wybierz „Importuj z pliku”, aby przyjąć stan z pliku, albo „Odrzuć”, aby zachować ręczną wartość (domyślnie zachowana).',
  rawStockReasonCol: 'Powód',
  rawStockReasonManual: 'Stan ustawiony ręcznie',
  rawStockReasonSumMismatch: 'Σ partii ≠ suma z pliku',
  planStatusColumn: 'Status',
  planEditorSubtitle: 'Zaplanuj produkcję: dodaj produkty pakowane oraz, opcjonalnie, masę luzem.',
  planNoItemsHint: 'Brak produktów. Dodaj pierwszy, aby zaplanować pakowanie.',
  planNoBulkHint: 'Brak masy luzem. Dodaj jeśli planujesz hurt lub saszetki.',
  qtyPerPackUnit: '{qty} szt./op.',
  consumptionPerKgMass: '{qty} {unit}/kg masy',
  consumptionPerPiece: '{qty} {unit}/szt.',
  recipesImportCapacityReview: 'Pojemność do sprawdzenia (przyjęto 1)',
  calcWarningsTitle: 'Wynik może być niepełny',
  costItemsOverageNote: 'Zużycie uwzględnia naddatek.',
  costBulkItemsHint:
    'Wszystko, co składa się na koszt 1 kg masy luzem: surowce i opakowania masowe.',
  costBulkMassKg: 'Masa [kg]',
  costPerKg: 'Koszt / kg',
  costItemQtyPerKg: 'Zużycie / kg',
  costBulkTotal: 'Koszt łącznie',
  rawStockParseWarnings: 'Problemy w pliku (partie zaimportowane bez tych danych)',
  recipeImportWarningsIntro:
    'Plik receptur zawiera problemy opisane poniżej. Sprawdź je przed importem — możesz go jeszcze anulować.',
  recipeImportContinue: 'Kontynuuj import',
};

const en: T = {
  appName: 'Cutis Production Planner',
  language: 'Language',
  darkMode: 'Dark mode',
  dashboard: 'Dashboard',
  products: 'Products',
  rawMaterials: 'Raw materials',
  components: 'Components',
  outerPackaging: 'Shipping packaging',
  outerPackagingPropagate: 'Propagate to {products} products ({tiers} tiers)',
  outerPackagingPropagateTitle:
    'Saves the component and overwrites the capacity on every product tier that uses this component.',
  outerPackagingPropagateHint:
    'Overwrites current capacity on those products. Per-product overrides will be replaced.',
  outerPackagingPropagateConfirm:
    'Replace capacity on {tiers} tier(s) across {products} products with {capacity} {unit} (component "{name}")? Per-product overrides will be lost.',
  outerPackagingPropagateSuccess: 'Updated {tiers} tier(s) in {products} products.',
  outerPackagingPropagateNeedCapacity: 'Set capacity > 0 before propagating.',
  outerPackagingPropagateInProgress: 'Propagating to products…',
  suppliers: 'Suppliers',
  stockImport: 'Stock import',
  stock: 'Stock',
  stockSync: 'Save stock to catalog',
  stockSyncPending:
    'The fetched stock is not saved to the catalog yet — reports still use the old values. Check the matches below and click "Save stock to catalog".',
  stockSyncHint:
    'Write the latest import quantities into the raw materials and components catalog.',
  stockSyncInProgress: 'Syncing stock…',
  stockSyncDone: 'Catalog stock updated: {n}.',
  stockSourceLabel: 'Source',
  stockSourceManual: 'manual',
  stockSourceImport: 'import',
  stockUpdatedAt: 'Stock updated',
  stockNote: 'Warehouse note',
  stockEditManual: 'Edit stock (manual)',
  stockConflictTitle: 'Stock conflicts',
  stockConflictSubtitle:
    'These items were edited manually and the import reports a different stock ({n}). Choose which to keep.',
  stockConflictKeepAll: 'Keep all current',
  stockConflictTakeAll: 'Take all from import',
  stockConflictCurrent: 'Current (manual)',
  stockConflictImported: 'From import',
  stockConflictDecision: 'Decision',
  stockConflictKeep: 'Keep current',
  stockConflictTake: 'Take from import',
  stockConflictApply: 'Apply decisions',
  productionPlan: 'Production plan',
  shortageReport: 'Shortage report',
  emailGenerator: 'Email generator',
  costCalculator: 'Cost calculator',
  maxProducible: 'How many can I produce',
  settings: 'Settings',
  add: 'Add',
  edit: 'Edit',
  delete: 'Delete',
  deleteAll: 'Delete all',
  deleteAllConfirm: 'This cannot be undone. Delete all items ({n}) from this view?',
  deleteAllSuccess: 'Deleted all items ({n}).',
  deleteAllPartial:
    'Deleted {n} of {total}. {blocked} could not be deleted — they are referenced by other entries.',
  deleteAllInProgress: 'Deleting items…',
  deleteBlockedTitle: 'Cannot delete — this item is referenced by:',
  deleteBlockedByRawMaterials: 'Raw materials',
  deleteBlockedByComponents: 'Components',
  deleteBlockedByProducts: 'Products',
  deleteBlockedByPlans: 'Production plans',
  blockedByTitle: 'Cannot delete',
  blockedBySubtitle:
    'This item is referenced elsewhere ({n}). Remove or detach the references first to continue.',
  loaderImporting: 'Importing…',
  loaderExporting: 'Exporting…',
  loaderComputing: 'Computing…',
  loaderGenerating: 'Generating…',
  loaderProcessing: 'Processing…',
  loaderWiping: 'Wiping data…',
  loaderSeeding: 'Loading demo data…',
  save: 'Save',
  cancel: 'Cancel',
  close: 'Close',
  sidebarExpand: 'Expand menu',
  sidebarCollapse: 'Collapse menu',
  sidebarDropHere: 'Drop here',
  signOut: 'Sign out',
  searchClear: 'Clear',
  search: 'Search',
  loading: 'Loading...',
  noData: 'No data',
  yes: 'Yes',
  no: 'No',
  confirm: 'Confirm',
  copy: 'Copy',
  copied: 'Copied',
  copyFailed: 'Copy failed',
  duplicate: 'Duplicate',
  reset: 'Reset',
  columns: 'Columns',
  columnsConfigure: 'Configure visible columns',
  columnResetWidth: 'Restore default column width',
  columnResetWidthShort: 'width',
  preview: 'Preview',
  previewMode: 'Preview mode',
  editMode: 'Edit mode',
  finishEditing: 'Finish editing',
  backToList: 'Back',
  error: 'Error',
  warning: 'Warning',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  notes: 'Notes',
  symbol: 'MP Firma symbol',
  unit: 'Unit',
  quantity: 'Quantity',
  price: 'Price (net, last)',
  currency: 'Currency',
  moq: 'Min. order',
  leadTime: 'Lead time (days)',
  shelfLife: 'Shelf life (months)',
  factorySupplied: 'Supplied by factory',
  supplier: 'Supplier',
  preferredSupplier: 'Preferred supplier',
  alternativeSuppliers: 'Alternative suppliers',
  preferredEmailLanguage: 'Default email language',
  supplierType: 'Supplier type',
  supplierTypeRaw: 'Raw materials',
  supplierTypeComponent: 'Components',
  contactPerson: 'Contact person',
  paymentTerms: 'Payment terms',
  packageSize: 'Package size [kg]',
  rawMaterialsImportXlsx: 'Import raw materials file (xlsx)',
  rawMaterialsImportXlsxHint:
    'Loads a worksheet listing raw materials (columns: name, supplier, contact, email, phone, package size, payment terms, ONetto purchase price, notes). The app creates/updates suppliers and raw materials; manually edited fields are preserved.',
  rawMaterialsImportSummary: 'Import complete',
  rawMaterialsImportRawCreated: 'Raw materials created',
  rawMaterialsImportRawUpdated: 'Raw materials updated',
  rawMaterialsImportRawSkipped: 'Raw materials skipped',
  rawMaterialsImportRawDeleted: 'Raw materials deleted',
  rawMaterialsImportSuppliersCreated: 'Suppliers created',
  rawMaterialsImportSuppliersUpdated: 'Suppliers updated',
  rawMaterialsImportWarnings: 'Warnings',
  rawMaterialsImportFailed: 'Failed to import file',
  rawMaterialsImportDialogTitle: 'Import raw materials from XLSX',
  rawMaterialsImportModeMerge: 'Merge (update existing)',
  rawMaterialsImportModeMergeDesc:
    'Updates raw materials already in the database (keeps manually entered fields, refreshes price, currency, MOQ and preferred supplier), and adds new ones. Materials not in the file are left untouched.',
  rawMaterialsImportModeOverwrite: 'Replace (file = source of truth)',
  rawMaterialsImportModeOverwriteDesc:
    'The file becomes the source of truth: deletes raw materials missing from the file and overwrites file-driven fields (price, currency, MOQ, supplier, notes) for the rest. Suppliers are preserved in both modes.',
  rawMaterialsImportConfirm: 'Import',
  componentsImportXlsx: 'Import components file (xlsx)',
  componentsImportXlsxHint:
    'Loads a worksheet listing components (columns: name, supplier, contact, email, phone, quantity, lead time, payment terms, payment deadline, notes). The app creates/updates suppliers and components; the component type is inferred from the name and manually edited fields are preserved.',
  componentsImportSummary: 'Import complete',
  componentsImportComponentsCreated: 'Components created',
  componentsImportComponentsUpdated: 'Components updated',
  componentsImportComponentsSkipped: 'Components skipped',
  componentsImportComponentsDeleted: 'Components deleted',
  componentsImportSuppliersCreated: 'Suppliers created',
  componentsImportSuppliersUpdated: 'Suppliers updated',
  componentsImportWarnings: 'Warnings',
  componentsImportFailed: 'Failed to import file',
  componentsImportDialogTitle: 'Import components from XLSX',
  componentsImportModeMerge: 'Merge (update existing)',
  componentsImportModeMergeDesc:
    'Updates components already in the database (keeps manually entered fields, refreshes quantity/MOQ, lead time and preferred supplier), and adds new ones. Components not in the file are left untouched.',
  componentsImportModeOverwrite: 'Replace (file = source of truth)',
  componentsImportModeOverwriteDesc:
    'The file becomes the source of truth: deletes components missing from the file and overwrites file-driven fields (MOQ, lead time, supplier, notes) for the rest. Suppliers are preserved in both modes.',
  componentsImportConfirm: 'Import',
  // Warehouse ("Magazyn") stock import
  magazynStockImport: 'Import stock from GD',
  magazynStockImportHint:
    'Loads stock from the warehouse file ("{tab}" tab). Matches catalog items by name — column C (stock) and column E (notes). New items from the file can be created or skipped in the decision dialog.',
  magazynStockImportFailed: 'Failed to import warehouse stock',
  magazynStockNoMatches: 'No item from the file matched the catalog.',
  magazynStockDiffTitle: 'Import warehouse stock',
  magazynStockDiffIntro:
    'The items below have a different stock in the file than in the catalog. For each, choose whether to keep the current stock or overwrite it with the Excel value.',
  magazynStockColItem: 'Item',
  magazynStockColCurrent: 'Catalog stock',
  magazynStockColExcel: 'Excel stock',
  magazynStockColDecision: 'Decision',
  magazynStockKeep: 'Keep current',
  magazynStockTake: 'Overwrite from Excel',
  magazynStockKeepAll: 'Keep all',
  magazynStockTakeAll: 'Overwrite all from Excel',
  magazynStockApply: 'Apply',
  magazynStockSummary: 'Stock updated: {stock}, notes: {notes}, left unchanged: {kept}.',
  magazynStockSummaryIgnored: 'Skipped {n} rows.',
  magazynStockSummaryCreated: 'Created new: {n}.',
  magazynStockUnmatchedIntro:
    'The file has {n} rows not in the catalog. Decide whether to create them as new entries or skip them — individually or in bulk.',
  magazynStockUnmatchedNotice:
    'Note: the file also has {n} new rows not in the catalog — decide on them further down this dialog.',
  magazynStockCreate: 'Create',
  magazynStockIgnore: 'Skip',
  magazynStockCreateAll: 'Create all',
  magazynStockIgnoreAll: 'Skip all',
  applyToAllLabel: 'Apply to all:',
  // Warehouse raw-stock import (batches / expiry)
  rawStockImportHint:
    'Loads raw-material stock from the warehouse file ("Stan surowców" tab). Matches materials by name. Stock can be split into batches with different expiry dates (column F, or column H after a retest). New items from the file can be created or skipped in the decision dialog.',
  rawStockImportFailed: 'Failed to import raw-material stock',
  rawStockImportSummary: 'Imported materials: {imported}, rejected: {rejected}.',
  rawStockDiffTitle: 'Import raw-material stock — sum mismatch',
  rawStockDiffIntro:
    "For the materials below, the file's batch quantities (\"Stock confirmed by warehouse\") don't add up to the file's own total (\"MP Firma GD stock\"). Decide whether to import the file's data or reject it (keep the current catalog stock).",
  rawStockBatchSum: 'Stock confirmed by warehouse',
  rawStockReportedTotal: 'MP Firma GD stock',
  rawStockTake: 'Import from file',
  rawStockReject: 'Reject',
  rawStockTakeAll: 'Import all',
  rawStockRejectAll: 'Reject all',
  // Expiry / batches (catalog + calculators)
  stockBatches: 'Batches / expiry',
  stockBatchCount1: '{n} batch',
  stockBatchCount2: '{n} batches',
  stockBatchCount5: '{n} batches',
  stockTotal: 'Total',
  stockBatchesEditHint:
    'Add batches with a quantity and expiry date. The retest (physico-chemical) date overrides the original. Saving marks the stock as manually set.',
  stockBatchAdd: 'Add batch',
  expiryRetest: 'Expiry after retest',
  maxProducibleExpiredExcluded: 'excluded {n} (expired)',
  expiredReportPanelHint:
    'The batches below are expired. Tick the ones to count as available, then regenerate the report.',
  expiredReportRegenerate: 'Regenerate report',
  expiry: 'Expiry',
  expiryOriginal: 'original',
  expired: 'expired',
  expiresInDays: 'in {n} days',
  noExpiry: 'no expiry',
  expiryFilterAll: 'All',
  expiryFilterExpired: 'Expired',
  expiryFilterExpiring: 'Expiring soon',
  expiryFilterWithinDays: 'Expiring within',
  expiredStockTitle: 'Expired stock',
  expiredStockIntro:
    'The batches below are expired (past their expiry date). Decide whether to count them as valid (available) for this calculation. They are excluded by default.',
  expiredStockSkipAll: 'Skip all',
  expiredStockIncludeAll: 'Include all',
  expiredStockDecision: 'Decision',
  expiredStockSkip: 'Skip',
  expiredStockInclude: 'Include',
  expiredStockContinue: 'Continue calculation',
  capacityMl: 'Capacity (ml)',
  density: 'Density (g/ml)',
  laborCost: 'Confection cost (PLN/unit)',
  ingredients: 'Raw materials',
  packaging: 'Components',
  percentage: 'Share (%)',
  qtyPerUnit: 'Qty / package',
  packingScheme: 'Shipping packaging',
  packingSchemeHint: 'Capacity lives on the component, per-product consumption on the tier.',
  packingCapacity: 'Capacity',
  packingCapacityUnit: 'Unit',
  packingCapacityMissing: 'Component "{name}" has no capacity set — calculations will be blank.',
  packingConsumption: 'Consumption',
  packingConsumptionOverride: 'Manual override',
  packingPerProduct: 'Per product',
  packingScope: 'Scope',
  packingScopePerUnit: 'Per product',
  packingScopePerBulk: 'Per bulk mass',
  packingBulkUnitInvalid: 'Bulk-mass scope requires kg or l capacity unit.',
  packagingKind: 'Packaging type',
  packagingKindProduct: 'Product',
  packagingKindMass: 'Mass',
  packingFixedOneUnit: 'A product always takes 1 unit.',
  packingMassPerPiece: 'holds ≈ {kg} kg of bulk / 1 pc',
  depShortageTitle: 'Secondary packaging shortages',
  depShortageIntro:
    'These secondary packaging components will run short. Decide for each: count the shortage normally (it will be ordered), accept the shortage (the component is left out of this calculation), or substitute another packaging component for this run.',
  depShortageConsumedBy: 'Consumed by',
  depShortageCount: 'Count shortage',
  depShortageAccept: 'Accept shortage',
  depShortageContinue: 'Continue',
  depShortageDetailReport: 'needed {required} pcs, stock {available} pcs, short {shortage} pcs',
  depShortageDetailMax: 'stock {available} pcs — caps production at {maxUnits} units',
  depShortageSubstitute: 'Substitute',
  depShortageSubstitutePick: 'Pick a substitute',
  depShortagePanelHint:
    'Below are your secondary-packaging shortage decisions for this computation. Change them and regenerate the report.',
  depShortageSubstitutedWith: 'substituted with "{name}"',
  productTabBasics: 'Basics',
  componentDependencies: 'Consumes',
  componentDependenciesHint:
    "One unit of this component pulls the components below. Values are in the consumed component's capacity-unit.",
  componentDependenciesConsumed: 'Component',
  componentDependenciesAmount: 'Amount',
  unitUnits: 'units',
  moqUnits: 'Product MOQ (units)',
  planItemBelowMoqWarning:
    'Quantity below product MOQ ({moq} units) — the factory may reject the order.',
  sachetMassKg: 'Sachet mass (kg)',
  sachetsCount: 'Sachets count (from mass)',
  recipeSumWarning: 'Sum below 100% — water filling to 100% is ignored in cost calculation.',
  recipeSumError: 'Sum exceeds 100% — fix the recipe.',
  recipesImportXlsx: 'Import recipes (xlsx)',
  recipesExportXlsx: 'Export recipes (xlsx)',
  recipesImportDialogTitle: 'Import recipes from XLSX',
  recipesImportModeMerge: 'Merge (update existing)',
  recipesImportModeMergeDesc:
    'Updates recipes for products that already exist in the database (replaces raw materials and components), adds new products. Products not present in the file are left untouched.',
  recipesImportModeOverwrite: 'Replace (file = source of truth)',
  recipesImportModeOverwriteDesc:
    'File becomes the source of truth: removes any products from the database that are not in the file, and overwrites existing ones. Missing raw materials and components are auto-created in either mode.',
  recipesImportConfirm: 'Import',
  recipesImportSummaryTitle: 'Import summary',
  recipesImportProductsCreated: 'Products created',
  recipesImportProductsUpdated: 'Products updated',
  recipesImportProductsSkipped: 'Products skipped',
  recipesImportRawCreated: 'New raw materials in catalog',
  recipesImportComponentsCreated: 'New components in catalog',
  recipesImportQtyReviewNote:
    'Outer cartons, tape, barrels and bags landed in "Shipping packaging" with capacity = 1 — please set the real capacity (e.g. 50 products / carton) in the product editor.',
  recipesImportWarnings: 'Warnings',
  recipesImportPerProductTitle: 'Per-product details',
  recipesImportActionCreated: 'created',
  recipesImportActionUpdated: 'updated',
  recipesImportActionSkipped: 'skipped',
  recipesExportSuccess: 'Recipes exported to file',
  recipesExportFailed: 'Export failed',
  recipesImportFailed: 'Import failed',
  recipeUnresolvedTitle: 'Unrecognized items from the file ({n})',
  recipeUnresolvedSubtitle:
    'The file references raw materials or components that aren’t in the catalog. Decide what to do with each one before we import the products.',
  recipeUnresolvedSectionRaws: 'Raw materials',
  recipeUnresolvedSectionComponents: 'Components',
  recipeUnresolvedColName: 'From file',
  recipeUnresolvedColUsedIn: 'Used in products',
  recipeUnresolvedAnalyzing: 'Analyzing file…',
  recipeUnresolvedCommitting: 'Importing products…',
  recipeUnresolvedApplyAll: 'Apply and import',
  recipeUnresolvedCancelAbort: 'Cancel import',
  recipeUnresolvedExpand: 'Expand one-by-one',
  recipeUnresolvedNoneTitle: 'Everything already exists in the catalog',
  recipeUnresolvedNoneSubtitle: 'You can continue with the import straight away.',
  recipeUnresolvedRequiresTarget: 'To save an alias or rename, pick a catalog match first.',
  selectXlsxFiles: 'Select xlsx files',
  importStockFiles: 'Import stock',
  rawXlsxLabel: 'Raw materials export (xlsx)',
  componentXlsxLabel: 'Components export (xlsx)',
  rowsImported: 'Rows imported',
  rowsMatched: 'Matched',
  rowsAmbiguous: 'Ambiguous',
  rowsUnmatched: 'Unmatched',
  noStockYet: 'No stock imported yet. Import xlsx files from MP Firma.',
  resolveAmbiguity: 'Resolve',
  stockWarehouse: 'Warehouse',
  stockNetUnit: 'Net price',
  stockVatUnit: 'VAT',
  stockGrossUnit: 'Gross price',
  stockNetTotal: 'Net value',
  stockVatTotal: 'VAT (total)',
  stockGrossTotal: 'Gross value',
  stockManufacturer: 'Manufacturer symbol',
  stockMpFirmaId: 'ID',
  stockEditRow: 'Edit row',
  stockDeleteRow: 'Delete row',
  stockDeleteSnapshot: 'Delete import',
  stockDeleteSnapshotConfirm: 'Delete the entire imported stock ({kind})? This cannot be undone.',
  stockSnapshotImported: 'Imported',
  stockSourceFile: 'Source file',
  stockUnmatchedOnly: 'Unmatched only',
  stockAllMatched: 'All entries matched.',
  bsxIntegration: 'BSX integration',
  bsxImportButton: 'Fetch from BSX',
  bsxCloudKey: 'Cloud key',
  bsxUsername: 'Username (email)',
  bsxPassword: 'Password',
  bsxPasswordStored: 'Password stored (encrypted locally)',
  bsxPasswordNotStored: 'No password',
  bsxSetPassword: 'Save password',
  bsxClearPassword: 'Clear password',
  bsxRawIdstock: 'Raw materials warehouse ID',
  bsxComponentIdstock: 'Components warehouse ID',
  bsxTestConnection: 'Test connection',
  bsxConnectionOk: 'Connection OK',
  bsxConnectionFailed: 'Connection failed',
  bsxMissingConfig: 'Configure BSX credentials in Settings first.',
  bsxImporting: 'Fetching from BSX…',
  bsxShowWarehouses: 'Show available warehouses',
  bsxWarehousesHint:
    'Assign the right IDs below. For most setups, raw materials warehouse is ID 6 and components is ID 7.',
  bsxLastFetched: 'Last fetched',
  bsxFetchStock: 'Fetch stock',
  bsxFetchStockSubtitle:
    'Connect to BSX and pull current stock levels for raw materials and components',
  bsxNotConfigured: 'Configure BSX integration in Settings to fetch stock automatically.',
  manualXlsxImport: 'Manual xlsx import',
  manualXlsxImportHint:
    'Alternative source — use when BSX is unavailable or to load a snapshot from a file.',
  show: 'Show',
  hide: 'Hide',
  bsxPricesLoading: 'Loading prices from PZ…',
  bsxPricesLoadingHint:
    'Stock is already visible. Net/VAT/gross prices will appear in ~30-60 seconds. You can resolve matches in the meantime.',
  bsxPricesFailed: 'Failed to fetch prices',
  planName: 'Plan name',
  reportName: 'Report name',
  selectedPlan: 'Selected plan',
  planItems: 'Plan items',
  bulkMass: 'Bulk mass (kg, sachets)',
  computeShortages: 'Compute shortages',
  computeCost: 'Compute cost',
  generateEmails: 'Generate emails',
  supplierMail: 'Email to suppliers',
  planStatusDraft: 'Draft',
  planStatusComputed: 'Computed',
  planStatusArchived: 'Archived',
  planStatusDraftTooltip:
    'Plan created, but raw material and component shortages have not been computed yet.',
  planStatusComputedTooltip:
    'Shortages have been computed — you can view the shortage report, cost and generate RFQ emails.',
  planStatusArchivedTooltip: 'Plan archived — kept for history.',
  duplicatePlan: 'Duplicate plan',
  planCreatedAt: 'Created',
  planUpdatedAt: 'Last edit',
  planLinkedReports: 'Linked reports',
  planLinkedShortageReports: 'Shortage reports',
  planLinkedEmailBatches: 'Email batches',
  planNoLinkedReports: 'No linked reports',
  required: 'Required',
  available: 'In stock',
  shortage: 'Shortage',
  suggestedOrder: 'To order',
  bySupplier: 'By supplier',
  noShortages: 'No shortages — production can start.',
  readyForProduction: 'Ready for production',
  warnings: 'Warnings',
  shortagesBySupplierTitle: 'Shortages by supplier',
  fullRequirementTitle: 'Full requirement',
  fullRequirementHint:
    'Every raw material and component in this plan, including those not short: stock → required → left over after production (negative = shortage).',
  fullRequirementFilterAll: 'All',
  fullRequirementFilterShort: 'Shortages only',
  fullRequirementLeftOver: 'Left over',
  fullRequirementNothingShort: 'Nothing is short — everything is in stock.',
  itemKind: 'Type',
  itemKindRaw: 'raw material',
  itemKindComponent: 'component',
  warehouseMail: 'Email to warehouse',
  warehouseMailSent: 'Sent to warehouse',
  warehouseMailHint:
    'Every raw material and component from this report at the full required quantity (overage included) — for the warehouse to have ready by the chosen day.',
  warehousePrepareFor: 'Prepare for',
  warehousePickDateFirst: 'Pick the day and the email fills itself in.',
  warehouseEmail: 'Warehouse email address',
  warehouseEmailHint:
    'Suggested in "Email to warehouse" on the shortage report. Saved on this computer.',
  warehouseStatus: 'Warehouse',
  warehouseComplete: 'everything complete',
  warehouseCompleteBanner: 'Everything is complete — the list can go to the warehouse.',
  warehouseAwaiting: 'awaiting deliveries ({n})',
  warehouseAwaitingBanner:
    'Not everything is complete yet — no delivery confirmed from: {names}. You can still send the email.',
  warehouseSentTag: 'sent — for {date}',
  warehouseMailTooLong:
    'The list is long — your mail client may cut off the text opened via "{open}". Use "{copy}" and paste it into the email.',
  emailTo: 'To',
  emailSubject: 'Subject',
  emailBody: 'Body',
  emailLanguage: 'Email language',
  refineWithAI: 'Refine with AI',
  aiUnavailable: 'AI unavailable — no API key in build',
  openInMailClient: 'Open in mail',
  unitCost: 'Unit cost',
  totalPlanCost: 'Total plan cost',
  missingPrices: 'Missing prices for',
  costCalculatorHeroHint:
    'Pick one or more plans to compute unit cost for each product and the total plan cost.',
  costCalculatorSelectPlans: 'Select plans',
  missingPricesTooltipHeader: 'Items without a purchase price',
  missingPricesTooltipExplain:
    'These raw materials / components are in the recipe but have no recorded last net purchase price. Unit and total cost are understated — fill in the price in Raw materials or Components (field "Last purchase price"), or import a delivery.',
  missingPricesAllPriced:
    'All raw materials and components have a recorded price — cost is complete.',
  bulkPackagingCost: 'Shared packaging',
  costItems: 'Cost breakdown',
  costItemsHint:
    'Everything that makes up the cost of 1 product unit. Prices can be edited here — the change is saved to the raw materials / components catalog and the plan is recomputed.',
  costItemQty: 'Usage / unit',
  costItemUnitPrice: 'Unit price',
  costItemCost: 'Cost / unit',
  costItemNoPrice: 'no price',
  costItemViaDependency: 'via consumption',
  priceHistory: 'Price change history',
  priceHistoryEmpty: 'No recorded price changes.',
  priceHistoryCurrent: 'current',
  priceSourceManual: 'manual',
  priceSourceImport: 'import',
  priceEdit: 'Edit price',
  priceNotSet: 'no price',
  settingsLanguage: 'App language',
  settingsDarkMode: 'Dark mode',
  settingsLightMode: 'Light mode',
  settingsWasteFactor: 'Waste factor (×)',
  overage: 'Overage',
  overageInherited: 'auto',
  overageInheritedTooltip: 'Inherits the default value',
  overageEdit: 'Edit overage',
  overageInheritHint: 'Empty = inherits the default ({n}%)',
  overageDefaultRaw: 'Default overage — raw materials (%)',
  overageDefaultComponent: 'Default overage — components (%)',
  overageSetForAll: 'Set for all',
  overageSetForAllHint:
    'Writes the given value as an explicit per-item overage on every row (clears inheritance).',
  overageSetForAllConfirm:
    'Set overage {pct}% for all {n} items? This overwrites individual values.',
  overageSetForAllDone: 'Overage set for {n} items.',
  overageResetToDefault: 'Reset to default (inherit)',
  overageResetAll: 'Reset all to default',
  overageResetAllHint:
    'Clears the explicit overage on every item — all fall back to the default value.',
  overageResetAllConfirm:
    'Reset all {n} items to inherit the default overage? This clears individual values.',
  overageResetAllDone: 'Reset {n} items to the default.',
  settingsDefaultCurrency: 'Default currency',
  settingsDefaultEmailLanguage: 'Default RFQ email language',
  settingsLLM: 'AI / LLM',
  settingsLLMDefault: 'Use AI by default in AI-capable actions',
  settingsLLMStatus: 'AI status',
  settingsBackup: 'Data backup',
  exportData: 'Export data',
  importData: 'Import data',
  importDataMerge: 'Import (merge)',
  importDataReplace: 'Import (replace)',
  backupStatusLine: 'Last automatic backup: {date} • files in folder: {count}',
  backupStatusNone: 'No automatic backup saved yet.',
  backupOffsiteOn: 'Off-site copy to private GitHub repo: enabled.',
  backupOffsiteOff:
    'Off-site copy to GitHub: not configured on this machine (optional — see config/backup-config.example.yml).',
  backupOpenFolder: 'Open backups folder',
  backupExported: 'Backup saved: {path}',
  backupImported: 'Data restored ({applied} records).',
  backupImportConfirmMerge:
    'Import will merge file data with the current data (records with matching ids get overwritten). Continue?',
  backupImportConfirmReplace1:
    'REPLACE mode deletes ALL current data (for every user of this database!) and inserts the file contents. Continue?',
  backupImportConfirmReplace2:
    'Are you sure? A safety copy of the current state will be saved to the backups folder first.',
  backupError: 'Backup error',
  backupAutoCreated: 'Automatic data backup for {date} saved.{offsite}',
  backupExitCreated: 'Data backup refreshed on exit ({date}).{offsite}',
  backupExitInProgress: 'Creating a data backup — closing the app…',
  backupExitFailed: 'The exit backup could not be created (details in the app log).',
  backupOffsiteOk: ' Also pushed to the GitHub repository.',
  backupOffsiteFailed: ' GitHub upload failed — local copy only.',
  about: 'About',
  appVersion: 'App version',
  checkForUpdates: 'Check for updates',
  download: 'Download',
  version: 'version',
  selectProduct: 'Select product',
  selectSupplier: 'Select supplier',
  assignSupplier: 'Assign supplier',
  changeSupplier: 'Change supplier',
  unassignedSupplier: 'No supplier assigned',
  unitsShort: 'pcs',
  maxProducibleHero: 'You can produce',
  maxProducibleHeroHint:
    'Pick one or more products to see how many units you can assemble from current stock.',
  maxProducibleEmptyRecipe: 'Product has no recipe — add raw materials and components.',
  maxProducibleNoLimit: 'All items are factory-supplied — no material constraints.',
  maxProducibleLimitedBy: 'Limited by',
  maxProducibleWhyHeader: 'Why not more',
  maxProducibleZeroStock: 'No stock — zero units can be produced with current data.',
  maxProducibleSelectProducts: 'Select products',
  maxProducibleSelectAll: 'Select all',
  maxProducibleClearSelection: 'Clear',
  maxProducibleSelectedCount: 'selected',
  maxProducibleRefresh: 'Refresh',
  maxProducibleShowDetails: 'Show details',
  maxProducibleHideDetails: 'Hide details',
  bottleneckTag: 'bottleneck',
  perUnitLabel: 'Per unit',
  enoughFor: 'Enough for',
  compute: 'Compute',
  dashboardStartStep: 'Step 1',
  dashboardStartCta: 'Import stock',
  dashboardStartHint: 'Load xlsx exports from MP Firma — the starting point of the whole flow.',
  dashboardYourData: 'Your data',
  dashboardMissingItems: 'Missing items',
  dashboardNoMissing: 'No shortages — everything is in stock.',
  dashboardNoReportYet: 'No shortage report yet. Create a plan and compute shortages.',
  dashboardLastReport: 'Last report',
  dashboardSeeFullReport: 'See full report',
  dashboardShortageBy: 'By supplier',
  dashboardOrder: 'Order',
  dashboardWelcomeEyebrow: 'Cutis Production Planner',
  dashboardWelcomeMorning: 'Good morning',
  dashboardWelcomeAfternoon: 'Good afternoon',
  dashboardWelcomeEvening: 'Good evening',
  dashboardWelcomeNight: 'Burning the midnight oil?',
  dashboardWelcomeTagline: 'Plan production, spot shortages, send RFQ emails — all in one place.',
  dashboardWelcomeMottoIntro: 'Pracuj z uśmiechem i powtarzaj nasze motto:',
  dashboardWelcomeMotto: 'Od jednego strzała jeszcze nikt się nie uzależnił',
  dashboardActiveOrders: 'Active orders',
  dashboardActiveOrdersHint: 'Progress for each in-flight order',
  dashboardNoActiveOrders: 'No active orders.',
  dashboardOrdersSeeAll: 'All orders',
  dashboardOrderNoTasks: 'No tasks in workflow',
  loadDemoTitle: 'Demo data',
  loadDemoBody:
    'Loads a fictional company: 4 suppliers, 7 raw materials (one factory-supplied and one out of stock), 3 components, one product with a recipe, a ready plan for 1000 units, and stock snapshots. After loading you can compute shortages and generate emails right away.',
  loadDemoButton: 'Load demo data',
  loadDemoConfirm:
    'This will REPLACE all current data (suppliers, raw materials, components, products, plans, stock). Settings are preserved. Continue?',
  loadDemoSuccess: 'Demo data loaded. Go to "Production plan" and click "Compute shortages".',
  wipeDataTitle: 'Wipe data',
  wipeDataBody:
    'Removes ALL business data (suppliers, raw materials, components, products, plans, stock snapshots). App settings are kept. Use this to leave demo mode and start with a clean slate.',
  wipeDataButton: 'Wipe all data',
  wipeDataConfirm:
    'This cannot be undone. Delete every supplier, raw material, component, product, plan and stock snapshot? Settings will be preserved.',
  wipeDataSuccess:
    'Data wiped. You can now add your own suppliers, materials and products, or import a backup.',
  adoptAsRaw: 'Add as raw material',
  adoptAsComponent: 'Add as component',
  adoptAllUnmatched: 'Add all unmatched ({n})',
  adoptAllConfirm:
    'Create {n} new catalog entries from unmatched rows? Defaults: unit "kg" for raw materials, type "other" for components; no supplier. You can fill in details later in Raw materials/Components.',
  resolveRowTitle: 'Unrecognized item',
  resolveRowSubtitleRaw: 'Raw material from import — choose how to map it to the catalog.',
  resolveRowSubtitleComponent: 'Component from import — choose how to map it to the catalog.',
  resolveRowFromImport: 'From import',
  resolveRowSuggestions: 'Similar in catalog',
  resolveRowNoSuggestions: 'No close matches found in the catalog.',
  resolveRowSuggestionConfidence: 'similarity',
  resolveRowActionUseOnce: 'Use just for this import',
  resolveRowActionUseOnceHint: 'Link this row to the selected catalog entry, no permanent mapping.',
  resolveRowActionSaveAlias: 'Save alias permanently',
  resolveRowActionSaveAliasHint:
    'Remember “{import}” as an alias of “{catalog}”. Future imports with that name will be matched automatically.',
  resolveRowActionRename: 'Rename in catalog',
  resolveRowActionRenameHint:
    'Rename the catalog entry “{catalog}” to “{import}” (from the import). The old name will be kept as an alias so existing links keep working.',
  resolveRowActionAddNew: 'Add as new entry',
  resolveRowActionAddNewHint: 'Create a brand-new catalog entry using the import name.',
  resolveRowChooseSuggestion: 'Pick a catalog entry to map this row to.',
  resolveRowPickAction: 'Pick an action.',
  resolveRowProgress: 'Item {n} of {total}',
  resolveRowSkip: 'Skip',
  resolveRowDone: 'Done',
  resolveRowAliasAdded: 'Alias saved.',
  resolveRowRenameConfirm:
    'Rename catalog entry “{catalog}” to “{import}”? The old name will be kept as an alias.',
  bulkResolveTitle: 'Unrecognized items ({n})',
  bulkSetAll: 'Set all to:',
  bulkColMapTo: 'Map to (catalog)',
  bulkColAction: 'Action',
  bulkPickTarget: '— pick —',
  bulkSkipRow: 'Skip this row (leave unmatched)',
  bulkUnskip: 'Restore',
  bulkSkipped: 'Skipped',
  bulkApplyAll: 'Apply all ({n})',
  dropZoneTitle: 'Drag & drop xlsx files',
  dropZoneSubtitle: 'or click to browse. Accepts MP Firma exports — raw materials and components.',
  dropZoneDragOver: 'Drop files here',
  actionsHeader: 'Actions',
  removeFile: 'Remove file',
  zoom: 'Zoom',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  zoomReset: 'Reset zoom',
  updateAvailable: 'is available',
  upToDate: 'You have the latest version',
  exportCsv: 'Export CSV',
  importCsv: 'Import CSV',
  exportJson: 'Export JSON',
  importJson: 'Import JSON',
  exportLabel: 'Export',
  importLabel: 'Import',
  exportEmpty: 'Nothing to export',
  importInvalidFile: 'Failed to read file',
  nextStep: 'Next step',
  goToShortageReport: 'Go to shortage report',
  goToEmailGenerator: 'Go to email generator',
  selectPlanFirst: 'Select a plan to compute shortages',
  noPlansYet: 'No production plans yet',
  addPlanCta: 'Add production plan',
  addFirstPlanHint: 'Create your first production plan to schedule raw materials and components.',
  noProductsYet: 'No products yet',
  defineProductsFirstHint:
    'Define products (with recipes) first before you can create a production plan.',
  goToProductsCta: 'Go to products',
  olderReportsTitle: 'Reports',
  olderReportsHint: 'History of computed shortages',
  computedAtLabel: 'Computed',
  deleteReportConfirm: 'Delete report',
  archiveReport: 'Archive',
  unarchiveReport: 'Restore from archive',
  archivedTag: 'archived',
  archivedField: 'Archived',
  showArchived: 'Show archived',
  emailGeneratorHeroTitle: 'Generate RFQ emails',
  emailGeneratorHeroHint:
    'Pick a shortage report — it determines which suppliers will receive the quote requests.',
  selectShortageReportFirst: 'Select a shortage report',
  noShortageReportsYet: 'No shortage reports yet',
  goToShortageReportToCompute: 'Go to shortage report',
  shortageReportNoGroups: 'No shortages — there is no one to email.',
  olderEmailBatchesTitle: 'Earlier email batches',
  olderEmailBatchesHint: 'History of generated RFQs',
  generatedAtLabel: 'Generated',
  emailsCount: 'emails',
  sentCount: 'sent',
  markSent: 'Mark as sent',
  unmarkSent: 'Unmark sent',
  sentAtLabel: 'Sent',
  sentBadge: 'sent',
  mailSentBadge: 'email sent',
  markReceived: 'Mark as received',
  unmarkReceived: 'Unmark received',
  receivedAtLabel: 'Received',
  receivedBadge: 'received',
  deleteBatchConfirm: 'Delete email batch',
  emailBatchTitle: 'RFQ emails',
  existingBatchChooserTitle: 'Email batch already exists',
  existingBatchChooserHint:
    'There are already RFQ email batches for this report. Open one or generate a new batch.',
  existingBatchChooserHintOne:
    'An RFQ email batch already exists for this report. Open it or generate a new one.',
  existingBatchOpenAction: 'Open this batch',
  existingBatchOpenLatestAction: 'Open latest',
  existingBatchCreateNewAction: 'Generate new batch',
  existingBatchCancelAction: 'Cancel',
  navBack: 'Back',
  navForward: 'Forward',
  navHistory: 'Navigation',
  openPlan: 'Open plan',
  linkedPlanDeleted: 'The linked plan has been deleted and is no longer available.',
  linkedReportDeleted: 'The linked shortage report has been deleted and is no longer available.',
  linkedPlanDeletedTag: 'plan deleted',
  linkedReportDeletedTag: 'report deleted',
  orders: 'Orders',
  ordersEmpty: 'No orders yet. Create the first order to get started.',
  orderNew: 'New order',
  orderName: 'Order name',
  orderStartDate: 'Start date',
  orderStatus: 'Status',
  orderStatusDraft: 'Draft',
  orderStatusInProgress: 'In progress',
  orderStatusCompleted: 'Completed',
  orderStatusCancelled: 'Cancelled',
  orderNotes: 'Notes',
  orderDetails: 'Order details',
  confirmDeleteOrder: 'Delete order?',
  workflowTemplates: 'Workflow templates',
  workflowTemplatesEmpty: 'No templates yet. Create one to speed up order processing.',
  workflowTemplateNew: 'New template',
  workflowTemplateNamePlaceholder: 'e.g. Standard order workflow',
  workflowTemplateNoTasks: 'Add tasks to the template.',
  workflowTemplateNameRequired: 'Template name is required.',
  confirmDeleteWorkflowTemplate: 'Delete workflow template?',
  attachWorkflow: 'Attach workflow',
  detachWorkflow: 'Detach workflow',
  confirmDetachWorkflow: 'Detach workflow from this order? Task progress will be lost.',
  selectWorkflowTemplate: 'Select a workflow template',
  noWorkflowAttached: 'No workflow attached. Select a template to start.',
  workflow: 'Workflow',
  workflowTasks: 'Workflow tasks',
  tasks: 'Tasks',
  addTask: 'Add task',
  taskNamePlaceholder: 'Task name',
  taskType: 'Type',
  taskTypeCustom: 'Custom',
  taskTypeImportStock: 'Import stock',
  taskTypeGenerateShortage: 'Generate shortage report',
  taskTypeGenerateEmails: 'Generate supplier emails',
  taskStatusTodo: 'To do',
  taskStatusInProgress: 'In progress',
  taskStatusDone: 'Done',
  tasksDoneOf: '{done} of {total} completed',
  taskStartDate: 'Start',
  taskEndDate: 'End',
  taskDuration: 'Duration',
  taskNote: 'Note',
  taskNotePlaceholder: 'Additional information for this task (optional)',
  taskAddNote: 'Add note',
  taskEditNote: 'Edit note',
  totalDuration: 'Total',
  days: 'days',
  markInProgress: 'Start',
  markDone: 'Complete',
  markTodo: 'Reset',
  taskSkipWarning: 'Previous tasks are not yet done. Continue anyway?',
  ordersReports: 'Shortage reports',
  ordersReportsEmpty: 'No shortage reports for this order yet.',
  newReport: 'Link report',
  selectPlan: 'Select a production plan',
  backToOrder: 'Back to order',
  taskInProgressNote: 'A workflow task from an order is currently in progress.',
  taskAlreadyDoneNote: 'This workflow task is already marked as done.',
  markTaskDone: 'Mark task as done',
  reopenTask: 'Reopen task',
  openScreen: 'Run',
  orderTemplate: 'Template',
  orderEndDate: 'End date',
  changeStatus: 'Change status',
  workflowTemplatePreview: 'Template preview',
  workflowTemplateDeleted: 'Template deleted',
  orderDeleted: 'Linked order has been deleted',
  orderDeletedTag: 'order deleted',
  goToReportsView: 'Open reports view',
  linkOrder: 'Link to order',
  unlinkOrder: 'Unlink order',
  pickReportToOpen: 'Pick a report to open',
  pickEmailBatchToOpen: 'Pick an email batch to open',
  batchName: 'Email batch name',
  // --- audit fixes: reports/email/stock ---
  reportLabelNoShortages: 'no shortages',
  loadReportsFailed: 'Failed to load the reports.',
  loadEmailBatchesFailed: 'Failed to load the email batches.',
  loadDataFailed: 'Failed to load the data: {error}',
  emailBatchMissing: 'This email batch no longer exists.',
  emailBodySaving: 'Saving…',
  emailBodySaveFailed: 'The text was not saved: {error}. It is retried on the next change or when you click outside the field.',
  emailLanguageLabel: 'Email language',
  reportRenameUnsaved: 'A report that has not been saved yet cannot be renamed.',
  stockMatchColumn: 'Match',
  stockNoSnapshot: 'There is no imported stock to resolve this row against.',
  stockImportSubtitle: 'Import xlsx files from MP Firma. The app matches rows to existing raw materials and components by symbol or name. Ambiguous or unrecognised rows can be resolved by hand.',
  bulkApplyFailedRows: '{n} rows could not be applied — they stay in the list, the rest were saved:',
  actionFailed: 'The action failed: {error}',
  aiStatusLoadFailed: 'Could not check whether AI is available: {error}',
  settingsLoadFailed: 'Failed to load the settings: {error}',
  emailBatchesCheckFailed: 'Could not check for existing email batches ({error}) — a new one was created.',
  taskStatusUpdateFailed: 'Could not change the task status: {error}',
  taskNoteSaveFailed: 'Could not save the note: {error}',
  migrationBannerText: 'Data from a previous version of the app was found. Upload it to the cloud once so it is shared with other users.',
  migrationBannerButton: 'Upload data to the cloud',
  migrationDoneTitle: 'Moved to the cloud',
  migrationDoneDetails: '• Suppliers: {suppliers}\n• Raw materials: {rawMaterials}\n• Components: {components}\n• Products: {products}\n• Plans: {plans}\n• Stock snapshots: {snapshots}\n• Reports: {reports}\n• RFQ emails: {emailBatches}',
  migrationFailedTitle: 'Migration failed',
  errorBoundaryTitle: 'Something went wrong',
  errorBoundaryHint: 'This screen ran into an error. Reload the app — saved data is safe.',
  errorBoundaryReload: 'Reload',
  dashboardMoreItems1: '+ {n} item',
  dashboardMoreItems2: '+ {n} items',
  dashboardMoreItems5: '+ {n} items',
  emailCount1: '{n} email',
  emailCount2: '{n} emails',
  emailCount5: '{n} emails',
  missingItemsCount1: 'missing item',
  missingItemsCount2: 'missing items',
  missingItemsCount5: 'missing items',
  supplierCount1: '{n} supplier',
  supplierCount2: '{n} suppliers',
  supplierCount5: '{n} suppliers',
  itemCount1: '{n} item',
  itemCount2: '{n} items',
  itemCount5: '{n} items',
  // --- audit fixes: catalog ---
  loadFailed: 'Failed to load data',
  importSaveFailed:
    'The file was read, but saving the import failed — some rows may already be saved',
  settingsSaveFailed: 'Failed to save settings',
  componentTypeLabel: 'Type',
  componentNoCapacityWarning:
    'Without a capacity this component is skipped by every calculator (cost, shortages, max producible). Fill in the capacity.',
  componentNoCapacityTooltip: 'No capacity — the calculators skip this component.',
  rawStockDecisionTitle: 'Import raw-material stock — decision needed',
  rawStockManualConflictIntro:
    'Some raw materials have stock set by hand that the warehouse file would change. Choose “Import from file” to take the file’s stock, or “Reject” to keep the manual value (kept by default).',
  rawStockReasonCol: 'Reason',
  rawStockReasonManual: 'Stock set by hand',
  rawStockReasonSumMismatch: 'Batch sum ≠ file total',
  planStatusColumn: 'Status',
  planEditorSubtitle: 'Plan production: add packed products and, optionally, bulk mass.',
  planNoItemsHint: 'No products yet. Add the first one to plan packing.',
  planNoBulkHint: 'No bulk mass. Add it if you plan wholesale or sachets.',
  qtyPerPackUnit: '{qty} pcs/unit',
  consumptionPerKgMass: '{qty} {unit}/kg of bulk',
  consumptionPerPiece: '{qty} {unit}/pc',
  recipesImportCapacityReview: 'Capacity to review (1 assumed)',
  calcWarningsTitle: 'The result may be incomplete',
  costItemsOverageNote: 'Usage includes overage.',
  costBulkItemsHint:
    'Everything that makes up the cost of 1 kg of bulk mass: raw materials and mass packaging.',
  costBulkMassKg: 'Mass [kg]',
  costPerKg: 'Cost / kg',
  costItemQtyPerKg: 'Usage / kg',
  costBulkTotal: 'Total cost',
  rawStockParseWarnings: 'Problems in the file (batches imported without this data)',
  recipeImportWarningsIntro:
    'The recipe file has the problems listed below. Review them before importing — you can still cancel.',
  recipeImportContinue: 'Continue import',
};

export const translations: Record<Lang, T> = { pl, en };
