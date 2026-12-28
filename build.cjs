const fs=require('node:fs')
const css=fs.readFileSync('src/style.css','utf8').replace('manrope.woff2','data:font/woff2;base64,'+fs.readFileSync('src/manrope.woff2').toString('base64'))
const js=require('esbuild').buildSync({entryPoints:['src/motion.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
const html=fs.readFileSync('src/index.html','utf8')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
 .replace('<script type="module" src="motion.js"></script>',()=>'<script>'+js+'</script>')
fs.writeFileSync('index.html',html)
