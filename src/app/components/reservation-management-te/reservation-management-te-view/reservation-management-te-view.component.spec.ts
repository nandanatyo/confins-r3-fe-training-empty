import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationManagementTeViewComponent } from './reservation-management-te-view.component';

describe('ReservationManagementTeViewComponent', () => {
  let component: ReservationManagementTeViewComponent;
  let fixture: ComponentFixture<ReservationManagementTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationManagementTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationManagementTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
