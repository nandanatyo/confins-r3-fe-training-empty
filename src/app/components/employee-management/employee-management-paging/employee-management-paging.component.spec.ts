import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeManagementPagingComponent } from './employee-management-paging.component';

describe('EmployeeManagementPagingComponent', () => {
  let component: EmployeeManagementPagingComponent;
  let fixture: ComponentFixture<EmployeeManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployeeManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
