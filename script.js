// 동작 코드: 멤버 정보(members.js)를 읽어서 화면을 만들어요.

// ===== 공통 도구 & SVG 아이콘 =====

const $ = s => document.querySelector(s);
const byId = id => M.find(m => m.id === id);
const pad = n => String(n).padStart(2, "0");
const videoUrl = m => m.video || "https://www.youtube.com/results?search_query=" + encodeURIComponent(m.name + " 데뷔 영상");
const bdText = m => m.bd ? Number(m.bd.slice(0, 2)) + "월 " + Number(m.bd.slice(3)) + "일" : "확인 필요";

const EYE_OPEN_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_CLOSED_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 5c7 0 11 7 11 7a21.8 21.8 0 0 1-3.17 4.46"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
const CLOSE_X_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const MENU_ICON = `<svg class="ico-burger" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M2 3.5h12v1.5H2zm0 3.75h12v1.5H2zm0 3.75h12v1.5H2z"/></svg>`;

function escHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

// 닫기 버튼 SVG 초기화
if ($("#closeResetDlgBtn")) {
    $("#closeResetDlgBtn").innerHTML = CLOSE_X_SVG;
}

// 바깥 배경 클릭 시 모달 닫기
$("#dlg").addEventListener("click", e => {
    if (e.target === $("#dlg")) $("#dlg").close();
});
if ($("#resetPwdDlg")) {
    $("#resetPwdDlg").addEventListener("click", e => {
        if (e.target === $("#resetPwdDlg")) $("#resetPwdDlg").close();
    });
}

// ===== 비밀번호 눈 아이콘(보기/숨기기) =====
document.querySelectorAll(".pwd-toggle").forEach(btn => {
    btn.innerHTML = EYE_OPEN_SVG;
    btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.classList.toggle("is-shown", show);
        btn.innerHTML = show ? EYE_CLOSED_SVG : EYE_OPEN_SVG;
        btn.setAttribute("aria-label", show ? "비밀번호 숨기기" : "비밀번호 보기");
        btn.setAttribute("title", show ? "비밀번호 숨기기" : "비밀번호 보기");
    });
});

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
    return `<div class="stage profile-stage"><span id="ltr">${ch}<br>아직 사진이 없어요</span><img id="big" alt="" hidden></div><p class="tag" id="cap" style="text-align:center;margin:0 0 8px"></p><div class="thumbs" id="thumbs">${outfitsOf(m).map(([l, s]) => `<button type="button" class="th" data-l="${l}" aria-pressed="false"><img ${imgAttrs(s)} alt="" onerror="tryNext(this)"><small>${l}</small></button>`).join("")}</div>`;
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
    $("#dlg").className = "profile-dlg";
    $("#dlg").innerHTML = `
      <div class="dlg-head">
        <div>
          <h2 style="margin:0">${m.name}</h2>
          <div class="tag">${m.en}</div>
        </div>
        <button type="button" class="dlg-x" id="closeBtn" aria-label="닫기" title="닫기">${CLOSE_X_SVG}</button>
      </div>
      ${gallery(m)}
      <dl>${rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>
      ${m.note ? `<p>${m.note}</p>` : ""}
      <div class="row"><a class="btn main" href="${videoUrl(m)}" target="_blank" rel="noopener">${m.id === "gangji" ? "유튜브에서 찾아보기" : "데뷔 영상 보기"}</a></div>`;
    wireGallery();
    $("#closeBtn").onclick = () => $("#dlg").close();
    if (!$("#dlg").open) $("#dlg").showModal();
}
$("#dlg").addEventListener("close", () => {
    $("#dlg").className = "";
    if (location.hash.startsWith("#m-")) location.hash = "members";
});

// ===== 커버송 아카이브 =====

let coverFilter = "all";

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

// ===== Supabase 설정 & 회원/관리자 인증 =====

const SUPABASE_URL = "https://unxxcbgdjrnuyizeaput.supabase.co";
const SUPABASE_KEY = "sb_publishable_IZamWn1TMxExBUP_xaKb3Q_QCiYNtPt";
const FANART_BUCKET = "Fanart";
const FANART_TABLE = "fanarts";
const MEMBER_AUTH_KEY = "pastelhouse-member-session";
const ADMIN_AUTH_KEY = "pastelhouse-admin-session";
const LIKED_STORAGE_KEY = "pastelhouse-liked-fanarts";

