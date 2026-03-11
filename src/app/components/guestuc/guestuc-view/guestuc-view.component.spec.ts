import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestucViewComponent } from './guestuc-view.component';

describe('GuestucViewComponent', () => {
  let component: GuestucViewComponent;
  let fixture: ComponentFixture<GuestucViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuestucViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuestucViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
