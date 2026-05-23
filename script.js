function analyzeBirth() {
  const year = document.getElementById("year").value;
  const month = Number(document.getElementById("month").value);
  const day = document.getElementById("day").value;
  const hour = document.getElementById("hour").value;
  const gender = document.getElementById("gender").value;
  const birthPlace = document.getElementById("birthPlace").value;

  if (!year || !month || !day || !hour || !gender || !birthPlace) {
    document.getElementById("birthResult").innerText =
      "请先把出生年份、月份、日期、时辰、性别和出生地点填写完整。";
    return;
  }

  let season = "";
  let element = "";
  let personality = "";
  let career = "";
  let warning = "";

  if (month >= 3 && month <= 5) {
    season = "春季";
    element = "木气较重";
    personality = "思维活跃，有成长欲，容易被新想法吸引，但也可能方向变化较快。";
    career = "适合内容表达、教育培训、咨询服务、产品策划、设计创意、成长型岗位。";
    warning = "注意不要只停留在想法层面，要把想法变成具体作品。";
  } else if (month >= 6 && month <= 8) {
    season = "夏季";
    element = "火气较重";
    personality = "行动力和表现欲较强，适合在外部环境中锻炼自己，越做越有状态。";
    career = "适合电气、能源、传播、管理、销售、项目执行、现场技术、短视频表达。";
    warning = "注意不要冲动决策，先建立稳定节奏。";
  } else if (month >= 9 && month <= 11) {
    season = "秋季";
    element = "金气较重";
    personality = "重视规则、效率、结果，适合技术型、执行型、实操型道路。";
    career = "适合工程技术、制造业、设备测试、机电运维、数据中心、项目管理、质量检测。";
    warning = "注意不要过度焦虑，也不要因为标准太高而迟迟不开始。";
  } else {
    season = "冬季";
    element = "水气较重";
    personality = "思考较深，敏感度较高，适合研究、系统整理和长期积累。";
    career = "适合数据分析、研究整理、知识库搭建、软件工具、后台支持、长期型项目。";
    warning = "注意不要沉在情绪和想象里，要用任务推动自己。";
  }

  const hourAdvice = getHourAdvice(hour);

  const result =
    "基础分析结果：\n\n" +
    "出生信息：" + year + "年" + month + "月" + day + "日，" + hour + "，" + gender + "\n" +
    "出生地点：" + birthPlace + "\n\n" +
    "季节判断：" + season + "，" + element + "\n\n" +
    "性格倾向：\n" +
    personality + "\n\n" +
    "时辰补充：\n" +
    hourAdvice + "\n\n" +
    "适合方向：\n" +
    career + "\n\n" +
    "提醒：\n" +
    warning + "\n\n" +
    "当前版本结论：\n" +
    "这是一个简化规则模型。它已经能根据用户输入生成方向建议，后面可以继续升级成真正的命理分析平台。";

  document.getElementById("birthResult").innerText = result;
}

function getHourAdvice(hour) {
  const hourMap = {
    "子时": "子时偏水，代表思考、信息、流动。适合做整理、学习、规划类事情。",
    "丑时": "丑时偏土，代表沉淀、稳定、积累。适合做长期规划和基础建设。",
    "寅时": "寅时偏木，代表启动、成长、开端。适合开始新计划。",
    "卯时": "卯时偏木，代表表达、连接、人际。适合沟通和内容输出。",
    "辰时": "辰时偏土，代表承载、系统、资源整合。适合搭框架。",
    "巳时": "巳时偏火，代表技术、能量、执行。适合推进项目。",
    "午时": "午时偏火，代表表现、曝光、行动。适合展示和争取机会。",
    "未时": "未时偏土，代表收束、转化、稳定。适合复盘和修正。",
    "申时": "申时偏金，代表工具、技术、规则。适合学习技能和处理复杂问题。",
    "酉时": "酉时偏金，代表标准、审美、判断。适合优化和检查。",
    "戌时": "戌时偏土，代表守成、防御、总结。适合整理成果。",
    "亥时": "亥时偏水，代表想象、信息、潜意识。适合思考方向，但不宜过度内耗。"
  };

  return hourMap[hour] || "时辰信息不足，暂时无法判断。";
}

