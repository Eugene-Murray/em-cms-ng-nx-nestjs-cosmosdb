import { AfterContentInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import canvasSketch from 'canvas-sketch';
import math from 'canvas-sketch-util/math';
import random from 'canvas-sketch-util/random';
import Color from 'canvas-sketch-util/color';
import risoColors from 'riso-colors';

const settings = {
  dimensions: [ 500, 500 ]
};
@Component({
  selector: 'em-cms-canvas-sketch2',
  standalone: true,
  imports: [],
  templateUrl: './canvas-sketch2.component.html',
  styleUrls: ['./canvas-sketch2.component.scss'],
})
export class CanvasSketch2Component implements AfterContentInit {
  @Input() widget: unknown;
  @Input() resizeEvent: unknown;
  @Input() configureEvent: unknown;

  seed = Date.now();
  @ViewChild('canvas', { static: true })
  canvas!: ElementRef<HTMLCanvasElement>;

  ngAfterContentInit(): void {
    canvasSketch(this.sketch, {
      ...settings,
      canvas: this.canvas.nativeElement
    });
  }
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  sketch = ({ width, height }) => {

    random.setSeed(this.seed);

    let x, y, w, h, fill, stroke, blend;

    const num = 40;
    const degrees = -30;

    const rects: any[] = [];

    const rectColors = [
      random.pick(risoColors),
      random.pick(risoColors),
    ];

    const bgColor = random.pick(risoColors).hex;

    const mask = {
      radius: width * 0.4,
      sides: 3,
      x: width * 0.5,
      y: height * 0.58,
    };

    for (let i = 0; i < num; i++) {
      x = random.range(0, width);
      y = random.range(0, height);
      w = random.range(600, width);
      h = random.range(40, 200);

      fill = random.pick(rectColors).hex;
      stroke = random.pick(rectColors).hex;

      blend = (random.value() > 0.5) ? 'overlay' : 'source-over';

      rects.push({ x, y, w, h, fill, stroke, blend });
    }
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
    return ({ context, width, height }) => {
      context.fillStyle = bgColor;
      context.fillRect(0, 0, width, height);


      context.save();
      context.translate(mask.x, mask.y);

      this.drawPolygon({ context, radius: mask.radius, sides: mask.sides });

      context.clip();

      rects.forEach(rect => {
        const { x, y, w, h, fill, stroke, blend } = rect;
        let shadowColor: any = undefined;

        context.save();
        context.translate(-mask.x, -mask.y);
        context.translate(x, y);

        context.strokeStyle = stroke;
        context.fillStyle = fill;
        context.lineWidth = 10;

        context.globalCompositeOperation = blend;

        this.drawSkewedRect({ context, w, h, degrees });

        shadowColor = Color.offsetHSL(fill, 0, 0, -20);
        shadowColor.rgba[3] = 0.5;

        context.shadowColor = Color.style(shadowColor.rgba);
        context.shadowOffsetX = -10;
        context.shadowOffsetY = 20;

        context.fill();

        context.shadowColor = null;
        context.stroke();

        context.globalCompositeOperation = 'source-over';

        context.lineWidth = 2;
        context.strokeStyle = 'black';
        context.stroke();

        context.restore();
      });

      context.restore();

      // polygon outline
      context.save();
      context.translate(mask.x, mask.y);
      context.lineWidth = 20;

      this.drawPolygon({ context, radius: mask.radius - context.lineWidth, sides: mask.sides });

      context.globalCompositeOperation = 'color-burn';
      context.strokeStyle = rectColors[0].hex;
      context.stroke();

      context.restore();
    };
  };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
  private drawSkewedRect({ context, w = 600, h = 200, degrees = -45 }): void {
    const angle = math.degToRad(degrees);
    const rx = Math.cos(angle) * w;
    const ry = Math.sin(angle) * w;

    context.save();
    context.translate(rx * -0.5, (ry + h) * -0.5);

    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(rx, ry);
    context.lineTo(rx, ry + h);
    context.lineTo(0, h);
    context.closePath();

    context.restore();
  }
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
  drawPolygon({ context, radius = 100, sides = 3 }): void {
    const slice = Math.PI * 2 / sides;

    context.beginPath();
    context.moveTo(0, -radius);

    for (let i = 1; i < sides; i++) {
      const theta = i * slice - Math.PI * 0.5;
      context.lineTo(Math.cos(theta) * radius, Math.sin(theta) * radius);
    }

    context.closePath();
  };
}
