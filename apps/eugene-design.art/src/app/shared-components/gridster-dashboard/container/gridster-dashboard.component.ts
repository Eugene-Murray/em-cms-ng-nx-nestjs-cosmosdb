import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IDashboard, IDashboardOptions, IWidget } from '@em-cms/em-models';
import { GridsterConfig, GridsterModule } from 'angular-gridster2';
import { GridsterDashboardService } from '../services/gridster-dashboard.service';
import { Store } from '@ngrx/store';
import { IAppState } from '../../../store/models';
import { addWidgetToDashboard, getAllDashboardsBySiteName, getAllWidgetsBySiteName, removeWidgetFromDashboard, saveSelectedDashboardWithWidgets, switchSelectedDashboard } from '../../../store';
import { selectDashboardsBySiteSection, selectDashboardsLoading, selectEditingDashBoard, selectSelectedDashboard, selectWidgetsBySiteSection, selectWidgetsLoading } from '../../../store/selectors';
import { cloneDeep } from 'lodash';
import { ComponentOutletInjectorModule } from 'ng-dynamic-component';

@Component({
  selector: 'em-cms-gridster-dashboard',
  standalone: true,
  imports: [CommonModule, GridsterModule, ComponentOutletInjectorModule],
  templateUrl: './gridster-dashboard.component.html',
  styleUrls: ['./gridster-dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridsterDashboardComponent implements OnInit {
  @Input() isAdmin = false;
  @Input() siteSection = '';
  public dashboardOptions: Partial<IDashboardOptions> | undefined = {};
  public widgets: Partial<IWidget[]> | undefined = [];
  public dashboardWidgets: IWidget[] = [];
  public dashboards: Partial<IDashboard[]> | undefined = [];
  public selectedDashboard: Partial<IDashboard> | undefined;
  public isLoadingWidgets = false;
  public isLoadingDashboards = false;
  public isEditingDashboard = false;

  private resizeEvent: EventEmitter<any> = new EventEmitter<any>();
  private configureEvent: EventEmitter<boolean> = new EventEmitter<boolean>();
  private itemResizeCallbackCallCount = 0;
  public options: GridsterConfig = {};

  public inputs = {
    widget: '',
    resizeEvent: this.resizeEvent,
    configureEvent: this.configureEvent,
  };

  public outputs = {
    onSomething: (type: any) => alert(type),
  };

  // static itemChange(item: any, itemComponent: any) {
  //   console.warn('itemChanged', item, itemComponent);
  // }

  // static itemResize(item: any, itemComponent: any) {
  //   console.warn('itemResized', item, itemComponent);
  // }

  constructor(private dashboardService: GridsterDashboardService, private store: Store<IAppState>, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.options = {
      draggable: {
        delayStart: 0,
        enabled: true,
        ignoreContentClass: 'gridster-item-content',
        ignoreContent: true,
        dragHandleClass: 'drag-handler',
        dropOverItems: false,
      },
      resizable: {
        enabled: true,
      },
      // itemChangeCallback: DashboardComponent.itemChange,
      // itemResizeCallback: DashboardComponent.itemResize,
      itemResizeCallback: (widget: any, itemComponent: any) => {
        this.itemResizeCallbackCallCount++;
        if (this.itemResizeCallbackCallCount > this.dashboardWidgets.length) {
          console.warn('itemResized', widget, itemComponent);
          // this.store.dispatch(
          //     resizeWidget({
          //       widgetId: widget.id,
          //       cols: itemComponent.$item.cols,
          //       rows: itemComponent.$item.rows,
          //       x: itemComponent.$item.x,
          //       y: itemComponent.$item.y,
          //     })
          //   );
        }
      },
      initCallback: (gridsterComponent: any) => {
        // TODO: why am i doing this subscription?
        //console.warn('initCallback');
      },
    };

    //this.options = this.getDashBoardOptions();
    // this.store.dispatch(getDashboardConfigBySiteIdAndSiteSection({ websiteName: 'eugene-design.art', websiteSection: this.siteSection }));
    // this.store.select(selectDashboardConfigBySiteSection(this.siteSection)).subscribe((x) => {
    //   this.dashboardOptions = x;
    // });
    this.store.dispatch(
      getAllWidgetsBySiteName({ siteName: 'eugene-design.art' })
    );
    this.store.select(selectWidgetsLoading).subscribe((x) => {
      this.isLoadingWidgets = x;
      this.cd.detectChanges();
    });
    this.store
      .select(selectWidgetsBySiteSection(this.siteSection))
      .subscribe((x) => {
        this.widgets = x;
        this.cd.detectChanges();
      });

    this.store.dispatch(
      getAllDashboardsBySiteName({ siteName: 'eugene-design.art' })
    );
    this.store.select(selectDashboardsLoading).subscribe((x) => {
      this.isLoadingDashboards = x;
      this.cd.detectChanges();
    });
    this.store
      .select(selectDashboardsBySiteSection(this.siteSection))
      .subscribe((x) => {
        this.dashboards = x;
        this.cd.detectChanges();
      });
    this.store.select(selectSelectedDashboard).subscribe((x) => {
      this.selectedDashboard = cloneDeep(x);

      this.selectedDashboard?.widgets?.forEach((widget) => {
        this.dashboardService.setComponentType(widget);
      });

      this.dashboardWidgets = this.selectedDashboard?.widgets
        ? this.selectedDashboard?.widgets
        : [];

        this.cd.detectChanges();
    });

    this.store.select(selectEditingDashBoard).subscribe((x) => {
      this.isEditingDashboard = x;
      this.cd.detectChanges();
    });

    this.resizeEvent.subscribe((resizeEvent) => {
      // TODO: why am i doing this subscription?
      //console.warn('resizeEvent', resizeEvent);
    });

    this.configureEvent.subscribe((configureEvent) => {
      // TODO: why am i doing this subscription?
      //console.warn('configureEvent', configureEvent);
    });
  }

  public onAddWidget(widgetId: string | undefined): void {
    if (widgetId) {
      this.store.dispatch(addWidgetToDashboard({ widgetId: widgetId }));
    }
  }

  public onSelectDashboard(dashboardId: string | undefined): void {
    if (dashboardId) {
      this.store.dispatch(switchSelectedDashboard({ dashboardId }));
    }
  }

  public onSaveDashboardLayout(): void {
    this.store.dispatch(
      saveSelectedDashboardWithWidgets({
        dashboardWidgets: this.dashboardWidgets,
      })
    );
  }

  public onRemoveWidget($event: any, widget: IWidget): void {
    $event.preventDefault();
    $event.stopPropagation();
    //this.dashboard?.splice(this.dashboard.indexOf(item), 1);

    if (widget.id) {
      this.store.dispatch(removeWidgetFromDashboard({ uniqueWidgetDashboardId: widget.uniqueWidgetDashboardId }));
    }
  }

  public onConfigureItem($event: any, item: any): void {
    $event.preventDefault();
    $event.stopPropagation();
    // this.showConfig = !this.showConfig;
    // this.configureEvent.emit(this.showConfig);
  }

  public changedOptions() {
    //this.options.api.optionsChanged(); // TODO: ??
  }

  // private getDashBoardOptions(): GridsterConfig {
  //   return {
  //     gridType: GridType.Fit,
  //     compactType: CompactType.None,
  //     margin: 10,
  //     outerMargin: true,
  //     outerMarginTop: null,
  //     outerMarginRight: null,
  //     outerMarginBottom: null,
  //     outerMarginLeft: null,
  //     mobileBreakpoint: 640,
  //     minCols: 1,
  //     maxCols: 100,
  //     minRows: 1,
  //     maxRows: 100,
  //     maxItemCols: 100,
  //     minItemCols: 1,
  //     maxItemRows: 100,
  //     minItemRows: 1,
  //     maxItemArea: 1000,
  //     minItemArea: 1,
  //     defaultItemCols: 1,
  //     defaultItemRows: 1,
  //     fixedColWidth: 105,
  //     fixedRowHeight: 105,
  //     keepFixedHeightInMobile: false,
  //     keepFixedWidthInMobile: false,
  //     scrollSensitivity: 10,
  //     scrollSpeed: 20,
  //     enableEmptyCellClick: false,
  //     enableEmptyCellContextMenu: false,
  //     enableEmptyCellDrop: false,
  //     enableEmptyCellDrag: false,
  //     emptyCellDragMaxCols: 50,
  //     emptyCellDragMaxRows: 50,
  //     ignoreMarginInRow: false,
  //     draggable: {
  //       delayStart: 0,
  //       enabled: true,
  //       ignoreContentClass: 'gridster-item-content',
  //       ignoreContent: true,
  //       dragHandleClass: 'drag-handler',
  //       dropOverItems: false,
  //     },
  //     resizable: {
  //       enabled: true,
  //     },
  //     swap: false,
  //     pushItems: true,
  //     disablePushOnDrag: false,
  //     disablePushOnResize: false,
  //     pushDirections: { north: true, east: true, south: true, west: true },
  //     pushResizeItems: false,
  //     // eslint-disable-next-line @typescript-eslint/no-empty-function
  //     //displayGrid: () => {},
  //     disableWindowResize: false,
  //     disableWarnings: false,
  //     scrollToNewItems: false,
  //     // eslint-disable-next-line @typescript-eslint/no-empty-function
  //     itemChangeCallback: (item: any, itemComponent: any) => {
  //       console.warn('itemChangeCallback', item, itemComponent);
  //       if (!this.isLoadingDashboards) {
  //         //console.warn('itemChangeCallback', item);
  //       }
  //     },
  //     // eslint-disable-next-line @typescript-eslint/no-empty-function
  //     itemResizeCallback: (widget: any, itemComponent: any) => {
  //       console.warn('itemResizeCallback', widget, itemComponent);
  //       if (this.widgetsAddedFromSelectedDashboard) {
  //         console.warn(widget.id);
  //         console.warn(itemComponent.$item);
  //         console.warn(this.selectedDashboard?.widgets);

  //           // this.store.dispatch(
  //           //   resizeWidget({
  //           //     widgetId: widget.id,
  //           //     cols: itemComponent.$item.cols,
  //           //     rows: itemComponent.$item.rows,
  //           //     x: itemComponent.$item.x,
  //           //     y: itemComponent.$item.y,
  //           //   })
  //           // );
  //       }
  //     },
  //   };
  // }
}
