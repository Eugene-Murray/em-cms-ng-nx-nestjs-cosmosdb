import { AfterContentInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import canvasSketch from 'canvas-sketch';
// import math from 'canvas-sketch-util/math';
// import random from 'canvas-sketch-util/random';

const settings = {
  dimensions: [ 1080, 1080 ]
};

@Component({
  selector: 'em-cms-canvas-sketch1',
  standalone: true,
  templateUrl: './canvas-sketch1.component.html',
  styleUrls: ['./canvas-sketch1.component.scss'],
})
export class CanvasSketch1Component implements AfterContentInit {

  @Input() widget: unknown;
  @Input() resizeEvent: unknown;
  @Input() configureEvent: unknown;


  @ViewChild('canvas1', { static: true })
  canvas1!: ElementRef<HTMLCanvasElement>;

  // @ViewChild('canvas2', { static: true })
  // canvas2!: ElementRef<HTMLCanvasElement>;

  ngAfterContentInit(): void {
    console.log('CanvasSketch1Component.ngAfterContentInit()');
    canvasSketch(this.sketch1, {
      ...settings,
      canvas: this.canvas1.nativeElement
    });
  }

  sketch1 = () => {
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
