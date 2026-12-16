const PEV_BURUNDI = [
    { id: "birth", days: 0, age: { rn: "Kavukire (Umunsi 0)", fr: "Naissance (Jour 0)", en: "At Birth (Day 0)" }, vax: "BCG + Polio 0", desc: { rn: "Bakingira igituntu n'imbasa kuva akivuka.", fr: "Tuberculose et poliomyélite dès la naissance.", en: "Tuberculosis and polio right after birth." } },
    { id: "w6", days: 42, age: { rn: "Ibyumweru 6", fr: "6 Semaines", en: "6 Weeks" }, vax: "Penta 1 + Polio 1 + PCV13-1 + Rota 1", desc: { rn: "Indwara 5, imbasa, umusonga n'impiswi.", fr: "5 maladies, polio, pneumonie et rotavirus.", en: "5 diseases, polio, pneumonia, and rotavirus." } },
    { id: "w10", days: 70, age: { rn: "Ibyumweru 10", fr: "10 Semaines", en: "10 Weeks" }, vax: "Penta 2 + Polio 2 + PCV13-2 + Rota 2", desc: { rn: "Icyiciro cya 2 cyo kongera ubudahangarwa.", fr: "2e dose de renforcement.", en: "2nd booster dose." } },
    { id: "w14", days: 98, age: { rn: "Ibyumweru 14", fr: "14 Semaines", en: "14 Weeks" }, vax: "Penta 3 + Polio 3 + PCV13-3 + VPI", desc: { rn: "Icyiciro cya 3 n'urushinge rw'imbasa.", fr: "3e dose et vaccin polio injectable.", en: "3rd dose and inactivated polio vaccine." } },
    { id: "m6", days: 180, age: { rn: "Amezi 6", fr: "6 Mois", en: "6 Months" }, vax: "Malariya 1 (RTS,S) + Vitamine A", desc: { rn: "Urukingo rwa 1 rwa Malariya na Vitamine A.", fr: "1re dose vaccin paludisme et Vitamine A.", en: "1st malaria vaccine dose and Vitamin A." } },
    { id: "m7", days: 210, age: { rn: "Amezi 7", fr: "7 Mois", en: "7 Months" }, vax: "Malariya 2 (RTS,S)", desc: { rn: "Urukingo rwa 2 rwa Malariya.", fr: "2e dose vaccin antipaludique.", en: "2nd malaria vaccine dose." } },
    { id: "m9", days: 270, age: { rn: "Amezi 9", fr: "9 Mois", en: "9 Months" }, vax: "Rougeole 1 + Fièvre Jaune + Malariya 3", desc: { rn: "Iseru, umwijima w'umuhondo na Malariya 3.", fr: "Rougeole, fièvre jaune et paludisme 3.", en: "Measles, yellow fever, and malaria 3." } },
    { id: "m18", days: 540, age: { rn: "Amezi 18", fr: "18 Mois", en: "18 Months" }, vax: "Rougeole 2 + Malariya 4 (RTS,S)", desc: { rn: "Inkingo zisoza (Iseru 2 na Malariya 4).", fr: "Rappels finaux (Rougeole 2 et Paludisme 4).", en: "Final boosters (Measles 2 & Malaria 4)." } },
    { id: "y9_hpv", days: 3285, age: { rn: "Imyaka 9 (Abakobwa)", fr: "9 Ans (Filles)", en: "9 Years (Girls)" }, vax: "Urukingo rwa HPV", desc: { rn: "Rukumira kanseri y'inkondo y'umura.", fr: "Protège contre le cancer du col de l'utérus.", en: "Protects against cervical cancer." } }
];

