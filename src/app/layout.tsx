import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pavan Yadav | GenAI Engineer & Data Scientist',
  description: 'Portfolio of Pavan Yadav, experienced AI Engineer specializing in Generative AI, LLMs, RAG, and NLP.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
