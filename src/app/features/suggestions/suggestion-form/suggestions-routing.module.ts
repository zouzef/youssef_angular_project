import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionsComponent } from './suggestions';
import { SuggestionFormComponent } from './suggestion-form';
import { ListSuggestion } from '../../../core/list-suggestion/list-suggestion';
import { Details } from '../../../core/details/details';

/**
 * SuggestionsRoutingModule — defines child routes for the suggestion
 * feature, nested under the SuggestionsComponent wrapper.
 * @author Yousef
 */
const suggestionsChildRoutes: Routes = [
  {
    path: '',
    component: SuggestionsComponent,
    children: [
      { path: '', component: ListSuggestion },                  // Default: list view
      { path: 'ajouter', component: SuggestionFormComponent },   // Add form
      { path: 'detail/:id', component: Details }                 // Detail view
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(suggestionsChildRoutes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule {}
