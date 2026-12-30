import { Navigate, Route, Routes } from 'react-router-dom'
import { InventoryPage } from '@/pages/InventoryPage'
import { OrdersPage } from '@/pages/OrdersPage'
import { App } from '../App'

export function AppRouter() {
    return (
        <Routes>
            <Route element={<App />}>
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/inventory" element={<InventoryPage />} />
                <Route path="*" element={<Navigate to="/orders" replace />} />
            </Route>
        </Routes>
    )
}
