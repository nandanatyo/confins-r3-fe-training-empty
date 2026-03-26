import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeTePagingComponent } from './office-te-paging.component';

describe('OfficeTePagingComponent', () => {
  let component: OfficeTePagingComponent;
  let fixture: ComponentFixture<OfficeTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficeTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfficeTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
