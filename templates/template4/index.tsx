import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import {
  MAISON_PRODUCTS,
  type MaisonCollectionSlug,
  type MaisonProduct,
  type MaisonProductCategory,
} from './data/products';
import { maisonMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';
import { Navbar, type MaisonPageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import type { BagLineItem } from './components/CartItem';
import type { ShopSortOption } from './components/ProductFilters';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Collections } from './pages/Collections';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

const BAG_STORAGE_KEY = 'maison_elan_bag_v1';

function normalizeMaisonRoute(value?: string): MaisonPageRoute {
  const lower = (value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (lower === 'shop' || lower === 'formulations') return 'shop';
  if (lower === 'collections') return 'collections';
  if (lower === 'about' || lower === 'our story') return 'about';
  if (lower === 'contact') return 'contact';
  if (lower.startsWith('product/')) {
    const slug = lower.slice('product/'.length);
    const exists = MAISON_PRODUCTS.some((p) => p.slug === slug);
    return exists ? (`product/${slug}` as MaisonPageRoute) : 'shop';
  }
  return 'home';
}

function readStoredBag(): BagLineItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const MaisonElanSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalRoute, setInternalRoute] = useState<MaisonPageRoute>(() =>
    normalizeMaisonRoute(controlledPage)
  );
  const [selectedCategory, setSelectedCategory] = useState<
    'All Products' | MaisonProductCategory
  >('All Products');
  const [selectedCollectionSlug, setSelectedCollectionSlug] =
    useState<MaisonCollectionSlug | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<ShopSortOption>('featured');

  const [bagItems, setBagItems] = useState<BagLineItem[]>(() => readStoredBag());
  const [bagOpen, setBagOpen] = useState(false);

  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalRoute(normalizeMaisonRoute(controlledPage));
    }
  }, [controlledPage]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [bagItems]);

  const currentRoute =
    controlledPage !== undefined
      ? normalizeMaisonRoute(controlledPage)
      : internalRoute;
  const isCompact = viewportMode === 'mobile';

  const scrollViewportTop = () => {
    if (topAnchorRef.current) {
      topAnchorRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0 });
    }
  };

  const handleNavigateRoute = (nextRoute: MaisonPageRoute) => {
    setInternalRoute(nextRoute);
    onPageChange?.(nextRoute);
    scrollViewportTop();
  };

  const handleOpenProduct = (slug: string) => {
    handleNavigateRoute(`product/${slug}` as MaisonPageRoute);
  };

  const handleSelectCollection = (slug: MaisonCollectionSlug) => {
    setSelectedCategory('All Products');
    setSelectedCollectionSlug(slug);
    setSearchQuery('');
    handleNavigateRoute('shop');
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    setSelectedCategory('All Products');
    setSelectedCollectionSlug(null);
    handleNavigateRoute('shop');
  };

  const handleFooterFilterCategory = (cat: string) => {
    setSelectedCategory(cat as MaisonProductCategory);
    setSelectedCollectionSlug(null);
    handleNavigateRoute('shop');
  };

  const handleAddToBag = (
    product: MaisonProduct,
    variantId: string = product.variants[0].id,
    quantity = 1
  ) => {
    const variant =
      product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const key = `${product.id}::${variant.id}`;
    const unitPrice = product.price + variant.priceDelta;

    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? { ...i, quantity: Math.min(10, i.quantity + quantity) }
            : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.heroImage,
          variantId: variant.id,
          variantLabel: variant.label,
          volume: variant.volume,
          unitPrice,
          quantity: Math.min(10, Math.max(1, quantity)),
        },
      ];
    });
    setBagOpen(true);
  };

  const handleUpdateBagQty = (key: string, nextQty: number) => {
    setBagItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveBagItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const isProductDetail = currentRoute.startsWith('product/');
  const productSlug = isProductDetail
    ? currentRoute.slice('product/'.length)
    : '';

  return (
    <TemplateLayout className="template4-root min-h-full bg-[#F5F0E8] text-[#554B43]">
      <div ref={topAnchorRef} aria-hidden="true" />
      <Navbar
        activeRoute={currentRoute}
        onNavigateRoute={handleNavigateRoute}
        onSearchSubmit={handleSearchSubmit}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        compact={isCompact}
      />

      <main>
        <PageTransition pageKey={currentRoute}>
          {currentRoute === 'home' && (
            <Home
              compact={isCompact}
              onNavigateRoute={handleNavigateRoute}
              onOpenProduct={handleOpenProduct}
              onQuickAdd={(p) => handleAddToBag(p)}
              onSelectCollection={handleSelectCollection}
            />
          )}

          {currentRoute === 'shop' && (
            <Shop
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              selectedCollectionSlug={selectedCollectionSlug}
              onClearCollectionFilter={() => setSelectedCollectionSlug(null)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onOpenProduct={handleOpenProduct}
              onQuickAdd={(p) => handleAddToBag(p)}
            />
          )}

          {currentRoute === 'collections' && (
            <Collections
              compact={isCompact}
              onSelectCollection={handleSelectCollection}
              onOpenProduct={handleOpenProduct}
            />
          )}

          {isProductDetail && (
            <ProductDetail
              productSlug={productSlug}
              compact={isCompact}
              onBackToShop={() => handleNavigateRoute('shop')}
              onOpenProduct={handleOpenProduct}
              onAddToBag={handleAddToBag}
            />
          )}

          {currentRoute === 'about' && (
            <About
              onShopNow={() => handleNavigateRoute('shop')}
              onContactCare={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'contact' && <Contact />}
        </PageTransition>
      </main>

      <Footer
        onNavigateRoute={handleNavigateRoute}
        onFilterCategory={handleFooterFilterCategory}
      />

      <ShoppingBagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateBagQty}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={() => setBagItems([])}
        onBrowseShop={() => handleNavigateRoute('shop')}
        onOpenProduct={handleOpenProduct}
      />
    </TemplateLayout>
  );
};

export const Template4: TemplateDefinition = {
  ...maisonMetadata,
  component: MaisonElanSite,
  heroSceneComponent: HeroScene,
};

export default MaisonElanSite;
