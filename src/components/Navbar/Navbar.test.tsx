import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CartProvider } from '../../context/CartContext';
import { WishlistProvider } from '../../context/WishlistContext';
import { Navbar } from './Navbar';

function renderNavbar() {
  const onNavigate = vi.fn();
  const onOpenSearch = vi.fn();
  const onOpenAccount = vi.fn();
  render(
    <WishlistProvider>
      <CartProvider>
        <Navbar
          currentPage="home"
          onNavigate={onNavigate}
          onOpenSearch={onOpenSearch}
          onOpenAccount={onOpenAccount}
        />
      </CartProvider>
    </WishlistProvider>
  );
  return { onNavigate, onOpenSearch, onOpenAccount };
}

describe('Navbar', () => {
  it('renders SHREE SHYAM OPTICS brand mark and navigation links', () => {
    renderNavbar();
    expect(screen.getByRole('link', { name: /shree shyam optics/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Eyeglasses' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sunglasses' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact Lenses' })).toBeInTheDocument();
  });

  it('does not show mobile menu by default', () => {
    renderNavbar();
    expect(document.getElementById('mobile-menu')).not.toBeInTheDocument();
  });

  it('opens and closes mobile menu on hamburger toggle and Escape', async () => {
    const user = userEvent.setup();
    renderNavbar();
    const toggle = screen.getByRole('button', { name: /toggle navigation menu/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-menu')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-menu')).not.toBeInTheDocument();
  });
});
