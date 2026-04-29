import { Injectable } from '@angular/core';
import { IWidget } from '@em-cms/em-models';
import { CanvasSketch1Component } from '../components/canvas-sketch1/canvas-sketch1.component';
import { CanvasSketch2Component } from '../components/canvas-sketch2/canvas-sketch2.component';
import { CanvasSketch3Component } from '../components/canvas-sketch3/canvas-sketch3.component';
import { CanvasSketch4Component } from '../components/canvas-sketch4/canvas-sketch4.component';
import { CanvasSketch5Component } from '../components/canvas-sketch5/canvas-sketch5.component';
import { CanvasSketch6Component } from '../components/canvas-sketch6/canvas-sketch6.component';

@Injectable({
  providedIn: 'root',
})
export class GridsterDashboardService {
  public setComponentType(widget: IWidget): void {
    switch (widget.componentName) {
      case 'canvas-sketch1':
        widget.componentType = CanvasSketch1Component;
        break;
      case 'canvas-sketch2':
        widget.componentType = CanvasSketch2Component;
        break;
      case 'canvas-sketch3':
        widget.componentType = CanvasSketch3Component;
        break;
      case 'canvas-sketch4':
        widget.componentType = CanvasSketch4Component;
        break;
      case 'canvas-sketch5':
        widget.componentType = CanvasSketch5Component;
        break;
      case 'canvas-sketch6':
        widget.componentType = CanvasSketch6Component;
        break;
      default:
        widget.componentType = undefined;
    }
  }
}
