import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanPagingComponent } from './loan-paging.component';

describe('LoanPagingComponent', () => {
  let component: LoanPagingComponent;
  let fixture: ComponentFixture<LoanPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
