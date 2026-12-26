const SEARCH_SYNONYMS = [{"zh": ["肝癌", "肝細胞癌"], "en": ["HCC", "hepatocellular"]}, {"zh": ["胰臟癌", "胰腺癌"], "en": ["pancreatic", "pancreas"]}, {"zh": ["直腸癌"], "en": ["rectal", "rectum"]}, {"zh": ["食道癌", "食管癌"], "en": ["esophageal", "oesophageal", "ESCC"]}, {"zh": ["胃癌"], "en": ["gastric"]}, {"zh": ["頭頸癌", "頭頸部癌"], "en": ["head and neck", "HNSCC"]}, {"zh": ["淋巴瘤", "淋巴癌"], "en": ["lymphoma"]}, {"zh": ["肺癌"], "en": ["lung cancer", "NSCLC", "SCLC"]}, {"zh": ["前列腺", "攝護腺", "前列腺癌", "攝護腺癌"], "en": ["prostate"]}, {"zh": ["乳癌", "乳房癌"], "en": ["breast cancer", "breast carcinoma"]}, {"zh": ["腦轉移"], "en": ["brain metastases", "brain metastasis", "brain metastatic"]}, {"zh": ["腦瘤", "膠質瘤"], "en": ["glioma", "brain tumor", "brain tumour", "ependymoma"]}, {"zh": ["顱咽管瘤"], "en": ["craniopharyngioma"]}, {"zh": ["髓母細胞瘤"], "en": ["medulloblastoma"]}, {"zh": ["電場治療"], "en": ["TTFields", "tumor treating fields", "tumour treating fields"]}, {"zh": ["膠質母細胞瘤", "神經膠母細胞瘤"], "en": ["glioblastoma", "GBM"]}, {"zh": ["高齡", "老年", "年長者"], "en": ["elderly", "older adults", "older patients"]}, {"zh": ["放療", "放射治療"], "en": ["radiotherapy", "radiation therapy", "RT"]}, {"zh": ["副作用", "不良反應", "不良事件", "毒性"], "en": ["toxicity", "toxicities", "adverse events", "side effects"]}, {"zh": ["寡轉移"], "en": ["oligometastatic", "oligometastasis", "oligometastases", "oligoprogressive", "oligoprogression"]}, {"zh": ["骨轉移"], "en": ["bone metastases", "bone metastasis", "spine metastases", "spinal metastases"]}, {"zh": ["放射手術"], "en": ["radiosurgery", "SRS"]}, {"zh": ["立體定位"], "en": ["SBRT", "SABR", "stereotactic"]}, {"zh": ["質子"], "en": ["proton"]}, {"zh": ["低分次", "大分割"], "en": ["hypofractionation", "hypofractionated"]}, {"zh": ["超低分次", "超大分割"], "en": ["ultrahypofractionation", "ultra-hypofractionation", "ultrahypofractionated", "ultra-hypofractionated"]}, {"zh": ["全腦"], "en": ["WBRT", "whole brain", "whole-brain"]}, {"zh": ["同步化", "化放療", "化學放射"], "en": ["chemoradiotherapy", "chemoradiation"]}, {"zh": ["全程前導", "全程新輔助"], "en": ["TNT", "total neoadjuvant"]}, {"zh": ["荷爾蒙", "雄性素", "內分泌治療"], "en": ["ADT", "androgen deprivation"]}, {"zh": ["免疫治療"], "en": ["immunotherapy", "immune checkpoint", "PD-1", "PD-L1"]}, {"zh": ["器官保留", "觀察等待"], "en": ["organ preservation", "watch-and-wait", "watch and wait"]}, {"zh": ["保肛", "保留肛門", "保留括約肌", "括約肌保留"], "en": ["sphincter preservation", "sphincter-preserving", "sphincter-saving", "sphincter sparing"]}, {"zh": ["加強照射", "追加劑量"], "en": ["boost"]}, {"zh": ["部分乳房"], "en": ["partial breast", "PBI", "APBI"]}, {"zh": ["近接"], "en": ["brachytherapy"]}, {"zh": ["再照射", "再次放療"], "en": ["re-irradiation", "reirradiation"]}, {"zh": ["生活品質"], "en": ["quality of life", "QoL"]}, {"zh": ["統合分析"], "en": ["meta-analysis", "meta analysis"]}, {"zh": ["病人", "患者", "病患"], "en": []}, {"zh": ["整體存活", "總存活"], "en": []}, {"zh": ["不劣性", "非劣性"], "en": []}, {"zh": ["優效性", "優越性"], "en": []}, {"zh": ["意向治療", "意圖治療"], "en": []}, {"zh": ["腫瘤床", "瘤床"], "en": []}, {"zh": ["基準", "基線"], "en": []}, {"zh": ["侷限期", "局限期", "限局期"], "en": ["limited-stage", "limited stage"]}, {"zh": ["無惡化存活", "無進展存活"], "en": ["progression-free survival", "PFS"]}, {"zh": ["全腦脊髓照射", "全腦全脊髓照射"], "en": ["craniospinal irradiation"]}, {"zh": ["軟腦膜轉移", "軟腦膜疾病"], "en": ["leptomeningeal"]}, {"zh": ["傳統分次", "傳統分割", "常規分割"], "en": []}];
// Normalize only known trial names. Do not remove punctuation from DOI or ordinary search terms.
function trialNormalizer(names) {
  const norm = text => text.toLowerCase();
  const compact = text => norm(text).replaceAll("-", "");
  const variants = [...names].sort((a,b) => b.length-a.length).map(name =>
    [new RegExp("\\b"+compact(name).split("").join("[ -]*")+"\\b","g"), norm(name)]);
  return input => {
    let query = input.normalize("NFKC").toLowerCase().replace(/[‐‑‒–—−]/g, "-");
    for (const [pattern, name] of variants) query = query.replace(pattern, name);
    return query;
  };
}

