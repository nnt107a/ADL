import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const [sourcePath, finalPathArg] = process.argv.slice(2);
const finalPath = path.resolve(finalPathArg);
const p = await PresentationFile.importPptx(await FileBlob.load(sourcePath));
const translations = {
  "sh/65g3298r":"咨询与合规服务\n个人数据保护",
  "sh/ts7md4r2":"为企业提供个人数据治理、保护与法律合规支持的法律解决方案",
  "sh/ul4vaxgb":"主动治理 · 安全运营 · 全面防范法律风险",
  "sh/w3i1sfa9":"个人数据保护合规：迫切要求",
  "sh/q5wjelsz":"个人数据存在于几乎所有业务活动中：从员工、客户和合作伙伴管理，到营销、业务运营及技术系统运行。",
  "sh/9wnqhczy":"核心信息：个人数据保护不再只是信息技术（IT）部门的问题，而是企业整体治理与合规的重要要求。",
  "sh/nu58f2hs":"01. 合规",
  "sh/wjy9sry9":"全面履行与个人数据处理活动相关的法律义务。",
  "sh/ahwrqhgj":"02. 管控",
  "sh/bip8jmho":"清楚掌握组织内正在收集、处理、存储和共享的数据。",
  "sh/do3q9szq":"03. 预防",
  "sh/t8byxkn2":"在违规或数据事件发生前识别并尽量降低风险。",
  "sh/76twva5c":"04. 就绪",
  "sh/65kfmpor":"具备必要的记录、流程和机制，以便在需要时说明并证明合规情况。",
  "sh/n6ls3alk":"企业为何需要 AD Legal？",
  "sh/m1c3mlsn":"数据保护合规不止于发布政策或表单。企业需要建立能够实际运行的合规体系：",
  "sh/943mhgre":"AD LEGAL 协助企业：",
  "sh/83ulovat":"• 数据收集活动与处理流程",
  "sh/v6l4jq94":"• 相关方的权利与义务",
  "sh/a5c3ql8z":"• 内部流程、控制与权限管理机制",
  "sh/x8nml0ra":"• 与客户、员工及合作伙伴的关系",
  "sh/w7ulsvqp":"• 对数据处理第三方的管理（供应商/合作伙伴）",
  "sh/ja54na9g":"• 数据处理影响评估（DPIA）文件",
  "sh/i9w3u58v":"• 跨境个人数据传输",
  "sh/e10f2twf":"• 数据事件应对机制与处理流程",
  "sh/14ryd8fq":"准确理解现行法律义务",
  "sh/sfix03y9":"准确评估企业实际运营情况",
  "sh/batgjixs":"识别并控制关键风险",
  "sh/z2d07mh4":"制定适当的解决方案与政策",
  "sh/czmhc7id":"建立可实际运行的合规体系",
  "sh/ax4zax0n":"步骤 01", "sh/wv61obyx":"步骤 02", "sh/po3ilcvm":"步骤 03", "sh/32l0j2dw":"步骤 04",
  "sh/3ihk3et8":"AD Legal 的个人数据保护服务",
  "sh/kbm987y5":"AD Legal 提供全面解决方案，支持企业建立并持续维护合规体系。",
  "sh/5cva1cfq":"评估数据处理现状，识别法律缺口，并提出最佳整改路线。",
  "sh/i94r6xgz":"制定与实际运营相匹配的政策、规章及合同条款体系。",
  "sh/jadsz2xk":"起草并实施数据处理影响评估（DPIA）及跨境数据传输文件。",
  "sh/w72947yt":"根据企业需要，提供专职数据保护职能所需的人员与支持服务。",
  "sh/x8vaxsfe":"提升全体管理人员和员工的意识、专业能力及实际情境处理能力。",
  "sh/v6tsv2xo":"合规审查与评估", "sh/h4fa9wfy":"流程起草与标准化", "sh/oz29krqh":"法律程序实施",
  "sh/2xkrih8b":"外包 DPO（数据保护官）", "sh/gv29g7q5":"个人数据保护培训",
  "sh/n6dcr65o":"01. 合规审查与评估", "sh/w32dkbuh":"流程", "sh/x4vedgvm":"调研", "sh/ahkvi1cb":"审查", "sh/v2twb6dw":"评估", "sh/k7mxovud":"报告", "sh/58vehgvy":"提出路线图",
  "sh/3i94r61s":"AD Legal 的工作", "sh/2h0ni107":"调研个人数据收集和处理活动", "sh/5o7mhcju":"审查企业正在处理的数据类别", "sh/kny587i9":"审查处理活动的目的和法律依据", "sh/atcjidg7":"审查现有政策、流程和文件", "sh/vu5kbihc":"审查责任分工和内部控制机制", "sh/wve1knyx":"审查数据共享活动及与第三方的关系", "sh/xwn2dszi":"识别法律缺口和合规风险", "sh/ihw3mxg3":"提出符合商业模式的整改方案",
  "sh/kjelony9":"交付成果", "sh/5kn2hszu":"合规评估报告", "sh/e1sjatgz":"• 详细的现状评估\n• 待整改事项清单\n• 优先级与风险评估\n• 解决方案与合规路线建议", "sh/zmlk3yhk":"帮助企业全面了解风险状况。",
  "sh/oryp8fah":"02. 流程与规章起草、标准化", "sh/h4bupgn6":"流程", "sh/w32twb6l":"调研", "sh/v2tcn650":"确定需求", "sh/u1kbu1ov":"起草", "sh/5svutgni":"修订", "sh/47mt0b6x":"交付与指导",
  "sh/ydgnit07":"AD Legal 的制定与标准化服务", "sh/zep4byhs":"个人数据保护规章与政策", "sh/gju58ji9":"内部个人数据处理流程", "sh/1k3mhozu":"数据主体请求的接收和处理流程", "sh/jet8nm1c":"数据管理、存储与删除/销毁流程", "sh/idk7ehkr":"个人数据违规处理与事件应对流程", "sh/50bqpcj2":"数据处理第三方管理流程", "sh/4f2pgr2h":"通知书及数据处理同意表", "sh/va98j210":"劳动合同、合作伙伴及客户合同中的数据保护条款", "sh/hcrqlcj6":"交付成果", "sh/wbipc72l":"标准文件与流程包", "sh/7698f214":"根据企业的组织模式、业务活动和实际运营需求，量身定制并标准化设计。", "sh/m5076xkj":"确保方案可行并可在实践中统一实施。",
  "sh/kzmdova1":"03. 行政程序实施", "sh/eh0ba1sr":"流程", "sh/fi9c369c":"评估义务", "sh/baxkjqlk":"收集信息", "sh/a9ojq5kz":"起草", "sh/xcz2l03q":"完成并提交", "sh/cbq1sv25":"跟进结果",
  "sh/q143ylov":"数据处理影响评估（DPIA）文件", "sh/r2dkrq5g":"确定义务及须编制文件的情形", "sh/s3ml0v61":"收集、审查信息并评估处理流程", "sh/d4f2t0nm":"起草并完善影响评估文件", "sh/e5o32lor":"指导企业完成文件存储/提交程序", "sh/f6xkvq5c":"跟进并处理范围内出现的问题",
  "sh/ozq5szq9":"跨境数据传输文件", "sh/nyh4jupo":"确定向境外传输数据的活动", "sh/2x8nqp83":"评估法律义务与传输机制", "sh/x4j6p47q":"审查数据接收方/发送方的责任", "sh/c3a5wzq5":"起草并完善数据传输影响评估文件", "sh/b2h4nupk":"协助向公安部提交并跟进结果",
  "sh/je9g3ahk":"04. 外包 DPO（个人数据保护人员）", "sh/o7ydoret":"流程", "sh/98rehwve":"了解需求", "sh/m5gvmhwn":"确定范围", "sh/n6pwfmd8":"承担角色", "sh/0jydkreh":"跟进合规", "sh/1k7edwv2":"咨询与报告",
  "sh/kredcr6t":"AD Legal 的工作", "sh/jq5w365o":"就个人数据保护职能的组织与运行提供咨询", "sh/i5wva1o3":"按约定范围提供履行 DPO 职能的人员", "sh/x4ne1wni":"跟进并协助企业履行合规义务", "sh/w3ed8r6x":"就日常发生的数据法律问题提供咨询", "sh/m9sb2x4v":"协助定期审查和更新文件、流程", "sh/na1sb2lg":"配合处理数据主体提出的请求/投诉", "sh/8bat47ml":"及时提供数据事件应对和整改建议", "sh/9w3uds36":"更新新规并定期提交合规报告", "sh/z61s7il4":"获得的价值", "sh/07atgnmp":"专职 DPO 联系人", "sh/l8ja9s3a":"• 具备个人数据保护专业知识的人员\n• 定期合规评估报告\n• 24/7 事件处理咨询与指引\n• 持续改进和维持合规的建议", "sh/q18bad4n":"优化内部人力成本，同时保障独立性与专业性。",
  "sh/ofq5svm5":"05. 个人数据保护培训", "sh/ah8nu54b":"流程", "sh/oza1gfyh":"需求调研", "sh/p0ji9kf2":"课程设计", "sh/2xsjepgb":"组织培训", "sh/3y107axw":"案例讨论", "sh/cnu1kzyd":"培训后指导", "sh/do3id4fy":"针对各项业务量身定制的专业培训课程：", "sh/va103ep4":"通用意识", "sh/u9sja98z":"■ 个人数据保护基本原则", "sh/xgzitk76":"■ 员工处理数据时的责任", "sh/cf6h0fql":"■ 应避免的违规行为与风险", "sh/2l4faloj":"■ 企业内部规定与制度", "sh/onmxcv69":"按部门", "sh/7y14jyd8":"实际情境", "sh/mdsnatcn":"■ 数据泄露或丢失事件", "sh/903ml8be":"■ 错发客户/员工数据", "sh/8zu5c3ut":"■ 与第三方合作伙伴共享数据", "sh/v2l4nitk":"■ 接收和处理撤回同意的请求", "sh/fa54zi9o":"人力资源（HR）", "sh/t8nmx8ri":"销售", "sh/r654vi9c":"市场营销", "sh/5432t8rm":"客户服务", "sh/kzm14z2p":"信息技术", "sh/yx4j2pkj":"管理层",
  "sh/zelojyl8":"全面服务流程", "sh/l036l83y":"全程陪伴企业开展合规工作", "sh/725onyl4":"从现状评估到合规体系的建立、实施与维护，AD Legal 是企业在个人数据治理和保护全过程中的可靠法律伙伴。", "sh/d87uxg3m":"调研", "sh/q5gb21kb":"了解企业运营模式和需求。", "sh/1cru1g3y":"评估", "sh/e9gb61k7":"确定义务、现状与优先风险。", "sh/p0ru503u":"建设", "sh/xwnupgvy":"设计解决方案、文件、流程和治理机制。", "sh/atwbelcn":"实施", "sh/lk7ut0va":"协助法律程序并落地执行。", "sh/yxgbilcj":"培训", "sh/1o3ahwvq":"提升员工意识和能力。", "sh/ru18r2to":"持续支持", "sh/cva9k7a9":"提供外包 DPO、跟进、更新并长期维持合规。", "sh/kbix4zyp":"步骤 01", "sh/6d0f6pgv":"步骤 02", "sh/hgrel4fi":"步骤 03", "sh/pkbep4fe":"步骤 04", "sh/3itwnex8":"步骤 05", "sh/fe9wjuxc":"步骤 06",
  "sh/o7ih0r6h":"立即联系 AD Legal，获取咨询并为您的企业商业模式制定合适的解决方案。", "sh/tsnip0ny":"ADL COUNSEL 有限责任律师事务所"
};
for (const [id, value] of Object.entries(translations)) {
  const target = p.resolve(id);
  target.text = value;
}
const { finalizePresentation } = await import(pathToFileURL("C:/Users/NHAT TAN/.codex/plugins/cache/openai-primary-runtime/presentations/26.904.11930/skills/presentations/container_tools/artifact_tool_utils.mjs").href);
const workspaceDir = path.resolve(".");
const stagingDir = path.join(workspaceDir, ".codex-finalizer");
await fs.mkdir(stagingDir, { recursive: true });
await fs.mkdir(path.dirname(finalPath), { recursive: true });
const candidatePath = path.join(stagingDir, "translated-candidate.pptx");
await (await PresentationFile.exportPptx(p)).save(candidatePath);
await finalizePresentation({workspaceDir, candidatePath, finalPath, pythonExecutable:"C:/Users/NHAT TAN/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe", integrityValidatorPath:"C:/Users/NHAT TAN/.codex/plugins/cache/openai-primary-runtime/presentations/26.904.11930/skills/presentations/container_tools/inspect_presentation_package_integrity.py", layoutValidatorPath:"C:/Users/NHAT TAN/.codex/plugins/cache/openai-primary-runtime/presentations/26.904.11930/skills/presentations/container_tools/inspect_presentation_layout_geometry.py", layoutArgs:["--validate-bullet-geometry","--validate-heading-fit"], expectedSlideSizeEmu:"12192000,6858000", requiredNativeTableOwnerSlides:[], verifyArtifactToolImport:true, receiptPath:path.join(stagingDir,`${path.basename(finalPath)}.validation.json`)});
