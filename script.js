const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyUvMZuVtRmIhQzX495UOYx_yq2dF5_2LH5UIm1Bg7Xx4lBqEIlcGeMT7M7Ow0R6A/exec";

const CAREER_OPTIONS = [
  "일반형",
  "과학고등학교 희망",
  "외국어고등학교 희망",
  "예술고등학교 희망",
  "체육고등학교 희망",
  "특성화고등학교 희망",
  "자율형사립고 희망",
  "진로 미정",
];

const AVOID_RULES = [
  ["이해함", "교사가 직접 관찰하기 어려운 내면 상태로 보일 수 있음", "활동 결과나 산출물 중심으로 바꾸기"],
  ["파악함", "인지 상태를 단정하는 표현으로 보일 수 있음", "분석한 내용이나 근거 제시 방식으로 바꾸기"],
  ["돋보임", "평가자의 인상에 가까워 구체성이 낮음", "구체적 수행 장면과 산출물 특징으로 바꾸기"],
  ["성실함", "태도 평가가 추상적으로 보일 수 있음", "과제 수행 과정이나 제출물 관리 방식으로 바꾸기"],
  ["적극적으로 참여함", "구체적 행동이 드러나지 않음", "발언, 역할, 자료 정리, 질문 등 관찰 가능한 행동으로 바꾸기"],
  ["노력함", "노력의 내용과 변화가 드러나지 않음", "보완한 부분이나 반복 수행 과정을 제시하기"],
  ["보임", "문장 끝에서 반복되면 표현이 단조로워짐", "관찰 가능한 행동을 직접 서술하기"],
  ["우수함", "비교·서열화 표현으로 읽힐 수 있음", "수행한 내용과 결과의 특징으로 바꾸기"],
  ["뛰어남", "과장되거나 비교 중심 표현으로 보일 수 있음", "구체적 근거를 담은 표현으로 바꾸기"],
  ["훌륭함", "평가 인상 중심 표현으로 보일 수 있음", "산출물의 완성도나 개선 과정을 제시하기"],
  ["열심히 함", "관찰 가능한 행동이 부족함", "준비, 수행, 보완 과정을 구체화하기"],
  ["관심이 많음", "내면 상태 추정으로 보일 수 있음", "질문, 자료 탐색, 선택 주제 등으로 바꾸기"],
  ["태도가 좋음", "평가 기준이 모호함", "경청, 협력, 역할 수행 등 구체적 행동으로 바꾸기"],
];

