import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ScrollToHash } from '@/components/layout/ScrollToHash'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { AboutPage } from '@/pages/AboutPage'
import { CapabilitiesPage } from '@/pages/CapabilitiesPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { MarketEntryPage } from '@/pages/MarketEntryPage'
import { MarketplacesPage } from '@/pages/MarketplacesPage'
import { OperationsPage } from '@/pages/OperationsPage'
import { RetailersPartnersPage } from '@/pages/RetailersPartnersPage'
import { SierraSocksPage } from '@/pages/SierraSocksPage'
import { WearSierraPage } from '@/pages/WearSierraPage'

export function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/u-s-market-entry" element={<MarketEntryPage />} />
          <Route path="/u-s-market-entry/" element={<MarketEntryPage />} />
          <Route path="/u-s-retailers-partners" element={<RetailersPartnersPage />} />
          <Route path="/u-s-retailers-partners/" element={<RetailersPartnersPage />} />
          <Route path="/capabilities" element={<CapabilitiesPage />} />
          <Route path="/capabilities/" element={<CapabilitiesPage />} />
          <Route path="/global-operations" element={<OperationsPage />} />
          <Route path="/global-operations/" element={<OperationsPage />} />
          <Route path="/marketplaces" element={<MarketplacesPage />} />
          <Route path="/marketplaces/" element={<MarketplacesPage />} />
          <Route path="/sierra-socks" element={<SierraSocksPage />} />
          <Route path="/sierra-socks/" element={<SierraSocksPage />} />
          <Route path="/wear-sierra" element={<WearSierraPage />} />
          <Route path="/wear-sierra/" element={<WearSierraPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/what-we-do" element={<Navigate to="/capabilities/" replace />} />
          <Route path="/what-we-do/" element={<Navigate to="/capabilities/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  )
}
