
import { Component } from '@angular/core';

@Component({
  selector: 'app-restaurant-profile',
  templateUrl: './restaurant-profile.component.html',
  styleUrls: ['./restaurant-profile.component.scss']
})
export class RestaurantProfileComponent {

  restaurant = {
    restaurantName: '',
    description: '',
    restaurantType: '',
    email: '',
    phone: '',
    website: '',
    country: '',
    state: '',
    city: '',
    address: '',
    postalCode: '',
    dineIn: false,
    takeaway: false,
    homeDelivery: false
  };

  saveProfile(): void {

    console.log('Restaurant Profile:', this.restaurant);

    alert('Restaurant Profile Details Saved Successfully!');

  }

}
