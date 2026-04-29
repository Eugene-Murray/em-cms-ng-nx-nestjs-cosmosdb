import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'em-cms-manage-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-content.component.html',
  styleUrls: ['./manage-content.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageContentComponent {}
