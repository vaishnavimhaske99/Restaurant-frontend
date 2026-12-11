
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './dashboard/dashboard.component';
import { RestaurantProfileComponent } from './restaurant-profile/restaurant-profile.component';
import { BranchManagementComponent } from './branch-management/branch-management.component';
import { MenuManagementComponent } from './menu-management/menu-management.component';
import { CategoryManagementComponent } from './category-management/category-management.component';
import { TableManagementComponent } from './table-management/table-management.component';
import { QrManagementComponent } from './qr-management/qr-management.component';
import { OrderManagementComponent } from './order-management/order-management.component';
import { KitchenDashboardComponent } from './kitchen-dashboard/kitchen-dashboard.component';
import { StaffManagementComponent } from './staff-management/staff-management.component';
import { ReviewsComponent } from './reviews/reviews.component';
import { AnalyticsComponent } from './analytics/analytics.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'profile', component: RestaurantProfileComponent },
  { path: 'branches', component: BranchManagementComponent },
  { path: 'menu', component: MenuManagementComponent },
  { path: 'categories', component: CategoryManagementComponent },
  { path: 'tables', component: TableManagementComponent },
  { path: 'qr', component: QrManagementComponent },
  { path: 'orders', component: OrderManagementComponent },
  { path: 'kitchen', component: KitchenDashboardComponent },
  { path: 'staff', component: StaffManagementComponent },
  { path: 'reviews', component: ReviewsComponent },
  { path: 'analytics', component: AnalyticsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RestaurantOwnerRoutingModule { }
