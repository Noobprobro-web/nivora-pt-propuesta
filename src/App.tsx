import { useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CodOrderModal } from './components/CodOrderModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductLandingTemplate } from './components/ProductLandingTemplate';
import { ProposalToolbar } from './components/ProposalToolbar';
import { CartProvider } from './context/CartContext';
import { LenisProvider } from './context/LenisContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { getLandingBySlug } from './data/landings';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppShell() {
  const { route, activeInfoPage } = useRouter();
  const [codModalOpen, setCodModalOpen] = useState(false);

  let mainContent = <NotFoundPage />;
  if (route.kind === 'home') {
    mainContent = <HomePage />;
  } else if (route.kind === 'category') {
    mainContent = <CategoryPage slug={route.slug} />;
  } else if (activeInfoPage) {
    mainContent = <InfoPage page={activeInfoPage} />;
  } else if (route.kind === 'landing') {
    const landingConfig = getLandingBySlug(route.slug);
    mainContent = landingConfig ? (
      <ProductLandingTemplate config={landingConfig} />
    ) : (
      <NotFoundPage />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F6] text-[#181615]">
      <Header />
      <main className="flex-1">{mainContent}</main>
      <Footer />
      <ProposalToolbar />
      <CartDrawer onProceedToCheckout={() => setCodModalOpen(true)} />
      <CodOrderModal
        isOpen={codModalOpen}
        onClose={() => setCodModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LenisProvider>
      <RouterProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </RouterProvider>
    </LenisProvider>
  );
}
