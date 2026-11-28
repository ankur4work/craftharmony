import './globals.css';
import LayoutShell from '@/components/LayoutShell';
import { CartProvider } from '@/context/CartContext';
import { InventoryProvider } from '@/context/InventoryContext';
import { OrderProvider } from '@/context/OrderContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ToastProvider } from '@/context/ToastContext';

export const metadata = {
  metadataBase: new URL('https://craftharmony.art'),
  title: { default: 'CraftHarmony | Luxury Handmade Marketplace', template: '%s | CraftHarmony' },
  description: 'Singapore\'s premier handmade luxury marketplace. 45+ curated masterpieces from 25+ artisan studios — pottery, textiles, woodcraft, metalwork, jewelry, lighting, and more.',
  keywords: ['Singapore handicrafts', 'luxury handmade', 'artisan decor', 'handmade pottery', 'Singapore textiles', 'brass metalwork', 'Peranakan craft', 'CraftHarmony'],
  icons: { icon: '/favicon.svg' },
  other: {
    'impact-site-verification': '5feb11e1-c1a4-4e66-b0b3-9b6ec5487129',
  },
  openGraph: {
    type: 'website',
    siteName: 'CraftHarmony',
    title: 'CraftHarmony | Luxury Handmade Marketplace',
    description: 'Discover rare, story-driven handicrafts shaped by artisans, textured by culture, and curated for elevated living.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <InventoryProvider>
          <OrderProvider>
            <CartProvider>
              <WishlistProvider>
                <ToastProvider>
                  <LayoutShell>{children}</LayoutShell>
                </ToastProvider>
              </WishlistProvider>
            </CartProvider>
          </OrderProvider>
        </InventoryProvider>
      </body>
    </html>
  );
}
