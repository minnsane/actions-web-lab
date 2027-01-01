import {cpSync, readFileSync, writeFileSync, rmSync} from 'node:fs'
rmSync('dist',{force:true,recursive:true})
cpSync('src','dist',{recursive:true})
const html = readFileSync('src/index.html','utf8')
writeFileSync('dist/index.html',html.replace('__VERSION__',process.env.GITHUB_SHA?.slice(0,7) || 'local'))
