import { Metadata } from 'next'

interface SEOProps {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  ogType?: 'website' | 'article'
  noIndex?: boolean
}

export function generateSEO({
  title,
  description,
  keywords = [],
  ogImage,
  ogType = 'website',
  noIndex = false,
}: SEOProps): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const siteName = process.env.NEXT_PUBLIC_APP_NAME || 'Ranking Category'
  
  const fullTitle = `${title} | ${siteName}`
  const defaultOgImage = `${siteUrl}/og-image.png`

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(', '),
    authors: [{ name: siteName }],
    creator: siteName,
    publisher: siteName,
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type: ogType,
      title: fullTitle,
      description,
      url: siteUrl,
      siteName,
      images: [
        {
          url: ogImage || defaultOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'ko_KR',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage || defaultOgImage],
    },
    alternates: {
      canonical: siteUrl,
    },
  }
}

// 기본 메타데이터
export const defaultMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'Ranking Category - 카테고리별 랭킹 플랫폼',
    template: '%s | Ranking Category',
  },
  description: '다양한 카테고리의 아이템을 평가하고 랭킹을 매기는 커뮤니티 플랫폼',
  keywords: ['랭킹', '카테고리', '평가', '리뷰', '커뮤니티', '순위'],
  authors: [{ name: 'Ranking Category' }],
  creator: 'Ranking Category',
  publisher: 'Ranking Category',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}
