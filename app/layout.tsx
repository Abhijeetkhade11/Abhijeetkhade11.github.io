import localFont from "next/font/local"
import "./style.css"
import type { Metadata } from "next"

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900"
})

export const metadata: Metadata = {
  title: "Abhijeet Vishal Khade | AI/ML Engineer & Full-Stack Developer",
  description: "Explore Abhijeet Khade’s work in generative AI, multi-agent systems, retrieval-augmented generation and full-stack development."
}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html: `try {document.documentElement.dataset.theme = localStorage.getItem("theme") || "dark"} catch {}`}} /></head>
    <body className={inter.className}>{children}</body>
  </html>
}
