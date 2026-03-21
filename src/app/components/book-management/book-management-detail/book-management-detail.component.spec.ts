import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookManagementDetailComponent } from './book-management-detail.component';

describe('BookManagementDetailComponent', () => {
  let component: BookManagementDetailComponent;
  let fixture: ComponentFixture<BookManagementDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookManagementDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BookManagementDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
