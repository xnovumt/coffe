import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImageSliderComponent } from '../../components/image-slider/image-slider';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { CardRopesComponent } from '../../components/card-ropes/card-ropes';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ImageSliderComponent, ProductCardComponent, CardRopesComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {}
