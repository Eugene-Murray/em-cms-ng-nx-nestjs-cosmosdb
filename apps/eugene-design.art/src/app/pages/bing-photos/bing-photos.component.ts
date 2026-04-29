import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'em-cms-bing-photos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bing-photos.component.html',
  styleUrl: './bing-photos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BingPhotosComponent {}
