import { FileBlob, PresentationFile } from "@oai/artifact-tool";
const sourcePath = process.argv[2];
const p = await PresentationFile.importPptx(await FileBlob.load(sourcePath));
const out = await p.inspect({kind:"deck,slide,textbox,shape,table,chart,notes,layout", maxChars:50000});
console.log(out.ndjson);
