const fs=require('node:fs'),path=require('node:path');
const folder=path.join(__dirname,'commands');
const names=new Set();
for(const file of fs.readdirSync(folder).filter(x=>x.endsWith('.js'))){
  const command=require(path.join(folder,file));
  if(!command.data||typeof command.execute!=='function')throw new Error(file+' is missing a slash command or execute handler');
  const json=command.data.toJSON();
  if(names.has(json.name))throw new Error('Duplicate command: '+json.name);
  names.add(json.name);
}
console.log('Loaded '+names.size+' slash commands:',[...names].sort().join(', '));
