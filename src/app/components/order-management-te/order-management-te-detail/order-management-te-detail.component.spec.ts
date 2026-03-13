import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderManagementTeDetailComponent } from './order-management-te-detail.component';

describe('OrderManagementTeDetailComponent', () => {
  let component: OrderManagementTeDetailComponent;
  let fixture: ComponentFixture<OrderManagementTeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderManagementTeDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderManagementTeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
