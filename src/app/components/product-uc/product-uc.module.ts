import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ProductUcRoutingModule } from './product-uc-routing.module';

import { ProductUcPagingComponent } from './product-uc-paging/product-uc-paging.component';

import { ProductUcViewComponent } from './product-uc-view/product-uc-view.component';

import { UcviewgenericModule } from '@adins/ucviewgeneric';

import { ReactiveFormsModule } from '@angular/forms';

import { UcpagingModule } from '@adins/ucpaging';


@NgModule({

  declarations: [

    ProductUcPagingComponent,

    ProductUcViewComponent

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

