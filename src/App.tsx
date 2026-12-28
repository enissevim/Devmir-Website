import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ScrollToHash } from '@/components/layout/ScrollToHash'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { WhatWeDoPage } from '@/pages/WhatWeDoPage'

export function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/u-s-market-entry"
            element={<Navigate to="/what-we-do/#manufacturers" replace />}
          />
          <Route
            path="/u-s-market-entry/"
            element={<Navigate to="/what-we-do/#manufacturers" replace />}
          />
          <Route
            path="/u-s-retailers-partners"
            element={<Navigate to="/what-we-do/#retailers" replace />}
          />
          <Route
            path="/u-s-retailers-partners/"
            element={<Navigate to="/what-we-do/#retailers" replace />}
          />
          <Route path="/what-we-do" element={<WhatWeDoPage />} />
          <Route path="/what-we-do/" element={<WhatWeDoPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  )
}
