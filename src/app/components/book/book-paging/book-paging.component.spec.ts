import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookPagingComponent } from './book-paging.component';

describe('BookPagingComponent', () => {
  let component: BookPagingComponent;
  let fixture: ComponentFixture<BookPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BookPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
