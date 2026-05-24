import { Component, signal } from '@angular/core';

/**
 * Root application component — acts as the shell that wraps
 * the header, the routed content, and the footer.
 * @author Yousef
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  /** Application title displayed in the browser tab */
  protected readonly appTitle = signal('cote_client');
}
