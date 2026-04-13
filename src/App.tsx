import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "@/contexts/AuthContext"
import { LangProvider, PortalLayout } from "@/components/campus/PortalLayout"
import { Showcase } from "@/pages/Showcase"
import Login from "@/pages/campus/Login"
import Register from "@/pages/campus/Register"
import ResetPassword from "@/pages/campus/ResetPassword"
import CourseList from "@/pages/campus/CourseList"
import ApplicationForm from "@/pages/campus/ApplicationForm"
import HistoryList from "@/pages/campus/HistoryList"
import HistoryDetail from "@/pages/campus/HistoryDetail"
import AcceptanceLetter from "@/pages/campus/AcceptanceLetter"
import PaymentDocument from "@/pages/campus/PaymentDocument"
import type { ReactNode } from "react"

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth()
  if (!isLoggedIn) return <Navigate to="/login" replace />
  return <>{children}</>
}

function PortalRoutes() {
  return (
    <PortalLayout>
      <Routes>
        <Route path="/courses" element={<CourseList />} />
        <Route
          path="/apply"
          element={
            <ProtectedRoute>
              <ApplicationForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <HistoryList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history/:id"
          element={
            <ProtectedRoute>
              <HistoryDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history/:id/acceptance"
          element={
            <ProtectedRoute>
              <AcceptanceLetter />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history/:id/payment"
          element={
            <ProtectedRoute>
              <PaymentDocument />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/courses" replace />} />
      </Routes>
    </PortalLayout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LangProvider>
          <Routes>
            {/* Dev showcase */}
            <Route path="/showcase" element={<Showcase />} />

            {/* Auth pages — no portal layout header */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Portal pages — wrapped in PortalLayout */}
            <Route path="/*" element={<PortalRoutes />} />
          </Routes>
        </LangProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
