import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficePagingComponent } from './office-paging.component';

describe('OfficePagingComponent', () => {
  let component: OfficePagingComponent;
  let fixture: ComponentFixture<OfficePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
