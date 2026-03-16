import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderManagementTePagingComponent } from './order-management-te-paging.component';

describe('OrderManagementTePagingComponent', () => {
  let component: OrderManagementTePagingComponent;
  let fixture: ComponentFixture<OrderManagementTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderManagementTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderManagementTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
