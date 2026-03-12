import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductManagementTeViewComponent } from './product-management-te-view.component';

describe('ProductManagementTeViewComponent', () => {
  let component: ProductManagementTeViewComponent;
  let fixture: ComponentFixture<ProductManagementTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductManagementTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductManagementTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
