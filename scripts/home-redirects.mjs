// Pages serves directories before the hash router runs. Keep old bookmarks
// working without shipping a second copy of the portfolio or its analytics.
import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const target=process.argv[2];
if(!target)throw Error('Expected the Pages staging directory');
for(const route of ['work','projects','about','contact']){
 const dir=join(target,route);
 await mkdir(dir,{recursive:true});
 await writeFile(join(dir,'index.html'),`<!doctype html>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>Lucas Escobar</title>
<script>
const home=new URL('../',location.href);
const lang=new URLSearchParams(location.search).get('lang');
if(['es','en','pt'].includes(lang))home.searchParams.set('lang',lang);
home.hash='/${route}';
location.replace(home.href);
</script>
<a href="../#/${route}">Lucas Escobar</a>
`);
}
