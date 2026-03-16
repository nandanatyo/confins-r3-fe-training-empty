import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderManagementTeViewComponent } from './order-management-te-view.component';

describe('OrderManagementTeViewComponent', () => {
  let component: OrderManagementTeViewComponent;
  let fixture: ComponentFixture<OrderManagementTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderManagementTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderManagementTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