const SAMPLE_BATCH = {
  subject: "국어",
  grade: "1학년",
  units:
    "깊이 감상하고 넓게 표현하기, 상호 작용적 매체를 분석하기, 글 속에 숨은 생각 찾기, 실마리를 따라가며 듣기, 단어가 만들어지는 원리, 우리 주변의 다양한 어휘, 문학으로 성장하는 우리, 진솔하게 그린 나의 마음",
  standards: [
    "화자의 의도와 관점을 추론하며 듣는다.",
    "소통 맥락과 수용자 참여 양상을 고려하여 상호 작용적 매체를 분석한다.",
    "단어의 짜임을 분석하여 새말 형성의 원리를 이해한다.",
    "세대·분야·매체에 따른 어휘의 양상과 쓰임을 분석하고 다양한 집단과 사회의 언어에 관용적 태도를 지닌다.",
    "운율, 비유, 상징의 특성과 효과에 유의하며 작품을 감상하고 창작한다.",
    "인간의 성장을 다룬 작품을 읽으며 문학의 가치를 내면화한다.",
    "자신의 삶과 경험을 바탕으로 정서를 진솔하게 표현하는 글을 쓴다.",
    "독자의 배경지식과 글에 나타난 정보 등을 활용하여 글에 드러나지 않은 의도나 관점을 추론하며 읽는다.",
  ],
  activities:
    "비유와 상징을 활용하여 시 창작하기, 상호 작용적 매체의 소통 맥락과 소통 방식 분석하기, 상호 작용적 매체의 특성 비교하기, 글에 나타난 정보와 배경지식을 활용하여 추론하기, 언어적 표현·비언어적 표현·준언어적 표현·상황 맥락을 바탕으로 발화 의도 추론하기, 단어의 짜임에 대한 이해를 바탕으로 자연과 관련된 새말 만들기, 상황과 대상에 맞는 어휘로 글 바꿔 쓰기, 장면에 나타난 인물의 행동과 대사를 바탕으로 인물의 특징 정리하기, 작품을 읽고 새롭게 알게 된 점·아름다움과 감동을 느낀 장면·가치 있다고 생각한 내용 정리하기",
  students: [
    {
      number: "1",
      level: "하",
      features: "동료의 의견을 수용하며 교과 활동에 무리 없이 참여하는 태도를 보임.",
      individualActivity: "",
      interest: "미정",
      careerOption: "일반형",
    },
    {
      number: "2",
      level: "상",
      features: "동료의 의견을 수용하며 교과 활동에 무리 없이 참여하는 태도를 보임.",
      individualActivity: "",
      interest: "미정",
      careerOption: "일반형",
    },
    {
      number: "3",
      level: "중",
      features: "동료의 의견을 수용하며 교과 활동에 무리 없이 참여하는 태도를 보임.",
      individualActivity: "",
      interest: "미정",
      careerOption: "일반형",
    },
  ],
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

let batchResultsState = [];
let batchSortMode = "번호순";
let lastSingleIssues = [];
let lastCheckIssues = [];

document.addEventListener("DOMContentLoaded", init);

function init() {
  populateCareerSelects();
  addSinglePairs(3);
  addBatchStandards(3);
  addStudentRows(5);
  bindTabs();
  bindSingle();
  bindBatch();
  bindCheck();
}

function bindTabs() {
  $$(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".tab-button").forEach((item) => item.classList.remove("active"));
      $$(".tab-panel").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      $(`#tab-${button.dataset.tab}`).classList.add("active");
    });
  });
}

function bindSingle() {
  $("#singleAddOne").addEventListener("click", () => addSinglePairs(1));
  $("#singleAddMany").addEventListener("click", () => addSinglePairs(getPositiveNumber("#singleAddCount", 1)));
  $("#singleGenerate").addEventListener("click", () => {
    withButtonLoading("#singleGenerate", "생성 중", generateSingle);
  });
  $("#singleCheck").addEventListener("click", () => {
    lastSingleIssues = runLocalCheck($("#singleResult").value);
    renderIssues("#singleIssues", lastSingleIssues);
  });
  $("#singleRevise").addEventListener("click", () => {
    withButtonLoading("#singleRevise", "수정 중", reviseSingle);
  });
  $("#singleCopy").addEventListener("click", () => copyText($("#singleResult").value, "#singleCopy"));
  $("#singleReset").addEventListener("click", resetSingle);
}

function bindBatch() {
  $("#batchStandardAddOne").addEventListener("click", () => addBatchStandards(1));
  $("#batchStandardAddMany").addEventListener("click", () => addBatchStandards(getPositiveNumber("#batchStandardAddCount", 1)));
  $("#addStudentOne").addEventListener("click", () => addStudentRows(1));
  $("#addStudentFive").addEventListener("click", () => addStudentRows(5));
  $("#removeEmptyStudents").addEventListener("click", removeEmptyStudentRows);
  $("#applyPaste").addEventListener("click", applyPastedStudents);
  $("#loadSample").addEventListener("click", loadSampleBatch);
  $("#batchGenerate").addEventListener("click", () => {
    withButtonLoading("#batchGenerate", "생성 중", generateBatch);
  });
  $("#batchCopyAll").addEventListener("click", () => copyText(formatAllBatchResults(), "#batchCopyAll"));
  $("#viewByLevel").addEventListener("click", () => {
    batchSortMode = "수준별 묶기";
    $("#batchSort").value = batchSortMode;
    renderBatchResults();
  });
  $("#viewByNumber").addEventListener("click", () => {
    batchSortMode = "번호순";
    $("#batchSort").value = batchSortMode;
    renderBatchResults();
  });
  $("#batchSort").addEventListener("change", (event) => {
    batchSortMode = event.target.value;
    renderBatchResults();
  });
  $("#batchDuplicateCheck").addEventListener("click", runDuplicateCheck);
  $("#batchReset").addEventListener("click", resetBatch);
}

