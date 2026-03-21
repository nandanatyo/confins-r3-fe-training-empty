import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanManagementViewComponent } from './loan-management-view.component';

describe('LoanManagementViewComponent', () => {
  let component: LoanManagementViewComponent;
  let fixture: ComponentFixture<LoanManagementViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanManagementViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanManagementViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
