import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../cart.service';
import { ProductService } from '../product.service';
import { error } from 'console';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  categories = [];
  brands = [];
  category = '';
  brand = '';
  products = [];
  text = '';
  isFilter = 1;
  s3Url = environment.s3BaseUrl;
  constructor(private toastr: ToastrService, private service: ProductService, private cartService: CartService, private router: Router) { }

  ngOnInit(): void {
    this.loadBrands();
    this.loadCategories();
    this.loadProducts();
  }

  loadProducts() {

    this.service.getSearchedProducts(this.text, this.category, this.brand)
      .subscribe(response => {
        this.products = response.content;
      }, error => {
        this.toastr.error('Error loading products');
      });
  }

  loadCategories() {
    this.service.getCategories()
      .subscribe(response => {
        this.categories = response;
      }, error => {
        this.toastr.error('Error loading Categories');
      });
  }


  loadBrands() {
    this.service.getBrands()
      .subscribe(response => {

        this.brands = response;
      }, error => {
        this.toastr.error('Error loading Brands');
      });
  }

  onAddToCart(id: number, price: number) {
    this.cartService.addToCart(id, 1)
      .subscribe(response => {
        this.router.navigate(['/home/product/cart']);
      });

  }

}

