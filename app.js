// ===== Shared logic: API (real or demo), session, progress =====
(function () {
  const CFG = window.APP_CONFIG;
  const DEMO = !CFG.API_URL;

  function ls(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  // ---- demo backend (localStorage only) ----
  function demoApi(action, d) {
    const acts = ls("ep_demo_activity", []);
    const stu = (id) => CFG.STUDENTS.find((s) => s.id === id);
    const okPin = (id, pin) => CFG.DEMO_PINS[id] && CFG.DEMO_PINS[id] === String(pin);
    switch (action) {
      case "login":
        return okPin(d.id, d.pin) ? { ok: true, student: stu(d.id) } : { ok: false, error: "Wrong PIN" };
      case "submit":
        if (!okPin(d.id, d.pin)) return { ok: false, error: "Wrong PIN" };
        acts.push(Object.assign({ timestamp: new Date().toISOString(), studentId: d.id, name: stu(d.id).name }, d.record));
        try { localStorage.setItem("ep_demo_activity", JSON.stringify(acts)); }
        catch (e) { // demo storage is small: keep the work, drop the recording
          acts[acts.length - 1].audio = ""; acts[acts.length - 1].audioNote = "recording not kept in demo mode (too large)";
          lsSet("ep_demo_activity", acts);
        }
        return { ok: true };
      case "progress":
        if (!okPin(d.id, d.pin)) return { ok: false, error: "Wrong PIN" };
        return { ok: true, activity: acts.filter((a) => a.studentId === d.id) };
      case "feedback": {
        if (String(d.adminPin) !== CFG.DEMO_ADMIN_PIN) return { ok: false, error: "Wrong admin PIN" };
        const x = acts.find((r) => r.studentId === d.studentId && r.lessonId === d.lessonId && r.timestamp === d.timestamp);
        if (!x) return { ok: false, error: "Not found" };
        x.feedback = d.text; x.feedbackAt = new Date().toISOString();
        lsSet("ep_demo_activity", acts);
        return { ok: true };
      }
      case "admin":
        if (String(d.adminPin) !== CFG.DEMO_ADMIN_PIN) return { ok: false, error: "Wrong admin PIN" };
        return { ok: true, students: CFG.STUDENTS, activity: acts };
    }
    return { ok: false, error: "unknown action" };
  }

  async function api(action, data) {
    if (DEMO) return demoApi(action, data || {});
    const res = await fetch(CFG.API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ action }, data || {})),
    });
    return res.json();
  }

  // ---- submit: try to send now; if offline, queue it (audio dropped if it doesn't fit) ----
  async function submitRecord(session, record) {
    const item = { id: session.id, pin: session.pin, record };
    try {
      const r = await api("submit", item);
      if (r.ok) { flushQueue(); return true; }
    } catch (e) {}
    const queue = ls("ep_queue", []);
    queue.push(item);
    try { localStorage.setItem("ep_queue", JSON.stringify(queue)); }
    catch (e) {
      const small = Object.assign({}, record, { audio: "", audioNote: "recording too large to keep offline" });
      queue[queue.length - 1] = { id: session.id, pin: session.pin, record: small };
      lsSet("ep_queue", queue);
    }
    return false;
  }
  async function flushQueue() {
    const queue = ls("ep_queue", []);
    if (!queue.length) return true;
    const remaining = [];
    for (const item of queue) {
      try { const r = await api("submit", item); if (!r.ok) remaining.push(item); }
      catch (e) { remaining.push(item); }
    }
    lsSet("ep_queue", remaining);
    return remaining.length === 0;
  }

  // ---- text-to-speech (listen to words) ----
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---- microphone recorder ----
  function makeRecorder(box, maxSeconds) {
    let rec = null, chunks = [], timer = null, secs = 0, dataUrl = "", stream = null;
    box.innerHTML = `<div class="row"><button type="button" class="rec-start">● Start recording</button>
      <button type="button" class="secondary rec-stop" hidden>■ Stop</button>
      <span class="muted rec-time"></span></div><div class="rec-out"></div>`;
    const $ = (c) => box.querySelector(c);
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      $(".rec-out").innerHTML = `<p class="muted">Recording is not supported in this browser. Please use Google Chrome.</p>`;
      $(".rec-start").disabled = true;
    }
    $(".rec-start").onclick = async () => {
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { $(".rec-out").innerHTML = `<p class="msg warn">Microphone not available. Please allow the microphone, or skip this part.</p>`; return; }
      chunks = []; secs = 0;
      rec = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        const fr = new FileReader();
        fr.onload = () => {
          dataUrl = fr.result;
          $(".rec-out").innerHTML = `<p class="muted">Listen to yourself. Record again if you want.</p><audio controls src="${dataUrl}"></audio>`;
        };
        fr.readAsDataURL(blob);
      };
      rec.start();
      $(".rec-start").hidden = true; $(".rec-stop").hidden = false;
      timer = setInterval(() => {
        secs++; $(".rec-time").textContent = `Recording… ${secs}s / ${maxSeconds}s`;
        if (secs >= maxSeconds) $(".rec-stop").click();
      }, 1000);
    };
    $(".rec-stop").onclick = () => {
      clearInterval(timer);
      if (rec && rec.state !== "inactive") rec.stop();
      $(".rec-start").hidden = false; $(".rec-start").textContent = "● Record again";
      $(".rec-stop").hidden = true; $(".rec-time").textContent = `${secs}s recorded`;
    };
    return { get: () => dataUrl, seconds: () => (dataUrl ? secs : 0) };
  }

  // ---- session ----
  const session = {
    get: () => ls("ep_session", null),
    set: (s) => lsSet("ep_session", s),
    clear: () => { try { localStorage.removeItem("ep_session"); } catch (e) {} },
  };

  // ---- helpers ----
  function dayKey(iso) {
    const d = new Date(iso);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function isRestDay(date) { return (CFG.REST_DAYS || []).includes(new Date(date).getDay()); }
  function streak(activity) {
    const days = new Set(activity.map((a) => dayKey(a.timestamp)));
    let n = 0; const d = new Date();
    if (!days.has(dayKey(d.toISOString()))) d.setDate(d.getDate() - 1);
    for (let i = 0; i < 400; i++) {
      const k = dayKey(d.toISOString());
      if (days.has(k)) n++;
      else if (!isRestDay(d)) break; // a missed day off does not break the streak
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function todayMinutes(activity) {
    const t = dayKey(new Date().toISOString());
    return activity.filter((a) => dayKey(a.timestamp) === t).reduce((s, a) => s + (Number(a.minutes) || 0), 0);
  }
  function faNum(n) { return String(n); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  window.EP = { CFG, DEMO, isRestDay, speak, makeRecorder, api, submitRecord, flushQueue, session, dayKey, streak, todayMinutes, faNum, esc, ls };

  document.addEventListener("DOMContentLoaded", () => {
    if (DEMO) {
      const b = document.createElement("div");
      b.className = "demo";
      b.textContent = "DEMO MODE: data is saved only on this computer. To go live, add the Google Apps Script URL in config.js.";
      document.body.prepend(b);
    }
    flushQueue();
  });
})();