function analyzeProblem() {
  const problemType = document.getElementById("problemType").value;
  const problemText = document.getElementById("problemText").value.trim();

  if (!problemType || !problemText) {
    document.getElementById("problemResult").innerText =
      "请先选择问题类型，并填写你的补充描述。";
    return;
  }

  let analysis = "";
  let action = "";
  let avoid = "";

  if (problemType === "求职方向") {
    analysis =
      "你当前的问题核心不是单纯找工作，而是要判断岗位是否能带来长期成长。不要只看起薪，要看行业、岗位内容、培养机制、转正路径和是否能积累真实技能。";
    action =
      "建议优先选择技术实操、现场项目、工程测试、设备运维、能源电气、数据中心、机电暖通类岗位。每个岗位至少问清：合同主体、出差频率、转正标准、薪资结构、是否收费。";
    avoid =
      "避免纯销售、纯中介、培训贷、先交钱考证、岗位描述模糊、只讲高薪不讲工作内容的机会。";
  } else if (problemType === "副业赚钱") {
    analysis =
      "你适合从小工具、小内容、小作品开始，不适合一开始幻想做大平台。副业前期的核心不是赚钱，而是形成可展示的作品。";
    action =
      "建议做 AI 工具原型、短视频记录、求职分析、命理方向小工具、学习成长内容。每天只推进一个小步骤，先做出能展示的东西。";
    avoid =
      "避免无人直播、搬运号、付费社群、高价课程、灰产引流、虚拟币、所谓自动赚钱项目。";
  } else if (problemType === "学习成长") {
    analysis =
      "你不是没有能力，而是容易被复杂目标压住。你需要的是明确框架、短周期反馈和可见成果。";
    action =
      "建议采用七天一个小项目的方式学习。每次只学一个技能点：网页结构、样式、按钮逻辑、数据保存、部署上线。";
    avoid =
      "避免一上来买课太多、收藏太多、同时学太多方向。学习必须落到作品上。";
  } else if (problemType === "感情关系") {
    analysis =
      "感情问题不能只看情绪，也要看现实成本。距离、时间、工作强度、未来城市选择都会影响关系稳定。";
    action =
      "建议把问题拆成三项：你能给关系多少时间，对方能否理解你的发展阶段，未来一年是否有现实汇合点。";
    avoid =
      "避免只靠承诺维持关系，也避免因为感情完全放弃职业成长。两边都要落到现实安排上。";
  } else if (problemType === "身体状态") {
    analysis =
      "身体问题要先做正规检查，不要把所有症状都归结为体虚或运势不好。身体稳定是学习、工作、副业的底层条件。";
    action =
      "建议优先处理明确问题：头发去皮肤科/毛发门诊，脾胃去中医科或消化内科。先确诊，再治疗，不乱买偏方。";
    avoid =
      "避免高价调理套餐、祖传秘方、乱补肾、乱吃保健品。";
  } else if (problemType === "迷茫焦虑") {
    analysis =
      "迷茫不是因为你没有未来，而是因为目标太大、任务太多、反馈太慢。你需要把未来压缩成今天能做的一件事。";
    action =
      "建议每天只设三个任务：一个毕业/工作主线任务，一个身体维护任务，一个副业小任务。完成比完美重要。";
    avoid =
      "避免长时间刷视频、反复算未来、同时开太多战线。焦虑时先做最小动作。";
  }

  const result =
    "现实困惑判断：\n\n" +
    "问题类型：" + problemType + "\n\n" +
    "你的描述：\n" +
    problemText + "\n\n" +
    "判断：\n" +
    analysis + "\n\n" +
    "建议行动：\n" +
    action + "\n\n" +
    "需要避开：\n" +
    avoid + "\n\n" +
    "一句话结论：\n" +
    "先不要追求一次解决所有问题，今天只做一个能推进现实的小动作。";

  document.getElementById("problemResult").innerText = result;
}

