import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { IContent } from '@em-cms/em-models';
import { ContentService } from '../../../../store/services/content.service';
import { GalleryComponent } from '../gallery/gallery.component';

@Component({
  selector: 'em-cms-home',
  standalone: true,
  imports: [CommonModule, GalleryComponent],
  templateUrl: './sculpture.component.html',
  styleUrls: ['./sculpture.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SculptureComponent implements OnInit {
  public content$: Observable<IContent[]> = new Observable();

  constructor(private contentService: ContentService) {}

  ngOnInit(): void {
    this.content$ = this.contentService.getContentBySiteNameAndSection("*", "gallery-sculpture");
  }
}
