import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestucPagingComponent } from './guestuc-paging.component';

describe('GuestucPagingComponent', () => {
  let component: GuestucPagingComponent;
  let fixture: ComponentFixture<GuestucPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuestucPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuestucPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
