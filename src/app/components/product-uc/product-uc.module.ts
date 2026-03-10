import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ProductUcRoutingModule } from "./product-uc-routing.module";
import { ProductUcViewComponent } from "./product-uc-view/product-uc-view.component";
import { ProductUcPagingComponent } from "./product-uc-paging/product-uc-paging.component";

import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { ReactiveFormsModule } from "@angular/forms";

@NgModule({
  declarations: [ProductUcViewComponent, ProductUcPagingComponent],
  imports: [
    CommonModule,
    ProductUcRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
  ],
})
export class ProductUcModule {}
