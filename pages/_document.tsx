import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="description" content="LoveBytes - Find your perfect match through music and movies" />
        <meta name="keywords" content="dating, music, movies, match, love, relationships" />
        <meta name="author" content="LoveBytes" />
        <meta property="og:title" content="LoveBytes Landing Page" />
        <meta property="og:description" content="Find your perfect match through music and movies" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="LoveBytes Landing Page" />
        <meta name="twitter:description" content="Find your perfect match through music and movies" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}