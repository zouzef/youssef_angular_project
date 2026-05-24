import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './core/home/home';
import { Notfound } from './core/notfound/notfound';

/**
 * AppRoutingModule — defines the top-level navigation routes.
 * The suggestion pages are lazy-loaded via loadChildren.
 * @author Yousef
 */
const appRoutes: Routes = [
  // Redirect the empty path to the home page
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Home page route
  { path: 'home', component: Home },

  // Lazy-loaded suggestion feature module
  {
    path: 'list-suggestion',
    loadChildren: () =>
      import('./suggestion/suggestion-module').then((m) => m.SuggestionModule),
  },

  // Wildcard — catches any unknown route and shows the 404 page
  { path: '**', component: Notfound },
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