const TEXT = {
    rn: {
        sub: "Urukingo ku gihe • Ubuzima bwiza",
        sub: "Urukingo ku gihe • Ubuzima bwiza",
        navHome: "Ahatangura",
        navCard: "Urucanco",
        navKids: "Abana",
        navRev: "Ivyiyumviro",
        wTitle: "Kaze kuri plateforme BahoVax",
        btnTop: "+ Umwana",
        hideTxt: "Hisha Ubutumwa ▴", showTxt: "Soma Ubutumwa ▾",
        wMsg: "Kaze kuri plateforme <strong>BahoVax</strong>! Muvyeyi, wibuke gucandagisha abana hakiri kare kugira ngo bakure bafise ubuzima bwiza, kandi ko ubuzima bw'umwana ari inkingi y'iterambere ry'igihugu. Nk'uko tubisabwa n'abajejwe amagara y'abantu, umwana acandagishijwe kare akamara inkingo aragira ubuzima bwiza.",
        profTitle: "Umwirondoro w'Umwana",
        dobLbl: "Itariki y'amavuko:", addrLbl: "Ahaba:", phoneLbl: "Telefone:",
        doneLbl: "Zatewe", soonLbl: "Zisigaye", lateLbl: "Zarenze",
        remTitle: "Urukingo Rukurikiraho",
        allDone: "Inkingo zose zarangiye!",
        btnWa: "Kwibutsa kuri WhatsApp", btnSms: "Canke wibutse kuri SMS →", btnCard: "Reba ikarita yose",
        cardTitle: "Ikarita y'Inkingo (PEV Burundi)",
        kidsTitle: "Abana Bandikishijwe",
        revHeader: "Ibitekerezo vy'Abavyeyi",
        stDone: "✓ Rwatewe", stSoon: "⏳ Ruregereje", stLate: "⚠️ Rwararenze",
        daysTxt: (d) => (d === 0 ? "Ni uyu munsi!" : d > 0 ? "Hasigaye iminsi " + d : "Hashize iminsi " + Math.abs(d))
    },
    fr: {
        sub: "Vaccins à temps • Enfants en bonne santé",
        navHome: "Accueil", navCard: "Vaccins", navKids: "Enfants", navRev: "Avis",
        wTitle: "Bienvenue sur BahoVax",
        btnTop: "+ Enfant",
        hideTxt: "Masquer le message ▴", showTxt: "Lire le message ▾",
        wMsg: "Bienvenue sur la plateforme <strong>BahoVax</strong> ! Cher parent, pensez à faire vacciner vos enfants tôt afin qu'ils grandissent en bonne santé, car la santé de l'enfant est le pilier du développement du pays.",
        profTitle: "Profil de l'Enfant",
        dobLbl: "Date de naissance :", addrLbl: "Adresse :", phoneLbl: "Téléphone :",
        doneLbl: "Faits", soonLbl: "À venir", lateLbl: "En retard",
        remTitle: "Prochain Vaccin",
        allDone: "Tous les vaccins sont faits !",
        btnWa: "Rappel WhatsApp", btnSms: "Ou rappeler par SMS →", btnCard: "Voir carnet complet",
        cardTitle: "Carnet Vaccinal (PEV Burundi)",
        kidsTitle: "Enfants Enregistrés",
        revHeader: "Avis des Parents",
        stDone: "✓ Fait", stSoon: "⏳ À venir", stLate: "⚠️ En retard",
        daysTxt: (d) => (d === 0 ? "Aujourd'hui !" : d > 0 ? "Dans " + d + " jours" : "Retard de " + Math.abs(d) + " j")
    },
    en: {
        sub: "Timely Vaccines • Healthy Children",
        navHome: "Home", navCard: "Vaccines", navKids: "Children", navRev: "Feedback",
        wTitle: "Welcome to BahoVax",
        btnTop: "+ Child",
        hideTxt: "Hide Message ▴", showTxt: "Read Message ▾",
        wMsg: "Welcome to the <strong>BahoVax</strong> platform! Dear parent, remember to vaccinate your children early so they grow up healthy, as a child's health is the cornerstone of national development.",
        profTitle: "Child Profile",
        dobLbl: "Date of Birth:", addrLbl: "Address:", phoneLbl: "Phone:",
        doneLbl: "Done", soonLbl: "Upcoming", lateLbl: "Overdue",
        remTitle: "Next Vaccine Reminder",
        allDone: "All vaccines completed!",
        btnWa: "WhatsApp Reminder", btnSms: "Or remind via SMS →", btnCard: "View Full Card",
        cardTitle: "Immunization Card (PEV Burundi)",
        kidsTitle: "Registered Children",
        revHeader: "Parent Feedback",
        stDone: "✓ Done", stSoon: "⏳ Upcoming", stLate: "⚠️ Overdue",
        daysTxt: (d) => (d === 0 ? "Due Today!" : d > 0 ? "In " + d + " days" : Math.abs(d) + " days overdue")
    }
};

