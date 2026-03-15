import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerManagementTeDetailComponent } from './customer-management-te-detail.component';

describe('CustomerManagementTeDetailComponent', () => {
  let component: CustomerManagementTeDetailComponent;
  let fixture: ComponentFixture<CustomerManagementTeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerManagementTeDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerManagementTeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
