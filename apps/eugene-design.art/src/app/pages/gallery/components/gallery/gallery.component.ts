import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { Observable } from 'rxjs';
import { GalleryService } from '../../services/gallery.service';
import { CommonModule } from '@angular/common';
import { IContent } from '@em-cms/em-models';

@Component({
  selector: 'em-cms-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryComponent implements OnChanges {
  @Input() content$: Observable<IContent[]> = new Observable();
  @Input() loaded = false;

  public contentsRows: any[] = [];
  public carousel: any[] = [];
  //public responsiveOptions: CarouselResponsiveOptions[] = [];
  constructor(private galleryService: GalleryService) {
    // this.responsiveOptions = [
    //   {
    //     breakpoint: '1024px',
    //     numVisible: 3,
    //     numScroll: 3,
    //   },
    //   {
    //     breakpoint: '768px',
    //     numVisible: 2,
    //     numScroll: 2,
    //   },
    //   {
    //     breakpoint: '560px',
    //     numVisible: 1,
    //     numScroll: 1,
    //   },
    // ];
  }

  ngOnChanges(): void {
    this.content$.subscribe((contents: IContent[]) => {
      this.loaded = true;
      this.carousel = this.galleryService.createCaraouselData(contents);
      this.contentsRows = this.galleryService.createRowsData(contents);
    });
  }
}