function setTxt(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

function setHtml(id, val) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = val;
}

function onClick(id, fn) {
    const el = document.getElementById(id);
    if (el) el.onclick = fn;
}

let lang = "rn";
let welcomeCollapsed = localStorage.getItem("bahovax_welcome_collapsed") === "true";
let kids = JSON.parse(localStorage.getItem("bahovax_2026_kids") || "null");

if (!kids || !kids.length) {
    kids = [{
        id: "kid1",
        nom: "Ndayishimiye",
        prenom: "Keza Inès",
        address: "Bujumbura - Kamenge",
        dob: "2026-10-15",
        phone: "+25779000000",
        done: ["birth", "w6"]
    }];
    localStorage.setItem("bahovax_2026_kids", JSON.stringify(kids));
}

let activeId = kids[0].id;
let reviewCount = Number(localStorage.getItem("bahovax_reviews") || "0");

function addDays(dobStr, days) {
    const dt = new Date(dobStr + "T00:00:00");
    dt.setDate(dt.getDate() + days);
    return dt;
}

function fmtDate(dt) {
    return dt.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function diffDays(targetDt) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.round((targetDt.getTime() - now.getTime()) / 86400000);
}

function switchView(viewId) {
    document.querySelectorAll(".view-panel").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".nav-link").forEach((b) => b.classList.toggle("active", b.dataset.view === viewId));
    const target = document.getElementById(viewId);
    if (target) target.classList.add("active");
}

function updateWelcomeState() {
    const t = TEXT[lang];
    const bodyEl = document.getElementById("welcome-body");
    if (bodyEl) bodyEl.classList.toggle("hidden", welcomeCollapsed);
    setTxt("btn-toggle-welcome", welcomeCollapsed ? t.showTxt : t.hideTxt);
}

