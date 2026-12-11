
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  // Default Route
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  // Authentication
  {
    path: 'login',
    loadChildren: () =>
      import('./auth/auth.module').then(m => m.AuthModule)
  },

  // Customer
  {
    path: 'home',
    loadChildren: () =>
      import('./customer/customer.module').then(m => m.CustomerModule)
  },

  // Super Admin
  {
    path: 'admin',
    loadChildren: () =>
      import('./super-admin/super-admin.module').then(m => m.SuperAdminModule)
  },

  // Restaurant Owner
  {
    path: 'restaurant',
    loadChildren: () =>
      import('./restaurant-owner/restaurant-owner.module').then(m => m.RestaurantOwnerModule)
  },

  // 404 Page
  {
    path: '**',
    redirectTo: 'home'
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
