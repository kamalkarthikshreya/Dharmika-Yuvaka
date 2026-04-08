import { join } from 'path';

export default {
  plugins: {
    // Explicitly resolve the plugin path to the local node_modules
    [join(process.cwd(), 'node_modules', '@tailwindcss', 'postcss', 'dist', 'index.mjs')]: {},
  },
};
