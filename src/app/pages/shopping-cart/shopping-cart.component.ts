import { Component, OnInit } from '@angular/core';
import { CartItem } from 'src/app/models/cart-item';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css'],
})
export class ShoppingCartComponent implements OnInit {
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartItems = this.cartService.getCartItems();
  }

  increaseQuantity(index: number): void {
    this.cartService.increaseQuantity(index);
  }

  decreaseQuantity(index: number): void {
    this.cartService.decreaseQuantity(index);
  }

  removeItem(index: number): void {
    this.cartService.removeItem(index);
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.loadCart();
  }

  placeOrder(): void {
    if (this.cartItems.length === 0) {
      return;
    }

    alert('Order placed successfully!');

    this.cartService.clearCart();

    this.loadCart();
  }

  getPizzaTotal(): number {
    return this.cartService.getPizzaTotal();
  }

  getIngredientTotal(): number {
    return this.cartService.getIngredientTotal();
  }

  getGrandTotal(): number {
    return this.cartService.getGrandTotal();
  }

  getIngredientPrice(item: CartItem): number {
    let total = 0;

    for (let ingredient of item.extraIngredients) {
      total += ingredient.price;
    }

    return total * item.quantity;
  }
}
