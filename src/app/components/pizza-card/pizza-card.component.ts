import { Component, Input } from '@angular/core';
import { Pizza } from 'src/app/models/pizza';
import { CartService } from 'src/app/services/cart.service';
import { CartItem } from 'src/app/models/cart-item';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pizza-card',
  templateUrl: './pizza-card.component.html',
  styleUrls: ['./pizza-card.component.css'],
})
export class PizzaCardComponent {
  @Input() pizza!: Pizza;

  constructor(
    private cartService: CartService,
    private router: Router,
  ) {}

  addToCart() {
    const cartItem: CartItem = {
      pizza: this.pizza,
      quantity: 1,
      extraIngredients: [],
    };

    this.cartService.addToCart(cartItem);
    alert(`${cartItem.pizza.name} added to cart`);
  }

  customizePizza(): void {
    this.router.navigate(['/build-pizza'], {
      state: { pizza: this.pizza },
    });
  }
}
