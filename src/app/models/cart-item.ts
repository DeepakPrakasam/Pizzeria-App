import { Pizza } from './pizza';
import { Ingredient } from './ingredient';
export interface CartItem {
  pizza: Pizza;
  quantity: number;
  extraIngredients: Ingredient[];
}
