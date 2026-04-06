import { Routes } from '@angular/router';
import { PathConstant } from '../PathConstant';
import { UcTemplateComponent } from '@adins/uctemplate';
import { Component } from '@angular/core';
import { PaymentAllocationModule } from 'app/components/payment-allocation/payment-allocation.module';

//Route for content layout with sidebar, navbar and footer.
export const Full_ROUTES: Routes = [
  {
    path: 'BREAD/:page',
    component: UcTemplateComponent
  },
  {
    path: PathConstant.LR_DASHBOARD,
    loadChildren: () => import('app/dashboard/dashboard.module').then(m => m.DashboardModule)
  },
  // {
  //   path: PathConstant.LR_FORMS,
  //   loadChildren: () => import('app/forms/forms.module').then(m => m.FormModule)
  // },
  {
    path: PathConstant.LR_COMPNT,
    loadChildren: () => import('app/components/ui-components.module').then(m => m.UIComponentsModule)
  },
  
  {
    path: PathConstant.LR_PAGES,
    loadChildren: () => import('app/pages/full-pages/full-pages.module').then(m => m.FullPagesModule)
  },
  {
    path: PathConstant.LR_ERROR,
    loadChildren: () => import('app/error-page/error-page.module').then(m => m.ErrorPageModule)
  },
  {
    path: PathConstant.LR_INTEGRATION,
    loadChildren: () => import('app/integration/integration.module').then(m => m.IntegrationModule)
  },
  {
    path: PathConstant.OFFICE_BANK_ACCOUNT,
    loadChildren: () => import('app/components/office-bank-account/office-bank-account.module').then(m => m.OfficeBankAccountModule)
  },
  {
    path: PathConstant.PAYMENT_ALLOCATION,
    loadChildren: () => import('app/components/payment-allocation/payment-allocation.module').then(m => m.PaymentAllocationModule)
  },
  {
    path: PathConstant.OTH_TRX,
    loadChildren: () => import('app/components/oth-trx/oth-trx.module').then(m => m.OthTrxModule)
  }
  

  // dynamic import remote module

];
