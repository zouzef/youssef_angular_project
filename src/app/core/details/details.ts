import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../services/suggestion.service';

/**
 * Details component — displays the full details of a single suggestion
 * identified by the :id route parameter.
 * @author Yousef
 */
@Component({
  selector: 'app-details',
  standalone: false,
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  /** ID of the suggestion extracted from the route */
  suggestionId!: number;

  /** Title of the suggestion */
  suggestionTitle!: string;

  /** Full description of the suggestion */
  suggestionDescription!: string;

  /** Category of the suggestion */
  suggestionCategory!: string;

  /** Submission date of the suggestion */
  suggestionDate!: Date;

  /** Current status (e.g. "en attente") */
  suggestionStatus!: string;

  /** Number of likes */
  suggestionLikes!: number;

  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
    private readonly suggestionService: SuggestionService,
    private readonly changeDetectorRef: ChangeDetectorRef
  ) {}

  /**
   * Lifecycle hook — subscribes to route params, fetches the
   * suggestion data from the API, and populates component fields.
   */
  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      this.suggestionId = params['id'];

      if (this.suggestionId) {
        this.suggestionService.getSuggestionById(this.suggestionId).subscribe({
          next: (data: any) => {
            const suggestionData = data.suggestion;
            this.suggestionTitle = suggestionData.title;
            this.suggestionDescription = suggestionData.description;
            this.suggestionCategory = suggestionData.category;
            this.suggestionDate = suggestionData.date;
            this.suggestionStatus = suggestionData.status;
            this.suggestionLikes = suggestionData.nbLikes;

            // Trigger change detection for OnPush strategies
            this.changeDetectorRef.markForCheck();
            console.log(this.suggestionId, 'Suggestion details loaded successfully');
          },
          error: (error) => {
            console.error('Error fetching suggestion details:', error);
          },
        });
      }
    });
  }

  /** Navigates the user back to the suggestions list */
  goBackToList(): void {
    this.router.navigate(['/list-suggestion']);
  }
}
