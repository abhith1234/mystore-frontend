import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductRoutingModule } from './product-routing.module';
import { GalleryComponent } from './gallery/gallery.component';
import { CartComponent } from './cart/cart.component';
import { FormsModule } from '@angular/forms';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [GalleryComponent, CartComponent],
  imports: [
    CommonModule,
    NgbAccordionModule,
    ProductRoutingModule,
    FormsModule
  ]
})
export class ProductModule { }
