export class Widget {
  widgetId?: string;
  uniqueWidgetDashboardId: string | undefined; // Can be multiple same widgets on Dashboard
  siteId: string | undefined;
  siteName: string | undefined;
  name: string | undefined;
  componentName: string | undefined;
  componentType?: any;
  cols: number | undefined;
  rows: number | undefined;
  y: number | undefined;
  x: number | undefined;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(partial: Partial<Widget>) {
    Object.assign(this, partial);
  }
}
