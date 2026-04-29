import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridsterDashboardComponent } from '../../../../shared-components/gridster-dashboard/container/gridster-dashboard.component';

@Component({
  selector: 'em-cms-manage-home',
  standalone: true,
  imports: [CommonModule, GridsterDashboardComponent],
  templateUrl: './manage-home.component.html',
  styleUrls: ['./manage-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageHomeComponent {}
