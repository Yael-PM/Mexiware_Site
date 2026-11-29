import { useEffect } from 'react'

export type SEOPage = 'home' | 'branding' | 'software' | 'marketing' | 'services' | 'departments' | 'contact'

type SEOProps = { page: SEOPage }

const pageMetadata: Record<SEOPage, { title: string; description: string; keywords: string; type?: string }> = {
  home: {
    title: 'MEXIWARE | Estrategia de crecimiento empresarial',
    description: 'Conecta branding, software y marketing en una estrategia para profesionalizar tu empresa, resolver retos reales y abrir nuevas oportunidades de crecimiento.',
    keywords: 'Mexiware, crecimiento empresarial, profesionalización de empresas, estrategia de negocio, branding, desarrollo de software, marketing estratégico, transformación empresarial',
  },
  branding: {
    title: 'Branding e identidad corporativa para empresas | MEXIWARE',
    description: 'Construye una marca que proyecte confianza y diferencie tu empresa. Branding estratégico, identidad corporativa, naming y sistemas visuales para negocios en crecimiento.',
    keywords: 'branding, agencia de branding, identidad corporativa, diseño de marca, estrategia de marca, naming, logotipo, identidad visual, manual de marca, brandbook, posicionamiento de marca, branding para empresas, Mexiware Branding',
    type: 'Branding estratégico e identidad corporativa',
  },
  software: {
    title: 'Desarrollo de software y automatización empresarial | MEXIWARE',
    description: 'Reduce tareas duplicadas y conecta tus sistemas con software a medida. Desarrollo web y móvil, plataformas empresariales, automatización, integración de APIs e inteligencia artificial.',
    keywords: 'desarrollo de software, software a medida, desarrollo web, desarrollo de aplicaciones, sistemas empresariales, automatización de procesos, integración de APIs, plataformas SaaS, inteligencia artificial para empresas, transformación digital, Mexiware Software',
    type: 'Desarrollo de software y tecnología empresarial',
  },
  marketing: {
    title: 'Marketing estratégico y crecimiento comercial | MEXIWARE',
    description: 'Deja de invertir en campañas sin dirección. Conecta posicionamiento, contenido y adquisición con una estrategia de marketing enfocada en generar oportunidades comerciales.',
    keywords: 'marketing estratégico, agencia de marketing, estrategia comercial, marketing digital, posicionamiento comercial, publicidad digital, campañas de adquisición, generación de leads, estrategia de conversión, marketing para empresas, Mexiware Marketing',
    type: 'Marketing estratégico y crecimiento comercial',
  },
  services: {
    title: 'Servicios de branding, software y marketing | MEXIWARE',
    description: 'Conoce las capacidades de MEXIWARE en identidad de marca, desarrollo de software y marketing estratégico. Elige una disciplina o coordina una estrategia de crecimiento.',
    keywords: 'servicios Mexiware, branding, software empresarial, desarrollo de software, marketing, marketing estratégico, identidad corporativa, automatización, crecimiento empresarial',
  },
  departments: {
    title: 'Áreas y capacidades de MEXIWARE',
    description: 'Explora las disciplinas y capacidades de MEXIWARE para fortalecer la identidad, la operación tecnológica y el crecimiento comercial de tu empresa.',
    keywords: 'Mexiware, áreas de servicio, branding, tecnología empresarial, software, marketing, crecimiento comercial, capacidades empresariales',
  },
  contact: {
    title: 'Contacta a MEXIWARE | Hablemos de tu negocio',
    description: 'Cuéntanos qué quieres mejorar en tu empresa. Te orientamos para encontrar el punto de partida entre branding, software y marketing estratégico.',
    keywords: 'contacto Mexiware, asesoría empresarial, consultoría de branding, consultoría de software, consultoría de marketing, estrategia de crecimiento empresarial',
  },
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

export function SEO({ page }: SEOProps) {
  useEffect(() => {
    const metadata = pageMetadata[page]
    const url = new URL(window.location.pathname, window.location.origin).href
    document.title = metadata.title
    setMeta('name', 'description', metadata.description)
    setMeta('name', 'keywords', metadata.keywords)
    setMeta('name', 'robots', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1')
    setMeta('name', 'author', 'MEXIWARE')
    setMeta('name', 'theme-color', '#090a0b')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:locale', 'es_MX')
    setMeta('property', 'og:site_name', 'MEXIWARE')
    setMeta('property', 'og:title', metadata.title)
    setMeta('property', 'og:description', metadata.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', metadata.title)
    setMeta('name', 'twitter:description', metadata.description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    const structuredData = page === 'home'
      ? [
          { '@context': 'https://schema.org', '@type': 'Organization', name: 'MEXIWARE', url: window.location.origin },
          { '@context': 'https://schema.org', '@type': 'WebSite', name: 'MEXIWARE', url: window.location.origin, inLanguage: 'es-MX' },
          { '@context': 'https://schema.org', '@type': 'WebPage', name: metadata.title, description: metadata.description, url, inLanguage: 'es-MX' },
        ]
      : [
          { '@context': 'https://schema.org', '@type': 'WebPage', name: metadata.title, description: metadata.description, url, inLanguage: 'es-MX' },
          ...(metadata.type ? [{ '@context': 'https://schema.org', '@type': 'Service', name: metadata.type, description: metadata.description, provider: { '@type': 'Organization', name: 'MEXIWARE', url: window.location.origin }, url }] : []),
        ]

    let jsonLd = document.getElementById('mexiware-seo-jsonld') as HTMLScriptElement | null
    if (!jsonLd) {
      jsonLd = document.createElement('script')
      jsonLd.id = 'mexiware-seo-jsonld'
      jsonLd.type = 'application/ld+json'
      document.head.appendChild(jsonLd)
    }
    jsonLd.textContent = JSON.stringify(structuredData)
    document.documentElement.lang = 'es'

  }, [page])

  return null
}
