import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Suggestion } from '../models/suggestion';

/**
 * SuggestionService — handles all HTTP communication with the
 * suggestions REST API (JSON-Server or Spring backend).
 * @author Yousef
 */
@Injectable({
  providedIn: 'root',
})
export class SuggestionService {

  /** Base URL pointing to the suggestions endpoint */
  private readonly suggestionsApiUrl: string = 'http://localhost:3000/suggestions';

  constructor(private readonly httpClient: HttpClient) {}

  /** Fetches every suggestion from the API */
  getAllSuggestions() {
    return this.httpClient.get<Suggestion[]>(this.suggestionsApiUrl);
  }

  /** Fetches a single suggestion by its ID */
  getSuggestionById(suggestionId: number) {
    return this.httpClient.get<Suggestion>(`${this.suggestionsApiUrl}/${suggestionId}`);
  }

  /** Sends a new suggestion to the API for creation */
  addSuggestion(newSuggestion: Suggestion) {
    return this.httpClient.post<Suggestion>(this.suggestionsApiUrl, newSuggestion);
  }

  /** Deletes a suggestion by its ID */
  deleteSuggestion(suggestionId: number) {
    return this.httpClient.delete(`${this.suggestionsApiUrl}/${suggestionId}`);
  }

  /** Updates an existing suggestion identified by its ID */
  updateSuggestion(suggestionId: number, updatedSuggestion: Suggestion) {
    return this.httpClient.put<Suggestion>(
      `${this.suggestionsApiUrl}/${suggestionId}`,
      updatedSuggestion
    );
  }
}
