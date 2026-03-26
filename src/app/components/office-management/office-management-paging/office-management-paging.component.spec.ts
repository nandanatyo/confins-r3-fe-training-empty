import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeManagementPagingComponent } from './office-management-paging.component';

describe('OfficeManagementPagingComponent', () => {
  let component: OfficeManagementPagingComponent;
  let fixture: ComponentFixture<OfficeManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficeManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficeManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
