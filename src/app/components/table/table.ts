import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class table {
   
products = 
   [ {productname:'tv',price:'10000'},
    {productname:'laptop',price:'40000'},
    {productname:'mobile',price:'30000'},
    {productname:'headphone',price:'4000'},
    {productname:'speaker',price:'7000'},
    {productname:'watch',price:'15000'}
   ]

}