import { Component, OnInit } from '@angular/core';
import { ProductosService } from '../productos.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
})
export class ProductosPage implements OnInit {
  productos: any[]=[];

  constructor(private productosS:ProductosService) { }

  ngOnInit() {
    this.productosS.getProductos().subscribe((data:any) =>{
      console.log(data.data);
      this.productos = data.data;
    });
    
  }

}
