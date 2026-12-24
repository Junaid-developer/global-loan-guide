import { useState, useEffect, useCallback } from 'react';
import { findRouteByPath } from './data/routes';
import { applyRouteSeo } from './utils/seo';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { CompareLoansPage } from './pages/CompareLoansPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { LoanCategoryPage } from './pages/LoanCategoryPage';
import { GuidesPage } from './pages/GuidesPage';
import { CountryGuidesPage } from './pages/CountryGuidesPage';
import { AboutPage } from './pages/AboutPage';
import { PolicyPage } from './pages/PolicyPage';

const VALID_TABS = ['monthly', 'repayment', 'compare', 'mortgage', 'affordability'];

function readInitialTab() {
  if (typeof window === 'undefined') return 'monthly';
  const param = new URLSearchParams(window.location.search).get('tab');
  return VALID_TABS.includes(param) ? param : 'monthly';
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [currency, setCurrency] = useState('USD');
  const [calculatorTab, setCalculatorTab] = useState(readInitialTab);

  useEffect(() => {
    const route = findRouteByPath(pathname);
    applyRouteSeo({
      title: route.title,
      description: route.description,
      path: route.path,
    });
  }, [pathname]);

  useEffect(() => {
    function handlePopState() {
      setPathname(window.location.pathname);
      setCalculatorTab(readInitialTab());
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextPath, options = {}) => {
    const { scrollTop = true } = options;
    if (typeof window !== 'undefined' && window.location.pathname + window.location.search !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    const basePath = nextPath.split('?')[0];
    setPathname(basePath);
    if (nextPath.includes('?tab=')) {
      const tabParam = new URLSearchParams(nextPath.split('?')[1]).get('tab');
      if (VALID_TABS.includes(tabParam)) {
        setCalculatorTab(tabParam);
      }
    }
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const openCalculator = useCallback(
    (tabId) => {
      const targetTab = VALID_TABS.includes(tabId) ? tabId : 'monthly';
      setCalculatorTab(targetTab);
      navigate(`/calculators?tab=${targetTab}`);
    },
    [navigate]
  );

  const handleCalculatorTabChange = useCallback((tabId) => {
    setCalculatorTab(tabId);
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', `/calculators?tab=${tabId}`);
    }
  }, []);

  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  let pageContent;
  const guideMatch = cleanPath.match(/^\/guides\/([a-z0-9-]+)$/);
  if (guideMatch) {
    pageContent = <GuidesPage initialGuideId={guideMatch[1]} onNavigate={navigate} onOpenCalculator={openCalculator} />;
  } else switch (cleanPath) {
    case '/compare-loans':
      pageContent = (
        <CompareLoansPage
          currency={currency}
          onCurrencyChange={setCurrency}
          onNavigate={navigate}
        />
      );
      break;
    case '/calculators':
      pageContent = (
        <CalculatorsPage
          activeTab={calculatorTab}
          onTabChange={handleCalculatorTabChange}
          currency={currency}
          onCurrencyChange={setCurrency}
          onNavigate={navigate}
        />
      );
      break;
    case '/personal-loans':
      pageContent = (
        <LoanCategoryPage
          categoryId="personal"
          onNavigate={navigate}
          onOpenCalculator={openCalculator}
        />
      );
      break;
    case '/business-loans':
      pageContent = (
        <LoanCategoryPage
          categoryId="business"
          onNavigate={navigate}
          onOpenCalculator={openCalculator}
        />
      );
      break;
    case '/mortgage-loans':
      pageContent = (
        <LoanCategoryPage
          categoryId="mortgage"
          onNavigate={navigate}
          onOpenCalculator={openCalculator}
        />
      );
      break;
    case '/student-loans':
      pageContent = (
        <LoanCategoryPage
          categoryId="student"
          onNavigate={navigate}
          onOpenCalculator={openCalculator}
        />
      );
      break;
    case '/guides':
      pageContent = (
        <GuidesPage onNavigate={navigate} onOpenCalculator={openCalculator} />
      );
      break;
    case '/country-guides':
      pageContent = (
        <CountryGuidesPage
          onCurrencyChange={setCurrency}
          onOpenCalculator={openCalculator}
          onNavigate={navigate}
        />
      );
      break;
    case '/about-us':
      pageContent = <AboutPage onNavigate={navigate} />;
      break;
    case '/editorial-policy':
      pageContent = <PolicyPage docKey="editorial" onNavigate={navigate} />;
      break;
    case '/privacy-policy':
      pageContent = <PolicyPage docKey="privacy" onNavigate={navigate} />;
      break;
    case '/disclaimer':
      pageContent = <PolicyPage docKey="disclaimer" onNavigate={navigate} />;
      break;
    case '/affiliate-disclosure':
      pageContent = <PolicyPage docKey="affiliate" onNavigate={navigate} />;
      break;
    case '/':
    default:
      pageContent = (
        <HomePage
          currency={currency}
          onCurrencyChange={setCurrency}
          onNavigate={navigate}
          onOpenCalculator={openCalculator}
        />
      );
      break;
  }

  return (
    <div className="min-h-screen flex flex-col ambient-canvas text-[#143660]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#143660] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#DFE6EC]"
      >
        Skip to main content
      </a>
      <SiteHeader currentPath={cleanPath} onNavigate={navigate} />
      <main id="main-content" className="flex-1">
        {pageContent}
      </main>
      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
