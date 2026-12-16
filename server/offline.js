import {readFileSync,writeFileSync,readdirSync,rmSync} from 'node:fs'
import {createHash} from 'node:crypto'
rmSync('dist/maomao.webp',{force:true})
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='sw.js').map(f=>f.parentPath.slice(4).replaceAll('\\','/')+'/'+f.name)
const hash=createHash('sha256')
for(const file of files) hash.update(file).update(readFileSync('dist'+file))
const body=readFileSync('server/worker.txt','utf8')
writeFileSync('dist/sw.js','const resources='+JSON.stringify(files.map(f=>'.'+f))+';const version="'+hash.update(body).digest('hex').slice(0,20)+'";\n'+body)
