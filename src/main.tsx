import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/manrope/wght.css'
import './cjk-font.css'
import './index.css'
import App from './App.tsx'
import { CartProvider } from './cart/cart.tsx'
import { SettingsProvider } from './i18n/settings.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* reducedMotion="user": при системной настройке уменьшения движения Motion
        отключает перемещения и масштаб, оставляя только смену прозрачности */}
    <MotionConfig reducedMotion="user">
      <SettingsProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </SettingsProvider>
    </MotionConfig>
  </StrictMode>,
)