function bindCheck() {
  $("#checkRun").addEventListener("click", () => {
    lastCheckIssues = runLocalCheck($("#checkText").value);
    renderIssues("#checkIssues", lastCheckIssues);
  });
  $("#checkRevise").addEventListener("click", () => {
    withButtonLoading("#checkRevise", "수정 중", reviseCheckText);
  });
  $("#checkCopy").addEventListener("click", () => {
    const text = $("#checkRevised").value.trim() || $("#checkText").value;
    copyText(text, "#checkCopy");
  });
}

function populateCareerSelects() {
  const html = CAREER_OPTIONS.map((option) => `<option>${escapeHtml(option)}</option>`).join("");
  $("#singleCareer").innerHTML = html;
}

function addSinglePairs(count) {
  for (let index = 0; index < count; index += 1) {
    $("#singlePairs").appendChild(createSinglePair());
  }
}

function createSinglePair(standard = "", activity = "") {
  const row = document.createElement("div");
  row.className = "pair-row";
  row.innerHTML = `
    <label>
      성취기준
      <textarea class="single-standard" rows="3" placeholder="예) [9국03-05] 주장하는 글을 쓰며 타당한 근거를 들어 자신의 의견을 표현한다."></textarea>
    </label>
    <label>
      관련 활동
      <textarea class="single-activity" rows="3" placeholder="예) 교실 내 간식 섭취 허용 여부를 주제로 주장하는 글을 작성함."></textarea>
    </label>
    <button class="danger" type="button">삭제</button>
  `;
  $(".single-standard", row).value = standard;
  $(".single-activity", row).value = activity;
  $("button", row).addEventListener("click", () => row.remove());
  return row;
}

function addBatchStandards(count, values = []) {
  for (let index = 0; index < count; index += 1) {
    $("#batchStandards").appendChild(createBatchStandard(values[index] || ""));
  }
}

function createBatchStandard(value = "") {
  const row = document.createElement("div");
  row.className = "standard-row";
  row.innerHTML = `
    <label>
      성취기준
      <textarea class="batch-standard" rows="2" placeholder="예) 운율, 비유, 상징의 특성과 효과에 유의하며 작품을 감상하고 창작한다."></textarea>
    </label>
    <button class="danger" type="button">삭제</button>
  `;
  $(".batch-standard", row).value = value;
  $("button", row).addEventListener("click", () => row.remove());
  return row;
}

function addStudentRows(count, rows = []) {
  for (let index = 0; index < count; index += 1) {
    $("#studentsBody").appendChild(createStudentRow(rows[index] || {}));
  }
}

