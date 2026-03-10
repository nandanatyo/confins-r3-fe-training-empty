import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductUcViewComponent } from './product-uc-view.component';

describe('ProductUcViewComponent', () => {
  let component: ProductUcViewComponent;
  let fixture: ComponentFixture<ProductUcViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductUcViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductUcViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
