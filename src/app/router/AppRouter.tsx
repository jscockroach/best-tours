import { Navigate, Route, Routes } from 'react-router-dom'
import { SearchFoundation } from '../../features/search/ui/SearchFoundation'
import { appRoutes } from '../../shared/lib/routes'

export function AppRouter() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path={appRoutes.home} element={<SearchFoundation />} />
        <Route path="*" element={<Navigate replace to={appRoutes.home} />} />
      </Routes>
    </div>
  )
}