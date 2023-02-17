import { Html, Head, Main, NextScript } from 'next/document'
import { SiteFooter } from '../Component/Navbar/Nav'

export default function Document() {
  return (
    <Html lang="ar">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
      <SiteFooter></SiteFooter>
    </Html>
  )
}
