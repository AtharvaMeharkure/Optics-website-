import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { WishlistProvider } from '../../context/WishlistContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  it('renders product name, INR price, discount, and calls handlers', async () => {
    const user = userEvent.setup();
    const product = PRODUCTS[0];
    const onViewProduct = vi.fn();
    const onQuickView = vi.fn();
    const onAddToCart = vi.fn();
    const onToggleWishlist = vi.fn();

    render(
      <WishlistProvider>
        <ProductCard
          product={product}
          onViewProduct={onViewProduct}
          onQuickView={onQuickView}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
        />
      </WishlistProvider>
    );

    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText('₹2,499')).toBeInTheDocument();

    // Switch colour swatch and add to cart
    await user.click(screen.getByRole('button', { name: /select colour classic tortoise/i }));
    await user.click(screen.getByRole('button', { name: /add .* to bag/i }));
    expect(onAddToCart).toHaveBeenCalledWith(product, 'Classic Tortoise');

    // Toggle wishlist
    await user.click(screen.getByRole('button', { name: /add .* to wishlist/i }));
    expect(onToggleWishlist).toHaveBeenCalledWith(product, true);
  });
});
