f=require("fs")
p="/input/",i=f.readdirSync(p)+"",k=x=>x.split`\t`[1].replace(/\d+/g,x=>x.padStart(99,0))
f.writeFileSync("/output/"+i.slice(0,-2)+"out",(""+f.readFileSync(p+i)).match(/.+/g).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`\n`+"\n")