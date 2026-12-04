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
if ($("#closeAuthDlgBtn")) {
    $("#closeAuthDlgBtn").innerHTML = CLOSE_X_SVG;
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
if ($("#authDlg")) {
    $("#authDlg").addEventListener("click", e => {
        if (e.target === $("#authDlg")) $("#authDlg").close();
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
    return `<div class="stage profile-stage"><span id="ltr">${ch}<br>아직 사진이 없어요</span><img id="big" alt="" hidden></div><div style="text-align:center;margin:0 0 10px"><span id="cap"></span></div><div class="thumbs" id="thumbs">${outfitsOf(m).map(([l, s]) => `<button type="button" class="th" data-l="${l}" aria-pressed="false"><img ${imgAttrs(s)} alt="" onerror="tryNext(this)"><small>${l}</small></button>`).join("")}</div>`;
}

function wireGallery() {
    const big = $("#big");
    const show = b => { big.src = b.querySelector("img").src; big.hidden = false; $("#ltr").hidden = true; $("#cap").textContent = b.dataset.l; $("#thumbs").querySelectorAll(".th").forEach(x => x.setAttribute("aria-pressed", String(x === b))); };
    $("#thumbs").querySelectorAll(".th").forEach(b => { b.onclick = () => show(b); b.querySelector("img").addEventListener("load", () => { if (big.hidden) show(b); }); });
}

function getMemberYoutubeChannelUrl(m) {
    const chObj = MEMBER_YT_CHANNELS.find(c => c.id === m.id);
    const cid = (m.youtubeId || (chObj && chObj.channelId) || "").trim();
    if (cid) return `https://www.youtube.com/channel/${cid}`;
    if (chObj && chObj.handle) return `https://www.youtube.com/${chObj.handle}`;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(m.name);
}

function getMemberChzzkUrl(m) {
    const raw = (m.chzzkUrl || "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    return `https://chzzk.naver.com/${raw.replace(/^\/+/, "")}`;
}

function openProfile(id) {
    const m = byId(id);
    if (!m) return;

    const heightText = (m.height || "").trim() || "-";
    const ytChannelUrl = getMemberYoutubeChannelUrl(m);
    const chzzkChannelUrl = getMemberChzzkUrl(m);

    const rows = [
        ["소속", GEN[m.g]],
        ["영문명", m.en],
        ["생일", bdText(m)],
        ["키", heightText],
        ["데뷔", m.debut],
        m.role ? ["역할", m.role] : null,
        m.fan ? ["팬 이름", m.fan] : null
    ].filter(Boolean);

    $("#dlg").className = "profile-dlg";
    $("#dlg").innerHTML = `
      <div class="dlg-head">
        <div>
          <h2 style="margin:0">${escHtml(m.name)}</h2>
          <div class="tag">${escHtml(m.en)}</div>
        </div>
        <button type="button" class="dlg-x" id="closeBtn" aria-label="닫기" title="닫기">${CLOSE_X_SVG}</button>
      </div>
      ${gallery(m)}
      <dl>${rows.map(r => `<dt>${escHtml(r[0])}</dt><dd>${escHtml(r[1])}</dd>`).join("")}</dl>
      ${m.note ? `<p>${escHtml(m.note)}</p>` : ""}
      <div class="row profile-link-row">
        <a class="btn main" href="${videoUrl(m)}" target="_blank" rel="noopener noreferrer">${m.id === "gangji" ? "유튜브에서 찾아보기" : "데뷔 영상 보기"}</a>
        <a class="btn yt-link-btn" href="${escHtml(ytChannelUrl)}" target="_blank" rel="noopener noreferrer">▶ 유튜브 채널 바로가기</a>
        ${chzzkChannelUrl ? `<a class="btn chzzk-link-btn" href="${escHtml(chzzkChannelUrl)}" target="_blank" rel="noopener noreferrer">⚡ 치지직 채널 바로가기</a>` : ""}
      </div>`;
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

const SITE_MEMBERS_TABLE = "site_members";
const LOCAL_MEMBERS_KEY = "pastelhouse-local-members-v1";
let verifiedAvailableId = "";

function sanitizeLoginId(raw) {
    return String(raw || "").trim().replace(/\s+/g, "");
}

function normalizeLoginId(raw) {
    return sanitizeLoginId(raw).toLowerCase();
}

function isValidSimplePassword(pwd) {
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*._-]{4,}$/.test(String(pwd || ""));
}

async function hashPasswordWithSalt(password, salt) {
    const enc = new TextEncoder();
    const data = enc.encode(`${salt}:${password}`);
    if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest("SHA-256", data);
        const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
        return `${salt}$${hex}`;
    }
    let h = 2166136261;
    const str = `${salt}:${password}`;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return `${salt}$${(h >>> 0).toString(16)}`;
}

async function verifyPasswordHash(password, storedHash) {
    if (!storedHash || !storedHash.includes("$")) return false;
    const [salt] = storedHash.split("$");
    const computed = await hashPasswordWithSalt(password, salt);
    return computed === storedHash;
}

function loadLocalMembers() {
    try {
        const raw = localStorage.getItem(LOCAL_MEMBERS_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
    } catch (e) {
        return [];
    }
}

function saveLocalMembers(list) {
    try {
        localStorage.setItem(LOCAL_MEMBERS_KEY, JSON.stringify(list));
    } catch (e) { }
}

async function findSiteMemberByUsername(username) {
    const cleanId = normalizeLoginId(username);
    if (!cleanId) return null;
    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${SITE_MEMBERS_TABLE}?username=ilike.${encodeURIComponent(cleanId)}&select=id,username,password_hash,nickname&limit=1`,
            {
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY
                }
            }
        );
        if (res.ok) {
            const rows = await res.json();
            if (Array.isArray(rows) && rows.length) {
                return { ...rows[0], _source: "supabase" };
            }
        }
    } catch (e) { }

    const localList = loadLocalMembers();
    const found = localList.find(m => normalizeLoginId(m.username) === cleanId);
    return found ? { ...found, _source: "local" } : null;
}

async function createSiteMember({ username, password }) {
    const displayId = sanitizeLoginId(username);
    const cleanId = normalizeLoginId(displayId);
    if (!displayId || displayId.length < 2) {
        throw new Error("아이디는 2자 이상으로 입력해 주세요.");
    }
    if (!isValidSimplePassword(password)) {
        throw new Error("비밀번호는 영어와 숫자를 조합해 4자 이상으로 입력해 주세요.");
    }

    const existing = await findSiteMemberByUsername(cleanId);
    if (existing) {
        throw new Error("이미 사용 중인 아이디예요. 다른 아이디를 입력해 주세요.");
    }

    const salt = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const passwordHash = await hashPasswordWithSalt(password, salt);
    const displayNick = displayId;
    const memberId = `ph_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    let syncedCloud = false;
    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${SITE_MEMBERS_TABLE}`,
            {
                method: "POST",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY,
                    "Content-Type": "application/json",
                    "Prefer": "return=representation"
                },
                body: JSON.stringify([{
                    id: memberId,
                    username: displayId,
                    password_hash: passwordHash,
                    nickname: displayNick
                }])
            }
        );
        if (res.ok) {
            const rows = await res.json();
            syncedCloud = true;
            const created = (Array.isArray(rows) && rows[0]) ? rows[0] : {
                id: memberId,
                username: cleanId,
                password_hash: passwordHash,
                nickname: displayNick
            };
            const localList = loadLocalMembers().filter(m => normalizeLoginId(m.username) !== cleanId);
            localList.push(created);
            saveLocalMembers(localList);
            return { user: created, syncedCloud };
        }
    } catch (e) { }

    const fallbackMember = {
        id: memberId,
        username: displayId,
        password_hash: passwordHash,
        nickname: displayNick
    };
    const localList = loadLocalMembers().filter(m => normalizeLoginId(m.username) !== cleanId);
    localList.push(fallbackMember);
    saveLocalMembers(localList);
    return { user: fallbackMember, syncedCloud };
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
    return (user.nickname)
        || (user.user_metadata && (user.user_metadata.nickname || user.user_metadata.full_name))
        || (user.username)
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

// ===== 회원별 개인 달력 =====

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
        notice.innerHTML = `<strong>${escHtml(getFanNickname())}</strong> 님의 개인 캘린더 메모가 저장되어 관리돼요.`;
    } else {
        notice.innerHTML = `캘린더 메모를 저장하려면 <a href="#home" style="color:var(--acc);font-weight:700">홈에서 로그인</a>해 주세요. (기념일 조회는 바로 가능해요)`;
    }
}

function getUpcomingEntries(limit = 5) {
    const baseMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const list = [];
    M.forEach(m => [["bd", "생일"], ["dmd", "데뷔 기념일"]].forEach(([f, l]) => {
        if (!m[f]) return;
        let d = new Date(today.getFullYear(), Number(m[f].slice(0, 2)) - 1, Number(m[f].slice(3)));
        if (d < baseMidnight) d.setFullYear(d.getFullYear() + 1);
        const diffDays = Math.round((d - baseMidnight) / 86400000);
        const dday = diffDays === 0 ? "D-DAY" : "D-" + diffDays;
        list.push({
            d,
            dday,
            memberId: m.id,
            text: m.name + " " + l,
            dateLabel: `${d.getMonth() + 1}월 ${d.getDate()}일`
        });
    }));
    list.sort((a, b) => a.d - b.d);
    return typeof limit === "number" ? list.slice(0, limit) : list;
}

function renderHomeUpcomingAndNotes() {
    const upBox = $("#homeUpcomingList");
    if (upBox) {
        const items = getUpcomingEntries(3);
        upBox.innerHTML = items.map(x => `
          <a class="home-anniv-pill" href="#m-${escHtml(x.memberId)}">
            <span class="dday-tag">${escHtml(x.dday)}</span>
            <span class="anniv-name">${escHtml(x.text)}</span>
            <span class="anniv-date">${escHtml(x.dateLabel)}</span>
          </a>`).join("");
    }

    const pBox = $("#homePersonalNotes");
    if (!pBox) return;
    const user = getCurrentUser();
    if (!user) {
        pBox.innerHTML = `<div class="home-note-empty">로그인하면 개인 캘린더 메모를 이곳에서도 바로 확인할 수 있어요.</div>`;
        return;
    }

    const flat = [];
    Object.keys(notes).sort().forEach(dateKey => {
        (notes[dateKey] || []).forEach(content => {
            const trimmed = String(content || "").trim();
            if (trimmed) flat.push({ dateKey, content: trimmed });
        });
    });

    if (!flat.length) {
        pBox.innerHTML = `<div class="home-note-empty">아직 등록된 개인 캘린더 메모가 없어요. <a href="#calendar">캘린더에서 메모 남기기</a></div>`;
        return;
    }

    const visibleNotes = flat.slice(0, 3);
    pBox.innerHTML = visibleNotes.map(item => `
      <a class="home-note-chip" href="#calendar">
        <span class="note-date">${escHtml(item.dateKey)}</span>
        <span class="note-txt">${escHtml(item.content)}</span>
      </a>`).join("");
}

let calendarFetchSeq = 0;

async function fetchCalendarNotes() {
    const seq = ++calendarFetchSeq;
    const user = getCurrentUser();
    clearCalendarNotesState();
    renderCal();
    renderNotes();
    renderHomeUpcomingAndNotes();
    if (!user || !user.id) return;

    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/calendar_notes?user_id=eq.${encodeURIComponent(user.id)}&select=id,note_date,content&order=id.asc`,
            { headers: sbHeaders() }
        );
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        if (seq !== calendarFetchSeq) return;

        clearCalendarNotesState();
        rows.forEach(r => {
            if (!notes[r.note_date]) notes[r.note_date] = [];
            if (!noteRowsByKey[r.note_date]) noteRowsByKey[r.note_date] = [];
            notes[r.note_date].push(r.content);
            noteRowsByKey[r.note_date].push(r.id);
        });
        renderCal();
        renderNotes();
        renderHomeUpcomingAndNotes();
    } catch (err) {
        if (seq !== calendarFetchSeq) return;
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
                const notice = $("#calAccountNotice");
                if (notice) notice.textContent = "메모 삭제 실패: " + (err.message || err);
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
    const list = getUpcomingEntries(5);
    $("#upcoming").innerHTML = list.map(x => `<li><span>${escHtml(x.text)}</span><span>${escHtml(x.dateLabel)}</span></li>`).join("");
}

// ===== 취향 테스트 =====

let qi = 0, score = {}, quizStarted = false;

function resetQuiz() {
    quizStarted = false;
    qi = 0;
    score = {};
}

function renderFanCreationsList() {
    const list = (typeof FAN_CREATIONS !== "undefined" && Array.isArray(FAN_CREATIONS)) ? FAN_CREATIONS : [];
    if (!list.length) {
        return `<p class="tag" style="margin:0">members.js의 FAN_CREATIONS 목록에 링크를 추가하면 이곳에 표시됩니다.</p>`;
    }
    return `
      <div class="fan-links-scroll" role="region" aria-label="팬사이트 및 팬게임 목록">
        ${list.map(item => {
            const href = (item.url || "").trim();
            const tag = escHtml(item.tag || "FAN LINK");
            const title = escHtml(item.title || "팬사이트");
            const desc = escHtml(item.desc || "");
            if (href) {
                return `
                <a class="fan-link-card" href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">
                  <div class="fan-link-meta">
                    <span class="pill-badge">${tag}</span>
                    <strong>${title}</strong>
                    ${desc ? `<p>${desc}</p>` : ""}
                  </div>
                  <span class="btn main fan-link-go">바로가기 ↗</span>
                </a>`;
            }
            return `
              <div class="fan-link-card is-placeholder">
                <div class="fan-link-meta">
                  <span class="pill-badge">${tag}</span>
                  <strong>${title}</strong>
                  ${desc ? `<p>${desc}</p>` : ""}
                </div>
                <span class="btn ghost is-empty">링크 준비중</span>
              </div>`;
        }).join("")}
      </div>`;
}

function renderQuizStart() {
    const box = $("#quiz");
    if (!box) return;
    box.innerHTML = `
      <div class="panel res">
        <span class="eyebrow">CONTENTS · PERSONAL MATCH</span>
        <h2 style="margin:6px 0;font-size:clamp(22px,4.5vw,28px)">나에게 맞는 스텔라이브 찾기</h2>
        <p class="tag" style="margin:8px 0 22px;font-size:14px">어떤 멤버가 나에게 어울릴까?</p>
        <div class="row" style="justify-content:center;margin-top:0">
          <button class="btn main" id="startQuizBtn" type="button" style="padding:10px 24px">테스트 시작하기</button>
        </div>
      </div>
      <div class="panel fan-creations-panel">
        <div class="section-head" style="margin-bottom:14px;padding-bottom:10px">
          <div>
            <span class="eyebrow">FAN SITES &amp; GAMES</span>
            <h2 style="font-size:20px">팬메이드 사이트 &amp; 팬게임</h2>
          </div>
          <span class="tag">스크롤해서 더 보기</span>
        </div>
        ${renderFanCreationsList()}
      </div>
      <div class="panel guideline-note-panel">
        <div class="guideline-note-head">
          <div>
            <span class="eyebrow">2ND CREATION GUIDELINE</span>
            <h3 style="margin:4px 0 0;font-size:17px">스텔라이브 2차 창작 가이드라인 안내</h3>
          </div>
          <a class="btn ghost" href="https://stellive.me/guideline" target="_blank" rel="noopener noreferrer">가이드라인 원문 ↗</a>
        </div>
        <ul class="guideline-checklist">
          <li><strong>비공식 팬페이지 명시:</strong> 본 사이트는 스텔라이브 공식 서비스가 아니며, 스텔라이브 로고를 핵심 디자인 요소로 사용하지 않습니다.</li>
          <li><strong>비영리 및 권리 존중:</strong> 공식 저작물·외부 창작물(팬사이트·팬게임·음원 등)의 원작자 권리와 이용 조건을 존중하며, 불특정 다수에게 공개되는 장소에서는 비공식 팬 활동임을 명확히 표기합니다.</li>
          <li><strong>외부 링크 유의사항:</strong> 연결된 팬사이트·팬게임은 각 제작자의 창작물이며, 각 사이트의 이용 규칙 및 2차 창작 가이드라인 준수 여부에 따라 목록이 조정될 수 있습니다.</li>
        </ul>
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

    const topImgBase = outfitsOf(top)[0][1];
    const topInitial = top.name.split(" ").pop().charAt(0);

    box.innerHTML = `
      <div class="panel res m-${escHtml(top.id)}">
        <div class="res-photo-wrap">
          <span class="res-photo-fallback">${escHtml(topInitial)}</span>
          <img ${imgAttrs(topImgBase)} alt="${escHtml(top.name)}" onload="this.previousElementSibling.hidden=true" onerror="tryNext(this)">
        </div>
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
        const nick = mUser.username || mUser.nickname || "팬 작가";
        if (badge) { badge.textContent = "로그인됨"; badge.classList.add("is-logged-in"); }
        if (status) status.textContent = `${nick} 님으로 로그인되어 있어요.`;
        if (loggedOutBox) loggedOutBox.hidden = true;
        if (loggedInBox) loggedInBox.hidden = false;
        if (userLabel) userLabel.textContent = `${nick} 님`;
        if (userSub) userSub.textContent = "팬아트 등록 시 이 아이디가 작가명으로 표시돼요";
    } else {
        if (badge) { badge.textContent = "비로그인"; badge.classList.remove("is-logged-in"); }
        if (status) status.textContent = "파스텔하우스 아이디로 로그인하면 팬아트 작가명 자동 입력·내 팬아트 삭제·개인 캘린더 메모를 이용할 수 있어요.";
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
        if (adminSub) adminSub.textContent = adminSession.user.email || "관리자 계정";
        renderAdminManagement();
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
    renderHomeUpcomingAndNotes();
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

let isSignupMode = false;

function resetDupCheckState() {
    verifiedAvailableId = "";
    const dupBtn = $("#checkIdDupBtn");
    if (dupBtn) {
        dupBtn.classList.remove("is-ok");
        dupBtn.textContent = "중복확인";
    }
}

function setAuthModalMode(signup) {
    isSignupMode = Boolean(signup);
    const titleEl = $("#authModalTitle");
    const subEl = $("#authModalSub");
    const dupBtn = $("#checkIdDupBtn");
    const noticeEl = $("#signupPwdNotice");
    const loginBtn = $("#authLoginBtn");
    const signupBtn = $("#authSignupBtn");
    const toggleBtn = $("#toggleSignupModeBtn");
    const statusEl = $("#authModalStatus");

    resetDupCheckState();
    if (statusEl) statusEl.textContent = "";
    if (noticeEl) noticeEl.hidden = !isSignupMode;
    if (isSignupMode) {
        if (titleEl) titleEl.textContent = "Sign Up";
        if (subEl) subEl.textContent = "아이디(팬아트에 표시될 사용자 이름)와 비밀번호를 만들어 주세요";
        if (dupBtn) dupBtn.hidden = false;
        if (loginBtn) loginBtn.hidden = true;
        if (signupBtn) signupBtn.hidden = false;
        if (toggleBtn) toggleBtn.textContent = "이미 계정이 있어요 · 로그인";
    } else {
        if (titleEl) titleEl.textContent = "Login";
        if (subEl) subEl.textContent = "파스텔하우스 아이디로 로그인하세요";
        if (dupBtn) dupBtn.hidden = true;
        if (loginBtn) loginBtn.hidden = false;
        if (signupBtn) signupBtn.hidden = true;
        if (toggleBtn) toggleBtn.textContent = "파스텔하우스 아이디 만들기";
    }
}

async function checkDuplicateId() {
    const rawId = ($("#authEmail").value || "").trim();
    const displayId = sanitizeLoginId(rawId);
    const cleanId = normalizeLoginId(displayId);

    if (!displayId || displayId.length < 2) {
        resetDupCheckState();
        setAuthFeedback("아이디는 2자 이상으로 입력한 뒤 중복확인을 눌러 주세요.");
        if ($("#authEmail")) $("#authEmail").focus();
        return false;
    }

    const dupBtn = $("#checkIdDupBtn");
    if (dupBtn) dupBtn.disabled = true;
    setAuthFeedback("아이디 사용 가능 여부를 확인하는 중...");
    try {
        const existing = await findSiteMemberByUsername(cleanId);
        if (existing) {
            resetDupCheckState();
            setAuthFeedback(`'${displayId}' 은(는) 이미 사용 중인 아이디예요. 다른 아이디를 입력해 주세요.`);
            return false;
        }
        verifiedAvailableId = cleanId;
        if (dupBtn) {
            dupBtn.classList.add("is-ok");
            dupBtn.textContent = "사용가능 ✓";
        }
        setAuthFeedback(`'${displayId}' 아이디는 사용할 수 있어요! 비밀번호를 입력해 가입을 완료해 주세요.`);
        return true;
    } catch (err) {
        resetDupCheckState();
        setAuthFeedback("중복확인 중 오류가 발생했어요: " + (err.message || err));
        return false;
    } finally {
        if (dupBtn) dupBtn.disabled = false;
    }
}

function openAuthModal({ admin = false, signup = false, focusEmail = false } = {}) {
    const dlg = $("#authDlg");
    if (!dlg) return;
    const memberView = $("#memberAuthModalView");
    const adminView = $("#adminAuthModalView");

    if (admin) {
        if (memberView) memberView.hidden = true;
        if (adminView) adminView.hidden = false;
    } else {
        if (adminView) adminView.hidden = true;
        if (memberView) memberView.hidden = false;
        setAuthModalMode(signup);
    }

    if (!dlg.open) dlg.showModal();
    if (focusEmail && $("#authEmail")) {
        setTimeout(() => $("#authEmail").focus(), 40);
    }
}

function setAuthFeedback(msg) {
    if ($("#authStatus")) $("#authStatus").textContent = msg;
    if ($("#authModalStatus")) $("#authModalStatus").textContent = msg;
}

async function signInFanart() {
    const rawId = ($("#authEmail").value || "").trim();
    const password = ($("#authPassword").value || "").trim();
    if (!rawId || !password) {
        setAuthFeedback("아이디와 비밀번호를 모두 입력해 주세요.");
        return;
    }
    const cleanId = normalizeLoginId(rawId);
    if (!cleanId) {
        setAuthFeedback("올바른 아이디를 입력해 주세요.");
        return;
    }

    const btn = $("#authLoginBtn");
    btn.disabled = true;
    setAuthFeedback("로그인하는 중...");
    try {
        const found = await findSiteMemberByUsername(cleanId);
        if (!found) {
            throw new Error("존재하지 않는 아이디예요. 먼저 회원가입을 해 주세요.");
        }
        const ok = await verifyPasswordHash(password, found.password_hash);
        if (!ok) {
            throw new Error("비밀번호가 일치하지 않아요.");
        }
        const safeUser = {
            id: found.id,
            username: found.username,
            nickname: found.nickname || found.username
        };
        setMemberSession({ user: safeUser });
        $("#authPassword").value = "";
        setAuthFeedback(`${getFanNickname()} 님, 환영해요!`);
        if ($("#authDlg") && $("#authDlg").open) $("#authDlg").close();
    } catch (err) {
        setAuthFeedback(err.message || String(err));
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
    const rawId = ($("#authEmail").value || "").trim();
    const displayId = sanitizeLoginId(rawId);
    const cleanId = normalizeLoginId(displayId);
    const password = ($("#authPassword").value || "").trim();

    if (!displayId || !password) {
        setAuthFeedback("아이디와 비밀번호를 모두 입력해 주세요.");
        return;
    }
    if (displayId.length < 2) {
        setAuthFeedback("아이디는 2자 이상으로 입력해 주세요.");
        return;
    }
    if (verifiedAvailableId !== cleanId) {
        setAuthFeedback("먼저 아이디 오른쪽의 '중복확인' 버튼을 눌러 사용 가능 여부를 확인해 주세요.");
        if ($("#checkIdDupBtn")) $("#checkIdDupBtn").focus();
        return;
    }
    if (!isValidSimplePassword(password)) {
        setAuthFeedback("비밀번호는 영어와 숫자를 조합해 4자 이상으로 입력해 주세요.");
        if ($("#authPassword")) $("#authPassword").focus();
        return;
    }

    const btn = $("#authSignupBtn");
    btn.disabled = true;
    setAuthFeedback("파스텔하우스 아이디를 만드는 중...");

    try {
        const { user } = await createSiteMember({
            username: displayId,
            password
        });
        resetDupCheckState();
        setMemberSession({ user });
        $("#authPassword").value = "";
        setAuthFeedback(`${getFanNickname()} 님, 회원가입 및 로그인이 완료되었어요!`);
        if ($("#authDlg") && $("#authDlg").open) $("#authDlg").close();
    } catch (err) {
        setAuthFeedback(err.message || String(err));
    } finally {
        btn.disabled = false;
    }
}

// ===== 비밀번호 변경 =====
function checkRecoveryHash() {
    // 자체 아이디·비밀번호 로그인 모드에서는 이메일 복구 해시를 사용하지 않습니다.
}

if ($("#closeResetDlgBtn")) {
    $("#closeResetDlgBtn").onclick = () => $("#resetPwdDlg").close();
}

if ($("#confirmNewPwdBtn")) {
    $("#confirmNewPwdBtn").onclick = async () => {
        const rawId = ($("#resetIdInput") ? $("#resetIdInput").value : "").trim();
        const curPwd = ($("#currentPwdInput") ? $("#currentPwdInput").value : "").trim();
        const newPassword = ($("#newPasswordInput").value || "").trim();
        const cleanId = normalizeLoginId(rawId);

        if (!cleanId || !curPwd) {
            $("#resetPwdStatus").textContent = "아이디와 현재 비밀번호를 모두 입력해 주세요.";
            return;
        }
        if (!isValidSimplePassword(newPassword)) {
            $("#resetPwdStatus").textContent = "새 비밀번호는 영어와 숫자를 조합해 4자 이상으로 입력해 주세요.";
            return;
        }

        const btn = $("#confirmNewPwdBtn");
        btn.disabled = true;
        $("#resetPwdStatus").textContent = "비밀번호를 변경하는 중...";
        try {
            const found = await findSiteMemberByUsername(cleanId);
            if (!found) {
                throw new Error("해당 아이디를 찾을 수 없어요.");
            }
            const ok = await verifyPasswordHash(curPwd, found.password_hash);
            if (!ok) {
                throw new Error("현재 비밀번호가 일치하지 않아요.");
            }

            const salt = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
            const nextHash = await hashPasswordWithSalt(newPassword, salt);

            if (found._source === "supabase") {
                const res = await fetch(
                    `${SUPABASE_URL}/rest/v1/${SITE_MEMBERS_TABLE}?id=eq.${encodeURIComponent(found.id)}`,
                    {
                        method: "PATCH",
                        headers: {
                            "apikey": SUPABASE_KEY,
                            "Authorization": "Bearer " + SUPABASE_KEY,
                            "Content-Type": "application/json",
                            "Prefer": "return=representation"
                        },
                        body: JSON.stringify({ password_hash: nextHash })
                    }
                );
                if (!res.ok) throw new Error(await res.text());
            }

            const localList = loadLocalMembers();
            const updatedLocal = localList.map(m =>
                normalizeLoginId(m.username) === cleanId ? { ...m, password_hash: nextHash } : m
            );
            saveLocalMembers(updatedLocal);

            $("#resetPwdDlg").close();
            setAuthFeedback("비밀번호가 변경되었어요! 새 비밀번호로 로그인해 주세요.");
            openAuthModal({ admin: false, signup: false, focusEmail: true });
        } catch (err) {
            $("#resetPwdStatus").textContent = err.message || String(err);
        } finally {
            btn.disabled = false;
        }
    };
}

if ($("#openAuthModalBtn")) {
    $("#openAuthModalBtn").onclick = () => openAuthModal({ admin: false, signup: false, focusEmail: true });
}
if ($("#openSignupModalBtn")) {
    $("#openSignupModalBtn").onclick = () => openAuthModal({ admin: false, signup: true, focusEmail: true });
}

if ($("#toggleSignupModeBtn")) {
    $("#toggleSignupModeBtn").onclick = () => setAuthModalMode(!isSignupMode);
}
if ($("#closeAuthDlgBtn")) {
    $("#closeAuthDlgBtn").onclick = () => $("#authDlg").close();
}
if ($("#adminGearBtn")) {
    $("#adminGearBtn").onclick = () => openAuthModal({ admin: true });
}
if ($("#backToMemberLoginBtn")) {
    $("#backToMemberLoginBtn").onclick = () => openAuthModal({ admin: false, signup: false });
}
if ($("#adminGoFanartBtn")) {
    $("#adminGoFanartBtn").onclick = () => {
        if ($("#authDlg") && $("#authDlg").open) $("#authDlg").close();
    };
}
if ($("#goLoginBtn")) {
    $("#goLoginBtn").onclick = e => {
        if (!getCurrentUser()) {
            e.preventDefault();
            openAuthModal({ admin: false, signup: false, focusEmail: true });
        }
    };
}

if ($("#authLoginBtn")) $("#authLoginBtn").onclick = signInFanart;
if ($("#authSignupBtn")) $("#authSignupBtn").onclick = signUpFanart;
if ($("#adminTabUsersBtn")) $("#adminTabUsersBtn").onclick = () => switchAdminTab("users");
if ($("#adminTabArtsBtn")) $("#adminTabArtsBtn").onclick = () => switchAdminTab("arts");
if ($("#adminKpiUsers")) $("#adminKpiUsers").onclick = () => switchAdminTab("users");
if ($("#adminKpiArts")) $("#adminKpiArts").onclick = () => switchAdminTab("arts");
if ($("#adminRefreshBtn")) $("#adminRefreshBtn").onclick = () => renderAdminManagement(true);
if ($("#adminSearchInput")) {
    $("#adminSearchInput").addEventListener("input", (e) => {
        adminSearchQuery = e.target.value || "";
        renderAdminManagement(false);
    });
}
if ($("#checkIdDupBtn")) $("#checkIdDupBtn").onclick = checkDuplicateId;
if ($("#authEmail")) {
    $("#authEmail").addEventListener("input", () => {
        if (isSignupMode && verifiedAvailableId !== normalizeLoginId($("#authEmail").value)) {
            resetDupCheckState();
        }
    });
}
if ($("#authLogoutBtn")) {
    $("#authLogoutBtn").onclick = () => {
        setMemberSession(null);
        setAuthFeedback("로그아웃되었어요.");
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

function renderHomeRecentFanart() {
    const box = $("#homeRecentFanart");
    if (!box) return;
    if (!fanarts.length) {
        box.innerHTML = `<div class="home-note-empty">아직 올라온 팬아트가 없어요. <a href="#fanart">첫 팬아트 올리기</a></div>`;
        return;
    }

    const recent = fanarts.slice(0, 2);
    box.innerHTML = recent.map(item => {
        const mem = item.member_id ? byId(item.member_id) : null;
        const mClass = mem ? `m-${mem.id}` : "";
        const memberName = mem ? mem.name : "자유 주제";
        const repost = item.repost === "X" ? "X" : "O";
        return `
          <a class="home-art-item ${mClass}" href="#fanart">
            <img src="${escHtml(item.image_url)}" alt="${escHtml(memberName)} 팬아트" loading="lazy">
            <div class="home-art-caption">
              <strong>${escHtml(item.artist || "익명 팬")}</strong>
              <span>${escHtml(memberName)} · 퍼가기 ${escHtml(repost)} · ♥ ${Number(item.likes) || 0}</span>
            </div>
          </a>`;
    }).join("");
}

const FANART_CACHE_KEY = "pastelhouse-fanarts-cache-v1";

function loadFanartsCache() {
    try {
        const raw = localStorage.getItem(FANART_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : null;
    } catch (e) {
        return null;
    }
}

function saveFanartsCache(list) {
    try {
        localStorage.setItem(FANART_CACHE_KEY, JSON.stringify(list.slice(0, 60)));
    } catch (e) { }
}

async function fetchFanarts() {
    const grid = $("#artGrid");
    const cached = loadFanartsCache();
    if (cached && cached.length && !fanarts.length) {
        fanarts = cached;
        renderFanart();
        renderHomeRecentFanart();
        renderHomeRecommendedCovers();
    } else if (grid && !fanarts.length) {
        grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">팬아트 목록을 불러오는 중...</p></div>`;
    }

    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?select=id,user_id,member_id,artist,repost,likes,created_date,image_url&order=id.desc`,
            {
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY
                }
            }
        );
        if (!res.ok) throw new Error(await res.text());
        fanarts = await res.json();
        saveFanartsCache(fanarts);
        renderFanart();
        renderHomeRecentFanart();
    } catch (err) {
        if (!fanarts.length && grid) {
            grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">목록을 불러오지 못했어요: ${escHtml(err.message || err)}</p></div>`;
        }
        renderHomeRecentFanart();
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
    renderHomeRecentFanart();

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
        const updatedRows = await res.json();
        if (Array.isArray(updatedRows) && updatedRows[0] && typeof updatedRows[0].likes === "number") {
            item.likes = updatedRows[0].likes;
            renderFanart();
            renderHomeRecentFanart();
        }
    } catch (err) {
        console.error("좋아요 저장 오류:", err);
    }
}

let fanartSortMode = "recent";
let fanartMemberFilterValue = "all";

function initFanartMemberFilter() {
    const filterEl = $("#fanartMemberFilter");
    if (!filterEl || typeof M === "undefined") return;
    const prev = fanartMemberFilterValue || filterEl.value || "all";
    filterEl.innerHTML =
        `<option value="all">전체 멤버</option>` +
        M.map(m => `<option value="${m.id}">${m.name}</option>`).join("") +
        `<option value="__none__">자유 주제</option>`;
    filterEl.value = prev;
    filterEl.onchange = () => {
        fanartMemberFilterValue = filterEl.value || "all";
        renderFanart();
    };
}

function getSortedFanarts() {
    let list = Array.isArray(fanarts) ? [...fanarts] : [];
    if (fanartMemberFilterValue && fanartMemberFilterValue !== "all") {
        if (fanartMemberFilterValue === "__none__") {
            list = list.filter(item => !item.member_id);
        } else {
            list = list.filter(item => item.member_id === fanartMemberFilterValue);
        }
    }
    if (fanartSortMode === "popular") {
        return list.sort((a, b) => {
            const diff = (Number(b.likes) || 0) - (Number(a.likes) || 0);
            if (diff !== 0) return diff;
            return Number(b.id || 0) - Number(a.id || 0);
        });
    }
    if (fanartSortMode === "oldest") {
        return list.sort((a, b) => Number(a.id || 0) - Number(b.id || 0));
    }
    return list.sort((a, b) => Number(b.id || 0) - Number(a.id || 0));
}

function updateFanartSortUI() {
    const bar = $("#fanartSortBar");
    if (!bar) return;
    bar.querySelectorAll(".fanart-sort-btn").forEach(btn => {
        const active = btn.dataset.sort === fanartSortMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
    });
}

function renderFanart() {
    syncFanartFormByAuth();
    initArtMemberSelect();
    initFanartMemberFilter();
    if ($("#fanartSortBar")) {
        $("#fanartSortBar").querySelectorAll(".fanart-sort-btn").forEach(btn => {
            btn.onclick = () => {
                fanartSortMode = btn.dataset.sort || "recent";
                renderFanart();
            };
        });
    }
    updateFanartSortUI();
    const grid = $("#artGrid");
    if (!grid) return;
    if (!fanarts.length) {
        grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">아직 등록된 팬아트가 없어요. 첫 번째 그림 카드를 올려보세요!</p></div>`;
        return;
    }
    const likedSet = getLikedSet();
    const admin = isAdminUser();
    const sortedList = getSortedFanarts();
    if (!sortedList.length) {
        const targetMem = fanartMemberFilterValue === "__none__"
            ? "자유 주제"
            : ((byId(fanartMemberFilterValue) && byId(fanartMemberFilterValue).name) || "선택한 멤버");
        grid.innerHTML = `<div class="panel" style="width:100%;text-align:center"><p class="tag" style="margin:0">${escHtml(targetMem)} 팬아트가 아직 없어요. 첫 번째 작품을 등록해 보세요!</p></div>`;
        return;
    }

    grid.innerHTML = sortedList.map((item, idx) => {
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
            const item = sortedList[idx];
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


// ===== 홈: 멤버별 유튜브 최신 동영상 가로 스크롤 =====
// 각 멤버의 정확한 유튜브 채널 ID(UC...) 또는 최신 영상 주소를 넣어두면
// 해당 멤버의 실제 최신 영상 썸네일·제목·바로가기 링크로 표시됩니다.

const MEMBER_YT_CHANNELS = [
    { id: "yuni",    name: "아야츠노 유니",  handle: "@ayatsunoyuni",   channelId: "UClbYIn9LDbbFZ9w2shX3K0g", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "huya",    name: "사키하네 후야",  handle: "@sakihanehuya",   channelId: "UC0YQnenKBCu5sGb7H61n6HA", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "hina",    name: "시라유키 히나",  handle: "@shirayukihina",  channelId: "UC1afpiIuBDcjYlmruAa0HiA", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "mashiro", name: "네네코 마시로",  handle: "@neneko_mashiro", channelId: "UC_eeSpMBz8PG4ssdBPnP07g", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "lize",    name: "아카네 리제",    handle: "@akanelize",      channelId: "UC7-m6jQLinZQWIbwm9W-1iw", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "tabi",    name: "아라하시 타비",  handle: "@arahashitabi",   channelId: "UCAHVQ44O81aehLWfy9O6Elw", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "shibuki", name: "텐코 시부키",   handle: "@tenkoshibuki",   channelId: "UCYxLMfeX1CbMBll9MsGlzmw", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "rin",     name: "아오쿠모 린",    handle: "@aokumorin",      channelId: "UCQmcltnre6aG9SkDRYZqFIg", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "nana",    name: "하나코 나나",    handle: "@hanakonana",     channelId: "UCcA21_PzN1EhNe7xS4MJGsQ", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "riko",    name: "유즈하 리코",    handle: "@yuzuhariko",     channelId: "UCj0c1jUr91dTetIQP2pFeLA", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "toa",     name: "시즈키 토아",    handle: "@shizukitoa",     channelId: "UClcSEuDF_g_6g4snw_nAavw", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "rang",    name: "코가네 랑",      handle: "@coganerang",     channelId: "UCQ6LlsI7Bbj2yhSqLMI1gGA", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "hiyori",  name: "하나요 히요리",  handle: "@hanayohiyori",   channelId: "UCHAr9pWGS30akL4MQCQT4uQ", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "mary",    name: "토키노 메리",    handle: "@tokinomary",     channelId: "UCGSt1yNG5l-jpYRLpJ5oNtA", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "kanna",   name: "아이리 칸나",    handle: "@airikanna",      channelId: "UC6YnTqZidFg4WUiXpiCtSSQ", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" },
    { id: "gangji",  name: "강지",          handle: "@GANGZI1",        channelId: "UCIVFv8AiQLqM9oLHTixrNYw", latestVideoUrl: "", latestVideoTitle: "", latestVideoThumb: "", publishedAt: "" }
];

const YT_CACHE_KEY = "pastelhouse-member-yt-latest-v7";
const YT_CACHE_TTL_MS = 1000 * 60 * 20;

function extractYtIdFromLink(link) {
    if (!link) return "";
    const m1 = link.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (m1 && m1[1]) return m1[1];
    const m2 = link.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (m2 && m2[1]) return m2[1];
    const m3 = link.match(/\/shorts\/([a-zA-Z0-9_-]{6,})/);
    if (m3 && m3[1]) return m3[1];
    return "";
}

function loadYtCache() {
    try {
        const raw = localStorage.getItem(YT_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.items) || !parsed.items.length) return null;
        if (Date.now() - (parsed.savedAt || 0) > YT_CACHE_TTL_MS) return null;
        return parsed.items;
    } catch (e) {
        return null;
    }
}

function saveYtCache(items) {
    try {
        localStorage.setItem(YT_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), items }));
    } catch (e) { }
}

function buildManualLatestVideoCards() {
    return MEMBER_YT_CHANNELS.map(ch => {
        const mem = (typeof byId === "function") ? byId(ch.id) : null;
        const memberName = (mem && mem.name) ? mem.name : ch.name;
        const rawUrl = (ch.latestVideoUrl || "").trim();
        const vid = extractYtIdFromLink(rawUrl);
        const thumb = (ch.latestVideoThumb || "").trim() || (vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : "");
        const hasVideo = Boolean(rawUrl);
        const ts = ch.publishedAt ? (Date.parse(ch.publishedAt) || 0) : 0;
        return {
            memberId: ch.id,
            memberName,
            title: hasVideo ? ((ch.latestVideoTitle || "").trim() || `${memberName} 최신 영상`) : `${memberName} · 최신 영상 대기중`,
            link: hasVideo ? rawUrl : "",
            thumb,
            dateText: hasVideo
                ? `${memberName}${ch.publishedAt ? " · " + ch.publishedAt.slice(0, 10) : ""}`
                : `${ch.handle} · 영상 주소/채널 ID 미등록`,
            hasVideo,
            ts
        };
    });
}

function handleYtThumbError(img) {
    if (!img) return;
    const step = Number(img.dataset.step || "0");
    const vid = img.dataset.vid || "";
    if (step === 0 && vid) {
        img.dataset.step = "1";
        img.src = `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`;
        return;
    }
    img.remove();
}

function renderYoutubeCards(items) {
    const box = $("#homeYoutubeList");
    if (!box) return;
    const list = (items && items.length) ? items : buildManualLatestVideoCards();

    box.innerHTML = list.map(v => {
        const mClass = v.memberId ? `m-${escHtml(v.memberId)}` : "";
        const memberLabel = v.memberName || (byId(v.memberId) ? byId(v.memberId).name : "멤버");
        const vid = extractYtIdFromLink(v.link);

        if (v.hasVideo && v.link) {
            return `
      <a class="home-yt-card ${mClass}" href="${escHtml(v.link)}" target="_blank" rel="noopener noreferrer">
        <div class="home-yt-thumb-wrap">
          <div class="home-yt-placeholder">${escHtml(memberLabel)}</div>
          ${v.thumb ? `<img src="${escHtml(v.thumb)}" data-vid="${escHtml(vid)}" data-step="0" alt="" loading="lazy" onload="this.classList.add('is-loaded')" onerror="handleYtThumbError(this)">` : ""}
          <span class="home-yt-member-pill">${escHtml(memberLabel)}</span>
          <span class="home-yt-play">▶ 최신영상</span>
        </div>
        <div class="home-yt-info">
          <strong>${escHtml(v.title)}</strong>
          <small>${escHtml(v.dateText || memberLabel)}</small>
        </div>
      </a>`;
        }

        return `
      <div class="home-yt-card is-pending ${mClass}" aria-disabled="true">
        <div class="home-yt-thumb-wrap">
          <div class="home-yt-placeholder">${escHtml(memberLabel)}</div>
          <span class="home-yt-member-pill">${escHtml(memberLabel)}</span>
          <span class="home-yt-play is-muted">대기중</span>
        </div>
        <div class="home-yt-info">
          <strong>${escHtml(v.title)}</strong>
          <small>${escHtml(v.dateText || memberLabel)}</small>
        </div>
      </div>`;
    }).join("");
}

function decodeHtmlEntities(str) {
    if (!str) return "";
    const txt = document.createElement("textarea");
    txt.innerHTML = String(str);
    return txt.value.replace(/\s+/g, " ").trim();
}

async function readUtf8Text(res) {
    const buf = await res.arrayBuffer();
    return new TextDecoder("utf-8").decode(buf);
}

function parseFeedXmlText(xmlText, ch, memberName) {
    if (!xmlText || !xmlText.includes("<entry")) return null;
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "application/xml");
    if (doc.querySelector("parsererror")) return null;
    const entry = doc.querySelector("entry");
    if (!entry) return null;

    const titleEl = entry.querySelector("title");
    const pubEl = entry.querySelector("published") || entry.querySelector("updated");
    const vidEl = entry.querySelector("videoId") || entry.getElementsByTagName("yt:videoId")[0];
    const linkEl = entry.querySelector("link");

    let vid = vidEl ? (vidEl.textContent || "").trim() : "";
    let link = linkEl ? (linkEl.getAttribute("href") || "").trim() : "";
    if (!vid && link) vid = extractYtIdFromLink(link);
    if (!link && vid) link = `https://www.youtube.com/watch?v=${vid}`;
    if (!link) return null;

    const rawTitle = (titleEl && titleEl.textContent) ? titleEl.textContent : `${memberName} 최신 동영상`;
    const title = decodeHtmlEntities(rawTitle) || `${memberName} 최신 동영상`;
    const pubRaw = (pubEl && pubEl.textContent) ? pubEl.textContent.trim() : "";
    const ts = pubRaw ? (Date.parse(pubRaw) || 0) : 0;
    const dateStr = pubRaw ? pubRaw.slice(0, 10) : ch.handle;
    const thumb = vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : "";

    return {
        memberId: ch.id,
        memberName,
        title,
        link,
        thumb,
        dateText: `${memberName} · ${dateStr}`,
        hasVideo: true,
        ts
    };
}

function fetchWithTimeout(url, ms = 5000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

async function fetchSingleMemberLatest(ch, memberName) {
    if (!ch.channelId) return null;
    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${ch.channelId}`;

    try {
        const res = await fetchWithTimeout(`https://corsproxy.io/?${encodeURIComponent(rssUrl)}`, 4500);
        if (res.ok) {
            const xmlText = await readUtf8Text(res);
            const parsed = parseFeedXmlText(xmlText, ch, memberName);
            if (parsed) return parsed;
        }
    } catch (e) { }

    try {
        const res2 = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`, 4500);
        if (res2.ok) {
            const xmlText = await readUtf8Text(res2);
            const parsed = parseFeedXmlText(xmlText, ch, memberName);
            if (parsed) return parsed;
        }
    } catch (e) { }

    try {
        const res3 = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`, 4500);
        if (res3.ok) {
            const rawJson = await readUtf8Text(res3);
            const data = JSON.parse(rawJson);
            if (data && data.status === "ok" && Array.isArray(data.items) && data.items.length) {
                const latest = data.items[0];
                const vid = extractYtIdFromLink(latest.link || latest.guid || "");
                const link = latest.link || (vid ? `https://www.youtube.com/watch?v=${vid}` : "");
                if (!link) return null;
                const pubRaw = latest.pubDate ? String(latest.pubDate) : "";
                const ts = pubRaw ? (Date.parse(pubRaw.replace(" ", "T")) || 0) : 0;
                const dateStr = pubRaw ? pubRaw.slice(0, 10) : ch.handle;
                const thumb = vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : (latest.thumbnail || "");
                const cleanTitle = decodeHtmlEntities(latest.title || "") || `${memberName} 최신 동영상`;
                return {
                    memberId: ch.id,
                    memberName,
                    title: cleanTitle,
                    link,
                    thumb,
                    dateText: `${memberName} · ${dateStr}`,
                    hasVideo: true,
                    ts
                };
            }
        }
    } catch (e) { }

    return null;
}

function sortMemberVideoItems(list) {
    return [...list].sort((a, b) => {
        if (a.hasVideo !== b.hasVideo) return a.hasVideo ? -1 : 1;
        return (b.ts || 0) - (a.ts || 0);
    });
}

async function fetchHomeYoutubeVideos() {
    const box = $("#homeYoutubeList");
    if (!box) return;

    const cached = loadYtCache();
    const baseCards = buildManualLatestVideoCards();
    const initialList = sortMemberVideoItems((cached && cached.length) ? cached : baseCards);
    renderYoutubeCards(initialList);

    const mergedMap = new Map(baseCards.map(c => [c.memberId, c]));
    let anyLiveFetched = false;
    const channelsWithId = MEMBER_YT_CHANNELS.filter(ch => Boolean(ch.channelId));

    for (let i = 0; i < channelsWithId.length; i += 4) {
        const batch = channelsWithId.slice(i, i + 4);
        const results = await Promise.all(batch.map(async ch => {
            const mem = (typeof byId === "function") ? byId(ch.id) : null;
            const memberName = (mem && mem.name) ? mem.name : ch.name;
            return await fetchSingleMemberLatest(ch, memberName);
        }));

        results.forEach(item => {
            if (item) {
                mergedMap.set(item.memberId, item);
                anyLiveFetched = true;
            }
        });

        if (anyLiveFetched) {
            renderYoutubeCards(sortMemberVideoItems(mergedMap.values()));
        }
    }

    if (anyLiveFetched) {
        const finalSorted = sortMemberVideoItems(mergedMap.values());
        saveYtCache(finalSorted);
        renderYoutubeCards(finalSorted);
    }
}


function collectRecommendedCovers() {
    const list = [];
    const members = (typeof M !== "undefined" && Array.isArray(M)) ? M : [];
    members.forEach(m => {
        const covers = (typeof topCoversOf === "function") ? topCoversOf(m) : (Array.isArray(m.topCovers) ? m.topCovers : []);
        covers.forEach((c, idx) => {
            if (!c || !c.url) return;
            const vid = (typeof extractYtIdFromLink === "function") ? extractYtIdFromLink(c.url) : "";
            const thumb = c.thumb
                || (vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : "")
                || ((typeof outfitsOf === "function" && outfitsOf(m)[0]) ? outfitsOf(m)[0][1] : "");
            const songTitle = c.title || (covers.length > 1 ? `${m.name} 추천곡 ${idx + 1}` : `${m.name} 추천곡`);
            list.push({
                memberId: m.id,
                memberName: m.name,
                title: songTitle,
                link: c.url,
                thumb,
                vid
            });
        });
    });
    return list;
}

function renderHomeRecommendedCovers() {
    const box = $("#homeRecCoversList");
    if (!box) return;
    const items = collectRecommendedCovers();
    if (!items.length) {
        box.innerHTML = `<div class="home-yt-card is-pending"><div class="home-yt-info"><strong>등록된 추천 커버곡이 없어요</strong><small>커버송 탭에서 확인해 보세요</small></div></div>`;
        return;
    }

    box.innerHTML = items.map(v => {
        const mClass = v.memberId ? `m-${escHtml(v.memberId)}` : "";
        return `
      <a class="home-yt-card ${mClass}" href="${escHtml(v.link)}" target="_blank" rel="noopener noreferrer">
        <div class="home-yt-thumb-wrap">
          <div class="home-yt-placeholder">${escHtml(v.memberName)}</div>
          ${v.thumb ? `<img src="${escHtml(v.thumb)}" data-vid="${escHtml(v.vid)}" data-step="0" alt="" loading="lazy" onload="this.classList.add('is-loaded')" onerror="handleYtThumbError(this)">` : ""}
          <span class="home-yt-member-pill">${escHtml(v.memberName)}</span>
          <span class="home-yt-play is-rec">★ 추천곡</span>
        </div>
        <div class="home-yt-info">
          <strong>${escHtml(v.title)}</strong>
          <small>${escHtml(v.memberName)} · 추천 커버</small>
        </div>
      </a>`;
    }).join("");
}

if ($("#ytScrollLeft")) {
    $("#ytScrollLeft").onclick = () => {
        const track = $("#homeYoutubeList");
        if (track) track.scrollBy({ left: -560, behavior: "smooth" });
    };
}
if ($("#ytScrollRight")) {
    $("#ytScrollRight").onclick = () => {
        const track = $("#homeYoutubeList");
        if (track) track.scrollBy({ left: 560, behavior: "smooth" });
    };
}

if ($("#recScrollLeft")) {
    $("#recScrollLeft").onclick = () => {
        const track = $("#homeRecCoversList");
        if (track) track.scrollBy({ left: -560, behavior: "smooth" });
    };
}
if ($("#recScrollRight")) {
    $("#recScrollRight").onclick = () => {
        const track = $("#homeRecCoversList");
        if (track) track.scrollBy({ left: 560, behavior: "smooth" });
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

    if (page === "home") {
        renderAuthUI();
        renderHomeUpcomingAndNotes();
        renderHomeRecentFanart();
    }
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

const THEME_STORAGE_KEY = "pastelhouse-theme-mode";

function getCurrentTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return "dark";
}

function applyThemeMode(mode, persist = true) {
    const next = mode === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (persist) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (e) { }
    }
    const btn = $("#themeToggleBtn");
    const ico = $("#themeToggleIcon");
    const lbl = $("#themeToggleLabel");
    const isLight = next === "light";
    if (btn) {
        btn.setAttribute("aria-pressed", isLight ? "true" : "false");
        btn.setAttribute("aria-label", isLight ? "다크모드 전환" : "라이트모드 전환");
        btn.title = isLight ? "다크모드로 전환" : "라이트모드로 전환";
    }
    if (ico) ico.textContent = isLight ? "🌙" : "☀";
    if (lbl) lbl.textContent = isLight ? "DARK" : "LIGHT";
    const modeChar = $("#themeToggleModeChar");
    if (modeChar) modeChar.textContent = isLight ? "L" : "D";
}

function runThemeTransitionFromBtn(btn, nextMode) {
    const applyFn = () => applyThemeMode(nextMode, true);
    let x = window.innerWidth * 0.85;
    let y = 28;
    if (btn && typeof btn.getBoundingClientRect === "function") {
        const rect = btn.getBoundingClientRect();
        x = Math.round(rect.left + rect.width / 2);
        y = Math.round(rect.top + rect.height / 2);
    }
    const maxW = Math.max(x, window.innerWidth - x);
    const maxH = Math.max(y, window.innerHeight - y);
    const radius = Math.ceil(Math.hypot(maxW, maxH));

    document.documentElement.style.setProperty("--theme-x", `${x}px`);
    document.documentElement.style.setProperty("--theme-y", `${y}px`);
    document.documentElement.style.setProperty("--theme-r", `${radius}px`);

    if (typeof document.startViewTransition === "function") {
        try {
            document.startViewTransition(applyFn);
            return;
        } catch (e) { }
    }

    const overlay = document.createElement("div");
    overlay.className = "theme-ripple-fallback";
    overlay.style.background = `radial-gradient(circle at ${x}px ${y}px, ${nextMode === "light" ? "rgba(255, 214, 140, 0.48)" : "rgba(164, 148, 255, 0.42)"} 0%, transparent 68%)`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
        overlay.classList.add("is-active");
        applyFn();
        setTimeout(() => {
            overlay.classList.remove("is-active");
            setTimeout(() => overlay.remove(), 750);
        }, 160);
    });
}

if ($("#themeToggleBtn")) {
    $("#themeToggleBtn").onclick = (e) => {
        const next = getCurrentTheme() === "light" ? "dark" : "light";
        runThemeTransitionFromBtn(e.currentTarget, next);
    };
}
applyThemeMode(getCurrentTheme(), false);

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
renderHomeUpcomingAndNotes();
renderQuiz();
initArtMemberSelect();
renderAuthUI();
renderHomeRecentFanart();
renderHomeRecommendedCovers();
fetchFanarts();
fetchHomeYoutubeVideos();
route();


let activeAdminTab = "users";
let cachedAdminMembers = [];
let adminSearchQuery = "";

function switchAdminTab(tabName) {
    activeAdminTab = tabName === "arts" ? "arts" : "users";
    const usersBtn = $("#adminTabUsersBtn");
    const artsBtn = $("#adminTabArtsBtn");
    const kpiUsers = $("#adminKpiUsers");
    const kpiArts = $("#adminKpiArts");
    const usersPane = $("#adminUsersPane");
    const artsPane = $("#adminArtsPane");
    if (usersBtn) usersBtn.classList.toggle("is-active", activeAdminTab === "users");
    if (artsBtn) artsBtn.classList.toggle("is-active", activeAdminTab === "arts");
    if (kpiUsers) kpiUsers.classList.toggle("is-active", activeAdminTab === "users");
    if (kpiArts) kpiArts.classList.toggle("is-active", activeAdminTab === "arts");
    if (usersPane) usersPane.hidden = activeAdminTab !== "users";
    if (artsPane) artsPane.hidden = activeAdminTab !== "arts";
}

async function fetchAllSiteMembers() {
    let remoteRows = [];
    try {
        const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${SITE_MEMBERS_TABLE}?select=id,username,nickname,created_at&order=created_at.desc`,
            { headers: sbHeaders() }
        );
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data)) remoteRows = data;
        }
    } catch (e) { }

    let localRows = [];
    try {
        const raw = localStorage.getItem(LOCAL_MEMBERS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
            localRows = parsed.map(u => ({
                id: u.id,
                username: u.username,
                nickname: u.nickname || u.username,
                created_at: u.created_at || ""
            }));
        }
    } catch (e) { }

    const map = new Map();
    [...remoteRows, ...localRows].forEach(u => {
        if (!u || !u.id) return;
        if (!map.has(u.id)) map.set(u.id, u);
    });
    cachedAdminMembers = Array.from(map.values());
    return cachedAdminMembers;
}

async function deleteAdminFanartById(artId) {
    if (!isAdminUser()) return;
    const res = await fetch(
        `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?id=eq.${encodeURIComponent(artId)}`,
        { method: "DELETE", headers: sbHeaders({ "Prefer": "return=representation" }) }
    );
    if (!res.ok) {
        throw new Error(await res.text());
    }
    await fetchFanarts();
    await renderAdminManagement(true);
}

async function deleteSiteMemberAndArts(member) {
    if (!isAdminUser() || !member) return;
    const mid = member.id;
    const mname = member.username || member.nickname || "";

    if (mid) {
        const r1 = await fetch(
            `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?user_id=eq.${encodeURIComponent(mid)}`,
            { method: "DELETE", headers: sbHeaders() }
        );
        if (!r1.ok) throw new Error(await r1.text());
    }
    if (mname) {
        const r2 = await fetch(
            `${SUPABASE_URL}/rest/v1/${FANART_TABLE}?artist=eq.${encodeURIComponent(mname)}`,
            { method: "DELETE", headers: sbHeaders() }
        );
        if (!r2.ok) throw new Error(await r2.text());
    }
    if (mid) {
        const r3 = await fetch(
            `${SUPABASE_URL}/rest/v1/${SITE_MEMBERS_TABLE}?id=eq.${encodeURIComponent(mid)}`,
            { method: "DELETE", headers: sbHeaders() }
        );
        if (!r3.ok) throw new Error(await r3.text());
    }

    try {
        const raw = localStorage.getItem(LOCAL_MEMBERS_KEY);
        if (raw) {
            const list = JSON.parse(raw).filter(u => u.id !== mid && u.username !== mname);
            localStorage.setItem(LOCAL_MEMBERS_KEY, JSON.stringify(list));
        }
    } catch (e) { }

    if (memberSession && memberSession.user && (memberSession.user.id === mid || memberSession.user.username === mname)) {
        memberSession = null;
        writeStorageSession(MEMBER_AUTH_KEY, null);
    }

    await fetchFanarts();
    await renderAdminManagement(true);
    renderAuthUI();
}

async function renderAdminManagement(forceFetch = true) {
    if (!isAdminUser()) return;
    const usersListEl = $("#adminUsersList");
    const artsListEl = $("#adminArtsList");
    const userCountEl = $("#adminUserCount");
    const artCountEl = $("#adminArtCount");
    if (!usersListEl || !artsListEl) return;

    const members = forceFetch ? await fetchAllSiteMembers() : cachedAdminMembers;
    const allArts = Array.isArray(fanarts) ? fanarts : [];
    const q = adminSearchQuery.trim().toLowerCase();

    if (userCountEl) userCountEl.textContent = String(members.length);
    if (artCountEl) artCountEl.textContent = String(allArts.length);

    const filteredMembers = q
        ? members.filter(m => String(m.username || m.nickname || "").toLowerCase().includes(q))
        : members;

    if (!filteredMembers.length) {
        usersListEl.innerHTML = `<p class="tag" style="text-align:center;padding:18px 0">${q ? "검색된 유저가 없어요." : "등록된 파스텔하우스 유저가 없어요."}</p>`;
    } else {
        usersListEl.innerHTML = filteredMembers.map((m, idx) => {
            const uname = m.username || m.nickname || "유저";
            const initial = escHtml(uname.slice(0, 1).toUpperCase());
            const userArts = allArts.filter(a => (a.user_id && a.user_id === m.id) || (a.artist && a.artist === uname));
            const miniCards = userArts.map(a => `
                <div class="admin-mini-art">
                    <img src="${escHtml(a.image_url || "")}" alt="${escHtml(a.title || "팬아트")}">
                    <span class="admin-mini-art-title">${escHtml(a.title || "제목 없음")}</span>
                    <button type="button" class="admin-del-btn is-xs" data-del-art-id="${escHtml(String(a.id))}">삭제</button>
                </div>
            `).join("");

            return `
                <div class="admin-user-card">
                    <div class="admin-user-head">
                        <div class="admin-user-ident">
                            <span class="admin-avatar">${initial}</span>
                            <div class="admin-mgmt-meta">
                                <span class="admin-mgmt-title">${escHtml(uname)}</span>
                                <span class="admin-mgmt-sub">팬아트 ${userArts.length}개${m.created_at ? " · 가입 " + escHtml(String(m.created_at).slice(0, 10)) : ""}</span>
                            </div>
                        </div>
                        <div class="admin-row-actions">
                            <button type="button" class="admin-expand-btn" data-toggle-user-arts="drawer_${idx}" ${userArts.length ? "" : "disabled"}>
                                작품 ${userArts.length}개 ▾
                            </button>
                            <button type="button" class="admin-del-btn" data-del-member-idx="${idx}">유저 삭제</button>
                        </div>
                    </div>
                    ${userArts.length ? `<div class="admin-user-arts-drawer" id="drawer_${idx}" hidden>${miniCards}</div>` : ""}
                </div>
            `;
        }).join("");

        usersListEl.querySelectorAll("[data-toggle-user-arts]").forEach(btn => {
            btn.onclick = () => {
                const targetId = btn.getAttribute("data-toggle-user-arts");
                const drawer = targetId ? document.getElementById(targetId) : null;
                if (!drawer) return;
                drawer.hidden = !drawer.hidden;
                btn.textContent = drawer.hidden
                    ? btn.textContent.replace("▴", "▾")
                    : btn.textContent.replace("▾", "▴");
            };
        });

        usersListEl.querySelectorAll("[data-del-member-idx]").forEach(btn => {
            btn.onclick = async () => {
                const idx = Number(btn.getAttribute("data-del-member-idx"));
                const target = filteredMembers[idx];
                if (!target) return;
                const label = target.username || target.nickname || "해당 유저";
                if (!confirm(`'${label}' 유저와 해당 유저가 올린 팬아트를 모두 삭제할까요?`)) return;
                btn.disabled = true;
                btn.textContent = "삭제 중...";
                try {
                    await deleteSiteMemberAndArts(target);
                } catch (err) {
                    alert("유저 삭제 실패: " + (err.message || err));
                    btn.disabled = false;
                    btn.textContent = "유저 삭제";
                }
            };
        });

        usersListEl.querySelectorAll("[data-del-art-id]").forEach(btn => {
            btn.onclick = async () => {
                const artId = btn.getAttribute("data-del-art-id");
                if (!artId) return;
                if (!confirm("이 팬아트 게시물을 삭제할까요?")) return;
                btn.disabled = true;
                btn.textContent = "삭제 중...";
                try {
                    await deleteAdminFanartById(artId);
                } catch (err) {
                    alert("아트 삭제 실패: " + (err.message || err));
                    btn.disabled = false;
                    btn.textContent = "삭제";
                }
            };
        });
    }

    const filteredArts = q
        ? allArts.filter(a => {
            const memObj = byId(a.member);
            const memLabel = memObj ? memObj.name : (a.member || "");
            return `${a.title || ""} ${a.artist || ""} ${memLabel}`.toLowerCase().includes(q);
        })
        : allArts;

    if (!filteredArts.length) {
        artsListEl.innerHTML = `<p class="tag" style="grid-column:1/-1;text-align:center;padding:18px 0">${q ? "검색된 팬아트가 없어요." : "등록된 팬아트가 없어요."}</p>`;
    } else {
        artsListEl.innerHTML = filteredArts.map(a => {
            const memObj = byId(a.member);
            const memLabel = memObj ? memObj.name : (a.member || "");
            return `
                <div class="admin-art-card">
                    <img class="admin-art-thumb" src="${escHtml(a.image_url || "")}" alt="${escHtml(a.title || "팬아트")}">
                    <div class="admin-art-body">
                        <span class="admin-mgmt-title">${escHtml(a.title || "제목 없음")}</span>
                        <span class="admin-mgmt-sub">${escHtml(a.artist || "익명")}${memLabel ? " · " + escHtml(memLabel) : ""}</span>
                    </div>
                    <button type="button" class="admin-del-btn" data-del-art-id="${escHtml(String(a.id))}">삭제</button>
                </div>
            `;
        }).join("");

        artsListEl.querySelectorAll("[data-del-art-id]").forEach(btn => {
            btn.onclick = async () => {
                const artId = btn.getAttribute("data-del-art-id");
                if (!artId) return;
                if (!confirm("이 팬아트 게시물을 삭제할까요?")) return;
                btn.disabled = true;
                btn.textContent = "삭제 중...";
                try {
                    await deleteAdminFanartById(artId);
                } catch (err) {
                    alert("아트 삭제 실패: " + (err.message || err));
                    btn.disabled = false;
                    btn.textContent = "삭제";
                }
            };
        });
    }
}
