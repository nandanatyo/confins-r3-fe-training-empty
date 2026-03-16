import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationPagingComponent } from './reservation-paging.component';

describe('ReservationPagingComponent', () => {
  let component: ReservationPagingComponent;
  let fixture: ComponentFixture<ReservationPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
