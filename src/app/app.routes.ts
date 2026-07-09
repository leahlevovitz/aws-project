import { Routes } from '@angular/router';
import { ProductDetail } from '../product-detail/product-detail';
import { ProductListComponent } from '../product-list-component/product-list-component';
export const routes: Routes = [
  { path: '', component: ProductListComponent, pathMatch: 'full' },
  { path: 'category/:id', component: ProductListComponent }, // נתיב ייעודי לקטגוריה
  { path: 'product/:catId/:prodId', component: ProductDetail },
  { path: '**', redirectTo: '' }
];