import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { TopNavComponent } from './top-nav/top-nav.component';
import { SideNavComponent } from './side-nav/side-nav.component';
import { ScssBaseFrameworkComponent } from './scss-base-framework/scss-base-framework.component';

@NgModule({
  imports: [CommonModule, HeaderComponent, ScssBaseFrameworkComponent],
  declarations: [
    FooterComponent,
    TopNavComponent,
    SideNavComponent
  ],
  exports: [HeaderComponent, FooterComponent, TopNavComponent, SideNavComponent, ScssBaseFrameworkComponent ]
})
export class EmNgComponentsModule {}
