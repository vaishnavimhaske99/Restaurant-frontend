import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RestaurantListComponent } from './restaurant-list/restaurant-list.component';
import { RestaurantApprovalComponent } from './restaurant-approval/restaurant-approval.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { CustomerManagementComponent } from './customer-management/customer-management.component';
import { ReportsComponent } from './reports/reports.component';
import { SettingsComponent } from './settings/settings.component';



@NgModule({
  declarations: [
    DashboardComponent,
    RestaurantListComponent,
    RestaurantApprovalComponent,
    UserManagementComponent,
    CustomerManagementComponent,
    ReportsComponent,
    SettingsComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SuperAdminModule { }
