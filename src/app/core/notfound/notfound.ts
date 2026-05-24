import { Component } from '@angular/core';

/**
 * Notfound component — displays a 404 error page with an
 * animated GIF and a link back to the home page.
 * @author Yousef
 */
@Component({
  selector: 'app-notfound',
  standalone: false,
  templateUrl: './notfound.html',
  styleUrl: './notfound.css',
})
export class Notfound {
  /** URL of the animated 404 error GIF */
  errorGifUrl = 'https://media.tenor.com/U5QXJDAXq_AAAAAi/erro.gif';
}
