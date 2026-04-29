import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'em-cms-bing-videos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bing-videos.component.html',
  styleUrl: './bing-videos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BingVideosComponent {}
