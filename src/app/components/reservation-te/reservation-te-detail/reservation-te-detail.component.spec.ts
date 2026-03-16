import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationTeDetailComponent } from './reservation-te-detail.component';

describe('ReservationTeDetailComponent', () => {
  let component: ReservationTeDetailComponent;
  let fixture: ComponentFixture<ReservationTeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationTeDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationTeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
