import { Component, OnInit, signal } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ProductsComponent } from '../products/products.component';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
// import { RouterOutlet } from '../../../../node_modules/@angular/router/types/_router_module-chunk';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [HeaderComponent, ProductsComponent, RouterOutlet],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  readonly products = signal<Product[]>([]);
  private readonly allProducts = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly currentPage = signal(1);
  readonly hasNextPage = signal(false);
  private readonly pageSize = 100;

  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
     this.loadPage(1);
  }


   previousPage(){
    if(this.currentPage()>1 && !this.loading()){
       this.loadPage(this.currentPage() -1) ;
    }
   }



  nextPage(){

         if(this.hasNextPage() && !this.loading()){
            this.loadPage(this.currentPage()+1)
         }
  }


  onSearch(query: string): void {
    this.products.set(this.productService.searchProducts(this.allProducts(), query));
  }



loadPage(page:number){
    this.loading.set(true);
    this.error.set('') ;

    this.productService.getProducts(page,this.pageSize)
     .subscribe({
       next:products=>{
          if(products.length=== 0 && page>1){
             this.hasNextPage.set(false);
             this.loading.set(false) ;
             return ;
          }
          this.allProducts.set(products) ;
          this.products.set(products);
          this.currentPage.set(page) ;
          this.hasNextPage.set(products.length=== this.pageSize);
          this.loading.set(false);
       } ,
       error:()=>{
          this.error.set('Unable To laod products from the server...') ;
          this.hasNextPage.set(false);
          this.loading.set(false);
       }
     })

}
}
