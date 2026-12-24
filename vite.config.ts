import { defineConfig } from "vite"
import {readFileSync} from "node:fs"
import {createRequire} from "node:module"

const resolve=createRequire(import.meta.url).resolve

export default defineConfig({
  plugins:[{
    name:'local-geist-fonts',
    apply:'build',
    generateBundle(){
      for(const weight of [400,500,600]){
        const fileName=`geist-sans-latin-${weight}-normal.woff2`
        this.emitFile({type:'asset',fileName,source:readFileSync(resolve('@fontsource/geist-sans/files/'+fileName))})
      }
    }
  }],
  build: {
    lib: {entry:{"home-reactor":"renderer/bootstrap.ts",renderer:"renderer/host.tsx"}, formats:["es"], fileName: (_,name) => `${name}.js`},
    rolldownOptions:{output:{chunkFileNames:'[name].js'}},
    target:"es2022", cssTarget:"chrome125", outDir:"custom_components/home_reactor/www", emptyOutDir:true,
    minify:true, sourcemap:false, reportCompressedSize:true,
  },
  define: {"process.env.NODE_ENV": JSON.stringify("production")}
})
