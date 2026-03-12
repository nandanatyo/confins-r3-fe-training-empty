import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductManagementTePagingComponent } from './product-management-te-paging.component';

describe('ProductManagementTePagingComponent', () => {
  let component: ProductManagementTePagingComponent;
  let fixture: ComponentFixture<ProductManagementTePagingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductManagementTePagingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductManagementTePagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
