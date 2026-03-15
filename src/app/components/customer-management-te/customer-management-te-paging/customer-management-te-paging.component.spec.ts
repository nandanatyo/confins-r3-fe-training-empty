import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerManagementTePagingComponent } from './customer-management-te-paging.component';

describe('CustomerManagementTePagingComponent', () => {
  let component: CustomerManagementTePagingComponent;
  let fixture: ComponentFixture<CustomerManagementTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerManagementTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerManagementTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
