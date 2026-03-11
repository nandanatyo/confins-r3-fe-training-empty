import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductUcAddComponent } from './product-uc-add.component';

describe('ProductUcAddComponent', () => {
  let component: ProductUcAddComponent;
  let fixture: ComponentFixture<ProductUcAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductUcAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductUcAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
