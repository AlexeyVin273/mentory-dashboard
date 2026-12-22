import { HashRouter, Navigate, Route, Routes } from 'react-router'

import { MainLayout } from '../layouts/MainLayout'
import SearchLabPage from '@/pages/search-lab'

export const AppRouter = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="search-lab" element={<SearchLabPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
