import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanManagementDetailComponent } from './loan-management-detail.component';

describe('LoanManagementDetailComponent', () => {
  let component: LoanManagementDetailComponent;
  let fixture: ComponentFixture<LoanManagementDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanManagementDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanManagementDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
