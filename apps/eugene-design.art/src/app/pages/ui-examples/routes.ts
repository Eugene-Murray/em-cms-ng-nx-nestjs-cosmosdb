import { Route } from "@angular/router";
import { HomeComponent } from "./home/home.component";
// import { D3Component } from "./pages/d3/d3.component";
// import { CanvasComponent } from "./pages/canvas/canvas.component";
import { HtmlCssComponent } from "./pages/html-css/html-css.component";
import { AngularComponent } from "./pages/angular/angular.component";
import { CoreComputerScienceComponent } from "./pages/core-computer-science/core-computer-science.component";


export const COURSES_ROUTES: Route[] = [
  { path: '',
  component: HomeComponent,
    children: [
      {path: '', component: AngularComponent},
      {path: 'angular', component: AngularComponent},
      {path: 'html-css', component: HtmlCssComponent},
      {path: 'core-cs', component: CoreComputerScienceComponent},
      // {path: 'canvas', component: CanvasComponent},
      // Nest
      // ASP.NET / C#
      // SQL / NoSQL
      // Azure / AWS
      // Docker / Kubernetes
      // JS / TS
      // React / Vue
      // Node / Express
      // Animation / 3D
      // Design / UX
      // Testing / TDD
      // Git / CI/CD
      // Agile / Scrum
      // Game Dev
      // Mobile Dev
      // Cloud



    ]
  }
];
