/* ==========================================================================
   Deterministic mock-result generator.
   There is no backend for this demo, so a result is derived from a hash of
   whatever the visitor searched with (seat / name / national ID) — the same
   query always reproduces the same result, which is what makes the search
   flow feel real rather than random on every reload.
   ========================================================================== */

function snrpHashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function snrpMulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function snrpGradeFromPercent(pct) {
  if (pct >= 90) return { ar: "ممتاز", en: "Excellent", tone: "pass" };
  if (pct >= 80) return { ar: "جيد جداً", en: "Very Good", tone: "pass" };
  if (pct >= 65) return { ar: "جيد", en: "Good", tone: "pass" };
  if (pct >= 50) return { ar: "مقبول", en: "Pass", tone: "warn" };
  return { ar: "راسب", en: "Fail", tone: "fail" };
}

/**
 * @param {{seat?:string, name?:string, national?:string, state?:string, year?:string}} query
 */
function snrpGenerateResult(query) {
  const rawKey = (query.seat || query.national || query.name || "demo").trim().toUpperCase();
  const seed = snrpHashSeed(rawKey);
  const rand = snrpMulberry32(seed);

  const seat = query.seat && query.seat.trim()
    ? query.seat.trim()
    : String(2200000 + Math.floor(rand() * 99999));

  const namePick = SNRP_NAME_POOL[Math.floor(rand() * SNRP_NAME_POOL.length)];
  const name = query.name && query.name.trim()
    ? { ar: query.name.trim(), en: query.name.trim() }
    : namePick;

  let state = SNRP_STATES.find((s) => s.id === query.state || s.ar === query.state || s.en === query.state);
  if (!state) state = SNRP_STATES[Math.floor(rand() * SNRP_STATES.length)];

  const localityPool = SNRP_LOCALITIES[state.id];
  const locality = localityPool
    ? localityPool[Math.floor(rand() * localityPool.length)]
    : { ar: "المركز الرئيسي", en: "Main Center" };

  const school = {
    ar: `ثانوية ${state.ar} النموذجية`,
    en: `${state.en} Model Secondary School`
  };

  const section = rand() > 0.5
    ? { ar: "علمي", en: "Science" }
    : { ar: "أدبي", en: "Arts" };

  const gender = rand() > 0.5
    ? { ar: "ذكر", en: "Male" }
    : { ar: "أنثى", en: "Female" };

  const year = query.year || "2026";

  const ability = 0.38 + rand() * 0.58;
  let total = 0;
  let maxTotal = 0;
  const subjects = SNRP_SUBJECTS.map((subject) => {
    const noise = (rand() - 0.5) * 0.18;
    const pct = Math.min(1, Math.max(0.15, ability + noise));
    const score = Math.round(subject.max * pct);
    total += score;
    maxTotal += subject.max;
    return {
      name: { ar: subject.ar, en: subject.en },
      score,
      max: subject.max,
      grade: snrpGradeFromPercent((score / subject.max) * 100)
    };
  });

  const percentage = Math.round((total / maxTotal) * 1000) / 10;
  const overallGrade = snrpGradeFromPercent(percentage);
  const status = percentage >= 50 ? "pass" : "fail";

  const rankSchool = 1 + Math.floor(rand() * 40);
  const rankState = 1 + Math.floor(rand() * 800);
  const rankNational = 1 + Math.floor(rand() * 8000);

  const verification = `SD-${year}-${seat.slice(-5)}-${(seed % 90 + 10)}`;

  return {
    seat, name, state, locality, school, section, gender, year,
    subjects, total, maxTotal, percentage, overallGrade, status,
    rankSchool, rankState, rankNational, verification
  };
}
