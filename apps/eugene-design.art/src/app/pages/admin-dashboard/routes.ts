import { Route } from "@angular/router";
import { ContainerComponent } from "./container/container.component";
import { ManageBlogListComponent } from "./components/manage-blog/manage-blog-list/manage-blog-list.component";
import { ManageUsersComponent } from "./components/manage-users/manage-users.component";
import { ManageHomeComponent } from "./components/manage-home/manage-home.component";
import { ManageSitesComponent } from "./components/manage-sites/manage-sites.component";
import { ManageMediaComponent } from "./components/manage-media/manage-media.component";
import { ManageTSWatchComponent } from "./components/manage-ts-watch/manage-ts-watch.component";
import { ManageContentComponent } from "./components/manage-content/manage-content.component";
import { ManageBlogEditArticleComponent } from "./components/manage-blog/manage-blog-edit-article/manage-blog-edit-article.component";

export const ADMIN_ROUTES: Route[] = [
  { path: "", component: ContainerComponent,
    children: [
      {path: 'container', component: ContainerComponent},
      {path: 'manage-home', component: ManageHomeComponent},
      {path: 'manage-ts-watch', component: ManageTSWatchComponent},
      {path: 'manage-blog', component: ManageBlogListComponent},
      {path: 'manage-blog/edit-article', component: ManageBlogEditArticleComponent },
      {path: 'manage-sites', component: ManageSitesComponent},
      {path: 'manage-users', component: ManageUsersComponent},
      {path: 'manage-media', component: ManageMediaComponent},
      {path: 'manage-content', component: ManageContentComponent},
    ]
  }
];
