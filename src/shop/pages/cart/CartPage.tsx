import { Link } from 'react-router';
import { Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { currencyFormatter } from '@/lib/currency-formatter';
import { useCartStore } from '@/shop/store/cart.store';

export const CartPage = () => {
  const { items, removeItem, clearCart } = useCartStore();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="container mx-auto min-h-[60vh] px-4 py-12 lg:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-light">Tu carrito</h1>
        {items.length > 0 && (
          <Button variant="ghost" onClick={clearCart}>
            Vaciar carrito
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="space-y-4">
          <p className="text-muted-foreground">Tu carrito está vacío.</p>
          <Button asChild>
            <Link to="/">Ver productos</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <ul className="divide-y">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 py-5 first:pt-0"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-24 rounded-md bg-muted object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-medium">{item.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Cantidad: {item.quantity}
                  </p>
                  <p className="mt-1 font-semibold">
                    {currencyFormatter(item.price * item.quantity)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Eliminar ${item.title} del carrito`}
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>

          <aside className="h-fit space-y-4 rounded-lg border p-6">
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{currencyFormatter(total)}</span>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link to="/">Seguir comprando</Link>
            </Button>
          </aside>
        </div>
      )}
    </main>
  );
};
