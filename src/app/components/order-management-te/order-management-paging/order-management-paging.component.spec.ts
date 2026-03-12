import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderManagementPagingComponent } from './order-management-paging.component';

describe('OrderManagementPagingComponent', () => {
  let component: OrderManagementPagingComponent;
  let fixture: ComponentFixture<OrderManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
