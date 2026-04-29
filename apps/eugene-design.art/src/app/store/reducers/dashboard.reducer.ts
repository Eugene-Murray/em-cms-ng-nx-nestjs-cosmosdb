import { Action, createReducer, on } from '@ngrx/store';
import * as actions from '../actions/dashboard.actions';
import { IDashboardState } from '../models';

import * as lodash from 'lodash';
import { IDashboard, IWidget } from '@em-cms/em-models';
// import { KendoComponent } from '../../modules/dashboard2/widgets/old/kendo.component';
// import { InputFormComponent } from '../../modules/dashboard2/widgets/old/input-form.component';
// import { BarChartComponent } from '../../modules/dashboard2/widgets/old/bar-chart.component';

export const dashboardInitialState: IDashboardState = {
  dashBoardConfigs: [],
  selectedDashboard: undefined,
  dashboards: [],
  widgets: [],
  loadingDashboards: false,
  loadingDashboardConfig: false,
  creatingDashboard: false,
  editingDashboard: false,
  deletingDashboard: false,
  loadingGetAllWidgets: false,
  creatingWidget: false,
  editingWidget: false,
  deletingWidget: false,
};

const reducer = createReducer(
  dashboardInitialState,

  // Config
  on(
    actions.getDashboardConfigBySiteNameAndSiteSection,
    (state, action): IDashboardState => {
      return {
        ...state,
        loadingDashboardConfig: true,
      };
    }
  ),
  on(
    actions.getDashboardConfigBySiteNameAndSiteSectionSuccess,
    (state, action): IDashboardState => {
      return {
        ...state,
        dashBoardConfigs: action.dashBoardConfigs,
        loadingDashboardConfig: false,
      };
    }
  ),
  on(
    actions.getDashboardConfigBySiteNameAndSiteSectionFailed,
    (state, error): IDashboardState => {
      console.log(error);
      return {
        ...state,
        loadingDashboardConfig: false,
      };
    }
  ),

  // Dashboards
  on(actions.getAllDashboards, (state, action): IDashboardState => {
    return {
      ...state,
      loadingDashboards: true,
    };
  }),
  on(actions.getAllDashboardsSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      dashboards: action.dashboards,
      loadingDashboards: false,
    };
  }),
  on(actions.getAllDashboardsFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      loadingDashboards: false,
    };
  }),

  on(actions.getAllDashboardsBySiteName, (state, action): IDashboardState => {
    return {
      ...state,
      loadingDashboards: true,
    };
  }),
  on(
    actions.getAllDashboardsBySiteNameSuccess,
    (state, action): IDashboardState => {
      //const dashboards = cloneDeep
      return {
        ...state,
        dashboards: state.dashboards,
        selectedDashboard: action.dashboards[0],
        loadingDashboards: false,
      };
    }
  ),
  on(
    actions.getAllDashboardsBySiteNameFailed,
    (state, error): IDashboardState => {
      console.log(error);
      return {
        ...state,
        loadingDashboards: false,
      };
    }
  ),

  on(actions.getAllDashboardsBySiteName, (state, action): IDashboardState => {
    return {
      ...state,
      loadingDashboards: true,
    };
  }),
  on(
    actions.getAllDashboardsBySiteNameSuccess,
    (state, action): IDashboardState => {
      return {
        ...state,
        dashboards: action.dashboards,
        selectedDashboard: action.dashboards[0],
        loadingDashboards: false,
      };
    }
  ),
  on(
    actions.getAllDashboardsBySiteNameFailed,
    (state, error): IDashboardState => {
      console.log(error);
      return {
        ...state,
        loadingDashboards: false,
      };
    }
  ),

  on(actions.createDashboard, (state, action): IDashboardState => {
    return {
      ...state,
      creatingDashboard: true,
    };
  }),
  on(actions.createDashboardSuccess, (state, action): IDashboardState => {
    const dashboards = lodash.cloneDeep(state.dashboards) as IDashboard[];
    dashboards.push(action.newDashboard);
    return {
      ...state,
      dashboards: dashboards,
      creatingDashboard: false,
    };
  }),
  on(actions.createDashboardFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      creatingDashboard: false,
    };
  }),

  on(
    actions.saveSelectedDashboardWithWidgets,
    (state, action): IDashboardState => {
      return {
        ...state,
        editingDashboard: true,
      };
    }
  ),
  on(
    actions.saveSelectedDashboardWithWidgetsSuccess,
    (state, action): IDashboardState => {
      const dashboards = lodash.cloneDeep(state.dashboards) as IDashboard[];
      // TODO: why is this commented out?
      //dashboards.push(action.editDashboard);

      // let dashboard = dashboards.find(
      //   (d) => (d.dashboardId = action.editDashboard.dashboardId)
      // );
      // dashboard = action.editDashboard;

      return {
        ...state,
        dashboards: dashboards,
        editingDashboard: false,
      };
    }
  ),
  on(
    actions.saveSelectedDashboardWithWidgetsFailed,
    (state, error): IDashboardState => {
      console.log(error);
      return {
        ...state,
        editingDashboard: false,
      };
    }
  ),

  on(actions.deleteDashboard, (state, action): IDashboardState => {
    return {
      ...state,
      deletingDashboard: true,
    };
  }),
  on(actions.deleteDashboardSuccess, (state, action): IDashboardState => {
    const dashboards = lodash.cloneDeep(state.dashboards);
    return {
      ...state,
      dashboards: dashboards,
      deletingDashboard: false,
    };
  }),
  on(actions.deleteDashboardFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      deletingDashboard: false,
    };
  }),

  on(actions.switchSelectedDashboard, (state, action): IDashboardState => {
    const dashboard: IDashboard = lodash.cloneDeep(
      state.dashboards.find((d) => d.dashboardId === action.dashboardId)
    ) as IDashboard;
    return {
      ...state,
      selectedDashboard: dashboard,
      deletingDashboard: false,
    };
  }),

  // Widgets
  on(actions.getAllWidgets, (state, action): IDashboardState => {
    return {
      ...state,
      loadingGetAllWidgets: true,
    };
  }),
  on(actions.getAllWidgetsSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      widgets: action.widgets,
      loadingGetAllWidgets: false,
    };
  }),
  on(actions.getAllWidgetsFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      loadingGetAllWidgets: false,
    };
  }),

  on(actions.getAllWidgets, (state, action): IDashboardState => {
    return {
      ...state,
      loadingGetAllWidgets: true,
    };
  }),
  on(actions.getAllWidgetsSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      widgets: action.widgets,
      loadingGetAllWidgets: false,
    };
  }),
  on(actions.getAllWidgetsFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      loadingGetAllWidgets: false,
    };
  }),

  on(actions.getAllWidgetsBySiteName, (state, action): IDashboardState => {
    return {
      ...state,
      loadingGetAllWidgets: true,
    };
  }),
  on(
    actions.getAllWidgetsBySiteNameSuccess,
    (state, action): IDashboardState => {
      return {
        ...state,
        widgets: action.widgets,
        loadingGetAllWidgets: false,
      };
    }
  ),
  on(actions.getAllWidgetsBySiteNameFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      loadingGetAllWidgets: false,
    };
  }),

  on(actions.createWidget, (state, action): IDashboardState => {
    return {
      ...state,
      creatingWidget: true,
    };
  }),
  on(actions.createWidgetSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      //widgets: action.widget,
      creatingWidget: false,
    };
  }),
  on(actions.createWidgetFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      creatingWidget: false,
    };
  }),

  on(actions.editWidget, (state, action): IDashboardState => {
    return {
      ...state,
      creatingWidget: true,
    };
  }),
  on(actions.editWidgetSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      //widgets: action.widget,
      editingWidget: false,
    };
  }),
  on(actions.editWidgetFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      editingWidget: false,
    };
  }),

  on(actions.deleteWidget, (state, action): IDashboardState => {
    return {
      ...state,
      deletingWidget: true,
    };
  }),
  on(actions.deleteWidgetSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      //widgets: action.widget,
      deletingWidget: false,
    };
  }),
  on(actions.deleteWidgetFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      deletingWidget: false,
    };
  }),

  on(actions.deleteWidget, (state, action): IDashboardState => {
    return {
      ...state,
      deletingWidget: true,
    };
  }),
  on(actions.deleteWidgetSuccess, (state, action): IDashboardState => {
    return {
      ...state,
      //widgets: action.widget,
      deletingWidget: false,
    };
  }),
  on(actions.deleteWidgetFailed, (state, error): IDashboardState => {
    console.log(error);
    return {
      ...state,
      deletingWidget: false,
    };
  }),

  on(actions.addWidgetToDashboardSuccess, (state, action): IDashboardState => {
    const widget: IWidget = lodash.cloneDeep(
      state.widgets.find((w) => w.id === action.widgetId)
    ) as IWidget;
    widget.uniqueWidgetDashboardId = action.uniqueWidgetDashboardId;
    const dashboards: IDashboard[] = lodash.cloneDeep(
      state.dashboards
    ) as IDashboard[];
    const dashboard = dashboards.find(
      (d) => d.dashboardId === action.dashboardId
    );
    if (dashboard) {
      dashboard.widgets?.push(widget);
    }

    return {
      ...state,
      dashboards: dashboards,
      selectedDashboard: dashboard,
    };
  }),
  on(
    actions.removeWidgetFromDashboardSuccess,
    (state, action): IDashboardState => {
      const widgetIndex = state.widgets.findIndex(
        (w) => w.uniqueWidgetDashboardId === action.uniqueWidgetDashboardId
      );
      const dashboards: IDashboard[] = lodash.cloneDeep(
        state.dashboards
      ) as IDashboard[];
      const dashboard = dashboards.find(
        (d) => d.dashboardId === action.dashboardId
      );
      if (dashboard) {
        dashboard.widgets?.splice(widgetIndex, 1);
      }

      return {
        ...state,
        dashboards: dashboards,
        selectedDashboard: dashboard,
      };
    }
  ),

  // TODO: this is breaking
  on(actions.resizeWidgetSuccess, (state, action): IDashboardState => {
    //const widgetIndex = state.widgets.findIndex(w => w.id === action.widgetId);
    //debugger;
    //const dashboards: IDashboard[] = lodash.cloneDeep(state.dashboards) as IDashboard[];
    const dashboard = state.dashboards.find(
      (d) => d.dashboardId === action.dashboardId
    );
    const widget = lodash.cloneDeep(
      dashboard?.widgets?.find((w) => w.id === action.widgetId)
    );
    const widgetIndex = dashboard?.widgets?.findIndex(
      (w) => w.id === action.widgetId
    );
    if (dashboard && widget) {
      widget.cols = action.cols;
      widget.rows = action.rows;
      widget.x = action.x;
      widget.y = action.y;
    }
    if (
      dashboard &&
      dashboard?.widgets &&
      widgetIndex &&
      dashboard?.widgets[widgetIndex]
    ) {
      dashboard.widgets?.splice(widgetIndex, 1);
      dashboard.widgets?.splice(widgetIndex, 0, widget as IWidget);
    }

    return {
      ...state,
      //dashboards: dashboards,
      selectedDashboard: dashboard,
    };
  })
);

export function dashboardReducers(
  state: IDashboardState | undefined,
  action: Action
): IDashboardState {
  return reducer(state, action);
}
