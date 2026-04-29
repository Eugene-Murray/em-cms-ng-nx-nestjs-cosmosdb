import { Route } from "@angular/router";
import { ContainerComponent } from "./container/container.component";
import { PaintingsComponent } from "./components/paintings/paintings.component";
import { DrawingsComponent } from "./components/drawings/drawings.component";
import { SculptureComponent } from "./components/sculpture/sculpture.component";
import { PhotosComponent } from "./components/photos/photos.component";
import { DigitialArtComponent } from "./components/digitial-art/digitial-art.component";


export const GALLERY_ROUTES: Route[] = [
  { path: '',
  component: ContainerComponent,
    children: [
      { path: "", component: PaintingsComponent },
      { path: "paintings", component: PaintingsComponent },
      { path: "drawings", component: DrawingsComponent },
      { path: "sculpture", component: SculptureComponent },
      { path: "photos", component: PhotosComponent },
      { path: "digital-art", component: DigitialArtComponent },
    ]
  }
];
