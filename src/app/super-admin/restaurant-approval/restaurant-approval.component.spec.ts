import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestaurantApprovalComponent } from './restaurant-approval.component';

describe('RestaurantApprovalComponent', () => {
  let component: RestaurantApprovalComponent;
  let fixture: ComponentFixture<RestaurantApprovalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RestaurantApprovalComponent]
    });
    fixture = TestBed.createComponent(RestaurantApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
