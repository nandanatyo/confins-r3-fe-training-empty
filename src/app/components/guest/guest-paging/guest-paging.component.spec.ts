import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestPagingComponent } from './guest-paging.component';

describe('GuestPagingComponent', () => {
  let component: GuestPagingComponent;
  let fixture: ComponentFixture<GuestPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuestPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuestPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
