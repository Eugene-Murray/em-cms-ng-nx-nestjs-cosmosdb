import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'em-cms-courses-core-computer-science',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './core-computer-science.component.html',
  styleUrls: ['./core-computer-science.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoreComputerScienceComponent {}
