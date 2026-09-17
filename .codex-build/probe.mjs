import { FileBlob, PresentationFile } from "@oai/artifact-tool";
const p=await PresentationFile.importPptx(await FileBlob.load(process.argv[2]));
const t=p.resolve('sh/65g3298r');
console.log(Object.keys(t.text));
console.log(t.text);
