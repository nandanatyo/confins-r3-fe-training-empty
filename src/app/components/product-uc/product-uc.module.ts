import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ProductUcRoutingModule } from "./product-uc-routing.module";
import { ProductUcPagingComponent } from "./product-uc-paging/product-uc-paging.component";
import { ProductUcViewComponent } from "./product-uc-view/product-uc-view.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { ProductUcAddComponent } from './product-uc-add/product-uc-add.component';

@NgModule({
  declarations: [ProductUcPagingComponent, ProductUcViewComponent, ProductUcAddComponent],
  imports: [
    CommonModule,
    ProductUcRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
  ],
})
export class ProductUcModule {}
