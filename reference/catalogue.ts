// Reconstructed reference: catalogue and cart calculations.
// Prices are intentionally omitted until confirmed by the bakery.
export type Product = { id: string; name: string; category: string };
export const catalogue: Product[] = [
  { id: "blueberry", name: "Blueberry Bliss", category: "Cheesecake slices" },
  { id: "oreo", name: "Oreo Crumble", category: "Cheesecake slices" },
  { id: "mango", name: "Mango", category: "Cake cups" },
  { id: "truffle", name: "Chocolate Truffle", category: "Cake bowls" },
  { id: "paan", name: "Paan Delight", category: "Cake bites" },
  { id: "velvet", name: "Red Velvet", category: "Cupcakes" },
  { id: "mousse", name: "Choco Mousse", category: "Desserts" },
];
export type Cart = Record<string, number>;
export function setQuantity(cart: Cart, id: string, quantity: number): Cart {
  if (!catalogue.some(p => p.id === id) || !Number.isSafeInteger(quantity) || quantity < 0) throw new Error("Invalid item or quantity");
  const next = { ...cart };
  if (quantity === 0) delete next[id]; else next[id] = quantity;
  return next;
}
export function orderSummary(cart: Cart): string {
  return catalogue.filter(p => cart[p.id] > 0)
    .map(p => p.name + " × " + cart[p.id]).join("\n");
}
