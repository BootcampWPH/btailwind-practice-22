import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import App from "@/App"
import "@/index.css"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./lib/queryClient"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"


const rootElement = document.getElementById("root")

if (!rootElement) {
  throw new Error("Element dengan id 'root' tidak ditemukan di index.html")
}

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
     <App />
     <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>
  </StrictMode>,
)
