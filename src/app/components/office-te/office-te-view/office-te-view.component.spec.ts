import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeTeViewComponent } from './office-te-view.component';

describe('OfficeTeViewComponent', () => {
  let component: OfficeTeViewComponent;
  let fixture: ComponentFixture<OfficeTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficeTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficeTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
