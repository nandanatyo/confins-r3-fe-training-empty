import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderTeDetailComponent } from './order-te-detail.component';

describe('OrderTeDetailComponent', () => {
  let component: OrderTeDetailComponent;
  let fixture: ComponentFixture<OrderTeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderTeDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderTeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
