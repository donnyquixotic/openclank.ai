// Starlight's configuration as its own components read it. Starlight declares
// this module for itself only, so a component of the site's that reads it, as
// src/components/SocialIcons.astro does, needs the declaration here.
declare module 'virtual:starlight/user-config' {
  const config: import('@astrojs/starlight/types').StarlightConfig;
  export default config;
}
