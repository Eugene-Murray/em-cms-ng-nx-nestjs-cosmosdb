import { Route } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { LoginComponent } from './pages/login/login.component';
import { WebNewsComponent } from './pages/web-news/web-news.component';
import { BlogListComponent } from './pages/blog/blog-list/blog-list.component';
import { BlogArticleComponent } from './pages/blog/blog-article/blog-article.component';
import { BingPhotosComponent } from './pages/bing-photos/bing-photos.component';
import { BingVideosComponent } from './pages/bing-videos/bing-videos.component';

export const appRoutes: Route[] = [
  { path: 'home', component: HomeComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'about', component: AboutComponent },
  { path: 'gallery', loadChildren: () => import('./pages/gallery/routes').then(mod => mod.GALLERY_ROUTES)},
  { path: 'ui-examples', loadChildren: () => import('./pages/ui-examples/routes').then(mod => mod.COURSES_ROUTES)},
  { path: 'web-news', component: WebNewsComponent },
  { path: 'bing-photos', component: BingPhotosComponent },
  { path: 'bing-videos', component: BingVideosComponent },
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/article/:id/:title', component: BlogArticleComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin-dashboard', loadChildren: () => import('./pages/admin-dashboard/routes').then(mod => mod.ADMIN_ROUTES)},
  {
    path: '**',
    redirectTo: '/home',
  },
];
