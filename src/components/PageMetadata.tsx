import { SITE_URL } from '../routes'

interface PageMetadataProps {
  path?: string
  title: string
  description: string
  noIndex?: boolean
}

export default function PageMetadata({ path, title, description, noIndex = false }: PageMetadataProps) {
  const canonical = path === undefined ? undefined : `${SITE_URL}${path}`

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noIndex ? 'noindex, follow' : 'index, follow'} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ClickPrint" />
      <meta property="og:locale" content="en_PK" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={`${SITE_URL}/logo.png`} />
      <meta property="og:image:width" content="512" />
      <meta property="og:image:height" content="512" />
      <meta property="og:image:alt" content="ClickPrint logo" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE_URL}/logo.png`} />
    </>
  )
}
