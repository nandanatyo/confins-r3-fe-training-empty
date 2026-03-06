import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomPagingComponent } from './room-paging.component';

describe('RoomPagingComponent', () => {
  let component: RoomPagingComponent;
  let fixture: ComponentFixture<RoomPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoomPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoomPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
