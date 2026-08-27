import { Component, OnInit } from '@angular/core';
import { ProdottoServizio } from '../servizio';
import { Prodotto } from '../models';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-listaprodotti',
  imports: [RouterLink],
  templateUrl: './listaprodotti.html',
  styleUrl: './listaprodotti.css',
})

    export class ListaProdottiComponent implements OnInit {
     prodotti: Prodotto[] = [];
     loading = true;


    constructor(private ProdottoServizio: ProdottoServizio) {}

    ngOnInit(): void {
    this.ProdottoServizio.getProdotti().subscribe(data => {
    this.prodotti = data;
    this.loading = false;
  })
}
}
