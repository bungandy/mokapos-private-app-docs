const SITE = 'https://bungandy.github.io/mokapos-private-app-docs'

export default {
  base: '/mokapos-private-app-docs/',
  title: 'MokaPOS Private App Docs',
  description: 'Step-by-step guide to create a Moka Private App, authorize it, get an OAuth access token and call the Moka API.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: SITE },
  head: [
    ['meta', { name: 'keywords', content: 'Moka, MokaPOS, Moka API, Private App, OAuth, access token, Moka Developer Platform, GoTo Financial' }],
    ['meta', { name: 'author', content: 'bungandy' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'MokaPOS Private App Docs' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:image', content: `${SITE}/img/apps-dashboard.jpg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  transformPageData(pageData) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = `${SITE}/${path}`
    const title = pageData.frontmatter.title || pageData.title
    const desc = pageData.frontmatter.description || pageData.description
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
    )
  },
  themeConfig: {
    search: { provider: 'local' },
    nav: [{ text: 'Guide', link: '/' }, { text: 'API Docs', link: 'https://api.mokapos.com/docs' }],
    sidebar: [{ text: 'Guide', items: [
      { text: 'Overview', link: '/' },
      { text: '1. Create the app', link: '/create-app' },
      { text: '2. Find your App ID', link: '/app-id' },
      { text: '3. Grant permission', link: '/authorize' },
      { text: '4. Get an access token', link: '/token' },
      { text: '5. Call the API', link: '/call-api' },
      { text: 'Troubleshooting', link: '/troubleshooting' } ] }]
  }
}
