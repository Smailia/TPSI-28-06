import { Injectable } from '@angular/core';
import { Prodotto } from './models';

@Injectable({
  providedIn: 'root'
})

export class CarelloServizio {
  prodotti: Prodotto[] = [];

  aggiungi(prodotto: Prodotto) {
    this.prodotti.push(prodotto);
  }
}