import { Component, OnInit } from '@angular/core';
import { SuggestionService } from '../../services/suggestion.service';
import { Suggestion } from '../../models/suggestion';

/**
 * ListSuggestion component — displays all suggestions in a searchable,
 * card-based layout and allows liking / adding to favourites.
 * @author Yousef
 */
@Component({
  selector: 'app-list-suggestion',
  standalone: false,
  templateUrl: './list-suggestion.html',
  styleUrl: './list-suggestion.css',
})
export class ListSuggestion implements OnInit {

  /** Full list of suggestions fetched from the API */
  suggestionsList: Suggestion[] = [];

  /** Suggestions the user has marked as favourites */
  favouriteSuggestions: Suggestion[] = [];

  /** Current value of the search input for filtering */
  searchKeyword: string = '';

  constructor(private readonly suggestionService: SuggestionService) {}

  /**
   * Lifecycle hook — loads all suggestions from the backend
   * as soon as the component initialises.
   */
  ngOnInit(): void {
    this.suggestionService.getAllSuggestions().subscribe((data) => {
      this.suggestionsList = data;
    });
  }

  /** Increments the like counter for the given suggestion */
  likeSuggestion(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  /** Adds a suggestion to the favourites list (no duplicates) */
  addToFavourites(suggestion: Suggestion): void {
    if (!this.favouriteSuggestions.includes(suggestion)) {
      this.favouriteSuggestions.push(suggestion);
    }
  }

  /**
   * Returns the suggestions filtered by the current search keyword.
   * Matches against both the title and the category (case-insensitive).
   */
  get filteredSuggestions(): Suggestion[] {
    if (!this.searchKeyword) {
      return this.suggestionsList;
    }
    const lowerKeyword = this.searchKeyword.toLowerCase();
    return this.suggestionsList.filter(
      (suggestion) =>
        suggestion.title.toLowerCase().includes(lowerKeyword) ||
        suggestion.category.toLowerCase().includes(lowerKeyword)
    );
  }
}
