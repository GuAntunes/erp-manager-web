import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './styles/global.css'
import App from './App.tsx'

registerSW({
  onOfflineReady() {
    console.info('PWA: conteúdo estático em cache; a API continua exigindo rede.')
  },
  onNeedRefresh() {
    console.info('PWA: nova versão disponível — recarregue a página para atualizar.')
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)