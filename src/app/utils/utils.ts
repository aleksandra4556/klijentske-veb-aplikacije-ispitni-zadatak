import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { ToyModel } from '../../models/toy.model';

@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'app-utils',
  imports: [],
  templateUrl: './utils.html',
  styleUrl: './utils.css',
})
export class Utils {
    formatDate(iso: string | undefined) {
    if (!iso) return '';
    return new Date(iso).toLocaleString('sr-RS', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  getImageUrl(toy : ToyModel | null | undefined){
    return `https://toy.pequla.com${toy!.imageUrl}`;
  }

}
