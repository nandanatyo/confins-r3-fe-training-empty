import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationTeViewComponent } from './reservation-te-view.component';

describe('ReservationTeViewComponent', () => {
  let component: ReservationTeViewComponent;
  let fixture: ComponentFixture<ReservationTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
