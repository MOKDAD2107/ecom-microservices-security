import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {DecimalPipe, NgClass} from '@angular/common';

@Component({
  selector: 'app-order-details',
  imports: [
    DecimalPipe,
    NgClass,

  ],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails implements OnInit{
  orderId :String;
  ordersdetails :any
 constructor( private route: ActivatedRoute, private http: HttpClient) {
   this.orderId = this.route.snapshot.params['id'];
 }
  ngOnInit() {
   this.http.get("http://localhost:8086/api/orders/"+this.orderId).subscribe({
     next : data =>{
       console.log("DATA =", data);
       this.ordersdetails = data
     },
     error : err =>{
       console.log(err)
     }
   })
 }

  getTotal(ordersdetails: any) {
    let total :number=0;
    ordersdetails.productItems.forEach( (o: { price: number; quantity: number; })  => {
      total = total + (o.price * o.quantity);
    });
    return total;
  }


}
