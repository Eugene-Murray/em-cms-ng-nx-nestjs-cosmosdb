import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { IContent } from '@em-cms/em-models';
import { ContentService } from '../../../../store/services/content.service';
import { Observable } from 'rxjs';
import { GalleryComponent } from '../gallery/gallery.component';

@Component({
  selector: 'em-cms-gallery-paintings',
  standalone: true,
  imports: [CommonModule, GalleryComponent],
  templateUrl: './paintings.component.html',
  styleUrls: ['./paintings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaintingsComponent implements OnInit {
  public content$: Observable<IContent[]> = new Observable();

  constructor(private contentService: ContentService) { }

  ngOnInit(): void {
    this.content$ = this.contentService.getContentBySiteNameAndSection("*", "gallery-paintings");
  }
}
