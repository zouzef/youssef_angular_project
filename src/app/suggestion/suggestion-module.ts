import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SuggestionsRoutingModule } from '../features/suggestions/suggestion-form/suggestions-routing.module';

import { ListSuggestion } from '../core/list-suggestion/list-suggestion';
import { Details } from '../core/details/details';
import { SuggestionFormComponent } from '../features/suggestions/suggestion-form/suggestion-form';
import { SuggestionsComponent } from '../features/suggestions/suggestion-form/suggestions';

/**
 * SuggestionModule — feature module that groups all suggestion-related
 * components (list, details, form) and their routing.
 * @author Yousef
 */
@NgModule({
  declarations: [
    ListSuggestion,            // Displays the filterable list of suggestions
    Details,                   // Shows full details of a single suggestion
    SuggestionFormComponent,   // Form to create a new suggestion
    SuggestionsComponent       // Wrapper with a router-outlet for child routes
  ],
  imports: [
    CommonModule,              // Common Angular directives (ngIf, ngFor…)
    SuggestionsRoutingModule,  // Child routing for the suggestion feature
    FormsModule,               // Template-driven forms support
    ReactiveFormsModule        // Reactive forms support
  ]
})
export class SuggestionModule {}
