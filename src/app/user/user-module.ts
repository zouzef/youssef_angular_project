import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing-module';

/**
 * UserModule — feature module for user-related functionality.
 * Currently empty, ready to be extended with user components.
 * @author Yousef
 */
@NgModule({
  declarations: [],
  imports: [
    CommonModule,       // Common Angular directives
    UserRoutingModule   // User-specific routing
  ]
})
export class UserModule {}