let memberSession = null;
let adminSession = null;

function loadStorageSession(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function writeStorageSession(key, sess) {
    try {
        if (sess) localStorage.setItem(key, JSON.stringify(sess));
        else localStorage.removeItem(key);
    } catch (e) { }
}

function hasAdminClaim(user) {
    if (!user) return false;
    const appMeta = user.app_metadata || {};
    const userMeta = user.user_metadata || {};
    return appMeta.role === "admin" || appMeta.is_admin === true || userMeta.is_admin === true;
}

function getCurrentUser() {
    if (memberSession && memberSession.user) return memberSession.user;
    if (adminSession && adminSession.user) return adminSession.user;
    return null;
}

function getActiveSession() {
    if (memberSession && memberSession.access_token) return memberSession;
    if (adminSession && adminSession.access_token) return adminSession;
    return null;
}

function isAdminUser() {
    return Boolean(adminSession && adminSession.user && hasAdminClaim(adminSession.user));
}

function getFanNickname() {
    const user = getCurrentUser();
    if (!user) return "";
    if (isAdminUser() && !memberSession) return "관리자";
    return (user.user_metadata && (user.user_metadata.nickname || user.user_metadata.full_name))
        || (user.email ? user.email.split("@")[0] : "팬 작가");
}

function sbHeaders(extra = {}) {
    const active = getActiveSession();
    const token = (active && active.access_token) ? active.access_token : SUPABASE_KEY;
    return {
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + token,
        ...extra
    };
}

// ===== 회원별 개인 달력 (Supabase 클라우드 동기화) =====

const today = new Date();
let cy = today.getFullYear(), cm = today.getMonth(), sel = null;
let notes = {};
let noteRowsByKey = {};

function clearCalendarNotesState() {
    notes = {};
    noteRowsByKey = {};
    sel = null;
}

function eventsOn(md) {
    const ev = [];
    M.forEach(m => {
        if (m.bd === md) ev.push({ t: "🎂 " + m.name.split(" ").pop(), g: m.g, full: m.name + " 생일" });
        if (m.dmd === md) ev.push({ t: "🎬 " + m.name.split(" ").pop(), g: m.g, full: m.name + " 데뷔 기념일" });
    });
    return ev;
}

function renderCalNotice() {
    const notice = $("#calAccountNotice");
    if (!notice) return;
    const user = getCurrentUser();
    if (user) {
        notice.innerHTML = `<strong>${escHtml(getFanNickname())}</strong> 님의 캘린더 메모가 클라우드에 저장되어 어느 브라우저에서든 연동돼요.`;
    } else {
        notice.innerHTML = `캘린더 메모를 저장하려면 <a href="#home" style="color:var(--acc);font-weight:700">홈에서 로그인</a>해 주세요. (기념일 조회는 바로 가능해요)`;
    }
}

async function fetchCalendarNotes() {
    const user = getCurrentUser();
    clearCalendarNotesState();
    renderCal();
    renderNotes();
    if (!user || !user.id) return;

    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/calendar_notes?user_id=eq.${encodeURIComponent(user.id)}&select=id,note_date,content&order=id.asc`,
            { headers: sbHeaders() }
        );
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        rows.forEach(r => {
            if (!notes[r.note_date]) notes[r.note_date] = [];
            if (!noteRowsByKey[r.note_date]) noteRowsByKey[r.note_date] = [];
            notes[r.note_date].push(r.content);
            noteRowsByKey[r.note_date].push(r.id);
        });
        renderCal();
        renderNotes();
    } catch (err) {
        console.error("캘린더 메모 불러오기 실패:", err);
    }
}

function renderCal() {
    renderCalNotice();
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
    const [, mo, d] = sel.split("-");
    $("#noteTitle").textContent = Number(mo) + "월 " + Number(d) + "일";
    const evs = eventsOn(mo + "-" + d).map(e => `<li><span>${escHtml(e.full)}</span></li>`).join("");
    const mine = (notes[sel] || []).map((n, i) => `<li><span>📝 ${escHtml(n)}</span><button type="button" class="btn" data-i="${i}" aria-label="메모 삭제">삭제</button></li>`).join("");
    $("#noteList").innerHTML = (evs + mine) || "<li><span>등록된 기념일이나 메모가 없어요.</span></li>";
    $("#noteList").querySelectorAll("button").forEach(b => {
        b.onclick = async () => {
            const idx = Number(b.dataset.i);
            const rowIds = noteRowsByKey[sel] || [];
            const rowId = rowIds[idx];
            if (!rowId) return;
            try {
                const res = await fetch(
                    `${SUPABASE_URL}/rest/v1/calendar_notes?id=eq.${encodeURIComponent(rowId)}`,
                    { method: "DELETE", headers: sbHeaders() }
                );
                if (!res.ok) throw new Error(await res.text());
                await fetchCalendarNotes();
            } catch (err) {
                console.error("메모 삭제 실패:", err);
            }
        };
    });
}

$("#noteAdd").onclick = async () => {
    const user = getCurrentUser();
    if (!user || !user.id) {
        $("#noteTitle").textContent = "로그인 후 메모를 저장할 수 있어요";
        return;
    }
    const v = ($("#noteInput").value || "").trim();
    if (!sel) {
        $("#noteTitle").textContent = "먼저 달력에서 날짜를 눌러 주세요";
        return;
    }
    if (!v) return;

    const addBtn = $("#noteAdd");
    addBtn.disabled = true;
    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/calendar_notes`,
            {
                method: "POST",
                headers: sbHeaders({
                    "Content-Type": "application/json",
                    "Prefer": "return=representation"
                }),
                body: JSON.stringify([{
                    user_id: user.id,
                    note_date: sel,
                    content: v
                }])
            }
        );
        if (!res.ok) throw new Error(await res.text());
        $("#noteInput").value = "";
        await fetchCalendarNotes();
    } catch (err) {
        console.error("메모 저장 실패:", err);
        const notice = $("#calAccountNotice");
        if (notice) notice.textContent = "저장 실패: " + (err.message || err);
    } finally {
        addBtn.disabled = false;
    }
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

// ===== 팬아트 갤러리 & 인증 & 관리자 & 좋아요 =====

let fanarts = [];
let pendingFile = null;
let pendingUrl = "";

function getLikedSet() {
    try {
        const arr = JSON.parse(localStorage.getItem(LIKED_STORAGE_KEY) || "[]");
        return new Set(arr.map(String));
    } catch (e) {
        return new Set();
    }
}

function saveLikedSet(set) {
    try {
        localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify([...set]));
    } catch (e) { }
}

function syncFanartFormByAuth() {
    const user = getCurrentUser();
    const admin = isAdminUser();
    const nick = getFanNickname();
    const artistInput = $("#artArtist");
    const addBtn = $("#artAdd");
    const uploadPanel = $("#fanartUploadPanel");
    const bannerTitle = $("#fanartAuthTitle");
    const bannerDesc = $("#fanartAuthDesc");
    const goLoginBtn = $("#goLoginBtn");

    if (user) {
        if (uploadPanel) uploadPanel.hidden = false;
        if (artistInput) {
            artistInput.value = nick;
            artistInput.placeholder = "로그인한 닉네임이 자동 입력돼요";
        }
        if (addBtn) addBtn.disabled = false;
        if (admin && !memberSession) {
            if (bannerTitle) bannerTitle.textContent = "🛡️ 관리자 모드로 접속 중";
            if (bannerDesc) bannerDesc.textContent = "모든 팬아트 카드 우측 상단의 삭제 버튼을 눌러 악성·부적절한 게시물을 삭제할 수 있습니다.";
        } else {
            if (bannerTitle) bannerTitle.textContent = `${nick} 님으로 로그인됨`;
            if (bannerDesc) bannerDesc.textContent = "등록하는 팬아트에 내 닉네임이 자동으로 기록되고, 내가 올린 카드만 삭제할 수 있어요.";
        }
        if (goLoginBtn) goLoginBtn.textContent = "계정 확인";
    } else {
        if (uploadPanel) uploadPanel.hidden = true;
        if (artistInput) {
            artistInput.value = "";
            artistInput.placeholder = "로그인 후 자동 입력됩니다";
        }
        if (addBtn) addBtn.disabled = true;
        if (bannerTitle) bannerTitle.textContent = "팬아트 등록 및 삭제는 로그인이 필요해요";
        if (bannerDesc) bannerDesc.textContent = "메인 홈에서 로그인하거나 회원가입한 뒤 팬아트를 올려보세요.";
        if (goLoginBtn) goLoginBtn.textContent = "홈에서 로그인하기";
    }
}

function renderAuthUI() {
    const badge = $("#authBadge");
    const status = $("#authStatus");
    const loggedOutBox = $("#authLoggedOut");
    const loggedInBox = $("#authLoggedIn");
    const userLabel = $("#authUserLabel");
    const userSub = $("#authUserSub");

    const adminBadge = $("#adminBadge");
    const adminStatus = $("#adminStatus");
    const adminOutBox = $("#adminLoggedOut");
    const adminInBox = $("#adminLoggedIn");
    const adminSub = $("#adminUserSub");

    const mUser = memberSession && memberSession.user ? memberSession.user : null;
    const admin = isAdminUser();

    if (mUser) {
        const nick = (mUser.user_metadata && (mUser.user_metadata.nickname || mUser.user_metadata.full_name))
            || (mUser.email ? mUser.email.split("@")[0] : "팬 작가");
        if (badge) { badge.textContent = "로그인됨"; badge.classList.add("is-logged-in"); }
        if (status) status.textContent = `${nick} 작가님으로 로그인되어 있어요.`;
        if (loggedOutBox) loggedOutBox.hidden = true;
        if (loggedInBox) loggedInBox.hidden = false;
        if (userLabel) userLabel.textContent = `${nick} 님`;
        if (userSub) userSub.textContent = mUser.email || "";
    } else {
        if (badge) { badge.textContent = "비로그인"; badge.classList.remove("is-logged-in"); }
        if (status) status.textContent = "로그인하면 팬아트 작가명 자동 입력·내 팬아트 삭제·개인 캘린더 메모를 이용할 수 있어요.";
        if (loggedOutBox) loggedOutBox.hidden = false;
        if (loggedInBox) loggedInBox.hidden = true;
        if (userLabel) userLabel.textContent = "";
        if (userSub) userSub.textContent = "";
    }

    if (admin) {
        if (adminBadge) { adminBadge.textContent = "관리자 활성"; adminBadge.classList.add("is-admin"); }
        if (adminStatus) adminStatus.textContent = "관리자 권한으로 로그인되어 있어요.";
        if (adminOutBox) adminOutBox.hidden = true;
        if (adminInBox) adminInBox.hidden = false;
        if (adminSub) adminSub.textContent = `${adminSession.user.email} · 팬아트 탭에서 모든 카드 삭제 가능`;
    } else {
        if (adminBadge) { adminBadge.textContent = "관리자 대기"; adminBadge.classList.remove("is-admin"); }
        if (adminStatus) adminStatus.textContent = "운영자 계정으로 로그인하면 팬아트 갤러리에서 악성·부적절 게시물을 즉시 삭제할 수 있어요.";
        if (adminOutBox) adminOutBox.hidden = false;
        if (adminInBox) adminInBox.hidden = true;
    }

    syncFanartFormByAuth();
    fetchCalendarNotes();
    renderCal();
    renderNotes();
    renderFanart();
}

function setMemberSession(sess) {
    memberSession = sess || null;
    writeStorageSession(MEMBER_AUTH_KEY, memberSession);
    renderAuthUI();
}

function setAdminSession(sess) {
    adminSession = sess || null;
    writeStorageSession(ADMIN_AUTH_KEY, adminSession);
    renderAuthUI();
}

async function signInWithCredentials(email, password) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Authorization": "Bearer " + SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.msg || data.error_description || data.message || "로그인에 실패했어요.");
    }
    return data;
}

async function signInFanart() {
    const email = ($("#authEmail").value || "").trim();
    const password = ($("#authPassword").value || "").trim();
    if (!email || !password) {
        $("#authStatus").textContent = "이메일과 비밀번호를 모두 입력해 주세요.";
        return;
    }
    const btn = $("#authLoginBtn");
    btn.disabled = true;
    $("#authStatus").textContent = "로그인하는 중...";
    try {
        const data = await signInWithCredentials(email, password);
        setMemberSession(data);
        $("#authPassword").value = "";
        $("#authStatus").textContent = `${getFanNickname()} 님, 환영해요!`;
    } catch (err) {
        $("#authStatus").textContent = err.message || String(err);
    } finally {
        btn.disabled = false;
    }
}

async function signInAdmin() {
    const email = ($("#adminEmail").value || "").trim();
    const password = ($("#adminPassword").value || "").trim();
    if (!email || !password) {
        $("#adminStatus").textContent = "관리자 이메일과 비밀번호를 모두 입력해 주세요.";
        return;
    }
    const btn = $("#adminLoginBtn");
    btn.disabled = true;
    $("#adminStatus").textContent = "관리자 인증 중...";
    try {
        const data = await signInWithCredentials(email, password);
        if (!hasAdminClaim(data.user)) {
            throw new Error("관리자 권한이 부여된 계정이 아닙니다.");
        }
        setAdminSession(data);
        $("#adminPassword").value = "";
    } catch (err) {
        $("#adminStatus").textContent = err.message || String(err);
    } finally {
        btn.disabled = false;
    }
}

async function signUpFanart() {
    const email = ($("#authEmail").value || "").trim();
    const password = ($("#authPassword").value || "").trim();
    const nickname = ($("#authNickname").value || "").trim();

    if (!email || !password) {
        $("#authStatus").textContent = "회원가입할 이메일과 비밀번호를 입력해 주세요.";
        return;
    }
    if (password.length < 6) {
        $("#authStatus").textContent = "비밀번호는 6자 이상으로 입력해 주세요.";
        return;
    }

    const btn = $("#authSignupBtn");
    btn.disabled = true;
    $("#authStatus").textContent = "계정을 만드는 중...";

    try {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
            method: "POST",
            headers: {
                "apikey": SUPABASE_KEY,
                "Authorization": "Bearer " + SUPABASE_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password,
                data: nickname ? { nickname } : {}
            })
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.msg || data.error_description || data.message || "회원가입에 실패했어요.");
        }

        if (data.access_token && data.user) {
            setMemberSession(data);
            $("#authPassword").value = "";
            $("#authStatus").textContent = `${getFanNickname()} 님, 회원가입 및 로그인이 완료되었어요!`;
        } else {
            $("#authStatus").textContent = "가입 신청이 완료되었어요! 이메일 인증이 켜져 있다면 메일함을 확인한 뒤 로그인해 주세요.";
        }
    } catch (err) {
        $("#authStatus").textContent = err.message || String(err);
    } finally {
        btn.disabled = false;
    }
}

// ===== 비밀번호 찾기(재설정 메일) & 새 비밀번호 변경 =====
async function sendPasswordResetEmail() {
    const email = ($("#authEmail").value || "").trim();
    if (!email) {
        $("#authStatus").textContent = "위 이메일 주소 칸에 가입한 이메일을 먼저 적은 뒤 '비밀번호 찾기'를 눌러 주세요.";
        $("#authEmail").focus();
        return;
    }
    const btn = $("#authForgotBtn");
    btn.disabled = true;
    $("#authStatus").textContent = "비밀번호 재설정 메일을 보내는 중...";
    try {
        const redirectTo = window.location.origin + window.location.pathname;
        const res = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
            method: "POST",
            headers: {
                "apikey": SUPABASE_KEY,
                "Authorization": "Bearer " + SUPABASE_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, redirect_to: redirectTo })
        });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.msg || errData.message || "재설정 메일 발송에 실패했어요.");
        }
        $("#authStatus").textContent = `${email} 주소로 비밀번호 재설정 링크를 보냈어요! 메일함에서 링크를 눌러 주세요.`;
    } catch (err) {
        $("#authStatus").textContent = err.message || String(err);
    } finally {
        btn.disabled = false;
    }
}

let recoveryAccessToken = null;

function checkRecoveryHash() {
    const hash = window.location.hash || "";
    if (!hash.includes("type=recovery") && !hash.includes("access_token=")) return;
    const params = new URLSearchParams(hash.replace(/^#/, ""));
    const token = params.get("access_token");
    const type = params.get("type");
    if (token && type === "recovery") {
        recoveryAccessToken = token;
        history.replaceState(null, "", "#home");
        if ($("#resetPwdDlg") && !$("#resetPwdDlg").open) {
            $("#resetPwdStatus").textContent = "";
            $("#newPasswordInput").value = "";
            $("#resetPwdDlg").showModal();
        }
    }
}

if ($("#closeResetDlgBtn")) {
    $("#closeResetDlgBtn").onclick = () => $("#resetPwdDlg").close();
}

if ($("#confirmNewPwdBtn")) {
    $("#confirmNewPwdBtn").onclick = async () => {
        const newPassword = ($("#newPasswordInput").value || "").trim();
        if (newPassword.length < 6) {
            $("#resetPwdStatus").textContent = "새 비밀번호는 6자 이상으로 입력해 주세요.";
            return;
        }
        if (!recoveryAccessToken) {
            $("#resetPwdStatus").textContent = "인증 토큰이 만료되었어요. 비밀번호 찾기를 다시 진행해 주세요.";
            return;
        }
        const btn = $("#confirmNewPwdBtn");
        btn.disabled = true;
        $("#resetPwdStatus").textContent = "비밀번호를 변경하는 중...";
        try {
            const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
                method: "PUT",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + recoveryAccessToken,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ password: newPassword })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.msg || data.message || "비밀번호 변경에 실패했어요.");
            recoveryAccessToken = null;
            $("#resetPwdDlg").close();
            $("#authStatus").textContent = "비밀번호가 성공적으로 변경되었어요! 새 비밀번호로 로그인해 주세요.";
        } catch (err) {
            $("#resetPwdStatus").textContent = err.message || String(err);
        } finally {
            btn.disabled = false;
        }
    };
}

let adminPanelOpen = false;

function setAdminPanelOpen(open) {
    adminPanelOpen = Boolean(open);
    const panel = $("#adminAuthPanel");
    const gearBtn = $("#adminGearBtn");
    if (panel) panel.hidden = !adminPanelOpen;
    if (gearBtn) {
        gearBtn.setAttribute("aria-expanded", String(adminPanelOpen));
        gearBtn.setAttribute("aria-label", adminPanelOpen ? "관리자 설정 닫기" : "관리자 설정 열기");
    }
}

if ($("#adminGearBtn")) {
    $("#adminGearBtn").addEventListener("click", () => {
        setAdminPanelOpen(!adminPanelOpen);
    });
}

