import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanTeViewComponent } from './loan-te-view.component';

describe('LoanTeViewComponent', () => {
  let component: LoanTeViewComponent;
  let fixture: ComponentFixture<LoanTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
