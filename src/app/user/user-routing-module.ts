import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * UserRoutingModule — defines routes for the user feature.
 * Currently empty, ready to be extended.
 * @author Yousef
 */
const userRoutes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild(userRoutes)],
  exports: [RouterModule]
})
export class UserRoutingModule {}
