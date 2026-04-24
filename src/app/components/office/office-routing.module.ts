import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OfficePagingTeComponent } from './office-paging-te/office-paging-te.component';
import { UcTemplateComponent } from '@adins/uctemplate';

const routes: Routes = [
  {
    path: PathConstant.OFFICE_PAGING_TE,
    component: OfficePagingTeComponent,
    data: {
      title: 'Office Paging TE'
    }
  },
  {
    path: PathConstant.OFFICE_VIEW_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Office View TE',
      page: 'Officeview_akmal'
    }
  },
  {
    path: PathConstant.OFFICE_DETAIL_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Office Detail TE',
      page: 'Officedetail_akmal'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeRoutingModule { }
