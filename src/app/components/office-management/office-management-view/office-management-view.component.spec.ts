import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeManagementViewComponent } from './office-management-view.component';

describe('OfficeManagementViewComponent', () => {
  let component: OfficeManagementViewComponent;
  let fixture: ComponentFixture<OfficeManagementViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficeManagementViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficeManagementViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
