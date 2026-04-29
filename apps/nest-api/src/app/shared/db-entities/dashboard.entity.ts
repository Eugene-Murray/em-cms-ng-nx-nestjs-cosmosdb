import { Widget } from "./widget.entity";
import { RotateDuration } from "@em-cms/em-models";

export class Dashboard {
  dashboardId?: string;
  siteId: number | undefined;
  siteName: string | undefined;
  siteSection?: string;
  dashboardName?: string;
  widgets?: Widget[];
  rotateBetweenDashboards?: boolean;
  rotateDuration?: RotateDuration;
  createdAt?: Date;
  updatedAt?: Date;
  expireAt?: Date;

  constructor(partial: Partial<Dashboard>) {
    Object.assign(this, partial);
  }
}
