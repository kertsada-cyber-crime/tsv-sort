import f from"fs"
let d="/input",[n]=f.readdirSync(d),k=s=>s.split`\t`[1].replace(/\d+/g,d=>d.padStart(99,0))
f.writeFileSync("/output/"+n.slice(0,-2)+"out",(""+f.readFileSync(d+"/"+n)).match(/.+/g).sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)).join`\n`+"\n")