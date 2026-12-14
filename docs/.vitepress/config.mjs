export default {
  base: '/mokapos-private-app-docs/',
  title: 'Moka Private App',
  description: 'Create and use a Private App (API integration) on the Moka Developer Platform',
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
