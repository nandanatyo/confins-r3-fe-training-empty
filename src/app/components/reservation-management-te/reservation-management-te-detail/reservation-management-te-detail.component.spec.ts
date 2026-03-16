import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationManagementTeDetailComponent } from './reservation-management-te-detail.component';

describe('ReservationManagementTeDetailComponent', () => {
  let component: ReservationManagementTeDetailComponent;
  let fixture: ComponentFixture<ReservationManagementTeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationManagementTeDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationManagementTeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
