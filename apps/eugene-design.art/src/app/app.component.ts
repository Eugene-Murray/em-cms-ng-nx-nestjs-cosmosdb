import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './shared-components/header/header.component';
import { FooterComponent } from './shared-components/footer/footer.component';
import { EmNgComponentsModule } from '@em/em-ng-components';
import { environment } from '../../environments/environment';

@Component({
  standalone: true,
  imports: [RouterModule, EmNgComponentsModule, HeaderComponent, FooterComponent],
  selector: 'em-cms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'eugene-design.art';
  ngOnInit(): void {
    console.warn('environment: ', environment.production);
  }
}
