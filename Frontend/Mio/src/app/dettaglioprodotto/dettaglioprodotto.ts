import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdottoServizio } from '../servizio';
import { Prodotto } from '../models';
import { CarelloServizio } from '../carrello';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dettaglioprodotto',
  imports: [RouterLink],
  templateUrl: './dettaglioprodotto.html',
  styleUrl: './dettaglioprodotto.css',
})

