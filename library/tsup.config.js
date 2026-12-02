// import react from 'react';
// import { defineConfig } from 'tsup';

// export default defineConfig({
//     entry: ["src/index.js"],
//     format: ["esm", "cjs"],
//     dts: false,
//     clean: true,
//     external: ["react"]
// })
// import react from 'react';
// import { defineConfig } from "tsup";

// export default defineConfig({
//     entry: ["src/index.js"],
//     format: ["esm", "cjs"],
//     dts: false,
//     clean: true,
//     sourcemap: true,
//     external: ["react", "react-dom", "react/jsx-runtime"],
//     loader: { ".js": "jsx" },
//     esbuildOptions(options) {
//         options.jsx = "automatic";
//     },
// });
import { defineConfig } from "tsup";

export default defineConfig({
    entry: ["src/index.js"],
    format: ["esm", "cjs"],
    dts: false,
    clean: true,
    sourcemap: true,
    external: ["react", "react-dom", "react/jsx-runtime"],
    loader: { ".js": "jsx", ".jsx": "jsx" },
    esbuildOptions(options) {
        options.jsx = "automatic";
    },
});