function createStudentRow(data = {}) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td class="col-number"><input class="student-number" type="text"></td>
    <td class="col-level">
      <select class="student-level">
        <option>상</option>
        <option selected>중</option>
        <option>하</option>
      </select>
    </td>
    <td><textarea class="student-features" rows="3" placeholder="학생 특징"></textarea></td>
    <td><textarea class="student-activity" rows="3" placeholder="개별 활동 예시"></textarea></td>
    <td><textarea class="student-interest" rows="3" placeholder="진로/관심"></textarea></td>
    <td class="col-career"><select class="student-career"></select></td>
    <td class="col-action"><button class="danger" type="button">삭제</button></td>
  `;
  const rowNumber = data.number || String($$("#studentsBody tr").length + 1);
  $(".student-number", row).value = rowNumber;
  $(".student-level", row).value = data.level || "중";
  $(".student-features", row).value = data.features || "";
  $(".student-activity", row).value = data.individualActivity || "";
  $(".student-interest", row).value = data.interest || "";
  $(".student-career", row).innerHTML = CAREER_OPTIONS.map((option) => `<option>${escapeHtml(option)}</option>`).join("");
  $(".student-career", row).value = normalizeCareerOption(data.careerOption || "일반형");
  $("button", row).addEventListener("click", () => row.remove());
  return row;
}

async function generateSingle() {
  const payload = collectSinglePayload();
  const data = await postToGas("single", payload);
  $("#singleResult").value = data.text || "";
  lastSingleIssues = [];
  $("#singleIssues").innerHTML = "";
}

async function reviseSingle() {
  const text = $("#singleResult").value.trim();
  if (!text) throw new Error("수정할 결과 문장이 없습니다.");
  if (!lastSingleIssues.length) {
    lastSingleIssues = runLocalCheck(text);
    renderIssues("#singleIssues", lastSingleIssues);
  }
  const data = await postToGas("revise", {
    text,
    issues: lastSingleIssues,
    purpose: "single",
  });
  $("#singleResult").value = data.text || "";
}

function collectSinglePayload() {
  const studentFeatures = $("#singleStudentFeatures").value.trim();
  const achievements = $$("#singlePairs .pair-row")
    .map((row) => ({
      standard: $(".single-standard", row).value.trim(),
      activity: $(".single-activity", row).value.trim(),
    }))
    .filter((item) => item.standard || item.activity);

  if (!studentFeatures) throw new Error("학생 특징을 입력하세요.");
  if (!achievements.some((item) => item.standard)) throw new Error("성취기준을 하나 이상 입력하세요.");

  return {
    studentFeatures,
    achievements,
    careerOption: $("#singleCareer").value,
    options: {
      length: $("#singleLength").value,
      style: $("#singleStyle").value,
      focus: $("#singleFocus").value,
    },
  };
}

async function generateBatch() {
  const payload = collectBatchPayload();
  const students = payload.students;
  const batchSize = Number($("#batchSize").value);
  const chunks = chunkArray(students, batchSize);
  const warnings = [];
  batchResultsState = [];
  renderBatchResults();

  for (let index = 0; index < chunks.length; index += 1) {
    const chunk = chunks[index];
    setBatchStatus(`${index + 1}/${chunks.length} 묶음 생성 중입니다. (${chunk.length}명)`);
    const data = await postToGas("batch", {
      ...payload,
      students: chunk,
    });
    if (data.warning) warnings.push(data.warning);
    const results = Array.isArray(data.results) ? data.results : [];
    mergeBatchResults(results, chunk);
    const missing = findMissingNumbers(chunk, results);
    if (missing.length) warnings.push(`누락된 학생 번호: ${missing.join(", ")}`);
    renderBatchResults();
  }

  setBatchStatus(`일괄 생성 완료: ${batchResultsState.length}명${warnings.length ? ` / ${warnings.join(" / ")}` : ""}`);
}

function collectBatchPayload() {
  const common = {
    subject: $("#batchSubject").value.trim() || "국어",
    grade: $("#batchGrade").value.trim() || "1학년",
    units: $("#batchUnits").value.trim(),
  };
  const standards = $$("#batchStandards .batch-standard")
    .map((item) => item.value.trim())
    .filter(Boolean);
  const activities = $("#batchActivities").value.trim();
  const students = collectStudentRows();

  if (!common.units) throw new Error("대단원 영역을 입력하세요.");
  if (!standards.length) throw new Error("성취기준 풀을 하나 이상 입력하세요.");
  if (!activities) throw new Error("수업 활동 풀을 입력하세요.");
  if (!students.length) throw new Error("학생별 정보를 한 명 이상 입력하세요.");
  if (students.length > 50) throw new Error("학생 수는 한 번에 50명을 초과할 수 없습니다.");

  return {
    common,
    standards,
    activities,
    students,
    options: {
      length: $("#batchLength").value,
      variety: $("#batchVariety").value,
      careerWeight: $("#batchCareerWeight").value,
      sort: $("#batchSort").value,
    },
  };
}

function collectStudentRows() {
  return $$("#studentsBody tr")
    .map((row, index) => {
      const student = {
        number: $(".student-number", row).value.trim() || String(index + 1),
        level: $(".student-level", row).value,
        features: $(".student-features", row).value.trim(),
        individualActivity: $(".student-activity", row).value.trim(),
        interest: $(".student-interest", row).value.trim(),
        careerOption: $(".student-career", row).value,
      };
      const hasText = student.number || student.features || student.individualActivity || student.interest;
      return hasText ? student : null;
    })
    .filter(Boolean);
}

function mergeBatchResults(results, requestedStudents) {
  const studentMap = new Map(requestedStudents.map((student) => [String(student.number), student]));
  results.forEach((result) => {
    const number = String(result.number || "").trim();
    if (!number) return;
    const original = studentMap.get(number) || {};
    const item = {
      number,
      level: result.level || original.level || "",
      text: result.text || "",
      duplicateLevel: "",
    };
    const existingIndex = batchResultsState.findIndex((row) => String(row.number) === number);
    if (existingIndex >= 0) batchResultsState.splice(existingIndex, 1, item);
    else batchResultsState.push(item);
  });
}

function renderBatchResults() {
  const container = $("#batchResults");
  container.innerHTML = "";
  const sorted = sortBatchResults(batchResultsState);
  sorted.forEach((item) => {
    const card = document.createElement("article");
    card.className = "result-card";
    if (item.duplicateLevel === "중복 주의") card.classList.add("duplicate-warning");
    card.dataset.number = item.number;
    const duplicateBadge = item.duplicateLevel
      ? `<span class="badge ${item.duplicateLevel === "중복 주의" ? "warn" : "good"}">${escapeHtml(item.duplicateLevel)}</span>`
      : "";
    card.innerHTML = `
      <div class="result-card-header">
        <div>
          <h3>${escapeHtml(item.number)}번</h3>
          <div class="result-meta">학업수준: ${escapeHtml(item.level || "-")}</div>
        </div>
        ${duplicateBadge}
      </div>
      <textarea rows="7">${escapeHtml(item.text || "")}</textarea>
      <div class="card-actions">
        <button class="secondary copy-card" type="button">복사</button>
        <button class="secondary regen-card" data-action="same" type="button">이 학생만 다시 생성</button>
        <button class="secondary regen-card" data-action="shorter" type="button">짧게</button>
        <button class="secondary regen-card" data-action="specific" type="button">더 구체적으로</button>
        <button class="secondary regen-card" data-action="structure" type="button">문장 구조 바꾸기</button>
      </div>
    `;
    $("textarea", card).addEventListener("input", (event) => {
      const target = batchResultsState.find((row) => String(row.number) === String(item.number));
      if (target) target.text = event.target.value;
    });
    $(".copy-card", card).addEventListener("click", () => copyText($("textarea", card).value, $(".copy-card", card)));
    $$(".regen-card", card).forEach((button) => {
      button.addEventListener("click", () => regenerateOne(item.number, button.dataset.action, button));
    });
    container.appendChild(card);
  });
}

async function regenerateOne(number, action, button) {
  await withButtonElementLoading(button, "요청 중", async () => {
    const payload = collectBatchPayload();
    const currentResult = batchResultsState.find((item) => String(item.number) === String(number));
    const student = payload.students.find((item) => String(item.number) === String(number));
    if (!student) throw new Error(`${number}번 학생 정보를 찾을 수 없습니다.`);
    const data = await postToGas("regenerateOne", {
      ...payload,
      student,
      previousText: currentResult ? currentResult.text : "",
      action,
    });
    mergeBatchResults([data], [student]);
    renderBatchResults();
  });
}

function runDuplicateCheck() {
  if (!batchResultsState.length) {
    $("#duplicateReport").innerHTML = `<div class="issue-item">점검할 일괄 생성 결과가 없습니다.</div>`;
    return;
  }
  const analysis = analyzeDuplicates(batchResultsState);
  batchResultsState = batchResultsState.map((item) => ({
    ...item,
    duplicateLevel: analysis.warningNumbers.has(String(item.number))
      ? "중복 주의"
      : analysis.mediumNumbers.has(String(item.number))
        ? "중복 보통"
        : "중복 낮음",
  }));
  renderDuplicateReport(analysis);
  renderBatchResults();
}

function analyzeDuplicates(results) {
  const phraseMap = new Map();
  const endingMap = new Map();
  const warningNumbers = new Set();
  const mediumNumbers = new Set();
  const overusedPhrases = ["활동을 수행함", "내용을 정리함", "의견을 제시함", "참여하는 태도", "수업 활동"];

  results.forEach((result) => {
    const number = String(result.number);
    const text = (result.text || "").replace(/\s+/g, "");
    const seen = new Set();
    for (let index = 0; index <= text.length - 8; index += 1) {
      const phrase = text.slice(index, index + 8);
      if (!/[가-힣A-Za-z0-9]/.test(phrase)) continue;
      seen.add(phrase);
    }
    seen.forEach((phrase) => {
      if (!phraseMap.has(phrase)) phraseMap.set(phrase, new Set());
      phraseMap.get(phrase).add(number);
    });

    const ending = getEnding(result.text || "");
    if (ending) {
      if (!endingMap.has(ending)) endingMap.set(ending, new Set());
      endingMap.get(ending).add(number);
    }
  });

  const repeatedPhrases = Array.from(phraseMap.entries())
    .filter(([, numbers]) => numbers.size >= 2)
    .slice(0, 12)
    .map(([phrase, numbers]) => ({ phrase, numbers: Array.from(numbers) }));

  repeatedPhrases.forEach((item) => item.numbers.forEach((number) => mediumNumbers.add(number)));

  const repeatedEndings = Array.from(endingMap.entries())
    .filter(([, numbers]) => numbers.size >= 3)
    .map(([ending, numbers]) => ({ ending, numbers: Array.from(numbers) }));

  repeatedEndings.forEach((item) => item.numbers.forEach((number) => warningNumbers.add(number)));

  const overused = overusedPhrases
    .map((phrase) => ({
      phrase,
      numbers: results.filter((result) => (result.text || "").includes(phrase)).map((result) => String(result.number)),
    }))
    .filter((item) => item.numbers.length >= 3);

  overused.forEach((item) => item.numbers.forEach((number) => warningNumbers.add(number)));

  if (repeatedPhrases.length >= Math.max(4, results.length)) {
    repeatedPhrases.forEach((item) => item.numbers.forEach((number) => warningNumbers.add(number)));
  }

  warningNumbers.forEach((number) => mediumNumbers.delete(number));

  return {
    repeatedPhrases,
    repeatedEndings,
    overused,
    warningNumbers,
    mediumNumbers,
    level: warningNumbers.size ? "중복 주의" : mediumNumbers.size ? "중복 보통" : "중복 낮음",
  };
}

function renderDuplicateReport(analysis) {
  const report = $("#duplicateReport");
  const parts = [`<div class="issue-item"><strong>전체 판정:</strong> ${escapeHtml(analysis.level)}</div>`];
  if (analysis.repeatedPhrases.length) {
    parts.push(
      `<div class="issue-item"><strong>8자 이상 반복 어구:</strong> ${analysis.repeatedPhrases
        .slice(0, 6)
        .map((item) => `${escapeHtml(item.phrase)} (${item.numbers.join(", ")}번)`)
        .join(" / ")}</div>`,
    );
  }
  if (analysis.repeatedEndings.length) {
    parts.push(
      `<div class="issue-item"><strong>반복 마무리:</strong> ${analysis.repeatedEndings
        .map((item) => `${escapeHtml(item.ending)} (${item.numbers.join(", ")}번)`)
        .join(" / ")}</div>`,
    );
  }
  if (analysis.overused.length) {
    parts.push(
      `<div class="issue-item"><strong>과다 반복 표현:</strong> ${analysis.overused
        .map((item) => `${escapeHtml(item.phrase)} (${item.numbers.join(", ")}번)`)
        .join(" / ")}</div>`,
    );
  }
  if (parts.length === 1) parts.push(`<div class="issue-empty">중복도가 낮습니다.</div>`);
  report.innerHTML = parts.join("");
}

async function reviseCheckText() {
  const text = $("#checkText").value.trim();
  if (!text) throw new Error("수정할 문장을 입력하세요.");
  if (!lastCheckIssues.length) {
    lastCheckIssues = runLocalCheck(text);
    renderIssues("#checkIssues", lastCheckIssues);
  }
  const data = await postToGas("revise", {
    text,
    issues: lastCheckIssues,
    purpose: "check",
  });
  $("#checkRevised").value = data.text || "";
}

function runLocalCheck(text) {
  const trimmed = text.trim();
  if (!trimmed) return [];
  return AVOID_RULES.filter(([word]) => trimmed.includes(word)).map(([word, reason, suggestion]) => ({
    word,
    reason,
    suggestion,
    example: `${word} 대신 관찰 가능한 행동, 산출물, 수행 과정을 드러내는 표현으로 조정하세요.`,
  }));
}

function renderIssues(selector, issues) {
  const container = $(selector);
  if (!issues.length) {
    container.innerHTML = `<div class="issue-empty">현재 기준에서 지양 표현이 발견되지 않았습니다.</div>`;
    return;
  }
  container.innerHTML = issues
    .map(
      (issue) => `
        <div class="issue-item">
          <strong>발견 표현:</strong> ${escapeHtml(issue.word)}<br>
          <strong>이유:</strong> ${escapeHtml(issue.reason)}<br>
          <strong>대체 방향:</strong> ${escapeHtml(issue.suggestion)}<br>
          <strong>수정 예시:</strong> ${escapeHtml(issue.example || "")}
        </div>
      `,
    )
    .join("");
}

function applyPastedStudents() {
  const rows = $("#pasteArea").value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (!rows.length) {
    alert("붙여넣을 표 데이터가 없습니다.");
    return;
  }
  const dataRows = looksLikeHeader(rows[0]) ? rows.slice(1) : rows;
  const students = dataRows
    .map((line) => line.split("\t"))
    .filter((cells) => cells.some((cell) => cell.trim()))
    .map((cells, index) => ({
      number: (cells[0] || String(index + 1)).trim(),
      level: normalizeLevel(cells[1] || "중"),
      features: (cells[2] || "").trim(),
      individualActivity: (cells[3] || "").trim(),
      interest: (cells[4] || "").trim(),
      careerOption: normalizeCareerOption(cells[5] || "일반형"),
    }));
  if (!students.length) {
    alert("반영할 학생 데이터가 없습니다.");
    return;
  }
  setStudentRows(students);
}

function loadSampleBatch() {
  $("#batchSubject").value = SAMPLE_BATCH.subject;
  $("#batchGrade").value = SAMPLE_BATCH.grade;
  $("#batchUnits").value = SAMPLE_BATCH.units;
  $("#batchActivities").value = SAMPLE_BATCH.activities;
  $("#batchStandards").innerHTML = "";
  addBatchStandards(SAMPLE_BATCH.standards.length, SAMPLE_BATCH.standards);
  setStudentRows(SAMPLE_BATCH.students);
  $("#pasteArea").value = [
    "번호\t학업수준\t학생특징\t개별활동예시\t진로및관심사\t진학옵션",
    ...SAMPLE_BATCH.students.map((student) =>
      [student.number, student.level, student.features, student.individualActivity, student.interest, student.careerOption].join("\t"),
    ),
  ].join("\n");
}

function setStudentRows(students) {
  $("#studentsBody").innerHTML = "";
  students.forEach((student) => $("#studentsBody").appendChild(createStudentRow(student)));
}

function removeEmptyStudentRows() {
  $$("#studentsBody tr").forEach((row) => {
    const hasText = [
      $(".student-features", row).value,
      $(".student-activity", row).value,
      $(".student-interest", row).value,
    ].some((value) => value.trim());
    if (!hasText) row.remove();
  });
  if (!$$("#studentsBody tr").length) addStudentRows(1);
}

function resetSingle() {
  $("#singleStudentFeatures").value = "";
  $("#singlePairs").innerHTML = "";
  addSinglePairs(3);
  $("#singleCareer").value = "일반형";
  $("#singleLength").value = "보통";
  $("#singleStyle").value = "명사형 종결";
  $("#singleFocus").value = "관찰 사실 중심";
  $("#singleResult").value = "";
  $("#singleIssues").innerHTML = "";
  lastSingleIssues = [];
}

function resetBatch() {
  $("#batchSubject").value = "국어";
  $("#batchGrade").value = "1학년";
  $("#batchUnits").value = "";
  $("#batchStandards").innerHTML = "";
  addBatchStandards(3);
  $("#batchActivities").value = "";
  $("#pasteArea").value = "";
  $("#studentsBody").innerHTML = "";
  addStudentRows(5);
  $("#batchLength").value = "보통";
  $("#batchVariety").value = "보통";
  $("#batchCareerWeight").value = "약하게";
  $("#batchSort").value = "번호순";
  $("#batchSize").value = "10";
  batchResultsState = [];
  $("#batchStatus").textContent = "";
  $("#duplicateReport").innerHTML = "";
  renderBatchResults();
}

async function postToGas(mode, payload) {
  if (!isGasConfigured()) {
    throw new Error("script.js 상단의 GAS_WEB_APP_URL을 배포한 Google Apps Script 웹앱 URL로 바꿔 주세요.");
  }
  const response = await fetch(GAS_WEB_APP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain",
    },
    body: JSON.stringify({ mode, payload }),
  });
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new Error("서버 응답을 JSON으로 해석하지 못했습니다. Apps Script 배포 URL과 권한을 확인하세요.");
  }
  if (!response.ok || !data.ok) {
    throw new Error(data.error || "요청 처리 중 오류가 발생했습니다.");
  }
  return data;
}

function isGasConfigured() {
  return GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes("여기에_배포한");
}

async function withButtonLoading(selector, loadingText, task) {
  const button = $(selector);
  return withButtonElementLoading(button, loadingText, task);
}

async function withButtonElementLoading(button, loadingText, task) {
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = loadingText;
  try {
    await task();
  } catch (error) {
    alert(error.message || String(error));
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

async function copyText(text, buttonOrSelector) {
  const value = (text || "").trim();
  if (!value) {
    alert("복사할 내용이 없습니다.");
    return;
  }
  try {
    await navigator.clipboard.writeText(value);
  } catch (error) {
    const temp = document.createElement("textarea");
    temp.value = value;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
  const button = typeof buttonOrSelector === "string" ? $(buttonOrSelector) : buttonOrSelector;
  if (button) {
    const original = button.textContent;
    button.textContent = "복사됨";
    setTimeout(() => {
      button.textContent = original;
    }, 1200);
  }
}

function formatAllBatchResults() {
  return sortBatchResults(batchResultsState)
    .map((item) => `${item.number}\t${item.level || ""}\t${item.text || ""}`)
    .join("\n");
}

function sortBatchResults(results) {
  const levelOrder = { 상: 1, 중: 2, 하: 3 };
  return [...results].sort((a, b) => {
    if (batchSortMode === "수준별 묶기") {
      const levelDiff = (levelOrder[a.level] || 9) - (levelOrder[b.level] || 9);
      if (levelDiff) return levelDiff;
    }
    return compareNumbers(a.number, b.number);
  });
}

function findMissingNumbers(students, results) {
  const returned = new Set(results.map((result) => String(result.number)));
  return students.map((student) => String(student.number)).filter((number) => !returned.has(number));
}

function compareNumbers(a, b) {
  const numericA = Number(a);
  const numericB = Number(b);
  if (Number.isFinite(numericA) && Number.isFinite(numericB)) return numericA - numericB;
  return String(a).localeCompare(String(b), "ko");
}

function getPositiveNumber(selector, fallback) {
  const value = Number($(selector).value);
  return Number.isFinite(value) && value > 0 ? Math.min(value, 50) : fallback;
}

function chunkArray(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

function setBatchStatus(message) {
  $("#batchStatus").textContent = message;
}

function looksLikeHeader(line) {
  return line.includes("번호") && (line.includes("학업") || line.includes("학생"));
}

function normalizeLevel(value) {
  const level = String(value).trim();
  return ["상", "중", "하"].includes(level) ? level : "중";
}

function normalizeCareerOption(value) {
  const text = String(value).trim();
  if (CAREER_OPTIONS.includes(text)) return text;
  if (text.includes("과학")) return "과학고등학교 희망";
  if (text.includes("외국") || text.includes("언어")) return "외국어고등학교 희망";
  if (text.includes("예술") || text.includes("예고")) return "예술고등학교 희망";
  if (text.includes("체육") || text.includes("체고")) return "체육고등학교 희망";
  if (text.includes("특성화")) return "특성화고등학교 희망";
  if (text.includes("자율")) return "자율형사립고 희망";
  if (text.includes("미정")) return "진로 미정";
  return "일반형";
}

function getEnding(text) {
  return text
    .trim()
    .replace(/[.。!?\s]+$/g, "")
    .slice(-12);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
