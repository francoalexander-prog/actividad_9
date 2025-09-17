
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 3222, hash: '8b06137a27ded96b34a4baa45fad30e91ed39edb4c191eb20f8160da37183bec', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1000, hash: 'a4c925d9b3947d95882bc5b01da9dc134ed139eef92798f4bb2aafe56ff82020', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 27114, hash: 'c03e0af470f01ca6179801dd32f84c7ce131b750568345244442f6b07d0f7dd2', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-RHMSZPDC.css': {size: 201852, hash: '9c8IDsXrLmo', text: () => import('./assets-chunks/styles-RHMSZPDC_css.mjs').then(m => m.default)}
  },
};
