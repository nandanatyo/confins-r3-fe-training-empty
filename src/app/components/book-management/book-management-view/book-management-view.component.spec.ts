import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookManagementViewComponent } from './book-management-view.component';

describe('BookManagementViewComponent', () => {
  let component: BookManagementViewComponent;
  let fixture: ComponentFixture<BookManagementViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookManagementViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BookManagementViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
