import { Injectable } from '@angular/core';
import { IContent } from '@em-cms/em-models';

@Injectable({
  providedIn: 'root'
})
export class GalleryService {

  public createCaraouselData(contents: IContent[]): any[] {
    const carousel: any[] = [];
    contents.forEach((content) => {
      content.articleHtml = content?.article?.join().replace(/,/g, '');
      carousel.push(content);
    });
    return carousel;
  }

  createRowsData(contents: IContent[]): any[] {
    const contentsRows: any[] = [];
    if (contents.length > 3) {
      const size = 3;
      while (contents.length > 0)
        contentsRows.push(contents.splice(0, size));
    } else {
      contentsRows.push(contents);
    }
    return contentsRows;
  }
}
