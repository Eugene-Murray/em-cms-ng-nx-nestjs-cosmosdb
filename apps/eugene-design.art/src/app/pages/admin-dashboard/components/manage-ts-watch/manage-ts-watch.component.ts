import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'em-cms-manage-ts-watch',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-ts-watch.component.html',
  styleUrls: ['./manage-ts-watch.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageTSWatchComponent {}
