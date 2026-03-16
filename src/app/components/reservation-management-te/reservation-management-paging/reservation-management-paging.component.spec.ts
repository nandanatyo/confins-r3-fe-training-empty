import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationManagementPagingComponent } from './reservation-management-paging.component';

describe('ReservationManagementPagingComponent', () => {
  let component: ReservationManagementPagingComponent;
  let fixture: ComponentFixture<ReservationManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservationManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
