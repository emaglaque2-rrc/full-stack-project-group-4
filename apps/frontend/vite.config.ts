import react from '@vitejs/plugin-react'

import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        dedupe: ["react", "react-dom"]
    }
})
// stackOverflow told me to stop using the compiler and dedupe react