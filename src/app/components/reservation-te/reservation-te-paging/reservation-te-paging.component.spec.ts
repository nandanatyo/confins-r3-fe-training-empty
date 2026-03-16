import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationTePagingComponent } from './reservation-te-paging.component';

describe('ReservationTePagingComponent', () => {
  let component: ReservationTePagingComponent;
  let fixture: ComponentFixture<ReservationTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
