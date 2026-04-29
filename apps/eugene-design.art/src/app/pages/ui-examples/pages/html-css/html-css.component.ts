import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'em-cms-courses-html-css',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './html-css.component.html',
  styleUrls: ['./html-css.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HtmlCssComponent {}
