import { AfterContentInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import canvasSketch from 'canvas-sketch';
import math from 'canvas-sketch-util/math';
import random from 'canvas-sketch-util/random';
import colormap from 'colormap';

const settings = {
	dimensions: [ 1080, 1080 ],
	animate: true,
};

class Point {
  x: any;
  y: any;
  lineWidth: any;
  color: any;
  ix: any;
  iy: any;

constructor({ x, y, lineWidth, color }: { x: any, y: any, lineWidth: any, color: any }) {
  this.x = x;
  this.y = y;
  this.lineWidth = lineWidth;
  this.color = color;

  this.ix = x;
  this.iy = y;
}

	draw(context: any) {
		context.save();
		context.translate(this.x, this.y);
		context.fillStyle = 'red';

		context.beginPath();
		context.arc(0, 0, 10, 0, Math.PI * 2);
		context.fill();

		context.restore();
	}
}

@Component({
  selector: 'em-cms-canvas-sketch6',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './canvas-sketch6.component.html',
  styleUrl: './canvas-sketch6.component.scss',
})
export class CanvasSketch6Component implements AfterContentInit {
  @Input() widget: unknown;
  @Input() resizeEvent: unknown;
  @Input() configureEvent: unknown;

  @ViewChild('canvas', { static: true })
  canvas!: ElementRef<HTMLCanvasElement>;

  ngAfterContentInit(): void {
    console.log('CanvasSketch1Component.ngAfterContentInit()');
    canvasSketch(this.sketch, {
      ...settings,
      canvas: this.canvas.nativeElement
    });
  }

  sketch = ({ width, height }: { width: number, height: number }) => {
    const cols = 72;
    const rows = 8;
    const numCells = cols * rows;
  
    // grid
    const gw = width  * 0.8;
    const gh = height * 0.8;
    // cell
    const cw = gw / cols;
    const ch = gh / rows;
    // margin
    const mx = (width  - gw) * 0.5;
    const my = (height - gh) * 0.5;
  
    const points: any[] = [];
  
    let x, y, n, lineWidth, color;
    const frequency = 0.002;
    const amplitude = 90;
  
    const colors = colormap({
      colormap: 'salinity',
      nshades: amplitude,
    });
  
    for (let i = 0; i < numCells; i++) {
      x = (i % cols) * cw;
      y = Math.floor(i / cols) * ch;
  
      n = random.noise2D(x, y, frequency, amplitude);
      // x += n;
      // y += n;
  
      lineWidth = math.mapRange(n, -amplitude, amplitude, 0, 5);
  
      color = colors[Math.floor(math.mapRange(n, -amplitude, amplitude, 0, amplitude))];
  
      points.push(new Point({ x, y, lineWidth, color }));
    }
  
  
    return ({ context, width, height, frame }: { context: CanvasRenderingContext2D, width: number, height: number, frame: number }) => {
      context.fillStyle = 'black';
      context.fillRect(0, 0, width, height);
  
      context.save();
      context.translate(mx, my);
      context.translate(cw * 0.5, ch * 0.5);
      context.strokeStyle = 'red';
      context.lineWidth = 4;
  
      // update positions
      points.forEach(point => {
        n = random.noise2D(point.ix + frame * 3, point.iy, frequency, amplitude);
        point.x = point.ix + n;
        point.y = point.iy + n;
      });
  
      let lastx, lasty;
  
      // draw lines
      for (let r = 0; r < rows; r++) {
  
        for (let c = 0; c < cols - 1; c++) {
          const curr = points[r * cols + c + 0];
          const next = points[r * cols + c + 1];
  
          const mx = curr.x + (next.x - curr.x) * 0.8;
          const my = curr.y + (next.y - curr.y) * 5.5;
  
          if (!c) {
            lastx = curr.x;
            lasty = curr.y;
          }
        
          context.beginPath();
          context.lineWidth = curr.lineWidth;
          context.strokeStyle = curr.color;
  
          context.moveTo(lastx, lasty);
          context.quadraticCurveTo(curr.x, curr.y, mx, my);
          
          context.stroke();
  
          lastx = mx - c / cols * 250;
          lasty = my - r / rows * 250;
        }
  
      }
  
      // draw points
      points.forEach(point => {
        // point.draw(context);
      });
  
      context.restore();
  
    };
  };
}
