import { AfterContentInit, Component, ElementRef, ViewChild } from '@angular/core';

import canvasSketch from 'canvas-sketch';

const settings = {
  dimensions: [ 500, 500 ]
};

@Component({
  selector: 'em-cms-sketch5',
  standalone: true,
  templateUrl: './canvas-sketch5.component.html',
  styleUrls: ['./canvas-sketch5.component.scss'],
})
export class CanvasSketch5Component implements AfterContentInit {

  @ViewChild('canvas', { static: true })
  canvas!: ElementRef<HTMLCanvasElement>;

  ngAfterContentInit(): void {
    canvasSketch(this.sketch, {
      ...settings,
      canvas: this.canvas.nativeElement
    });
  }

  sketch = () => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return ({ context, width, height }) => {
      context.fillStyle = 'orange';
      context.fillRect(0, 0, width, height);
      context.lineWidth = width * 0.01;

      const w 	= width  * 0.10;
      const h 	= height * 0.10;
      const gap = width  * 0.03;
      const ix 	= width  * 0.17;
      const iy 	= height * 0.17;

      const off = width  * 0.02;

      let x, y;

      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          x = ix + (w + gap) * i;
          y = iy + (h + gap) * j;

          context.beginPath();
          context.rect(x, y, w, h);
          context.stroke();

          if (Math.random() > 0.5) {
            context.beginPath();
            context.rect(x + off / 2, y + off / 2, w - off, h - off);
            context.stroke();
          }
        }
      }
    };
  };
}
