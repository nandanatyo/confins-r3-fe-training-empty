import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductUcPagingComponent } from './product-uc-paging.component';

describe('ProductUcPagingComponent', () => {
  let component: ProductUcPagingComponent;
  let fixture: ComponentFixture<ProductUcPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductUcPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductUcPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
