import { Routes } from '@angular/router';
import { ListaProdottiComponent } from './listaprodotti/listaprodotti';
import { Carrello } from './carrello/carrello';

export const routes: Routes = [
  { path: '', component: ListaProdottiComponent },
  { path: 'carrello', component: Carrello },
];