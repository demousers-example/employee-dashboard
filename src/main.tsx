import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerLicense } from '@syncfusion/ej2-base'
import './index.css'
import App from './App.tsx'

registerLicense('Ngo9BigBOggjGyl/VkN+XU9HcVRAXWFPY1J0WGJab153flFGalhTT3RfQFtiSH9QdkJnWH1ccnVRRmtfVA==')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
