// import { CosmosDateTime, CosmosPartitionKey, CosmosUniqueKey } from "@nestjs/azure-database";

// @CosmosPartitionKey('dashboardOptionId')
// export class DashboardOptions {
//   @CosmosUniqueKey() dashboardId?: string;
//   dashboardOptionId: string | undefined;
//   siteName: string | undefined;
//   options: {
//     gridType?: unknown;
//     compactType?: unknown;
//     margin?: number;
//     outerMargin?: boolean;
//     outerMarginTop?: null;
//     outerMarginRight?: null;
//     outerMarginBottom?: null;
//     outerMarginLeft?: null;
//     mobileBreakpoint?: number;
//     minCols?: number;
//     maxCols?: number;
//     minRows?: number;
//     maxRows?: number;
//     maxItemCols?: number;
//     minItemCols?: number;
//     maxItemRows?: number;
//     minItemRows?: number;
//     maxItemArea?: number;
//     minItemArea?: number;
//     defaultItemCols?: number;
//     defaultItemRows?: number;
//     fixedColWidth?: number;
//     fixedRowHeight?: number;
//     keepFixedHeightInMobile?: boolean;
//     keepFixedWidthInMobile?: boolean;
//     scrollSensitivity?: number;
//     scrollSpeed?: number;
//     enableEmptyCellClick?: boolean;
//     enableEmptyCellContextMenu?: boolean;
//     enableEmptyCellDrop?: boolean;
//     enableEmptyCellDrag?: boolean;
//     emptyCellDragMaxCols?: number;
//     emptyCellDragMaxRows?: number;
//     ignoreMarginInRow?: boolean;
//     draggable?: unknown;
//     resizable?: {
//       enabled: boolean;
//     };
//     swap?: boolean;
//     pushItems?: boolean;
//     disablePushOnDrag?: boolean;
//     disablePushOnResize?: boolean;
//     pushDirections?: { north: true; east: true; south: true; west: true; };
//     pushResizeItems?: boolean;
//     displayGrid?: unknown;
//     disableWindowResize?: boolean;
//     disableWarnings?: boolean;
//     scrollToNewItems?: boolean;
//     itemChangeCallback?: unknown;
//     itemResizeCallback?: unknown;
//   } | undefined;
//   @CosmosDateTime() createdAt?: Date;
//   @CosmosDateTime() updatedAt?: Date;
// }
