import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListSuggestion } from '../core/list-suggestion/list-suggestion';
import { Details } from '../core/details/details';
import { SuggestionFormComponent } from '../features/suggestions/suggestion-form/suggestion-form';

/**
 * SuggestionRoutingModule — defines child routes for the suggestion feature.
 * @author Yousef
 */
const suggestionRoutes: Routes = [
  { path: '', component: ListSuggestion },                  // List page (default)
  { path: 'ajouter', component: SuggestionFormComponent },   // Add new suggestion
  { path: 'detail/:id', component: Details },                // Suggestion details
];

@NgModule({
  imports: [RouterModule.forChild(suggestionRoutes)],
  exports: [RouterModule],
})
export class SuggestionRoutingModule {}
