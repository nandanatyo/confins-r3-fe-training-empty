import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OthTrxRoutingModule } from './oth-trx-routing.module';
import { OthTrxHAddComponent } from './oth-trx-h-add/oth-trx-h-add.component';
import { OthTrxDAddComponent } from './oth-trx-d-add/oth-trx-d-add.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OthTrxHAddComponent,
    OthTrxDAddComponent
  ],
  imports: [
    CommonModule,
    OthTrxRoutingModule,
    UcTemplateModule
  ]
})
export class OthTrxModule { }
