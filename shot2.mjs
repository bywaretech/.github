import {chromium} from '/Volumes/WDS5-500-EXTERNO/byware/Omnory-public/node_modules/@playwright/test/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:120}});
await p.goto('file:///private/tmp/claude-501/-Volumes-WDS5-500-EXTERNO-byware-Omnory/4ce6b8f2-094c-4905-90d8-929b0a3f6c0f/scratchpad/org/footer.html');await p.screenshot({path:'/private/tmp/claude-501/-Volumes-WDS5-500-EXTERNO-byware-Omnory/4ce6b8f2-094c-4905-90d8-929b0a3f6c0f/scratchpad/org/profile/assets/footer.png'});await b.close();
