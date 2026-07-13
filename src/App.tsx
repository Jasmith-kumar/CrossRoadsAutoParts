/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { Layout } from './components/Layout';
import { QuoteProvider } from './context/QuoteContext';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { VehicleSearch } from './pages/VehicleSearch';
import { Categories } from './pages/Categories';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { Warranty } from './pages/Warranty';
import { Shipping } from './pages/Shipping';
import { ProductDetails } from './pages/ProductDetails';

export default function App() {
  return (
    <QuoteProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="vehicle-search" element={<VehicleSearch />} />
            <Route path="categories" element={<Categories />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="warranty" element={<Warranty />} />
            <Route path="shipping" element={<Shipping />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QuoteProvider>
  );
}
