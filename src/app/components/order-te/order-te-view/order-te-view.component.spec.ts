import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderTeViewComponent } from './order-te-view.component';

describe('OrderTeViewComponent', () => {
  let component: OrderTeViewComponent;
  let fixture: ComponentFixture<OrderTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
