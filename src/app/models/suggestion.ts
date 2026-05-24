/**
 * Suggestion model — represents a suggestion submitted by a student.
 * Maps to the JSON structure returned by the backend API.
 * @author Yousef
 */
export class Suggestion {
  /** Unique identifier of the suggestion */
  id!: number;

  /** Title of the suggestion */
  title!: string;

  /** Detailed description of the suggestion */
  description!: string;

  /** Category the suggestion belongs to (e.g. Infrastructure, Sécurité…) */
  category!: string;

  /** Date when the suggestion was submitted */
  date!: Date;

  /** Current status of the suggestion (e.g. "en attente", "approuvée") */
  status!: string;

  /** Number of likes received */
  nbLikes!: number;
}