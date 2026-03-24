import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { EmployeeManagementPagingComponent } from './employee-management-paging/employee-management-paging.component';
import { EmployeeManagementViewComponent } from './employee-management-view/employee-management-view.component';
import { EmployeeManagementDetailComponent } from './employee-management-detail/employee-management-detail.component';

const routes: Routes = [
   {path: PathConstant.EMPLOYEE_PAGING, component: EmployeeManagementPagingComponent},
   {path: PathConstant.EMPLOYEE_VIEW, component: EmployeeManagementViewComponent},
   {path: PathConstant.EMPLOYEE_DETAIL, component: EmployeeManagementDetailComponent}, 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeManagementRoutingModule { }
