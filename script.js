// 동작 코드: 멤버 정보(members.js)를 읽어서 화면을 만들어요.

// ===== 공통 도구 =====

const $ = s => document.querySelector(s);
const byId = id => M.find(m => m.id === id);
const pad = n => String(n).padStart(2, "0");
const videoUrl = m => m.video || "https://www.youtube.com/results?search_query=" + encodeURIComponent(m.name + " 데뷔 영상");
const bdText = m => m.bd ? Number(m.bd.slice(0, 2)) + "월 " + Number(m.bd.slice(3)) + "일" : "확인 필요";

function escHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

// ===== 프로필 =====

let filter = "all";

function renderFilters() {
    const keys = ["all", ...Object.keys(GEN)];
    $("#filters").innerHTML = keys.map(k => `<button type="button" data-k="${k}" aria-pressed="${filter === k}">${k === "all" ? "전체" : GEN[k]}</button>`).join("");
    $("#filters").querySelectorAll("button").forEach(b => b.onclick = () => { filter = b.dataset.k; renderFilters(); renderGrid(); });
}

function renderGrid() {
    const keys = filter === "all" ? Object.keys(GEN) : [filter];
    $("#grid").innerHTML = keys.map(k => {
        const list = M.filter(m => m.g === k);
        return `<h3 class="gh">${GEN[k]}<span>${list.length}명</span></h3><div class="grid">` + list.map(m => `<button type="button" class="card g-${m.g} m-${m.id}" data-id="${m.id}"><div class="ph"><span>${m.name.split(" ").pop().charAt(0)}</span><img ${imgAttrs(outfitsOf(m)[0][1])} alt="" onload="this.previousElementSibling.hidden=true" onerror="tryNext(this)"></div><span class="gen">${m.role ? m.role.split(" ")[0] : "🎂 " + bdText(m)}</span><div class="label"><b>${m.name}</b><small>${m.en}</small></div></button>`).join("") + "</div>";
    }).join("");
    $("#grid").querySelectorAll(".card").forEach(c => c.onclick = () => location.hash = "m-" + c.dataset.id);
}

const OUTFITS = [["basic", "기본 복장"], ["summer", "여름"], ["casual", "사복"], ["event", "이벤트"]];
const outfitsOf = m => m.outfits || OUTFITS.map(([k, l]) => [l, "images/" + m.id + "/" + k]);

const EXTS = ["jpg", "png", "webp", "jpeg"];
const imgAttrs = p => /\.\w+$/.test(p) ? `src="${p}"` : `data-base="${p}" data-i="0" src="${p}.jpg"`;

function tryNext(img) {
    const i = Number(img.dataset.i) + 1;
    if (img.dataset.base && i < EXTS.length) {
        img.dataset.i = i;
        img.src = img.dataset.base + "." + EXTS[i];
    } else {
        (img.closest(".th") || img).remove();
    }
}

function gallery(m) {
    const ch = m.name.split(" ").pop().charAt(0);
    return `<div class="stage"><span id="ltr">${ch}<br>아직 사진이 없어요</span><img id="big" alt="" hidden></div><p class="tag" id="cap" style="text-align:center;margin:0 0 8px"></p><div class="thumbs" id="thumbs">${outfitsOf(m).map(([l, s]) => `<button type="button" class="th" data-l="${l}" aria-pressed="false"><img ${imgAttrs(s)} alt="" onerror="tryNext(this)"><small>${l}</small></button>`).join("")}</div>`;
}

function wireGallery() {
    const big = $("#big");
    const show = b => { big.src = b.querySelector("img").src; big.hidden = false; $("#ltr").hidden = true; $("#cap").textContent = b.dataset.l; $("#thumbs").querySelectorAll(".th").forEach(x => x.setAttribute("aria-pressed", String(x === b))); };
    $("#thumbs").querySelectorAll(".th").forEach(b => { b.onclick = () => show(b); b.querySelector("img").addEventListener("load", () => { if (big.hidden) show(b); }); });
}

function openProfile(id) {
    const m = byId(id);
    if (!m) return;
    const rows = [["소속", GEN[m.g]], ["영문명", m.en], ["생일", bdText(m)], ["데뷔", m.debut], m.role ? ["역할", m.role] : null, m.fan ? ["팬 이름", m.fan] : null].filter(Boolean);
    $("#dlg").innerHTML = `<h2 style="margin:0">${m.name}</h2><div class="tag">${m.en}</div>${gallery(m)}
  <dl>${rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>
  ${m.note ? `<p>${m.note}</p>` : ""}
  <div class="row"><a class="btn main" href="${videoUrl(m)}" target="_blank" rel="noopener">${m.id === "gangji" ? "유튜브에서 찾아보기" : "데뷔 영상 보기"}</a><button type="button" class="btn" id="closeBtn">닫기</button></div>`;
    wireGallery();
    $("#closeBtn").onclick = () => $("#dlg").close();
    if (!$("#dlg").open) $("#dlg").showModal();
}
$("#dlg").addEventListener("close", () => { if (location.hash.startsWith("#m-")) location.hash = "members"; });

// ===== 커버송 아카이브 =====

let coverFilter = "all";

const MENU_ICON = `<svg class="ico-burger" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M2 3.5h12v1.5H2zm0 3.75h12v1.5H2zm0 3.75h12v1.5H2z"/></svg>`;

function ytThumbFromUrl(url) {
    if (!url) return "";
    const m1 = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (m1 && m1[1]) return `https://img.youtube.com/vi/${m1[1]}/hqdefault.jpg`;
    const m2 = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (m2 && m2[1]) return `https://img.youtube.com/vi/${m2[1]}/hqdefault.jpg`;
    return "";
}

function topCoversOf(m) {
    if (Array.isArray(m.topCovers) && m.topCovers.length) {
        return m.topCovers.filter(c => c && c.url);
    }
    return [];
}

function renderCoverFilters() {
    const box = $("#coverFilters");
    if (!box) return;
    const keys = ["all", ...Object.keys(GEN)];
    box.innerHTML = keys.map(k => `<button type="button" data-k="${k}" aria-pressed="${coverFilter === k}">${k === "all" ? "전체" : GEN[k]}</button>`).join("");
    box.querySelectorAll("button").forEach(b => {
        b.onclick = () => {
            coverFilter = b.dataset.k;
            renderCoverFilters();
            renderCoverGrid();
        };
    });
}

function renderCoverGrid() {
    const box = $("#coverGrid");
    if (!box) return;
    const list = M.filter(m => m.id !== "gangji" && (coverFilter === "all" || m.g === coverFilter));

    box.innerHTML = `<div class="cover-list">` + list.map(m => {
        const covers = topCoversOf(m);
        const firstCover = covers[0] || null;
        const origUrl = (m.origPlaylist || "").trim();
        const covUrl = (m.coverPlaylist || "").trim();

        const recBtn = firstCover
            ? `<a class="btn main rec-trigger" href="${escHtml(firstCover.url)}" target="_blank" rel="noopener noreferrer">추천</a>`
            : `<button class="btn main" type="button" disabled>추천</button>`;

        const origBtn = origUrl
            ? `<a class="btn ghost" href="${escHtml(origUrl)}" target="_blank" rel="noopener noreferrer">${MENU_ICON}<span>오리지널</span></a>`
            : `<button class="btn ghost is-empty" type="button" disabled title="오리지널 재생목록 없음">${MENU_ICON}<span>오리지널</span></button>`;

        const covBtn = covUrl
            ? `<a class="btn ghost" href="${escHtml(covUrl)}" target="_blank" rel="noopener noreferrer">${MENU_ICON}<span>커버</span></a>`
            : `<button class="btn ghost is-empty" type="button" disabled title="커버 재생목록 없음">${MENU_ICON}<span>커버</span></button>`;

        const drawerItems = covers.map((c, idx) => {
            const thumb = c.thumb || ytThumbFromUrl(c.url) || outfitsOf(m)[0][1];
            const label = c.title || (covers.length > 1 ? `${m.name} 추천곡 ${idx + 1}` : `${m.name} 추천곡`);
            return `
              <a class="cover-preview-card" href="${escHtml(c.url)}" target="_blank" rel="noopener noreferrer">
                <img class="cover-song-thumb" src="${escHtml(thumb)}" alt="${escHtml(label)}" loading="lazy" onerror="this.style.display='none'">
                <div class="cover-song-meta">
                  <span class="cover-song-kicker">RECOMMEND ${covers.length > 1 ? "#" + (idx + 1) : ""}</span>
                  <strong class="cover-song-name">${escHtml(label)}</strong>
                </div>
              </a>`;
        }).join("");

        return `
        <article class="cover-bar m-${escHtml(m.id)}">
          <div class="cover-row">
            <div class="cover-left">
              <div class="cover-thumb">
                <img ${imgAttrs(outfitsOf(m)[0][1])} alt="${escHtml(m.name)}" onload="this.previousElementSibling && (this.previousElementSibling.hidden=true)" onerror="this.remove()">
              </div>
              <div class="cover-title-wrap">
                <strong class="cover-member">${escHtml(m.name)}</strong>
                <span class="cover-sub">songs</span>
              </div>
            </div>
            <div class="cover-btns">
              ${recBtn}
              ${origBtn}
              ${covBtn}
            </div>
          </div>
          ${drawerItems ? `
          <div class="cover-drawer">
            <div class="cover-drawer-inner">
              <div class="cover-preview-grid">${drawerItems}</div>
            </div>
          </div>` : ""}
        </article>`;
    }).join("") + `</div>`;
}

// ===== 달력 =====

const today = new Date();
let cy = today.getFullYear(), cm = today.getMonth(), sel = null;

let notes = {};
try {
    notes = JSON.parse(localStorage.getItem("stellive-notes") || "{}");
} catch (e) {
    notes = {};
}

function saveNotes() { try { localStorage.setItem("stellive-notes", JSON.stringify(notes)); } catch (e) { } }

function eventsOn(md) {
    const ev = [];
    M.forEach(m => {
        if (m.bd === md) ev.push({ t: "🎂 " + m.name.split(" ").pop(), g: m.g, full: m.name + " 생일" });
        if (m.dmd === md) ev.push({ t: "🎬 " + m.name.split(" ").pop(), g: m.g, full: m.name + " 데뷔 기념일" });
    });
    return ev;
}

function renderCal() {
    $("#monthTitle").textContent = cy + "년 " + (cm + 1) + "월";
    const first = new Date(cy, cm, 1).getDay(), days = new Date(cy, cm + 1, 0).getDate();
    let h = ["일", "월", "화", "수", "목", "금", "토"].map(d => `<div class="dow">${d}</div>`).join("");
    for (let i = 0; i < first; i++) h += "<div></div>";
    for (let d = 1; d <= days; d++) {
        const md = pad(cm + 1) + "-" + pad(d), key = cy + "-" + md;
        const isToday = key === today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());
        const chips = eventsOn(md).map(e => `<span class="chip g-${e.g}">${e.t}</span>`).join("") + (notes[key] || []).map(n => `<span class="chip" style="background:rgba(255,255,255,0.08)">📝 ${escHtml(n)}</span>`).join("");
        h += `<button type="button" class="day${isToday ? " today" : ""}" data-k="${key}" aria-pressed="${sel === key}"><small>${d}</small>${chips}</button>`;
    }
    $("#cal").innerHTML = h;
    $("#cal").querySelectorAll(".day").forEach(b => b.onclick = () => { sel = b.dataset.k; renderCal(); renderNotes(); });
}

function renderNotes() {
    if (!sel) {
        $("#noteTitle").textContent = "날짜를 선택하세요";
        $("#noteList").innerHTML = "";
        return;
    }
    const [y, mo, d] = sel.split("-");
    $("#noteTitle").textContent = Number(mo) + "월 " + Number(d) + "일";
    const evs = eventsOn(mo + "-" + d).map(e => `<li><span>${escHtml(e.full)}</span></li>`).join("");
    const mine = (notes[sel] || []).map((n, i) => `<li><span>📝 ${escHtml(n)}</span><button type="button" class="btn" data-i="${i}" aria-label="메모 삭제">삭제</button></li>`).join("");
    $("#noteList").innerHTML = (evs + mine) || "<li><span>등록된 기념일이나 메모가 없어요.</span></li>";
    $("#noteList").querySelectorAll("button").forEach(b => b.onclick = () => { notes[sel].splice(Number(b.dataset.i), 1); if (!notes[sel].length) delete notes[sel]; saveNotes(); renderCal(); renderNotes(); });
}
$("#noteAdd").onclick = () => {
    const v = $("#noteInput").value.trim();
    if (!sel) {
        $("#noteTitle").textContent = "먼저 달력에서 날짜를 눌러 주세요";
        return;
    }
    if (!v) return;
    (notes[sel] = notes[sel] || []).push(v);
    $("#noteInput").value = "";
    saveNotes();
    renderCal();
    renderNotes();
};
$("#prev").onclick = () => { cm--; if (cm < 0) { cm = 11; cy--; } renderCal(); };
$("#next").onclick = () => { cm++; if (cm > 11) { cm = 0; cy++; } renderCal(); };

function renderUpcoming() {
    const list = [];
    M.forEach(m => [["bd", "생일"], ["dmd", "데뷔 기념일"]].forEach(([f, l]) => {
        if (!m[f]) return;
        let d = new Date(today.getFullYear(), Number(m[f].slice(0, 2)) - 1, Number(m[f].slice(3)));
        if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) d.setFullYear(d.getFullYear() + 1);
        list.push({ d, text: m.name + " " + l });
    }));
    list.sort((a, b) => a.d - b.d);
    $("#upcoming").innerHTML = list.slice(0, 5).map(x => `<li><span>${escHtml(x.text)}</span><span>${x.d.getMonth() + 1}월 ${x.d.getDate()}일</span></li>`).join("");
}

// ===== 취향 테스트 =====

let qi = 0, score = {}, quizStarted = false;

function resetQuiz() {
    quizStarted = false;
    qi = 0;
    score = {};
}

function renderQuizStart() {
    const box = $("#quiz");
    if (!box) return;
    box.innerHTML = `
      <div class="panel res">
        <span class="eyebrow">PERSONAL MATCH</span>
        <h2 style="margin:6px 0;font-size:clamp(22px,4.5vw,28px)">나에게 맞는 스텔라이브 찾기</h2>
        <p class="tag" style="margin:8px 0 22px;font-size:14px">어떤 멤버가 나에게 어울릴까?</p>
        <div class="row" style="justify-content:center;margin-top:0">
          <button class="btn main" id="startQuizBtn" type="button" style="padding:10px 24px">테스트 시작하기</button>
        </div>
      </div>`;
    $("#startQuizBtn").onclick = () => {
        quizStarted = true;
        qi = 0;
        score = {};
        renderQuiz();
    };
}

function renderQuiz() {
    const box = $("#quiz");
    if (!box) return;
    if (!quizStarted) return renderQuizStart();
    if (!Array.isArray(Q) || qi >= Q.length) return renderResult();
    const q = Q[qi];
    box.innerHTML = `<div class="panel q"><progress max="${Q.length}" value="${qi}"></progress><h2 style="margin-top:12px">${qi + 1}. ${escHtml(q.q)}</h2><div class="opts">${q.o.map((o, i) => `<button type="button" data-i="${i}">${escHtml(o[0])}</button>`).join("")}</div></div>`;
    box.querySelectorAll("button").forEach(b => b.onclick = () => {
        const chosen = q.o[Number(b.dataset.i)];
        if (chosen && Array.isArray(chosen[1])) {
            chosen[1].forEach(t => { score[t] = (score[t] || 0) + 1; });
        }
        qi++;
        renderQuiz();
    });
}

function renderResult() {
    const box = $("#quiz");
    if (!box || !Array.isArray(M)) return;

    const pool = M.filter(m => Array.isArray(m.tags) && m.tags.length);
    if (!pool.length) return;

    const scored = pool.map(m => ({
        m,
        s: m.tags.reduce((a, t) => a + (Number(score[t]) || 0), 0)
    }));

    scored.sort((a, b) => b.s - a.s);
    const maxScore = scored[0] ? scored[0].s : 0;

    const topCandidates = scored.filter(item => item.s === maxScore);
    const picked = topCandidates[Math.floor(Math.random() * topCandidates.length)] || scored[0];
    const top = picked.m;

    const others = scored
        .filter(item => item.m.id !== top.id)
        .slice(0, 3)
        .map(item => item.m);

    const totalSteps = (Array.isArray(Q) && Q.length) ? Q.length : 7;
    const topPct = Math.min(100, Math.max(60, Math.round((maxScore / (totalSteps * 1.4)) * 100)));
    const genLabel = (typeof GEN !== "undefined" && GEN[top.g]) ? GEN[top.g] : "";

    box.innerHTML = `
      <div class="panel res">
        <div class="tag">${escHtml(top.desc || "당신과 찰떡궁합인 방송")}</div>
        <h2>${escHtml(top.name)}</h2>
        <div class="tag">${escHtml(genLabel)}${genLabel ? " · " : ""}취향 매칭도 ${topPct}%</div>
        <div class="row" style="justify-content:center">
          <a class="btn main" href="#m-${escHtml(top.id)}">프로필 바로가기</a>
          <button class="btn" id="again" type="button">다시 하기</button>
        </div>
        <p class="tag" style="margin-top:16px">이런 멤버도 잘 어울려요</p>
        <div class="row" style="justify-content:center">
          ${others.map(m => `<a class="btn" href="#m-${escHtml(m.id)}">${escHtml(m.name)}</a>`).join("")}
        </div>
      </div>`;

    const againBtn = $("#again");
    if (againBtn) {
        againBtn.onclick = () => {
            resetQuiz();
            renderQuizStart();
        };
    }
}

// ===== 팬아트 갤러리 (Supabase Storage + Database 연동) =====

const SUPABASE_URL = "https://unxxcbgdjrnuyizeaput.supabase.co";
const SUPABASE_KEY = "sb_publishable_IZamWn1TMxExBUP_xaKb3Q_QCiYNtPt";
const FANART_BUCKET = "Fanart";
const FANART_TABLE = "fanarts";

let fanarts = [];
let pendingFile = null;
let pendingUrl = "";

function sbHeaders(extra = {}) {
    return {
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY,
        ...extra
    };
}

function initArtMemberSelect() {
    const selEl = $("#artMember");
    if (!selEl || typeof M === "undefined") return;
    const prev = selEl.value;
    selEl.innerHTML = `<option value="">멤버 선택 (기본 테두리)</option>` +
        M.map(m => `<option value="${m.id}">${m.name}</option>`).join("");
    if (prev) selEl.value = prev;
}

function formatTodayDate() {
    const now = new Date();
    return `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}`;
}

async function fetchFanarts() {
    const grid = $("#artGrid");
    if (!grid) return;
    grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">팬아트 목록을 불러오는 중...</p></div>`;
    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?select=*&order=id.desc`,
            { headers: sbHeaders() }
        );
        if (!res.ok) throw new Error(await res.text());
        fanarts = await res.json();
        renderFanart();
    } catch (err) {
        grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">목록을 불러오지 못했어요: ${escHtml(err.message || err)}</p></div>`;
    }
}

function openArtPreview(item, memberName, repost) {
    const dlg = $("#dlg");
    if (!dlg) return;
    dlg.innerHTML = `
      <h2 style="margin:0">${escHtml(memberName)} 팬아트</h2>
      <div class="tag">${escHtml(item.artist || "익명 팬")} · 퍼가기 ${escHtml(repost)} · ${escHtml(item.created_date || "")}</div>
      <div class="stage" style="max-height:70vh;overflow:auto;display:flex;justify-content:center;align-items:center;margin:12px 0">
        <img src="${escHtml(item.image_url)}" alt="${escHtml(memberName)} 팬아트" style="max-width:100%;max-height:65vh;object-fit:contain;border-radius:12px">
      </div>
      <div class="row"><button class="btn main" id="closeArtBtn" type="button">닫기</button></div>`;
    $("#closeArtBtn").onclick = () => dlg.close();
    if (!dlg.open) dlg.showModal();
}

function renderFanart() {
    initArtMemberSelect();
    const grid = $("#artGrid");
    if (!grid) return;
    if (!fanarts.length) {
        grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">아직 등록된 팬아트가 없어요. 첫 번째 그림 카드를 올려보세요!</p></div>`;
        return;
    }
    grid.innerHTML = fanarts.map((item, idx) => {
        const mem = item.member_id ? byId(item.member_id) : null;
        const mClass = mem ? `m-${mem.id}` : "";
        const memberName = mem ? mem.name : "자유 주제";
        const repost = item.repost === "X" ? "X" : "O";
        return `
        <article class="card art-card ${mClass}" data-idx="${idx}">
          <div class="ph" style="cursor:pointer">
            <img src="${escHtml(item.image_url)}" alt="${escHtml(memberName)} 팬아트" loading="lazy">
          </div>
          <span class="gen">${escHtml(memberName)}</span>
          <button class="art-del" type="button" data-id="${escHtml(item.id)}" aria-label="팬아트 삭제" title="삭제">✕</button>
          <div class="label art-label">
            <b>${escHtml(item.artist || "익명 팬")}</b>
            <small class="art-meta">
              <span>퍼가기 ${repost}</span>
              <span>·</span>
              <span>${escHtml(item.created_date || "")}</span>
            </small>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll(".art-card .ph").forEach(ph => {
        ph.onclick = () => {
            const card = ph.closest(".art-card");
            const idx = Number(card && card.dataset.idx);
            const item = fanarts[idx];
            if (!item) return;
            const mem = item.member_id ? byId(item.member_id) : null;
            const memberName = mem ? mem.name : "자유 주제";
            const repost = item.repost === "X" ? "X" : "O";
            openArtPreview(item, memberName, repost);
        };
    });

    grid.querySelectorAll(".art-del").forEach(btn => {
        btn.onclick = async e => {
            e.stopPropagation();
            const id = btn.dataset.id;
            if (!id) return;
            if (!confirm("이 팬아트 카드를 삭제할까요?")) return;
            try {
                const res = await fetch(
                    `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?id=eq.${encodeURIComponent(id)}`,
                    { method: "DELETE", headers: sbHeaders() }
                );
                if (!res.ok) throw new Error(await res.text());
                await fetchFanarts();
            } catch (err) {
                $("#artStatus").textContent = "삭제 중 오류가 발생했어요: " + (err.message || err);
            }
        };
    });
}

async function uploadFanartFile(file) {
    const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
    const fileName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const res = await fetch(
        `${SUPABASE_URL}/storage/v1/object/${FANART_BUCKET}/${fileName}`,
        {
            method: "POST",
            headers: sbHeaders({
                "Content-Type": file.type || "application/octet-stream",
                "x-upsert": "true"
            }),
            body: file
        }
    );
    if (!res.ok) {
        throw new Error("사진 업로드 실패: " + (await res.text()));
    }
    return `${SUPABASE_URL}/storage/v1/object/public/${FANART_BUCKET}/${fileName}`;
}

if ($("#artFile")) {
    $("#artFile").onchange = e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        pendingFile = file;
        pendingUrl = "";
        $("#artUrl").value = "";
        $("#artStatus").textContent = `선택된 사진: ${file.name}`;
    };
}

if ($("#artUrl")) {
    $("#artUrl").oninput = e => {
        pendingUrl = (e.target.value || "").trim();
        if (pendingUrl) {
            pendingFile = null;
            if ($("#artFile")) $("#artFile").value = "";
        }
    };
}

if ($("#artAdd")) {
    $("#artAdd").onclick = async () => {
        const artist = ($("#artArtist").value || "").trim() || "익명 팬";
        const memberId = $("#artMember").value || null;
        const repostEl = document.querySelector('input[name="artRepost"]:checked');
        const repost = repostEl ? repostEl.value : "O";
        const urlInput = ($("#artUrl").value || "").trim();

        if (!pendingFile && !urlInput) {
            $("#artStatus").textContent = "먼저 사진을 등록하거나 이미지 주소를 입력해 주세요.";
            return;
        }

        const addBtn = $("#artAdd");
        addBtn.disabled = true;
        $("#artStatus").textContent = "사진과 카드를 저장하는 중...";

        try {
            const imageUrl = pendingFile ? await uploadFanartFile(pendingFile) : urlInput;
            const res = await fetch(
                `${SUPABASE_URL}/rest/v1/${FANART_TABLE}`,
                {
                    method: "POST",
                    headers: sbHeaders({
                        "Content-Type": "application/json",
                        "Prefer": "return=representation"
                    }),
                    body: JSON.stringify([{
                        member_id: memberId,
                        artist,
                        repost,
                        created_date: formatTodayDate(),
                        image_url: imageUrl
                    }])
                }
            );
            if (!res.ok) {
                throw new Error("카드 저장 실패: " + (await res.text()));
            }

            pendingFile = null;
            pendingUrl = "";
            $("#artArtist").value = "";
            $("#artMember").value = "";
            $("#artUrl").value = "";
            $("#artFile").value = "";
            const defaultRadio = document.querySelector('input[name="artRepost"][value="O"]');
            if (defaultRadio) defaultRadio.checked = true;
            $("#artStatus").textContent = "팬아트 카드가 등록되었어요!";
            await fetchFanarts();
        } catch (err) {
            $("#artStatus").textContent = err.message || String(err);
        } finally {
            addBtn.disabled = false;
        }
    };
}

// ===== 화면 전환 (주소 뒤 #이름으로 이동) =====

let initialRouteDone = false;

function route() {
    const rawHash = location.hash.slice(1);
    const isFirstVisit = !initialRouteDone;
    initialRouteDone = true;

    let h = rawHash || "members";
    const isProfile = h.startsWith("m-");
    const pages = ["members", "covers", "calendar", "quiz", "fanart"];
    const page = isProfile ? "members" : (pages.includes(h) ? h : "members");

    // 모바일에서는 첫 진입 화면에서만 배너를 상단에 띄우고, 탭을 이동하면 배너를 본문 아래로 이동
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    const dockBannerBottom = isMobile && !isFirstVisit;
    document.body.classList.toggle("mobile-banner-bottom", dockBannerBottom);

    if (isProfile || page !== "quiz") {
        resetQuiz();
    }

    pages.forEach(p => {
        const el = $("#" + p);
        if (el) el.hidden = p !== page;
    });
    $("#nav").querySelectorAll("a").forEach(a => a.getAttribute("href") === "#" + page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (isProfile)
        openProfile(h.slice(2));
    else if ($("#dlg").open)
        $("#dlg").close();
    if (page === "covers") {
        renderCoverFilters();
        renderCoverGrid();
    }
    if (page === "quiz")
        renderQuiz();
    if (page === "fanart")
        renderFanart();

    // 탭 전환 시 모바일에서는 상단으로 자연스럽게 스크롤
    if (!isFirstVisit && !isProfile && isMobile) {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

window.addEventListener("hashchange", route);
renderFilters();
renderGrid();
renderCoverFilters();
renderCoverGrid();
renderCal();
renderNotes();
renderUpcoming();
renderQuiz();
initArtMemberSelect();
fetchFanarts();
route();