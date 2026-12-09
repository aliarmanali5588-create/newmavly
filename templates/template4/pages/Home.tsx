import React from 'react';
import type { MaisonCollectionSlug, MaisonProduct } from '../data/products';
import type { MaisonPageRoute } from '../components/Navbar';
import { Hero } from '../sections/Hero';
import { BrandStory } from '../sections/BrandStory';
import { FeaturedProducts } from '../sections/FeaturedProducts';
import { CollectionShowcase } from '../sections/CollectionShowcase';
import { IngredientSection } from '../sections/IngredientSection';
import { RitualSection } from '../sections/RitualSection';
import { EditorialCampaign } from '../sections/EditorialCampaign';
import { ProductBenefits } from '../sections/ProductBenefits';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { NewsletterSection } from '../sections/NewsletterSection';
import { ContactCTA } from '../sections/ContactCTA';

export interface HomeProps {
  compact?: boolean;
  onNavigateRoute: (route: MaisonPageRoute) => void;
  onOpenProduct: (slug: string) => void;
  onQuickAdd: (product: MaisonProduct) => void;
  onSelectCollection: (slug: MaisonCollectionSlug) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigateRoute,
  onOpenProduct,
  onQuickAdd,
  onSelectCollection,
}) => {
  return (
    <div>
      <Hero
        compact={compact}
        onShopCollection={() => onNavigateRoute('shop')}
        onExploreAbout={() => onNavigateRoute('about')}
      />

      <BrandStory onLearnMore={() => onNavigateRoute('about')} />

      <FeaturedProducts
        onOpenProduct={onOpenProduct}
        onQuickAdd={onQuickAdd}
        onViewAllShop={() => onNavigateRoute('shop')}
      />

      <CollectionShowcase
        compact={compact}
        onSelectCollection={onSelectCollection}
        onOpenCollectionsPage={() => onNavigateRoute('collections')}
      />

      <IngredientSection />

      <RitualSection />

      <EditorialCampaign onOpenProduct={onOpenProduct} />

      <ProductBenefits />

      <TestimonialsSection />

      <NewsletterSection />

      <ContactCTA
        onShopNow={() => onNavigateRoute('shop')}
        onContactCare={() => onNavigateRoute('contact')}
      />
    </div>
  );
};

export default Home;
