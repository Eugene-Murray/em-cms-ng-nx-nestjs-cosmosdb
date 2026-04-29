import { IWidget } from "../entities/dashboard-interfaces";
import { RotateDuration } from "../enums/enums";

export class CreateUpdateDashboardDto {
    dashboardId?: string;
    siteId: number | undefined;
    siteName: string | undefined;
    siteSection?: string;
    dashboardName?: string;
    widgets?: IWidget[];
    rotateBetweenDashboards?: boolean;
    rotateDuration?: RotateDuration;
}
