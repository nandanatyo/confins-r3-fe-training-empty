import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductTeViewComponent } from './product-te-view.component';

describe('ProductTeViewComponent', () => {
  let component: ProductTeViewComponent;
  let fixture: ComponentFixture<ProductTeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductTeViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductTeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