function dailyGuide() {
  const word = document.getElementById("word").value.trim();

  if (!word) {
    document.getElementById("dailyResult").innerText = "请先输入一个字。";
    return;
  }

  const guides = [
    {
      title: "稳",
      text: "宜：先稳住节奏，完成一件小事。\n忌：想太多、动太少。\n建议：今天适合做确定性的任务，比如整理资料、推进作业、回复消息。"
    },
    {
      title: "动",
      text: "宜：行动、沟通、发出消息。\n忌：一直等待别人安排。\n建议：今天适合主动联系机会、推进项目、开始练习。"
    },
    {
      title: "学",
      text: "宜：学习新技能，做笔记，跟着教程操作。\n忌：只收藏资料不动手。\n建议：今天适合完成一个小练习，不求完美，只求跑通。"
    },
    {
      title: "财",
      text: "宜：看清现实价值，规划收入路径。\n忌：幻想暴富、冲动消费。\n建议：今天适合分析岗位、整理副业想法、记录成本和收益。"
    },
    {
      title: "火",
      text: "宜：表达、展示、争取机会。\n忌：憋着不说、害怕被评价。\n建议：今天适合发一条内容、练一次表达、主动问一次机会。"
    },
    {
      title: "土",
      text: "宜：搭框架、打基础、做长期积累。\n忌：频繁换方向。\n建议：今天适合把一个想法写成清单或计划。"
    }
  ];

  const index = word.charCodeAt(0) % guides.length;
  const selected = guides[index];

  const result =
    "你输入的字是：「" + word + "」\n\n" +
    "系统取象：" + selected.title + "\n\n" +
    "今日小指引：\n" +
    selected.text + "\n\n" +
    "一句话行动：\n" +
    "今天只完成一件能落地的小事，不要同时开太多战线。";

  document.getElementById("dailyResult").innerText = result;
}
function analyzeElements() {
  const month = Number(document.getElementById("month").value);
  const hour = document.getElementById("hour").value;
  const birthPlace = document.getElementById("birthPlace").value.trim();

  if (!month || !hour || !birthPlace) {
    document.getElementById("elementResult").innerText =
      "请先填写出生月份、出生时辰和出生地点，再生成五行与行业建议。";
    return;
  }

  let monthElement = "";
  let hourElement = "";
  let placeElement = "";
  let mainTendency = "";
  let suitableIndustries = "";
  let unsuitableIndustries = "";
  let actionList = "";

  if (month >= 3 && month <= 5) {
    monthElement = "木";
  } else if (month >= 6 && month <= 8) {
    monthElement = "火";
  } else if (month >= 9 && month <= 11) {
    monthElement = "金";
  } else {
    monthElement = "水";
  }

  if (["巳时", "午时"].includes(hour)) {
    hourElement = "火";
  } else if (["辰时", "戌时", "丑时", "未时"].includes(hour)) {
    hourElement = "土";
  } else if (["申时", "酉时"].includes(hour)) {
    hourElement = "金";
  } else if (["亥时", "子时"].includes(hour)) {
    hourElement = "水";
  } else {
    hourElement = "木";
  }

  if (
    birthPlace.includes("广东") ||
    birthPlace.includes("广州") ||
    birthPlace.includes("深圳") ||
    birthPlace.includes("海南") ||
    birthPlace.includes("福建") ||
    birthPlace.includes("广西")
  ) {
    placeElement = "火";
  } else if (
    birthPlace.includes("陕西") ||
    birthPlace.includes("甘肃") ||
    birthPlace.includes("山西") ||
    birthPlace.includes("河南") ||
    birthPlace.includes("安徽")
  ) {
    placeElement = "土";
  } else if (
    birthPlace.includes("北京") ||
    birthPlace.includes("天津") ||
    birthPlace.includes("河北") ||
    birthPlace.includes("辽宁") ||
    birthPlace.includes("吉林") ||
    birthPlace.includes("黑龙江")
  ) {
    placeElement = "水";
  } else if (
    birthPlace.includes("上海") ||
    birthPlace.includes("江苏") ||
    birthPlace.includes("浙江")
  ) {
    placeElement = "木火";
  } else {
    placeElement = "中性";
  }

  const score = {
    木: 0,
    火: 0,
    土: 0,
    金: 0,
    水: 0
  };

  score[monthElement] += 2;
  score[hourElement] += 1;

  if (placeElement === "木火") {
    score["木"] += 1;
    score["火"] += 1;
  } else if (score[placeElement] !== undefined) {
    score[placeElement] += 1;
  }

  const sorted = Object.entries(score).sort((a, b) => b[1] - a[1]);
  const strongest = sorted[0][0];
  const weakest = sorted[sorted.length - 1][0];

  if (strongest === "金") {
    mainTendency =
      "金气偏重，代表规则、技术、工具、标准、执行、判断。适合走技术实操、工程检测、设备管理、质量控制、项目执行路线。";
  } else if (strongest === "火") {
    mainTendency =
      "火气偏重，代表行动、表达、能量、传播、技术热度。适合走电气、能源、互联网内容、表达展示、项目推进路线。";
  } else if (strongest === "土") {
    mainTendency =
      "土气偏重，代表稳定、承载、管理、系统、积累。适合走工程管理、项目管理、地产基建、供应链、运营管理路线。";
  } else if (strongest === "木") {
    mainTendency =
      "木气偏重，代表成长、学习、教育、策划、内容、连接。适合走教育培训、内容创作、产品策划、咨询服务路线。";
  } else {
    mainTendency =
      "水气偏重，代表信息、思考、流动、研究、数据。适合走数据分析、研究整理、知识库、软件工具、信息服务路线。";
  }

  if (weakest === "火" || weakest === "土") {
    suitableIndustries =
      "建议优先关注：电气测试、能源系统、暖通机电、数据中心、设备运维、工程现场、制造技术、项目管理。";
    unsuitableIndustries =
      "暂不建议长期做：纯文职、纯销售、纯中介、无技术积累岗位、只靠口才画饼的岗位。";
    actionList =
      "1. 优先找能下现场、能学技术的岗位。\n" +
      "2. 面试时重点问培训机制、项目内容、转正标准。\n" +
      "3. 每周积累一个技术知识点，形成自己的工程笔记。\n" +
      "4. 不要只看短期工资，要看三年后能不能形成技术壁垒。";
  } else {
    suitableIndustries =
      "建议优先关注：技术服务、工程支持、内容工具、AI应用、项目执行、数据整理、知识产品。";
    unsuitableIndustries =
      "暂不建议长期做：无门槛重复劳动、没有成长路径、完全靠情绪消耗的岗位。";
    actionList =
      "1. 先做一个可展示的小作品。\n" +
      "2. 把学习内容变成笔记、网页、视频或工具。\n" +
      "3. 用项目倒逼学习，不要只收藏资料。\n" +
      "4. 每天固定推进一个小任务。";
  }

  const result =
    "五行偏向与行业建议：\n\n" +
    "出生月份取象：" + monthElement + "\n" +
    "出生时辰取象：" + hourElement + "\n" +
    "出生地点取象：" + placeElement + "\n\n" +
    "简化五行分布：\n" +
    "木：" + score["木"] + "｜火：" + score["火"] + "｜土：" + score["土"] + "｜金：" + score["金"] + "｜水：" + score["水"] + "\n\n" +
    "当前偏重：" + strongest + "\n" +
    "当前偏弱：" + weakest + "\n\n" +
    "倾向判断：\n" +
    mainTendency + "\n\n" +
    "适合行业：\n" +
    suitableIndustries + "\n\n" +
    "不建议方向：\n" +
    unsuitableIndustries + "\n\n" +
    "现实行动清单：\n" +
    actionList + "\n\n" +
    "说明：\n" +
    "这是 v0.4 的简化规则模型，还不是真正完整八字排盘。后续可以继续加入天干地支、日主强弱、用神判断和大运流年。";

  document.getElementById("elementResult").innerText = result;
}
function analyzeJob() {
  const companyName = document.getElementById("companyName").value.trim();
  const jobName = document.getElementById("jobName").value.trim();
  const jobCity = document.getElementById("jobCity").value.trim();
  const salary = document.getElementById("salary").value.trim();
  const jobType = document.getElementById("jobType").value;
  const travelLevel = document.getElementById("travelLevel").value;
  const feeRisk = document.getElementById("feeRisk").value;
  const jobDesc = document.getElementById("jobDesc").value.trim();

  if (!companyName || !jobName || !jobCity || !salary || !jobType || !travelLevel || !feeRisk || !jobDesc) {
    document.getElementById("jobResult").innerText =
      "请先把公司名称、岗位名称、地点、薪资、岗位性质、出差情况、收费情况和岗位描述填写完整。";
    return;
  }

  let riskScore = 0;
  let fitScore = 0;
  let riskPoints = [];
  let goodPoints = [];
  let hrQuestions = [];

  const fullText = companyName + " " + jobName + " " + jobCity + " " + salary + " " + jobType + " " + travelLevel + " " + feeRisk + " " + jobDesc;

  // 一、收费风险
  if (feeRisk === "有收费") {
    riskScore += 5;
    riskPoints.push("明确存在前期收费，这是高风险信号，重点警惕培训贷、考证费、押金、材料费。");
  } else if (feeRisk === "不确定") {
    riskScore += 2;
    riskPoints.push("前期收费情况不明确，需要继续问清楚是否有培训费、考证费、押金、体检费、服装费等。");
  } else {
    goodPoints.push("目前未发现前期收费信息，这是正面信号。");
  }

  // 二、岗位性质风险
  if (jobType === "劳务派遣") {
    riskScore += 3;
    riskPoints.push("岗位性质为劳务派遣，需要确认合同主体、社保主体、转正机会和后续发展空间。");
  } else if (jobType === "不确定") {
    riskScore += 2;
    riskPoints.push("岗位性质不明确，需要确认是正式劳动合同、实习协议，还是第三方派遣。");
  } else if (jobType === "正式岗") {
    fitScore += 2;
    goodPoints.push("岗位为正式岗，稳定性相对更强。");
  } else if (jobType === "实习岗") {
    fitScore += 1;
    riskPoints.push("岗位是实习岗，不等于正式 offer，需要重点确认转正标准和转正通过率。");
  }

  // 三、岗位是否实操
  const practicalKeywords = ["现场", "测试", "工程师", "项目", "电气", "暖通", "机电", "设备", "运维", "调试", "检测", "数据中心", "图纸", "施工", "报告"];
  const practicalHits = practicalKeywords.filter(word => fullText.includes(word));

  if (practicalHits.length >= 3) {
    fitScore += 3;
    goodPoints.push("岗位描述中出现多个技术实操关键词：" + practicalHits.join("、") + "。说明它不是纯文职岗位，具备项目和技术积累价值。");
  } else if (practicalHits.length >= 1) {
    fitScore += 1;
    goodPoints.push("岗位中有一定技术或现场属性，但还需要进一步确认具体工作内容。");
  } else {
    riskScore += 2;
    riskPoints.push("岗位描述中缺少明显技术实操内容，可能偏文职、销售、客服或杂务。");
  }

  // 四、常见招聘陷阱关键词
  const trapKeywords = ["培训贷", "贷款", "先交钱", "押金", "保证赚钱", "月入过万", "无经验高薪", "包过", "考证费", "挂靠", "刷流水", "兼职刷单"];
  const trapHits = trapKeywords.filter(word => fullText.includes(word));

  if (trapHits.length > 0) {
    riskScore += 5;
    riskPoints.push("发现高危关键词：" + trapHits.join("、") + "。这类信息需要高度警惕。");
  }

  // 五、出差判断
  if (travelLevel === "频繁出差") {
    fitScore += 1;
    riskScore += 1;
    goodPoints.push("频繁出差说明岗位可能接触真实项目现场，有成长价值。");
    riskPoints.push("频繁出差也意味着生活不稳定，对身体状态、交通适应能力和长期恋爱关系有压力。");
  } else if (travelLevel === "偶尔出差") {
    fitScore += 1;
    goodPoints.push("偶尔出差相对平衡，既能接触现场，也不会过度消耗生活稳定性。");
  } else if (travelLevel === "不确定") {
    riskScore += 1;
    riskPoints.push("出差频率不明确，需要继续问清楚每月出差天数、交通方式、住宿和补贴。");
  }

  // 六、地点与命理方向的简化匹配
  let locationAdvice = "";

  if (
    jobCity.includes("广州") ||
    jobCity.includes("深圳") ||
    jobCity.includes("东莞") ||
    jobCity.includes("佛山") ||
    jobCity.includes("珠海") ||
    jobCity.includes("厦门") ||
    jobCity.includes("福州") ||
    jobCity.includes("海南")
  ) {
    fitScore += 2;
    locationAdvice = "工作地点偏南方，按你的命理取象，南方火气较重，有利于补你需要的火。";
  } else if (
    jobCity.includes("西安") ||
    jobCity.includes("陕西") ||
    jobCity.includes("河南") ||
    jobCity.includes("安徽") ||
    jobCity.includes("山西") ||
    jobCity.includes("甘肃")
  ) {
    fitScore += 1;
    locationAdvice = "工作地点偏土象区域，稳定性较强，也能补一部分土，但火性不如南方明显。";
  } else if (
    jobCity.includes("上海") ||
    jobCity.includes("杭州") ||
    jobCity.includes("苏州") ||
    jobCity.includes("无锡") ||
    jobCity.includes("南京") ||
    jobCity.includes("宁波")
  ) {
    fitScore += 2;
    locationAdvice = "工作地点在长三角，产业机会较多，技术、制造、项目资源更集中，现实发展价值较高。";
  } else {
    locationAdvice = "工作地点暂未形成明显命理取象优势，需要结合岗位内容判断。";
  }

  // 七、建议追问 HR 的问题
  hrQuestions.push("1. 劳动合同或实习协议的签约主体是哪家公司？是否与招聘公司一致？");
  hrQuestions.push("2. 是否存在任何前期费用，包括培训费、考证费、押金、服装费、体检费？");
  hrQuestions.push("3. 这个岗位每天/每周具体做什么？是否真正参与项目现场、测试、图纸核对或技术报告？");
  hrQuestions.push("4. 如果是实习岗，转正标准是什么？一般转正通过率是多少？");
  hrQuestions.push("5. 出差频率、交通方式、住宿、餐补、出差补贴分别怎么安排？");
  hrQuestions.push("6. 未来发展路径是技术序列、项目序列，还是管理序列？");

  // 八、最终判断
  let finalDecision = "";
  let decisionLevel = "";

  if (riskScore >= 6 || feeRisk === "有收费" || trapHits.length > 0) {
    decisionLevel = "高风险";
    finalDecision =
      "建议：谨慎或放弃。这个岗位存在明显风险点，尤其是收费、派遣、岗位不清晰或高危关键词。如果 HR 回避关键问题，不建议继续推进。";
  } else if (riskScore >= 3 && fitScore < 4) {
    decisionLevel = "谨慎推进";
    finalDecision =
      "建议：暂时不要拒绝，但必须继续问清合同主体、费用、转正、出差和真实工作内容。信息没问清之前，不要承诺入职。";
  } else if (fitScore >= 5 && riskScore <= 3) {
    decisionLevel = "可重点推进";
    finalDecision =
      "建议：可以继续推进面试。岗位具备技术实操、项目经验或地点匹配优势，但仍要把合同、薪资、转正、出差补贴问清楚。";
  } else {
    decisionLevel = "一般可聊";
    finalDecision =
      "建议：可以继续了解，但不作为唯一选择。同步保留其他岗位，避免把希望押在一个机会。";
  }

  const result =
    "招聘岗位分析结果：\n\n" +
    "公司名称：" + companyName + "\n" +
    "岗位名称：" + jobName + "\n" +
    "工作地点：" + jobCity + "\n" +
    "薪资待遇：" + salary + "\n" +
    "岗位性质：" + jobType + "\n" +
    "出差情况：" + travelLevel + "\n" +
    "收费情况：" + feeRisk + "\n\n" +

    "一、风险评分：" + riskScore + "\n" +
    "二、适配评分：" + fitScore + "\n" +
    "三、判断等级：" + decisionLevel + "\n\n" +

    "命理与地点判断：\n" +
    locationAdvice + "\n\n" +

    "正面信号：\n" +
    (goodPoints.length > 0 ? goodPoints.join("\n") : "暂未发现明显正面信号。") + "\n\n" +

    "风险点：\n" +
    (riskPoints.length > 0 ? riskPoints.join("\n") : "暂未发现明显风险点。") + "\n\n" +

    "建议追问 HR：\n" +
    hrQuestions.join("\n") + "\n\n" +

    "最终建议：\n" +
    finalDecision + "\n\n" +

    "说明：\n" +
    "这是 v0.5 的岗位初筛模型，不能代替工商信息查询、合同审核和真实面试判断。涉及交钱、证书、贷款、押金、挂靠，一律优先按高风险处理。";

  document.getElementById("jobResult").innerText = result;
}
let jobRecords = JSON.parse(localStorage.getItem("jobRecords")) || [];

