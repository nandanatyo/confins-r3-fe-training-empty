import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestucAddComponent } from './guestuc-add.component';

describe('GuestucAddComponent', () => {
  let component: GuestucAddComponent;
  let fixture: ComponentFixture<GuestucAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuestucAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuestucAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
