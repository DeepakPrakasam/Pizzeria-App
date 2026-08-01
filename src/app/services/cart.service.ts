// import { Injectable } from '@angular/core';
// import { CartItem } from '../models/cart-item';
// import { Ingredient } from '../models/ingredient';
// import { Pizza } from '../models/pizza';

// @Injectable({
//   providedIn: 'root',
// })
// export class CartService {
//   private cartItems: CartItem[] = [];

//   constructor() {}

//   addToCart(pizza: Pizza, extraIngredients: Ingredient[] = []): void {
//     const existingItem = this.cartItems.find(
//       (item) =>
//         item.pizza.id === pizza.id &&
//         this.isSameIngredients(item.extraIngredients, extraIngredients),
//     );

//     if (existingItem) {
//       existingItem.quantity++;
//     } else {
//       this.cartItems.push({
//         pizza,
//         quantity: 1,
//         extraIngredients: [...extraIngredients],
//       });
//     }
//   }

//   getCartItems(): CartItem[] {
//     return this.cartItems;
//   }

//   clearCart(): void {
//     this.cartItems = [];
//   }

//   private isSameIngredients(
//     first: Ingredient[],
//     second: Ingredient[],
//   ): boolean {
//     if (first.length !== second.length) {
//       return false;
//     }

//     const firstIds = first.map((i) => i.id).sort();
//     const secondIds = second.map((i) => i.id).sort();

//     return firstIds.every((id, index) => id === secondIds[index]);
//   }
// }

import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: CartItem[] = [];

  constructor() { }

  addToCart(item: CartItem) {
    this.cartItems.push(item);
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  clearCart() {
    this.cartItems = [];
  }

  increaseQuantity(index: number) {
    this.cartItems[index].quantity++;
  }

  decreaseQuantity(index: number) {

    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;
    }

  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
  }

  getPizzaTotal(): number {

    let total = 0;

    for (let item of this.cartItems) {
      total += item.pizza.price * item.quantity;
    }

    return total;

  }

  getIngredientTotal(): number {

    let total = 0;

    for (let item of this.cartItems) {

      let ingredientPrice = 0;

      for (let ingredient of item.extraIngredients) {
        ingredientPrice += ingredient.price;
      }

      total += ingredientPrice * item.quantity;

    }

    return total;

  }

  getGrandTotal(): number {
    return this.getPizzaTotal() + this.getIngredientTotal();
  }

}