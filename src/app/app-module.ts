import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './core/header/header';
import { Footer } from './core/footer/footer';
import { Home } from './core/home/home';
import { Notfound } from './core/notfound/notfound';
import { SuggestionModule } from './suggestion/suggestion-module';
import { UserModule } from './user/user-module';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

/**
 * AppModule — root module of the application.
 * Declares core components and imports feature modules.
 * @author Yousef
 */
@NgModule({
  declarations: [
    App,       // Root shell component
    Header,    // Navigation header
    Footer,    // Page footer
    Home,      // Landing / home page
    Notfound   // 404 page
  ],
  imports: [
    BrowserModule,       // Provides essential browser services
    AppRoutingModule,    // Top-level routing configuration
    SuggestionModule,    // Feature module for suggestions
    UserModule,          // Feature module for users
    ReactiveFormsModule  // Reactive forms support
  ],
  providers: [
    provideHttpClient(),                          // HTTP client for API calls
    provideBrowserGlobalErrorListeners(),          // Global error listeners
    provideZonelessChangeDetection(),              // Zoneless change detection
    provideClientHydration(withEventReplay())      // SSR hydration with event replay
  ],
  bootstrap: [App]
})
export class AppModule {}
