import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeManagementDetailComponent } from './office-management-detail.component';

describe('OfficeManagementDetailComponent', () => {
  let component: OfficeManagementDetailComponent;
  let fixture: ComponentFixture<OfficeManagementDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficeManagementDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficeManagementDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
