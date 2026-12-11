import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { RestaurantListComponent } from './restaurant-list/restaurant-list.component';
import { RestaurantDetailsComponent } from './restaurant-details/restaurant-details.component';
import { MenuComponent } from './menu/menu.component';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { OrderTrackingComponent } from './order-tracking/order-tracking.component';
import { OrderHistoryComponent } from './order-history/order-history.component';
import { FavoritesComponent } from './favorites/favorites.component';
import { CustomerProfileComponent } from './customer-profile/customer-profile.component';
import { CustomerAddressComponent } from './customer-address/customer-address.component';
import { ReviewsComponent } from './reviews/reviews.component';



@NgModule({
  declarations: [
    HomeComponent,
    RestaurantListComponent,
    RestaurantDetailsComponent,
    MenuComponent,
    CartComponent,
    CheckoutComponent,
    OrderTrackingComponent,
    OrderHistoryComponent,
    FavoritesComponent,
    CustomerProfileComponent,
    CustomerAddressComponent,
    ReviewsComponent
  ],
  imports: [
    CommonModule
  ]
})
export class CustomerModule { }
