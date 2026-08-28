import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from './models';

@Injectable({
  providedIn: 'root'
})

export class ProdottoServizio {
  private apiUrl = 'https://ubiquitous-space-cod-5gx6g565976rf4gg-5000.app.github.dev/api/prodotti';
    getProdottoById(id: number): Observable<Prodotto> {
     return this.http.get<Prodotto>(`/api/prodotti/${id}`);
    }
     constructor(private http: HttpClient) {}
     getProdotti(): Observable<Prodotto[]> {
        return this.http.get<Prodotto[]>(this.apiUrl);
     }
    }