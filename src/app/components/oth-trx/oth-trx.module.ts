import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OthTrxRoutingModule } from './oth-trx-routing.module';
import { OthTrxPagingComponent } from './oth-trx-paging/oth-trx-paging.component';
import { OthTrxHAddEditComponent } from './oth-trx-h-add-edit/oth-trx-h-add-edit.component';
import { OthTrxDAddEditComponent } from './oth-trx-d-add-edit/oth-trx-d-add-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OthTrxPagingComponent,
    OthTrxHAddEditComponent,
    OthTrxDAddEditComponent
  ],
  imports: [
    CommonModule,
    OthTrxRoutingModule,
    UcTemplateModule
  ]
})
export class OthTrxModule { }