window.addEventListener("DOMContentLoaded", function () {
  renderJobRecords();
});

function saveJobRecord() {
  const companyName = document.getElementById("companyName").value.trim();
  const jobName = document.getElementById("jobName").value.trim();
  const jobCity = document.getElementById("jobCity").value.trim();
  const salary = document.getElementById("salary").value.trim();
  const jobType = document.getElementById("jobType").value;
  const travelLevel = document.getElementById("travelLevel").value;
  const feeRisk = document.getElementById("feeRisk").value;
  const jobResult = document.getElementById("jobResult").innerText;

  if (!companyName || !jobName || !jobCity || !salary || !jobType || !travelLevel || !feeRisk) {
    alert("请先填写岗位信息，并生成岗位分析后再保存。");
    return;
  }

  if (!jobResult || jobResult.includes("招聘岗位分析结果会显示在这里")) {
    alert("请先点击“生成岗位分析”，再保存本次岗位记录。");
    return;
  }

  let decisionLevel = "未识别";

  if (jobResult.includes("判断等级：高风险")) {
    decisionLevel = "高风险";
  } else if (jobResult.includes("判断等级：谨慎推进")) {
    decisionLevel = "谨慎推进";
  } else if (jobResult.includes("判断等级：可重点推进")) {
    decisionLevel = "可重点推进";
  } else if (jobResult.includes("判断等级：一般可聊")) {
    decisionLevel = "一般可聊";
  }

  const record = {
    companyName,
    jobName,
    jobCity,
    salary,
    jobType,
    travelLevel,
    feeRisk,
    decisionLevel,
    time: new Date().toLocaleString()
  };

  jobRecords.push(record);
  localStorage.setItem("jobRecords", JSON.stringify(jobRecords));
  renderJobRecords();

  alert("岗位记录已保存。刷新网页后仍会保留。");
}

