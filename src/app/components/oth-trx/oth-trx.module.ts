import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OthTrxRoutingModule } from './oth-trx-routing.module';
import { OthTrxHAddComponent } from './oth-trx-h-add/oth-trx-h-add.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OthTrxDAddComponent } from './oth-trx-d-add/oth-trx-d-add.component';
import { UcformModule } from '@adins/ucform';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';


@NgModule({
  declarations: [
    OthTrxHAddComponent,
    OthTrxDAddComponent
  ],
  imports: [
    CommonModule,
    OthTrxRoutingModule,
    UcformModule,
    FormsModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class OthTrxModule { }
