import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanTePagingComponent } from './loan-te-paging.component';

describe('LoanTePagingComponent', () => {
  let component: LoanTePagingComponent;
  let fixture: ComponentFixture<LoanTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
