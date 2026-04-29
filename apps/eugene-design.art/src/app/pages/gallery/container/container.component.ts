import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import * as moment from 'moment';

@Component({
  selector: 'em-cms-container',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContainerComponent implements OnInit {
  constructor(private metaTagService: Meta) { }

  ngOnInit(): void {
    this.metaTagService.addTags([{
      name: 'keywords', content: 'Eugene Murray Art Portfolio, Paintings, Drawings, Sculpture',
    },
    {
      name: 'robots', content: 'gallery, follow',
    },
    {
      name: 'author', content: 'Eugene Murray',
    },
    {
      name: 'viewport', content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'date', content: moment('2022-05-02').format("YYYY MM DD"), scheme: 'YYYY-MM-DD',
    },
    {
      charset: 'UFT-8',
    }]);
  }
}