if ($("#authLoginBtn")) $("#authLoginBtn").onclick = signInFanart;
if ($("#authSignupBtn")) $("#authSignupBtn").onclick = signUpFanart;
if ($("#authForgotBtn")) $("#authForgotBtn").onclick = sendPasswordResetEmail;
if ($("#authLogoutBtn")) {
    $("#authLogoutBtn").onclick = () => {
        setMemberSession(null);
        $("#authStatus").textContent = "로그아웃되었어요.";
    };
}
if ($("#adminLoginBtn")) $("#adminLoginBtn").onclick = signInAdmin;
if ($("#adminLogoutBtn")) {
    $("#adminLogoutBtn").onclick = () => {
        setAdminSession(null);
        $("#adminStatus").textContent = "관리자 로그아웃되었어요.";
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
    const isBlocked = repost === "X";
    dlg.className = isBlocked ? "art-preview-dlg is-no-repost" : "art-preview-dlg";
    dlg.innerHTML = `
      <div class="dlg-head">
        <div>
          <h2 style="margin:0">${escHtml(memberName)} 팬아트</h2>
          <div class="tag">${escHtml(item.artist || "익명 팬")} · 퍼가기 ${escHtml(repost)} · ♥ ${Number(item.likes) || 0} · ${escHtml(item.created_date || "")}</div>
        </div>
        <button class="dlg-x" id="closeArtBtn" type="button" aria-label="닫기" title="닫기">${CLOSE_X_SVG}</button>
      </div>
      <div class="stage" style="max-height:70vh;overflow:auto;display:flex;justify-content:center;align-items:center;margin:12px 0">
        <img src="${escHtml(item.image_url)}" alt="${escHtml(memberName)} 팬아트" draggable="${isBlocked ? "false" : "true"}" style="max-width:100%;max-height:65vh;object-fit:contain;border-radius:12px">
      </div>`;

    const previewImg = dlg.querySelector(".stage img");
    if (previewImg && isBlocked) {
        previewImg.addEventListener("contextmenu", e => e.preventDefault());
        previewImg.addEventListener("dragstart", e => e.preventDefault());
    }

    $("#closeArtBtn").onclick = () => dlg.close();
    if (!dlg.open) dlg.showModal();
}

function canDeleteFanart(item) {
    if (isAdminUser()) return true;
    const user = getCurrentUser();
    if (!user || !user.id || !item || !item.user_id) return false;
    return String(item.user_id) === String(user.id);
}

async function toggleFanartLike(id) {
    const item = fanarts.find(x => String(x.id) === String(id));
    if (!item) return;
    const likedSet = getLikedSet();
    const key = String(id);
    const alreadyLiked = likedSet.has(key);
    const currentCount = Number(item.likes) || 0;
    const nextCount = alreadyLiked ? Math.max(0, currentCount - 1) : currentCount + 1;

    if (alreadyLiked) likedSet.delete(key);
    else likedSet.add(key);
    saveLikedSet(likedSet);
    item.likes = nextCount;
    renderFanart();

    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?id=eq.${encodeURIComponent(id)}`,
            {
                method: "PATCH",
                headers: sbHeaders({
                    "Content-Type": "application/json",
                    "Prefer": "return=representation"
                }),
                body: JSON.stringify({ likes: nextCount })
            }
        );
        if (!res.ok) throw new Error(await res.text());
    } catch (err) {
        console.error("좋아요 저장 오류:", err);
    }
}

function renderFanart() {
    syncFanartFormByAuth();
    initArtMemberSelect();
    const grid = $("#artGrid");
    if (!grid) return;
    if (!fanarts.length) {
        grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">아직 등록된 팬아트가 없어요. 첫 번째 그림 카드를 올려보세요!</p></div>`;
        return;
    }
    const likedSet = getLikedSet();
    const admin = isAdminUser();

    grid.innerHTML = fanarts.map((item, idx) => {
        const mem = item.member_id ? byId(item.member_id) : null;
        const mClass = mem ? `m-${mem.id}` : "";
        const memberName = mem ? mem.name : "자유 주제";
        const repost = item.repost === "X" ? "X" : "O";
        const isBlocked = repost === "X";
        const canDel = canDeleteFanart(item);
        const isLiked = likedSet.has(String(item.id));
        const likeCount = Number(item.likes) || 0;

        const delBtnHtml = canDel
            ? `<button class="art-del ${admin ? "is-admin-del" : ""}" type="button" data-id="${escHtml(item.id)}" aria-label="팬아트 삭제" title="${admin ? "관리자 권한으로 삭제" : "내 팬아트 삭제"}">${CLOSE_X_SVG}</button>`
            : "";

        return `
        <article class="card art-card ${mClass} ${canDel ? "has-del" : ""} ${isBlocked ? "is-no-repost" : ""}" data-idx="${idx}">
          <div class="ph" style="cursor:pointer">
            <img src="${escHtml(item.image_url)}" alt="${escHtml(memberName)} 팬아트" loading="lazy" draggable="${isBlocked ? "false" : "true"}">
          </div>
          <span class="gen">${escHtml(memberName)}</span>
          <button class="art-like ${isLiked ? "is-liked" : ""}" type="button" data-id="${escHtml(item.id)}" aria-pressed="${isLiked}" aria-label="좋아요">
            <span class="heart-ico">${isLiked ? "♥" : "♡"}</span>
            <span>${likeCount}</span>
          </button>
          ${delBtnHtml}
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

    grid.querySelectorAll(".art-card.is-no-repost .ph, .art-card.is-no-repost .ph img").forEach(el => {
        el.addEventListener("contextmenu", e => e.preventDefault());
        el.addEventListener("dragstart", e => e.preventDefault());
    });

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

    grid.querySelectorAll(".art-like").forEach(btn => {
        btn.onclick = e => {
            e.stopPropagation();
            const id = btn.dataset.id;
            if (id) toggleFanartLike(id);
        };
    });

    grid.querySelectorAll(".art-del").forEach(btn => {
        btn.onclick = async e => {
            e.stopPropagation();
            const id = btn.dataset.id;
            if (!id) return;
            const msg = isAdminUser()
                ? "관리자 권한으로 이 팬아트 카드를 삭제할까요?"
                : "이 팬아트 카드를 삭제할까요?";
            if (!confirm(msg)) return;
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
        const user = getCurrentUser();
        if (!user || !user.id) {
            $("#artStatus").textContent = "로그인한 회원만 팬아트를 등록할 수 있어요. 메인 홈에서 로그인해 주세요.";
            return;
        }

        const artist = getFanNickname() || "팬 작가";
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
                        user_id: user.id,
                        member_id: memberId,
                        artist,
                        repost,
                        likes: 0,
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
            $("#artArtist").value = artist;
            $("#artMember").value = "";
            $("#artUrl").value = "";
            $("#artFile").value = "";
            const defaultRadio = document.querySelector('input[name="artRepost"][value="O"]');
            if (defaultRadio) defaultRadio.checked = true;
            $("#artStatus").textContent = `${artist} 님 이름으로 팬아트 카드가 등록되었어요!`;
            await fetchFanarts();
        } catch (err) {
            $("#artStatus").textContent = err.message || String(err);
        } finally {
            syncFanartFormByAuth();
        }
    };
}

// ===== 화면 전환 (주소 뒤 #이름으로 이동) =====

let initialRouteDone = false;

function goHome(e) {
    if (e) e.preventDefault();
    if ($("#dlg") && $("#dlg").open) $("#dlg").close();
    if (location.hash !== "#home") location.hash = "home";
    else route();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

if ($("#homeLogo")) {
    $("#homeLogo").addEventListener("click", goHome);
}

function route() {
    checkRecoveryHash();
    const rawHash = (location.hash || "").replace(/^#/, "").trim();
    const isFirstVisit = !initialRouteDone;
    initialRouteDone = true;

    const isProfile = rawHash.startsWith("m-");
    const pages = ["home", "members", "covers", "calendar", "quiz", "fanart"];
    const page = isProfile
        ? "members"
        : (pages.includes(rawHash) ? rawHash : "home");

    if (!rawHash || (!isProfile && !pages.includes(rawHash))) {
        if (location.hash !== "#home") {
            history.replaceState(null, "", "#home");
        }
    }

    if (isProfile || page !== "quiz") {
        resetQuiz();
    }

    pages.forEach(p => {
        const el = document.getElementById(p);
        if (el) {
            const shouldShow = p === page;
            el.hidden = !shouldShow;
            el.style.display = shouldShow ? "block" : "none";
        }
    });

    $("#nav").querySelectorAll("a").forEach(a => {
        const active = a.getAttribute("href") === "#" + page;
        if (active) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
    });

    if (isProfile) {
        openProfile(rawHash.slice(2));
    } else if ($("#dlg") && $("#dlg").open) {
        $("#dlg").close();
    }

    if (page === "home") renderAuthUI();
    if (page === "covers") {
        renderCoverFilters();
        renderCoverGrid();
    }
    if (page === "calendar") {
        renderCal();
        renderNotes();
    }
    if (page === "quiz") renderQuiz();
    if (page === "fanart") renderFanart();

    if (!isFirstVisit && !isProfile) {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

checkRecoveryHash();
window.addEventListener("hashchange", route);
memberSession = loadStorageSession(MEMBER_AUTH_KEY);
adminSession = loadStorageSession(ADMIN_AUTH_KEY);
fetchCalendarNotes();
renderFilters();
renderGrid();
renderCoverFilters();
renderCoverGrid();
renderCal();
renderNotes();
renderUpcoming();
renderQuiz();
initArtMemberSelect();
renderAuthUI();
fetchFanarts();
route();
