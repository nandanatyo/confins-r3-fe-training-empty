import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderTePagingComponent } from './order-te-paging.component';

describe('OrderTePagingComponent', () => {
  let component: OrderTePagingComponent;
  let fixture: ComponentFixture<OrderTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
