import { FileBlob, PresentationFile } from "@oai/artifact-tool";
const p = await PresentationFile.importPptx(await FileBlob.load(process.argv[2]));
const out = await p.inspect({kind:"slide,textbox,shape,table,chart", include:"id,slide,name,title,text,textPreview,textChars,textLines,bbox", maxChars:100000});
console.log(out.ndjson);
