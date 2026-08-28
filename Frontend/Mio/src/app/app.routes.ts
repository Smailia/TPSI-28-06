import { Routes } from '@angular/router';
import { ListaProdottiComponent } from './listaprodotti/listaprodotti';
import { Carrello } from './carrello/carrello';
import { Dettaglioprodotto } from './dettaglioprodotto/dettaglioprodotto';

export const routes: Routes = [
  { path: '', component: ListaProdottiComponent },
  { path: 'prodotto/:id', component: Dettaglioprodotto },
  { path: 'carrello', component: Carrello },
];