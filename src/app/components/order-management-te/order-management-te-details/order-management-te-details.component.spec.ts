import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderManagementTeDetailsComponent } from './order-management-te-details.component';

describe('OrderManagementTeDetailsComponent', () => {
  let component: OrderManagementTeDetailsComponent;
  let fixture: ComponentFixture<OrderManagementTeDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderManagementTeDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderManagementTeDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
