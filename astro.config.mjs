// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://takayuki-max.github.io',
    base: '/tex_workshop',
    vite: {
        server: {
            watch: {
                usePolling: true,
                interval: 1000
            }
        }
    }
});