if (typeof module !== "undefined") module.exports = trialNormalizer;
const trialNames = ["adopt", "approach", "brazil-tnt", "chhip", "chisel", "fast-forward", "flame", "hypart", "hypo-rt-pc", "hypro", "hypog-01", "lustre", "masterplan", "mc1635", "mirage", "nct02704156", "nrg-br002", "nrg-gu005", "neo-dratec", "pace-a", "pace-b", "pace-c", "pace-nodes", "prelumen", "pride", "profit", "rapido", "rising", "roads", "rtog-0848", "rtog-1112", "sabr-comet", "sabrina", "stellar", "tntcrt", "toffee", "union"];
const normalizeTrial = trialNormalizer(trialNames);
// Shared by the clinical explorer, question guide and static article filters.
function searchLanguage(synonyms, normalizeTrial) {
  const norm = text => text.normalize("NFKC").toLowerCase().replace(/[‐‑‒–—−]/g, "-");
  const terms = new Map();
  for (const group of synonyms) {
    const alternatives = [...group.zh,...group.en].map(norm);
    for (const term of alternatives) terms.set(term,alternatives);
  }
  const zh = synonyms.flatMap(g=>g.zh).sort((a,b)=>b.length-a.length);
  const digits = "零一二三四五六七八九";
  const spelled = "one two three four five six seven eight nine ten".split(" ");
  function units(text) {
    return text
      .replace(/[一二兩三四五六七八九十]+(?=\s*(?:次|週|周|分次))/g, n=>{
        n=n.replace("兩","二");
        if (n.length===1) return n==="十" ? 10 : digits.indexOf(n);
        if (!/^[一二三四五六七八九]?十[一二三四五六七八九]?$/.test(n)) return n;
        const [t,u]=n.split("十");
        return (t ? digits.indexOf(t) : 1)*10+(u ? digits.indexOf(u) : 0);
      })
      .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)(?=[ -]+(?:weekly |daily )?(?:fraction|week))/g,
        n=>spelled.indexOf(n)+1)
      .replace(/(\d+(?:\.\d+)?)\s*gy\b/g, "$1gy")
      .replace(/(\d+)[ -]*(?:(?:daily|weekly)\s+)?(?:fractions?\b|frs?\b|fxs?\b|分次|次(?!要|分析|手術|復發|\s*ibr\b))/g, "$1fx")
      .replace(/(\d+)[ -]*(?:weeks?\b|週|周)/g, "$1wk")
      .replace(/(\dgy)\s*(?:\/|in\b|分成|分|共|×|x)?\s*(\d+fx)\b/g,"$1/$2");
  }
  // Recognize known terms inside unspaced Chinese. Keep unknown parts as constraints.
  function parts(word) {
    if (!/^\p{Script=Han}+$/u.test(word)) return [word];
    const pieces=[];
    while (word) {
      const first=zh.find(t=>word.startsWith(t)) || word;
      pieces.push(first);
      word=word.slice(first.length);
    }
    return pieces;
  }
  function tokens(input) {
    const query = normalizeTrial(input)
      .replace(/https?:\/\/(?:dx\.)?doi\.org\//g,"")
      .replace(/https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?/g,"$1")
      .replace(/\b(?:pmid|doi)\s*:/g," ");
    return units(query).replace(/(\dgy)\s*\/\s*(\d+)(?=$|[\s,、;])/g,"$1/$2fx")
      .replace(/(\d+fx)\s*(?:放射治療|放療)/g,"$1 ")
      .replace(/(?:放療|放射治療)\s*(?=\d+fx)/g," ")
      .replace(/([\p{Script=Han}])([a-z0-9])/gu,"$1 $2")
      .replace(/([a-z0-9])([\p{Script=Han}])/gu,"$1 $2")
      .split(/[\s、,;?？]+/).map(t=>t.replace(/[.,;。]+$/,""))
      .filter(t=>t && t!=="pmid" && t!=="doi").flatMap(parts);
  }
  function index(text) {
    const raw=norm(text);
    return raw+" | "+units(raw);
  }
  function test(word) {
    if (/^\d{6,9}$/.test(word)) return (text,r)=>r?.pmids!==undefined ?
      r.pmids.split(" ").includes(word) : r?.pmid===word;
    if (/^10\.\d{4,9}\//.test(word)) return (text,r)=>r?.doi?.toLowerCase()===word;
    let options=terms.get(word) || [word];
    if (word==="腦瘤" || word==="膠質瘤") options=options.concat(terms.get("gbm") || []);
    const checks=options.map(t=>{
      if (/^\d+(?:\.\d+)?(?:gy(?:\/\d+fx)?|fx|wk)$/.test(t)) {
        const unit=new RegExp("(?<![a-z0-9.])"+t.replace(".","\\.")+"(?![a-z0-9])");
        return text=>unit.test(text);
      }
      if (/^[a-z0-9]{1,3}$/.test(t) || /^\d+$/.test(t)) {
        const boundary=new RegExp("(^|[^a-z0-9])"+t+"($|[^a-z0-9])");
        return text=>boundary.test(text);
      }
      return text=>text.includes(t);
    });
    return text=>checks.some(check=>check(text));
  }
  return {tokens,index,test};
}

function makeSearch(records, synonyms) {
  const names = new Set(records.flatMap(r => [r.series, r.design?.trial.split("｜")[0]])
    .filter(name => name && /^[a-z][a-z0-9-]+$/i.test(name)));
  const language=searchLanguage(synonyms,trialNormalizer(names));
  const index = records.map(r => {
    const heading = language.index([r.label, r.title, r.author, r.series].join(" "));
    const body = language.index([r.search, r.study, r.cancer, r.theme, r.topic, r.journal].join(" "));
    return {r,heading,text:heading+" | "+body};
  });
  function search(input) {
    const words = language.tokens(input), tests = words.map(language.test);
    const trials = [...names].filter(n => words.includes(n.toLowerCase()));
    const name = trials[0];
    const hits = index.filter(({text,r}) => tests.every(test => test(text,r)));
    function rank({r,heading}) {
      if (name && r.series === name && !r.reference) return r.main ? 0 : 1;
      if (name && r.design?.trial.split("｜")[0] === name) return 1;
      if (r.reference) return 4;
      return words.some(t => heading.includes(t)) ? 2 : 3;
    }
    return {name, words, trials, rows:hits.sort((a,b) => rank(a)-rank(b)).map(e => e.r)};
  }
  search.language=language;
  return search;
}

if (typeof module !== "undefined") module.exports = makeSearch;
const esc = value => String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;");
const cancerNames = {prostate:"攝護腺癌", lung:"肺癌", breast:"乳癌", rectum:"直腸癌",
  oligomets:"寡轉移", pancreas:"胰臟癌", HCC:"肝細胞癌", "CNS tumors":"中樞神經腫瘤",
  endometrial:"子宮內膜癌", "head and neck":"頭頸癌", esophageal:"食道癌", gastric:"胃癌", lymphoma:"淋巴瘤",
  "knee osteoarthritis":"膝骨關節炎", "benign musculoskeletal":"良性肌肉骨骼疾病",
  "cross-cancer / pediatric":"跨癌別與兒童"};
const questions = {
  esophageal_neoadjuvant_chemoradiation_dose:["術前放化療劑量","可切除的胸段食道鱗癌，術前放化療加量有幫助嗎？"],
  esophageal_definitive_chemoradiation_dose:["根治性放化療劑量","局部晚期食道癌，根治性同步放化療加量能改善存活嗎？"],
  gastric_rt_guideline:["胃癌放療","胃癌什麼時候需要放療？術前、術後與緩和的劑量怎麼選？"],
  hn_reirradiation_selection_planning_toxicity:["頭頸癌再照射","頭頸部鱗癌在照射範圍內復發或出現第二原發癌，如何評估再照射？"],
  lymphoma_extranodal_isrt:["結外淋巴瘤照射範圍","結外淋巴瘤的放療範圍，如何依器官和治療情境決定？"],
  omd_general_evidence_selection_design:["選案與試驗設計","寡轉移加做局部治療，哪些研究能回答存活問題？"],
  omd_liver_lung_abdominal_local_ablation:["肝、肺與腹腔消融","肝、肺或腹腔寡轉移，局部治療如何選擇？"],
  omd_bone_spine_sbrt_outcomes_safety:["骨與脊椎轉移","骨轉移做 SBRT 能改善止痛嗎？要留意哪些風險？"],
  omd_prostate_primary_and_mdt_integration:["攝護腺癌原發灶與轉移灶","攝護腺癌照射原發灶與轉移灶，有什麼效益？如何搭配荷爾蒙治療？"],
  omd_disease_specific_systemic_integration:["局部與全身治療整合","全身治療加上局部治療，效果因癌別而異嗎？"],
  omd_planning_imaging_qa_constraints:["影像、規劃與劑量限制","影像融合與既往照射如何影響靶區規劃？"],
  omd_safety_qol_endpoint_standardization:["生活品質與安全性","SBRT 後的生活品質與安全性如何比較？"],
  cns_adult_glioma_fractionation_reirradiation:["成人膠質瘤與再照射","成人膠質瘤初診和復發時，能否縮短放療療程？"],
  cns_particle_modality_functional_toxicity:["質子與長期功能","腦瘤使用質子放療，能保留更多認知及其他功能嗎？"],
  cns_pediatric_primary_tumor_control_late_effects:["兒童腦瘤與晚期效應","兒童腦瘤如何兼顧疾病控制與長期生活品質？"],
  cns_advanced_imaging_diagnosis_response:["進階影像與治療反應","進階磁振造影能區分腫瘤類型和治療後變化嗎？"],
  brain_metastasis_systemic_local_decision:["腦轉移與局部治療","腦轉移或軟腦膜轉移時，手術、放療、電場治療與全身治療如何搭配？"],
  cns_cross_tumor_evidence_context:["年度研究回顧","2023 年回顧涵蓋哪些腦瘤與軟腦膜轉移研究？"],
  early_small_hcc_local_therapy:["早期與小型肝癌","早期肝細胞癌如何比較 SBRT、消融與手術？"],
  hcc_sbrt_guidance:["SBRT 選案與指引","哪些肝細胞癌病人可考慮 SBRT？"],
  hcc_tace_salvage_advanced_integration:["栓塞後補救與進展期治療","肝癌侵犯門靜脈、進展期，或栓塞後仍有殘存時，加上放療有沒有幫助？"],
  hcc_particle_modern_rt:["粒子治療","肝癌做質子或重粒子治療，和其他治療相比效果如何？"],
  hcc_imaging_functional_technical:["影像與功能肝保護","功能影像能幫助減少正常肝組織受照嗎？"],
  pancreas_stage_directed_rt_role:["切除前後的放療","胰臟癌在手術前後加做放療，有沒有幫助？"],
  pancreas_lapc_rt_outcomes:["局部晚期與症狀控制","局部晚期胰臟癌做 SBRT 能控制疾病或減輕疼痛嗎？"],
  pancreas_recurrent_metastatic_radioimmunochemotherapy:["復發、轉移與全身治療","胰臟癌復發或轉移時，放療和全身治療怎麼搭配？"],
  pancreas_precision_rt_planning:["質子與磁振導引","胰臟放療如何兼顧腫瘤照射與胃腸道保護？"],
  pancreas_gi_hpb_context:["消化道與肝膽胰共識","消化道腫瘤綜述和肝膽胰共識能回答哪些問題？"],
  rectum_tnt_long_term_efficacy:["TNT 長期療效","全程新輔助治療（TNT）能改善長期存活嗎？"],
  rectum_tnt_sequence_intensification:["化療時序與強化","化療放在化放療之前或之後，有何差別？"],
  rectum_fractionation_local_selection:["短程與長程放療","術前放療選短程或長程？哪些人可以先不做？"],
  rectum_pmmr_immunotherapy_integration:["pMMR／MSS 與免疫治療","pMMR／MSS 直腸癌術前加免疫治療有何利弊？"],
  rectum_organ_preservation_toxicity_surgery:["器官保留與手術品質","治療後能保留直腸嗎？長期風險如何？"],
  breast_fractionation_whole_partial_boost:["照射範圍、分次與加量","能否縮短乳癌放療療程，或縮小照射範圍？"],
  breast_regional_nodal_pmrt_reconstruction:["淋巴照射、PMRT 與重建","乳房切除後何時需要放療？重建後能縮短療程嗎？"],
  breast_cardiac_lung_late_toxicity:["心肺劑量與晚期毒性","平均心臟劑量能反映晚期風險嗎？"],
  breast_proton_modality_selection:["質子與光子治療","質子降低心肺劑量，能減少哪些副作用？"],
  breast_rt_systemic_integration:["合併免疫與抗體藥物","乳癌放療加上免疫治療、抗體藥物等新型全身藥物，有沒有幫助？"],
  breast_reirradiation_local_recurrence:["復發後再照射","局部復發後，各中心如何評估再照射？"],
  breast_planning_qa_implementation:["擺位與計畫品質","擺位與計畫品質如何影響乳癌放療？"],
  lung_early_stage_local_treatment_choice:["早期肺癌的局部治療","早期肺癌如何比較手術、SBRT 與其他放療？"],
  lung_sclc_thoracic_rt_fractionation:["小細胞肺癌胸腔放療","小細胞肺癌的分期如何影響胸腔放療選擇？"],
  lung_locally_advanced_rt_systemic_integration:["局部晚期與全身治療","局部晚期肺癌的放療療程與免疫治療如何安排？"],
  lung_rt_immunotherapy_integration:["放療與免疫治療","肺癌的 SBRT 合併免疫治療有幫助嗎？"],
  lung_central_reirradiation_toxicity:["中央型病灶與再照射","超中央型病灶和胸腔再照射各有哪些風險？"],
  lung_particle_therapy_evidence:["粒子治療","質子與光子治療的肺部及心臟風險有何差別？"],
  lung_planning_motion_qa_imaging:["呼吸管理與計畫品質","呼吸管理與計畫審查能改善什麼？"],
  lung_cross_disease_context:["跨癌別研究","跨癌別的放療研究能回答哪些肺癌問題？"],
  prostate_localized_definitive_rt_choices:["局限性根治放療","局限性攝護腺癌做根治放療，怎麼選分次、怎麼減少副作用？"],
  prostate_focal_boost_dose_intensification:["局部加強與劑量強化","局部加強或整個攝護腺加量，能改善哪些治療結果？"],
  prostate_pelvic_nodal_high_risk_integration:["高風險與骨盆淋巴","高風險病人的照射範圍與荷爾蒙治療如何搭配？"],
  prostate_postoperative_salvage_bed_rt:["術後與挽救放療","術後何時照射？如何選擇照射範圍、分次與合併治療？"],
  prostate_radiorecurrent_local_salvage:["放療後局部復發","放療後局部復發有哪些挽救治療選項？"],
  prostate_oligorecurrent_metastatic_integration:["寡復發與轉移","局部放療如何與全身治療搭配？"],
  prostate_particle_therapy_evidence:["粒子治療","粒子治療的療效、毒性與生活品質證據如何？"],
  prostate_mri_adaptive_planning_diagnostics:["影像與治療規劃","正子造影、影像導引與適應性放療如何影響治療？"],
  prostate_implementation_access_value:["醫療可近性與價值","放療的可近性與成本如何影響實務選擇？"]
};

// Both pages pass all filtered hits, before pagination. For a named trial,
// mentions and related documents do not count as reports of the trial.
function clinicalHits(rows, catalog) {
  return rows.map(r=>({group:r.group,cancer:r.home,pmid:r.pmid,
    trial:r.reference ? "" : r.series || catalog.names[r.pmid]}));
}
function relatedQuestions(rows, words, names, catalog, pool=[]) {
  if (!words.some(w=>w.length>1 || /\p{Script=Han}/u.test(w))) return [];
  const matches = new Map();
  for (const {group, cancer, pmid, trial} of rows) {
    if (!catalog.topics[group] || !questions[group] || (names.length && !names.includes(trial))) continue;
    if (!matches.has(group)) matches.set(group, {group,cancer,count:0,pmids:new Set()});
    const match = matches.get(group);
    match.count++;
    if (pmid) match.pmids.add(pmid);
  }
  // A match in the synthesis belongs to the question, not to every article
  // under it. Keep the article count and comparison eligibility unchanged.
  if (pool.length && !names.length && !words.some(w=>/^\d{6,9}$|^10\.\d{4,9}\//.test(w))) {
    const tests=words.map(catalog.language.test);
    const groups=new Map(pool.map(r=>[r.group,r.home]));
    for (const [group,cancer] of groups) {
      const topic=catalog.topics[group];
      if (!topic || !questions[group]) continue;
      const title=[cancerNames[cancer],...questions[group]].join(" ");
      const contains=text=>{
        const index=catalog.language.index(text);
        return tests.every(test=>test(index));
      };
      const source=contains(title) ? "題目" : contains(title+" "+topic.lead) ? "結論" : "";
      const section=!source && topic.points.find(([h,t])=>contains(title+" "+h+" "+t));
      if (!source && !section) continue;
      const match=matches.get(group) || {group,cancer,count:0,pmids:new Set()};
      match.source=source || "結論段落";
      if (section && !match.count) match.section=section;
      matches.set(group,match);
    }
  }
  // A named cancer takes priority over incidental mentions in other fields.
  const terms = new Set([...words, words.join(" ")]);
  for (const {en,zh} of catalog.synonyms) {
    if ([...en,...zh].some(alias=>terms.has(alias.toLowerCase()))) zh.forEach(label=>terms.add(label));
  }
  for (const match of matches.values()) {
    const label = cancerNames[match.cancer];
    match.directCancer = terms.has(match.cancer.toLowerCase()) || terms.has(label) ||
      words.some(word=>word.startsWith(label));
    match.setting = words.some(word=>questions[match.group][0].includes(word));
    const score = p => p.pmids.filter(id=>match.pmids.has(id)).length;
    match.comparisons = (catalog.presets[match.group] || []).filter(p=>score(p)>0)
      .sort((a,b)=>score(b)-score(a));
  }
  return [...matches.values()].sort((a,b)=>b.directCancer-a.directCancer || b.setting-a.setting ||
    Boolean(b.source)-Boolean(a.source) || b.count-a.count ||
    b.comparisons.length-a.comparisons.length || a.group.localeCompare(b.group));
}

function synthesisLabel(points) {
  return new Set(points.flatMap(point=>point[2])).size===1 ? "單篇重點" : "綜合結論";
}

function guideContent(match, catalog, base) {
  const {group,cancer,comparisons} = match;
  const {lead,points,as_of} = catalog.topics[group];
  const point=([heading,body,ids])=>`<div class="guide-point"><b>${esc(heading)}</b><p>${esc(body)}</p>
    ${ids.map(id=>`<a href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(id)}/">PMID ${esc(id)} ↗</a>`).join(" ")}</div>`;
  const url = new URLSearchParams({cancer:cancer==="CNS tumors"?"cns":cancer.toLowerCase(),topic:group});
  const links = comparisons.map(({title,pmids})=>{
    const params = new URLSearchParams(url);
    params.set("view","compare");
    params.set("papers",pmids.join(","));
    const names = [...new Set(pmids.map(id=>catalog.names[id]).filter(Boolean))];
    return `<a href="${esc(base+"?"+params)}"><span>${esc(title)}${names.length>1 ? `<small>${esc(names.join(" · "))}</small>` : ""}</span><span aria-hidden="true">→</span></a>`;
  });
  return `<div class="guide-body">
    <div><h2>${esc(questions[group][1])}</h2>
      ${match.section ? point(match.section) : `<p>${esc(lead)}</p>`}
      <div class="guide-meta"><a href="${esc(base+"?"+url)}">完整臨床問題 ↗</a><span>${synthesisLabel(points)} · 截至 ${esc(as_of || catalog.as_of)}</span></div>
    </div>
    ${links.length ? `<div class="guide-links"><b>研究比較</b>${links.join("")}</div>` : ""}
  </div>
  <details><summary>${match.section ? "本題結論與其他依據" : "結論依據與來源"}</summary>
    ${match.section ? `<p>${esc(lead)}</p>` : ""}
    ${points.filter(p=>p!==match.section).map(point).join("")}
    <small>依本題代表文獻整理，部分資料限於摘要。</small>
  </details>`;
}

function searchSuggestions(rows, words, names, pool, language) {
  if (!words.length || names.length || words.some(w=>/^\d{6,9}$|^10\.\d{4,9}\//.test(w))) return [];
  const options=[];
  if (words.includes("保肛")) options.push("直腸癌 器官保留");
  if (!rows.length) {
    const pair=words.find(w=>w.includes("gy/") && w.endsWith("fx"));
    if (pair) {
      for (const unit of pair.split("/")) {
        options.push(words.map(w=>w===pair ? unit.replace("gy"," Gy").replace("fx"," 次") : w).join(" "));
      }
    }
    const labels=[...new Set(pool.map(r=>cancerNames[r.cancer]).filter(Boolean))];
    for (const word of words) {
      const matches=language.test(word);
      const label=labels.find(name=>matches(name));
      if (label && !words.includes("保肛")) options.push(label);
    }
    if (!options.length && words.length>1) options.push(...words.filter(w=>/\p{Script=Han}/u.test(w)));
  }
  return [...new Set(options)].filter(q=>{
    if (language.tokens(q).join(" ")===words.join(" ")) return false;
    const tests=language.tokens(q).map(language.test);
    return pool.some(r=>{
      const text=language.index([r.title,r.search,r.cancer,r.topic].join(" "));
      return tests.every(test=>test(text,r));
    });
  }).slice(0,3);
}

function showSearchGuide(root, rows, words, names, catalog, base, pool, input) {
  const matches = relatedQuestions(rows,words,names,catalog,pool);
  const suggestions=searchSuggestions(rows,words,names,pool,catalog.language);
  root.hidden = !matches.length && !suggestions.length;
  root.replaceChildren();
  if (suggestions.length) {
    const links=document.createElement("div");
    links.className="guide-top";
    links.textContent=rows.length ? "延伸搜尋" : "試試改搜";
    for (const q of suggestions) {
      const button=document.createElement("button");
      button.type="button";
      button.textContent=q;
      button.onclick=()=>{
        input.value=q;
        input.dispatchEvent(new Event("input",{bubbles:true}));
        input.focus();
      };
      links.append(button);
    }
    root.append(links);
  }
  if (!matches.length) return;
  const label = m => cancerNames[m.cancer]+" · "+questions[m.group][0]+
    (!m.count ? "（符合"+m.source+"）" : names.length ? "（直接報告 "+m.count+" 篇）" : "（"+m.count+" 篇）");
  const picker = matches.length===1 ? `<span>${esc(label(matches[0]))}</span>` :
    `<select aria-label="切換相關臨床問題">${matches.map(m=>`<option>${esc(label(m))}</option>`).join("")}</select>`;
  root.insertAdjacentHTML("afterbegin",`<div class="guide-top"><b>相關臨床問題${matches.length>1?" · "+matches.length+" 題":""}</b>${picker}</div><div class="guide-answer"></div>`);
  const show = m => root.querySelector(".guide-answer").innerHTML=guideContent(m,catalog,base);
  const select = root.querySelector("select");
  if (select) select.onchange = ()=>show(matches[select.selectedIndex]);
  show(matches[0]);
}

if (typeof module !== "undefined") module.exports = {clinicalHits, relatedQuestions, guideContent, questions, searchSuggestions};

const language = searchLanguage(SEARCH_SYNONYMS, normalizeTrial);
const guideData = document.getElementById("guide-data");
const guideCatalog = guideData && {...JSON.parse(guideData.textContent),synonyms:SEARCH_SYNONYMS,language};
const queryParams = new URLSearchParams(window.location.search);
const FILTER_PARAMS = [
  ["q", ".filter-search"],
  ["cancer", ".filter-cancer"],
  ["theme", ".filter-theme"],
  ["priority", ".filter-priority"],
  ["study", ".filter-study"],
  ["scope", ".filter-scope"],
  ["sort", ".filter-sort"],
];

function controlValue(root, selector) {
  const control = root.querySelector(selector);
  return control ? control.value : "";
}

function controlChecked(root, selector) {
  const control = root.querySelector(selector);
  return Boolean(control && control.checked);
}

function queryValue(...keys) {
  for (const key of keys) {
    const value = queryParams.get(key);
    if (value) return value;
  }
  return "";
}

function setControlValue(root, selector, value) {
  if (!value) return;
  const control = root.querySelector(selector);
  if (!control) return;
  if (control.tagName === "SELECT") {
    const option = Array.from(control.options).find((item) => item.value === value);
    if (option) control.value = value;
    return;
  }
  control.value = value;
}

function applyInitialQueryParams(root) {
  setControlValue(root, ".filter-search", queryValue("q", "search"));
  setControlValue(root, ".filter-cancer", queryValue("cancer", "topic_cancer"));
  setControlValue(root, ".filter-theme", queryValue("theme", "topic_theme"));
  setControlValue(root, ".filter-priority", queryValue("priority"));
  setControlValue(root, ".filter-study", queryValue("study"));
  setControlValue(root, ".filter-scope", queryValue("scope"));
  setControlValue(root, ".filter-sort", queryValue("sort"));
  const manual = root.querySelector(".filter-manual");
  if (manual && queryValue("manual") === "1") manual.checked = true;
}

function searchTokens(root) {
  return language.tokens(controlValue(root, ".filter-search"));
}

const itemText = new WeakMap();
const tokenTests = new Map();
function tokenMatches(item, token) {
  if (!itemText.has(item)) itemText.set(item, language.index(item.dataset.search || ""));
  if (!tokenTests.has(token)) tokenTests.set(token, language.test(token));
  return tokenTests.get(token)(itemText.get(item), item.dataset);
}

function itemMatches(item, root, tokens = searchTokens(root)) {
  const cancer = controlValue(root, ".filter-cancer");
  const theme = controlValue(root, ".filter-theme");
  const priority = controlValue(root, ".filter-priority");
  const study = controlValue(root, ".filter-study");
  const scope = controlValue(root, ".filter-scope");
  if (scope && item.dataset.scope !== scope) return false;
  const manualOnly = controlChecked(root, ".filter-manual");
  const nestedSelector = root.dataset.nestedItems;
  const nestedMatch = () => Boolean(nestedSelector) && tokens.length > 0
    && Array.from(item.querySelectorAll(nestedSelector)).some((card) => tokens.every((token) => tokenMatches(card, token)));
  if (!tokens.every((token) => tokenMatches(item, token)) && !nestedMatch()) return false;
  if (cancer && item.dataset.cancer !== cancer) return false;
  if (theme && item.dataset.theme !== theme) return false;
  if (priority && item.dataset.priority !== priority) return false;
  if (study && item.dataset.study !== study) return false;
  if (manualOnly && item.dataset.manual !== "1") return false;
  return true;
}

function compareItems(mode, tokens = []) {
  const rank = item => tokens.includes(item.dataset.trial) ? (item.dataset.primary ? 0 : 1) : 2;
  return (left, right) => {
    let diff = 0;
    if (!mode && tokens.length) diff = rank(left) - rank(right);
    if (mode === "published") diff = (right.dataset.published || "").localeCompare(left.dataset.published || "");
    if (mode === "added") diff = (right.dataset.added || "").localeCompare(left.dataset.added || "");
    if (mode === "priority") diff = (left.dataset.rank || "9").localeCompare(right.dataset.rank || "9");
    return diff || Number(left.dataset.order) - Number(right.dataset.order);
  };
}

function sortFilterItems(root, items) {
  if (!root.querySelector(".filter-sort")) return;
  const groups = new Map();
  items.forEach((item) => {
    if (!groups.has(item.parentElement)) groups.set(item.parentElement, []);
    groups.get(item.parentElement).push(item);
  });
  const mode = controlValue(root, ".filter-sort");
  const compare = compareItems(mode, searchTokens(root));
  groups.forEach((children, parent) => {
    children.sort(compare).forEach((child) => parent.appendChild(child));
  });
}

function updateFilterSections(target) {
  target.querySelectorAll(".filter-section").forEach((section) => {
    const visibleChildren = section.querySelectorAll(".filter-item:not(.hidden)").length;
    section.classList.toggle("hidden", visibleChildren === 0);
  });
}

function updateNestedMatches(root, items) {
  const nestedSelector = root.dataset.nestedItems;
  if (!nestedSelector) return;
  const tokens = searchTokens(root);
  items.forEach((item) => {
    let hits = 0;
    item.querySelectorAll(nestedSelector).forEach((card) => {
      const hit = tokens.length > 0 && tokens.every((token) => tokenMatches(card, token));
      card.classList.toggle("search-hit", hit);
      if (hit) hits += 1;
    });
    item.querySelectorAll("details.topic-article-block").forEach((block) => {
      if (block.querySelector(".search-hit")) {
        if (!block.open) block.dataset.autoOpened = "1";
        block.open = true;
      } else if (block.dataset.autoOpened === "1") {
        block.open = false;
        delete block.dataset.autoOpened;
      }
    });
    const note = item.querySelector(".topic-hit-note");
    if (note) {
      note.textContent = hits ? "本主題 " + hits + " 篇符合" : "";
      note.classList.toggle("hidden", hits === 0);
    }
  });
}

function updateToggleLabel(root) {
  const toggle = document.querySelector('.filter-toggle[aria-controls="' + root.id + '"]');
  if (!toggle) return;
  const active = FILTER_PARAMS.filter(([, selector]) => (controlValue(root, selector) || "").trim()).length
    + (controlChecked(root, ".filter-manual") ? 1 : 0);
  toggle.textContent = active ? "篩選與排序（已套用 " + active + " 項）" : "篩選與排序";
}

function syncQueryString(root) {
  const params = new URLSearchParams(window.location.search);
  ["search", "topic_cancer", "topic_theme"].forEach((key) => params.delete(key));
  FILTER_PARAMS.forEach(([key, selector]) => {
    const value = (controlValue(root, selector) || "").trim();
    if (value) params.set(key, value);
    else params.delete(key);
  });
  if (root.querySelector(".filter-manual")) {
    if (controlChecked(root, ".filter-manual")) params.set("manual", "1");
    else params.delete("manual");
  }
  const query = params.toString();
  history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
}

function applyFilterRoot(root, refreshGuide=true) {
  const target = document.querySelector(root.dataset.filterTarget);
  if (!target) return;
  const itemSelector = root.dataset.filterItems || ".filter-item";
  const items = Array.from(target.querySelectorAll(itemSelector));
  sortFilterItems(root, items);
  tokenTests.clear();
  const tokens = searchTokens(root);
  const hits = [];
  let count = 0;
  items.forEach((item) => {
    const visible = itemMatches(item, root, tokens);
    item.classList.toggle("hidden", !visible);
    if (visible) {
      count += 1;
      if (guideCatalog) hits.push(item.dataset);
    }
  });
  if (guideCatalog && refreshGuide) {
    const trials = trialNames.filter(name=>tokens.includes(name));
    const pool = items.filter(item=>itemMatches(item,root,[])).map(item=>item.dataset);
    showSearchGuide(document.getElementById("search-guide"),hits,tokens,trials,guideCatalog,"clinical.html",pool,root.querySelector(".filter-search"));
  }
  updateFilterSections(target);
  updateNestedMatches(root, items);
  updateToggleLabel(root);
  const visibleCount = document.getElementById("visibleCount");
  const emptyState = document.getElementById("emptyState");
  if (visibleCount) visibleCount.textContent = String(count);
  if (emptyState) {
    emptyState.classList.toggle("hidden", count !== 0);
    if (guideCatalog && !count) emptyState.textContent = document.querySelector("#search-guide .guide-answer")
      ? "只有臨床問題或結論符合搜尋。" : "沒有符合目前篩選條件的文獻。";
  }
}

function clearFiltersHiding(target) {
  const hiddenItem = target.closest(".filter-item.hidden");
  if (!hiddenItem) return;
  document.querySelectorAll(".filter-panel").forEach((root) => {
    const owner = document.querySelector(root.dataset.filterTarget);
    if (!owner || !owner.contains(hiddenItem)) return;
    root.querySelectorAll("input, select").forEach((control) => {
      if (control.classList.contains("filter-sort")) return;
      if (control.type === "checkbox") control.checked = false;
      else control.value = "";
    });
    applyFilterRoot(root);
    syncQueryString(root);
  });
}

function revealTarget(id) {
  const target = id ? document.getElementById(id) : null;
  if (!target || !target.matches(".article-card, .topic-card, .related-item")) return false;
  clearFiltersHiding(target);
  for (let node = target; node; node = node.parentElement) {
    if (node.tagName === "DETAILS") node.open = true;
  }
  document.querySelectorAll(".is-targeted").forEach((node) => node.classList.remove("is-targeted"));
  target.classList.add("is-targeted");
  target.scrollIntoView({ block: "start" });
  return true;
}

document.querySelectorAll(".filter-panel").forEach((root) => {
  const target = document.querySelector(root.dataset.filterTarget);
  if (target) {
    Array.from(target.querySelectorAll(root.dataset.filterItems || ".filter-item")).forEach((item, index) => {
      item.dataset.order = String(index);
    });
  }
  applyInitialQueryParams(root);
  root.querySelectorAll("input, select").forEach((control) => {
    control.addEventListener("input", () => {
      applyFilterRoot(root, !control.classList.contains("filter-sort"));
      syncQueryString(root);
    });
  });
  applyFilterRoot(root);
});

document.querySelectorAll(".filter-toggle").forEach((toggle) => {
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!panel) return;
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
  });
});

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a[data-reveal]");
  if (!link) return;
  const id = decodeURIComponent((link.getAttribute("href") || "").slice(1));
  if (!revealTarget(id)) return;
  event.preventDefault();
  history.replaceState(null, "", "#" + encodeURIComponent(id));
});

window.addEventListener("hashchange", () => revealTarget(decodeURIComponent(window.location.hash.slice(1))));
if (window.location.hash) revealTarget(decodeURIComponent(window.location.hash.slice(1)));
