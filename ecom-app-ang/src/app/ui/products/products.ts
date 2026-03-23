import {Component, OnInit} from '@angular/core';
import {HttpClient, HttpContext} from '@angular/common/http';
import {INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG} from 'keycloak-angular';


@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
  public products : any[]=[];
 constructor(private http: HttpClient) {
 }
 ngOnInit() {
   this.http.get<[]>("http://localhost:8085/api/products").subscribe({
  next : data =>{
    this.products =data;
  },
  error : err => {
    console.log(err);
  }
   })
 }
}
