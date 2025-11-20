import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Footer } from "./components/Footer"
import { ScrollToTop } from "./components/ScrollToTop"
import { HomePage } from "./pages/HomePage"
import { CategoriesPage } from "./pages/CategoriesPage"
import { CategoryPage } from "./pages/CategoryPage"
import { ProductDetailPage } from "./pages/ProductDetailPage"
import { SubmitPage } from "./pages/SubmitPage"
import { NotFoundPage } from "./pages/NotFoundPage"

function AppContent() {
  const location = useLocation()
  const showHero = location.pathname === "/"

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      {showHero && <Hero />}
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/submit" element={<SubmitPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
      <ScrollToTop />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