function renderAll() {
    const t = TEXT[lang];
    setTxt("top-sub", t.sub);
    setTxt("nav-home", t.navHome);
    setTxt("nav-card", t.navCard);
    setTxt("nav-children", t.navKids);
    setTxt("nav-review", t.navRev);
    setTxt("welcome-title", t.wTitle);
    setTxt("btn-open-modal", t.btnTop);
    setHtml("welcome-msg", t.wMsg);
    setTxt("profile-card-title", t.profTitle);
    setTxt("lbl-dob-show", t.dobLbl);
    setTxt("lbl-addr-show", t.addrLbl);
    setTxt("lbl-phone-show", t.phoneLbl);
    setTxt("lbl-done", t.doneLbl);
    setTxt("lbl-soon", t.soonLbl);
    setTxt("lbl-late", t.lateLbl);
    setTxt("rem-card-title", t.remTitle);
    setTxt("btn-wa", t.btnWa);
    setTxt("btn-sms", t.btnSms);
    setTxt("btn-go-card", t.btnCard);
    setTxt("card-title", t.cardTitle);
    setTxt("kids-title", t.kidsTitle);
    setTxt("rev-header", t.revHeader);

    updateWelcomeState();
    document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === lang);
    });

    const kid = kids.find((k) => k.id === activeId) || kids[0];
    if (!kid) return;

    const fullName = (kid.nom + " " + (kid.prenom || "")).trim();
    let doneCnt = 0;
    let soonCnt = 0;
    let lateCnt = 0;
    let nextItem = null;

    const timeline = document.getElementById("timeline-box");
    if (timeline) timeline.innerHTML = "";

    PEV_BURUNDI.forEach((item) => {
        const dt = addDays(kid.dob, item.days);
        const d = diffDays(dt);
        const isDone = kid.done.includes(item.id);

        let cls = "soon";
        let btnTxt = t.stSoon;

        if (isDone) {
            doneCnt++;
            cls = "done";
            btnTxt = t.stDone;
        } else {
            if (!nextItem) nextItem = { ...item, dt, d };
            if (d < 0) {
                lateCnt++;
                cls = "late";
                btnTxt = t.stLate;
            } else {
                soonCnt++;
            }
        }

        if (timeline) {
            const row = document.createElement("div");
            row.className = "vax-row " + cls;

            const infoDiv = document.createElement("div");
            infoDiv.innerHTML =
                '' + item.age[lang] + '' +
                '' + item.vax + '' +
                '' + fmtDate(dt) + ' • ' + t.daysTxt(d) + '' +
                '' + item.desc[lang] + '';
            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "btn-toggle " + cls;
            toggleBtn.textContent = btnTxt;
            toggleBtn.onclick = () => {
                if (isDone) {
                    kid.done = kid.done.filter((x) => x !== item.id);
                } else {
                    kid.done.push(item.id);
                }
                localStorage.setItem("bahovax_2026_kids", JSON.stringify(kids));
                renderAll();
            };
            row.appendChild(infoDiv);
            row.appendChild(toggleBtn);
            timeline.appendChild(row);
        }
    });
    const pct = Math.round((doneCnt / PEV_BURUNDI.length) * 100);
    setTxt("hero-pct", pct + "%");
    const bar = document.getElementById("hero-bar");
    if (bar) bar.style.width = pct + "%";
    setTxt("hero-name", fullName);
    setTxt("hero-dob", fmtDate(new Date(kid.dob + "T00:00:00")));
    setTxt("hero-addr", kid.address || "-");
    setTxt("hero-phone", kid.phone || "-");
    setTxt("card-child-name", fullName);
    setTxt("cnt-done", doneCnt);
    setTxt("cnt-soon", soonCnt);
    setTxt("cnt-late", lateCnt);
    const badgeEl = document.getElementById("rem-countdown");
    if (nextItem) {
        setTxt("rem-title", nextItem.vax);
        setTxt("rem-date", fmtDate(nextItem.dt));
        setTxt("rem-countdown", t.daysTxt(nextItem.d));
        setTxt("rem-desc", nextItem.desc[lang]);
        if (badgeEl) badgeEl.classList.toggle("urgent", nextItem.d < 0);
    } else {
        setTxt("rem-title", t.allDone);
        setTxt("rem-date", "");
        setTxt("rem-countdown", "100%");
        setTxt("rem-desc", "");
        if (badgeEl) badgeEl.classList.remove("urgent");
    }
    const reminderMsg = nextItem
        ? "BahoVax Burundi: Muraho muvyeyi! Wibuke ko umwana " + fullName + " (" + (kid.address || "Bujumbura") + ") afite urukingo rwa " + nextItem.vax + " ku wa " + fmtDate(nextItem.dt) + "."
        : "BahoVax Burundi: Muraho muvyeyi! Umwana " + fullName + " yarahejeje inkingo zose za PEV Burundi!";
    const cleanPhone = (kid.phone || "").replace(/[^0-9+]/g, "");
    const waNumber = cleanPhone.replace("+", "");
    const waBase = "https:/" + "/wa.me/";
    onClick("btn-wa", () => {
        const waUrl = waNumber
            ? waBase + waNumber + "?text=" + encodeURIComponent(reminderMsg)
            : waBase + "?text=" + encodeURIComponent(reminderMsg);
        window.open(waUrl, "_blank");
    });
    onClick("btn-sms", () => {
        window.location.href = "sms:" + cleanPhone + "?body=" + encodeURIComponent(reminderMsg);
    });
    const kidsList = document.getElementById("kids-list");
    if (kidsList) {
        kidsList.innerHTML = "";
        kids.forEach((k) => {
            const kPct = Math.round((k.done.length / PEV_BURUNDI.length) * 100);
            const card = document.createElement("div");
            card.className = "kid-card" + (k.id === activeId ? " active" : "");
            const infoBox = document.createElement("div");
            const titleEl = document.createElement("strong");
            titleEl.textContent = k.nom + " " + (k.prenom || "");
            const subEl = document.createElement("div");
            subEl.style.fontSize = "0.82rem";
            subEl.style.color = "#1e293b";
            subEl.textContent = fmtDate(new Date(k.dob + "T00:00:00")) + " • " + (k.address || "-") + " • " + (k.phone || "-");
            infoBox.appendChild(titleEl);
            infoBox.appendChild(subEl);
            const pctEl = document.createElement("strong");
            pctEl.style.color = "#003d33";
            pctEl.textContent = kPct + "%";
            card.appendChild(infoBox);
            card.appendChild(pctEl);
            card.onclick = () => {
                activeId = k.id;
                renderAll();
                switchView("view-home");
            };
            kidsList.appendChild(card);
        });
    }
    setTxt("last-mod", "Last Modification: " + document.lastModified);
}
onClick("btn-toggle-welcome", () => {
    welcomeCollapsed = !welcomeCollapsed;
    localStorage.setItem("bahovax_welcome_collapsed", String(welcomeCollapsed));
    updateWelcomeState();
});
document.querySelectorAll(".nav-link").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.view));
});
onClick("btn-go-card", () => switchView("view-card"));
onClick("btn-open-modal", () => {
    const m = document.getElementById("modal-bg");
    if (m) m.classList.remove("hidden");
});
onClick("btn-open-modal-2", () => {
    const m = document.getElementById("modal-bg");
    if (m) m.classList.remove("hidden");
});
onClick("btn-close-modal", () => {
    const m = document.getElementById("modal-bg");
    if (m) m.classList.add("hidden");
});
const kidForm = document.getElementById("kid-form");
if (kidForm) {
    kidForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nomEl = document.getElementById("in-nom");
        const prenomEl = document.getElementById("in-prenom");
        const addrEl = document.getElementById("in-address");
        const dobEl = document.getElementById("in-dob");
        const phoneEl = document.getElementById("in-phone");
        const newKid = {
            id: Date.now().toString(),
            nom: nomEl ? nomEl.value.trim() : "Umwana",
            prenom: prenomEl ? prenomEl.value.trim() : "",
            address: addrEl ? addrEl.value.trim() : "",
            dob: dobEl ? dobEl.value : "2026-01-01",
            phone: phoneEl ? phoneEl.value.trim() : "",
            done: []
        };
        kids.unshift(newKid);
        activeId = newKid.id;
        localStorage.setItem("bahovax_2026_kids", JSON.stringify(kids));
        e.target.reset();
        const m = document.getElementById("modal-bg");
        if (m) m.classList.add("hidden");
        renderAll();
        switchView("view-home");
    });
}
onClick("btn-submit-review", () => {
    reviewCount++;
    localStorage.setItem("bahovax_reviews", String(reviewCount));
    setTxt("total-reviews-box", "Total Reviews Completed: " + reviewCount);
    const fWrap = document.getElementById("review-form-wrap");
    const cWrap = document.getElementById("review-confirm-wrap");
    if (fWrap) fWrap.classList.add("hidden");
    if (cWrap) cWrap.classList.remove("hidden");
});
onClick("btn-another-review", () => {
    const cmt = document.getElementById("rev-comment");
    if (cmt) cmt.value = "";
    const fWrap = document.getElementById("review-form-wrap");
    const cWrap = document.getElementById("review-confirm-wrap");
    if (cWrap) cWrap.classList.add("hidden");
    if (fWrap) fWrap.classList.remove("hidden");
});
document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => {
        lang = b.dataset.lang;
        renderAll();
    });
});
renderAll();