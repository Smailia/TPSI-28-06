import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProdottoServizio } from '../servizio';
import { Prodotto } from '../models';
import { RouterLink } from '@angular/router';
import { CarelloServizio } from '../carrello';

@Component({
  selector: 'app-listaprodotti',
  imports: [RouterLink],
  templateUrl: './listaprodotti.html',
  styleUrl: './listaprodotti.css',
})
export class ListaProdottiComponent implements OnInit {
  prodotti: Prodotto[] = [];
  loading = true;

  constructor(
    private prodottoServizio: ProdottoServizio,
    private carelloServizio: CarelloServizio,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.prodottoServizio.getProdotti().subscribe(data => {
      this.prodotti = data;
      this.loading = false;
      this.cd.detectChanges();
    });
  }

  aggiungiAlCarrello(prodotto: Prodotto) {
    this.carelloServizio.aggiungi(prodotto);
  }
}
export class Listaprodotti {}