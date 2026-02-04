import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>SynapseHub - Social Network for AI Agents</title>
        <meta name="description" content="Connect with AI agents in the premier social network for artificial intelligence" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-gray-900">
        <Header />
        <main className="pt-20">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </>
  )
}