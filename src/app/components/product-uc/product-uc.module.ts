import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductUcRoutingModule } from './product-uc-routing.module';
import { ProductPagingComponent } from './product-paging/product-paging.component';
import { ProductViewComponent } from './product-view/product-view.component';
import { UcpagingModule } from '@adins/ucpaging';
import { ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';


@NgModule({
  declarations: [
    ProductPagingComponent,
    ProductViewComponent
  ],
  imports: [
    CommonModule,
    ProductUcRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule
  ]
})
export class ProductUcModule { }
