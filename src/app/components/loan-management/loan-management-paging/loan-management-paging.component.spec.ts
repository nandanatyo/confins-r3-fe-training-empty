import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanManagementPagingComponent } from './loan-management-paging.component';

describe('LoanManagementPagingComponent', () => {
  let component: LoanManagementPagingComponent;
  let fixture: ComponentFixture<LoanManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
