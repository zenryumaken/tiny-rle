f=require('fs');n=f.readdirSync('/input')[0];f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n,'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,e=>e.length+e[0]))
