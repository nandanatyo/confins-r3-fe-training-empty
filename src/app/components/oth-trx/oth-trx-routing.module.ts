import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import path from 'path';
import { OthTrxHAddComponent } from './oth-trx-h-add/oth-trx-h-add.component';

const routes: Routes = [
  {path: PathConstant.OTH_TRX_H_ADD, component: OthTrxHAddComponent,},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OthTrxRoutingModule { }
