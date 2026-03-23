import { Routes } from '@angular/router';
import { Products } from './ui/products/products';
import { Customers } from './ui/customers/customers';
import {OrderDetails} from './ui/order-details/order-details';
import {canActivateAuthRole} from './guards/auth-guard';
import {Orders} from './ui/orders/orders';


export const routes: Routes = [
  {
    path: 'products', component: Products,
    canActivate: [canActivateAuthRole], data: { role: 'ADMIN' }
  },
  {
    path: 'customers', component: Customers,
    canActivate: [canActivateAuthRole], data: { role: 'USER' }
  },
  {
    path : 'orders', component : Orders,
    canActivate : [canActivateAuthRole], data : { role: 'USER'}
  },
  {
    path : 'orders-details/:id', component : OrderDetails,
    canActivate : [canActivateAuthRole], data : { role: 'USER'}
  },
  { path: '**', redirectTo: '' }
];
