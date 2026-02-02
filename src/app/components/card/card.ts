import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class card {
  

    users = [
  { productname: 'tv', price: '10000' },
  { productname: 'laptop', price: '40000' },
  { productname: 'mobile', price: '30000' },
  { productname: 'headphone', price: '4000' },
  { productname: 'speaker', price: '7000' },
  { productname: 'watch', price: '15000' },
  { productname: 'gad', price: '7564848' },
  { productname: 'roller', price: '9887' },
  { productname: 'bush', price: '866543' }
  
  
];
}