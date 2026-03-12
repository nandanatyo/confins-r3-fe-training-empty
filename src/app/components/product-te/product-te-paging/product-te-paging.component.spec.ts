import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductTePagingComponent } from './product-te-paging.component';

describe('ProductTePagingComponent', () => {
  let component: ProductTePagingComponent;
  let fixture: ComponentFixture<ProductTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
