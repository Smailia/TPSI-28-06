import { Component } from '@angular/core';
import { CarelloServizio } from '../carrello';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrello',
  imports: [RouterLink],
  templateUrl: './carrello.html',
  styleUrl: './carrello.css',
})
export class Carrello {
  constructor(public carrelloServizio: CarelloServizio) {}  
}

