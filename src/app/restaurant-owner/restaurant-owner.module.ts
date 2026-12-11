
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RestaurantOwnerRoutingModule } from './restaurant-owner-routing.module';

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
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    RestaurantProfileComponent,
    BranchManagementComponent,
    MenuManagementComponent,
    CategoryManagementComponent,
    TableManagementComponent,
    QrManagementComponent,
    OrderManagementComponent,
    KitchenDashboardComponent,
    StaffManagementComponent,
    ReviewsComponent,
    AnalyticsComponent
  ],
  imports: [
    CommonModule,
     FormsModule,
    RestaurantOwnerRoutingModule
  ]
})
export class RestaurantOwnerModule { }
