import "@/styles/globals.css"
import type { AppProps } from "next/app"
import { Space_Grotesk } from "next/font/google"
import { SessionProvider } from "next-auth/react"
import Header from "@/components/Header"

const inter = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SessionProvider>
      <main className={inter.className}>
        <Header />
        <Component {...pageProps} />
      </main>
    </ SessionProvider>
  )
}