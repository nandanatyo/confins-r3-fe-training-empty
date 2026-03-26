import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeTeDetailComponent } from './office-te-detail.component';

describe('OfficeTeDetailComponent', () => {
  let component: OfficeTeDetailComponent;
  let fixture: ComponentFixture<OfficeTeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficeTeDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficeTeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
