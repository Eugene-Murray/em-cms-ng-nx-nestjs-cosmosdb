import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridsterDashboardComponent } from '../../shared-components/gridster-dashboard/container/gridster-dashboard.component';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'em-cms-home',
  standalone: true,
  imports: [CommonModule, GridsterDashboardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {

    constructor(private authService: AuthService) {}
}
