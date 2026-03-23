import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeePagingComponent } from './employee-paging.component';

describe('EmployeePagingComponent', () => {
  let component: EmployeePagingComponent;
  let fixture: ComponentFixture<EmployeePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployeePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
