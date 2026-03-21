import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookManagementPagingComponent } from './book-management-paging.component';

describe('BookManagementPagingComponent', () => {
  let component: BookManagementPagingComponent;
  let fixture: ComponentFixture<BookManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BookManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