function renderJobRecords() {
  const list = document.getElementById("jobRecordList");

  if (!list) {
    return;
  }

  if (jobRecords.length === 0) {
    list.innerText = "暂无岗位记录。";
    return;
  }

  list.innerHTML = "";

  jobRecords.forEach((record, index) => {
    const item = document.createElement("div");
    item.className = "record-item";

    item.innerHTML =
      "<strong>" + (index + 1) + ". " + record.companyName + "</strong><br>" +
      "岗位：" + record.jobName + "<br>" +
      "地点：" + record.jobCity + "｜薪资：" + record.salary + "<br>" +
      "性质：" + record.jobType + "｜出差：" + record.travelLevel + "｜收费：" + record.feeRisk +
      "<div class='record-decision'>判断等级：" + record.decisionLevel + "</div>" +
      "<div class='record-meta'>保存时间：" + record.time + "</div>" +
      "<button onclick='deleteJobRecord(" + index + ")'>删除这条记录</button>";

    list.appendChild(item);
  });
}

function deleteJobRecord(index) {
  const confirmDelete = confirm("确定要删除这条岗位记录吗？");

  if (!confirmDelete) {
    return;
  }

  jobRecords.splice(index, 1);
  localStorage.setItem("jobRecords", JSON.stringify(jobRecords));
  renderJobRecords();
}

function clearJobRecords() {
  const confirmClear = confirm("确定要清空全部岗位记录吗？这个操作不能撤回。");

  if (!confirmClear) {
    return;
  }

  jobRecords = [];
  localStorage.removeItem("jobRecords");
  renderJobRecords();
}