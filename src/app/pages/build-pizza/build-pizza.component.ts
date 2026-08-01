import { Component, OnInit } from '@angular/core';
import { Ingredient } from 'src/app/models/ingredient';
import { IngredientService } from 'src/app/services/ingredient.service';
import { CartService } from 'src/app/services/cart.service';
import { CartItem } from 'src/app/models/cart-item';
import { Pizza } from 'src/app/models/pizza';
import { Router } from '@angular/router';

@Component({
  selector: 'app-build-pizza',
  templateUrl: './build-pizza.component.html',
  styleUrls: ['./build-pizza.component.css'],
})
export class BuildPizzaComponent implements OnInit {
  selectedPizza!: Pizza;
  ingredients: Ingredient[] = [];

  totalCost = 0;

  constructor(
    private ingredientService: IngredientService,
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.selectedPizza = history.state.pizza;

    if (!this.selectedPizza) {
      return;
    }

    this.loadIngredients();
  }

  loadIngredients(): void {
    this.ingredientService.getIngredients().subscribe((data) => {
      this.ingredients = data.map((item) => ({
        ...item,
        selected: false,
      }));
    });
  }

  updateTotal(): void {
    this.totalCost = 0;

    this.ingredients.forEach((item) => {
      if (item.selected) {
        this.totalCost += item.price;
      }
    });
  }

  buildPizza(): void {
    const selectedIngredients = this.ingredients.filter(
      (ingredient) => ingredient.selected,
    );

    if (selectedIngredients.length === 0) {
      alert('Please select at least one ingredient.');
      return;
    }

    const cartItem: CartItem = {
      pizza: this.selectedPizza,
      quantity: 1,
      extraIngredients: selectedIngredients,
    };

    this.cartService.addToCart(cartItem);
    alert('Customized pizza added to cart.');

    this.router.navigate(['/shopping-cart']);
  }
}
