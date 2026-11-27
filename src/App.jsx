import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import MyAccount from "./pages/MyAccount.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import PrivacyCenter from "./pages/PrivacyCenter.jsx";
import Terms from "./pages/Terms.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import ShippingPolicy from "./pages/ShippingPolicy.jsx";
import ReturnRefundPolicy from "./pages/ReturnRefundPolicy.jsx";
import CancellationPolicy from "./pages/CancellationPolicy.jsx";
import Disclaimer from "./pages/Disclaimer.jsx";
import CookiePolicy from "./pages/CookiePolicy.jsx";
import GrievancePolicy from "./pages/GrievancePolicy.jsx";
import ProductQualityPolicy from "./pages/ProductQualityPolicy.jsx";
import CompanyInformation from "./pages/CompanyInformation.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-success" element={<OrderSuccess />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="account" element={<ProtectedRoute><MyAccount /></ProtectedRoute>} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<PrivacyCenter />} />
        <Route path="privacy/policy" element={<PrivacyPolicy />} />
        <Route path="shipping-delivery" element={<ShippingPolicy />} />
        <Route path="returns-refunds" element={<ReturnRefundPolicy />} />
        <Route path="cancellation-policy" element={<CancellationPolicy />} />
        <Route path="disclaimer" element={<Disclaimer />} />
        <Route path="cookie-policy" element={<CookiePolicy />} />
        <Route path="grievance-redressal" element={<GrievancePolicy />} />
        <Route path="product-quality-liability" element={<ProductQualityPolicy />} />
        <Route path="company-information" element={<CompanyInformation />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
