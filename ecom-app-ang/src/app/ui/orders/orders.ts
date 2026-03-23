import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';


@Component({
  selector: 'app-orders',
  imports: [],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit{
  public order : any[]=[];

  constructor(private http: HttpClient , private router: Router) {
  }
  ngOnInit() {
    this.http.get<[]>("http://localhost:8086/api/orders").subscribe({
      next: data => {

        this.order = data
      },
      error: err => {
        console.log(err);
      }
    })
  }

  getOrderdetails(o:any) {
  this.router.navigateByUrl("/orders-details/"+o.orderId)
  }
}
