import { Component } from '@angular/core';

/**
 * SuggestionsComponent — wrapper component that hosts a router-outlet
 * for the suggestion feature's child routes.
 * @author Yousef
 */
@Component({
  selector: 'app-suggestions',
  template: '<router-outlet></router-outlet>',
  standalone: false
})
export class SuggestionsComponent {}
