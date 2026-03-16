import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationManagementTePagingComponent } from './reservation-management-te-paging.component';

describe('ReservationManagementTePagingComponent', () => {
  let component: ReservationManagementTePagingComponent;
  let fixture: ComponentFixture<ReservationManagementTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationManagementTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationManagementTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
