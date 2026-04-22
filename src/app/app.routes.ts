import { Routes } from '@angular/router';
import { ProductTableComponent } from './features/product/components/product-table/product-table.component';
import { ProductFormComponent } from './features/product/components/product-form/product-form.component';

export const routes: Routes = [
  { path: '', component: ProductTableComponent },
  { path: 'products/create', component: ProductFormComponent },
  { path: 'products/edit/:id', component: ProductFormComponent }
];