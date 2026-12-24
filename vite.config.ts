import { defineConfig } from "vite"

export default defineConfig({
  build: {
    lib: {entry:"renderer/host.tsx", formats:["es"], fileName: () => "home-reactor.js"},
    target:"es2022", cssTarget:"chrome125", outDir:"custom_components/ui_layer/www", emptyOutDir:true,
    minify:true, sourcemap:false, reportCompressedSize:true,
  },
  define: {"process.env.NODE_ENV": JSON.stringify("production")}
})
