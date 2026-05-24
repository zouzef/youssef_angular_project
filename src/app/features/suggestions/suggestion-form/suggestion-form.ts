import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../services/suggestion.service';
import { Suggestion } from '../../../models/suggestion';

/**
 * SuggestionFormComponent — provides a reactive form to create
 * a new suggestion with validation rules.
 * @author Yousef
 */
@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.html',
  styleUrl: './suggestion-form.css',
  standalone: false
})
export class SuggestionFormComponent implements OnInit {

  /** Available categories the user can pick from */
  readonly categoryOptions: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  /** The reactive form group holding all form controls */
  suggestionForm!: FormGroup;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly suggestionService: SuggestionService
  ) {}

  /**
   * Lifecycle hook — initialises the reactive form with default values
   * and validation rules.
   */
  ngOnInit(): void {
    const todayFormatted = this.formatDateFrench(new Date());
    this.suggestionForm = this.formBuilder.group({
      titre: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.pattern(/^[A-Z][a-zA-Z]*$/)
        ]
      ],
      description: ['', [Validators.required, Validators.minLength(30)]],
      categorie: ['', Validators.required],
      date: [{ value: todayFormatted, disabled: false }],
      status: [{ value: 'en attente', disabled: false }]
    });
  }

  /**
   * Formats a Date object into French date format (DD/MM/YYYY).
   * @param dateToFormat - the date to convert
   * @returns formatted date string
   */
  private formatDateFrench(dateToFormat: Date): string {
    const day = String(dateToFormat.getDate()).padStart(2, '0');
    const month = String(dateToFormat.getMonth() + 1).padStart(2, '0');
    const year = dateToFormat.getFullYear();
    return `${day}/${month}/${year}`;
  }

  /**
   * Checks whether a given form control should display validation errors.
   * @param controlName - the name of the form control
   * @returns true if the control is invalid and has been touched/dirty
   */
  showErrors(controlName: string): boolean {
    const control = this.suggestionForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  /**
   * Handles form submission: validates the form, builds a Suggestion
   * object and sends it to the API.
   */
  onSubmit(): void {
    if (this.suggestionForm.invalid) {
      this.suggestionForm.markAllAsTouched();
      return;
    }

    const formValues = this.suggestionForm.getRawValue();
    const newSuggestion = new Suggestion();
    newSuggestion.title = formValues.titre;
    newSuggestion.description = formValues.description;
    newSuggestion.category = formValues.categorie;
    newSuggestion.date = new Date();
    newSuggestion.status = formValues.status;
    newSuggestion.nbLikes = 0;

    this.suggestionService.addSuggestion(newSuggestion).subscribe({
      next: () => {
        // Navigate back to the list after successful creation
        this.router.navigate(['..'], { relativeTo: this.activatedRoute });
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout de la suggestion:', error);
      }
    });
  }

  /** Returns the validation errors for the "titre" form control */
  titreErrors(): ValidationErrors | null | undefined {
    return this.suggestionForm.get('titre')?.errors;
  }

  /** Returns the validation errors for the "description" form control */
  descriptionErrors(): ValidationErrors | null | undefined {
    return this.suggestionForm.get('description')?.errors;
  }
}
