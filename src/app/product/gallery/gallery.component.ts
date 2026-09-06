import { AfterViewInit, Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../cart.service';
import { ProductService } from '../product.service';
import { environment } from 'src/environments/environment';
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { filter, map, throttleTime } from 'rxjs/operators';
@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit, AfterViewInit {
  @ViewChild('viewport') viewport!: CdkVirtualScrollViewport;

  products: any[] = [];
  productRows: any[][] = [];

  isLoading = false;
  hasMoreProducts = true;
  readonly pageSize = 9;
  readonly rowHeight = 220;
  columns = 4;
  categories: any[] = [];
  brands: any[] = [];
  category = '';
  brand = '';
  text = '';
  isFilter = 1;
  pageNumber = 0;
  s3Url = environment.s3BaseUrl;
  constructor(private toastr: ToastrService, private service: ProductService, private cartService: CartService, private router: Router) { }

  ngOnInit(): void {
    this.updateColumns(window.innerWidth);
    this.loadBrands();
    this.loadCategories();
    this.loadProducts();
  }

  ngAfterViewInit(): void {
    this.viewport.elementScrolled().pipe(
      map(() => this.viewport.measureScrollOffset('bottom')),
      filter(distance => distance < this.rowHeight && !this.isLoading && this.hasMoreProducts),
      throttleTime(500)
    ).subscribe(() => {
      this.loadProducts();
    });
  }

  @HostListener('window:resize', ['$event.target.innerWidth'])
  onResize(width: number): void {
    const nextColumns = this.getColumns(width);
    if (nextColumns !== this.columns) {
      this.columns = nextColumns;
      this.productRows = this.chunkArray(this.products, this.columns);
    }
  }

  loadProducts(): void {
    if (this.isLoading || !this.hasMoreProducts) {
      return;
    }

    this.isLoading = true;
    this.service.getSearchedProducts(this.text, this.category, this.brand, this.pageNumber)
      .subscribe(response => {
        const nextProducts = response.content || [];
        this.products = [...this.products, ...nextProducts];
        this.productRows = this.chunkArray(this.products, this.columns);
        this.pageNumber++;
        this.hasMoreProducts = nextProducts.length === this.pageSize;
        this.isLoading = false;
        this.loadNextPageIfViewportIsNotFilled();
      }, () => {
        this.isLoading = false;
        this.toastr.error('Error loading products');
      });
  }

  private getColumns(width: number): number {
    if (width < 768) {
      return 2;
    }
    if (width < 1200) {
      return 3;
    }
    return 4;
  }

  private updateColumns(width: number): void {
    this.columns = this.getColumns(width);
  }

  private chunkArray(array: any[], size: number): any[][] {
    const result: any[][] = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  }

  loadCategories(): void {
    this.service.getCategories()
      .subscribe(response => {
        this.categories = response;
      }, () => {
        this.toastr.error('Error loading Categories');
      });
  }


  loadBrands(): void {
    this.service.getBrands()
      .subscribe(response => {

        this.brands = response;
      }, () => {
        this.toastr.error('Error loading Brands');
      });
  }

  onAddToCart(id: number, price: number): void {
    this.cartService.addToCart(id, 1)
      .subscribe(response => {
        this.router.navigate(['/home/product/cart']);
      });

  }

  private loadNextPageIfViewportIsNotFilled(): void {
    if (!this.viewport || !this.hasMoreProducts) {
      return;
    }

    setTimeout(() => {
      if (this.viewport.measureRenderedContentSize() <= this.viewport.getViewportSize()) {
        this.loadProducts();
      }
    });
  }

}

