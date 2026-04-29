export interface IDashboardOptions {
  websiteId: string;
  websiteName: string;
  siteSection: string;
  gridType: unknown;
  compactType: unknown;
  margin: number;
  outerMargin: boolean;
  outerMarginTop: null;
  outerMarginRight: null;
  outerMarginBottom: null;
  outerMarginLeft: null;
  mobileBreakpoint: number;
  minCols: number;
  maxCols: number;
  minRows: number;
  maxRows: number;
  maxItemCols: number;
  minItemCols: number;
  maxItemRows: number;
  minItemRows: number;
  maxItemArea: number;
  minItemArea: number;
  defaultItemCols: number;
  defaultItemRows: number;
  fixedColWidth: number;
  fixedRowHeight: number;
  keepFixedHeightInMobile: boolean;
  keepFixedWidthInMobile: boolean;
  scrollSensitivity: number;
  scrollSpeed: number;
  enableEmptyCellClick: boolean;
  enableEmptyCellContextMenu: boolean;
  enableEmptyCellDrop: boolean;
  enableEmptyCellDrag: boolean;
  emptyCellDragMaxCols: number;
  emptyCellDragMaxRows: number;
  ignoreMarginInRow: boolean;
  draggable: unknown;
  resizable: {
    enabled: boolean;
  };
  swap: boolean;
  pushItems: boolean;
  disablePushOnDrag: boolean;
  disablePushOnResize: boolean;
  pushDirections: { north: true; east: true; south: true; west: true };
  pushResizeItems: boolean;
  displayGrid: any;
  disableWindowResize: boolean;
  disableWarnings: boolean;
  scrollToNewItems: boolean;
  itemChangeCallback: unknown;
  itemResizeCallback: unknown;
}

export interface IWidget {
  id: string;
  uniqueWidgetDashboardId: string; // Can be multiple same widgets on Dashboard
  code?: string;
  siteId?: string;
  siteName?: string;
  siteSection?: string;
  name: string;
  componentName: string;
  componentType: any;
  cols: number;
  rows: number;
  y: number;
  x: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IDashboard {
  dashboardId: string;
  id?: string;
  siteId?: string;
  siteName?: string;
  siteSection?: string;
  dashboardName?: string;
  widgets?: IWidget[];
  rotateBetweenDashboards?: boolean;
  user?: any;
  createdAt?: Date;
  updatedAt?: Date;
}
