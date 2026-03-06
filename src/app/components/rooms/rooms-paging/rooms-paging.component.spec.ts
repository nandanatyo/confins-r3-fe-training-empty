import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomsPagingComponent } from './rooms-paging.component';

describe('RoomsPagingComponent', () => {
  let component: RoomsPagingComponent;
  let fixture: ComponentFixture<RoomsPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoomsPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoomsPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
