import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CanvasSketch1Component } from 'apps/eugene-design.art/src/app/shared-components/gridster-dashboard/components/canvas-sketch1/canvas-sketch1.component';
import { CanvasSketch2Component } from 'apps/eugene-design.art/src/app/shared-components/gridster-dashboard/components/canvas-sketch2/canvas-sketch2.component';

@Component({
  selector: 'em-cms-manage-blog',
  standalone: true,
  imports: [CommonModule, CanvasSketch1Component, CanvasSketch2Component],
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CanvasComponent {}
