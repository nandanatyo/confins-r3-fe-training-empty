import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductManagementPagingComponent } from './product-management-paging.component';

describe('ProductManagementPagingComponent', () => {
  let component: ProductManagementPagingComponent;
  let fixture: ComponentFixture<ProductManagementPagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductManagementPagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductManagementPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
