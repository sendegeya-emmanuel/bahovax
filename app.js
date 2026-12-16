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
        navHome: "Ahabanza", navCard: "Inkingo", navKids: "Abana", navRev: "Isuzuma",
        wTitle: "Kaze kuri plateforme BahoVax",
        btnTop: "+ Umwana",
        hideTxt: "Hisha ▴", showTxt: "Soma ▾",
        wMsg: "Kaze kuri plateforme <strong>BahoVax</strong>! Muvyeyi, wibuke gucandagisha abana hakiri kare kugira ngo bakure bafise ubuzima bwiza, kandi ko ubuzima bw'umwana ari inkingi y'iterambere ry'igihugu. Nk'uko tubisabwa n'abajejwe amagara y'abantu, umwana acandagishijwe kare akamara inkingo aragira ubuzima bwiza.",
        profTitle: "Umwirondoro w'Umwana",
        dobLbl: "Itariki y'amavuko:", addrLbl: "Ahaba:", phoneLbl: "Telefone:",
        doneLbl: "Zatewe", soonLbl: "Zisigaye", lateLbl: "Zarenze",
        remTitle: "Urukingo Rukurikiraho",
        allDone: "Inkingo zose zarangiye!",
        btnWa: "Kwibutsa kuri WhatsApp", btnSms: "Kwibutsa kuri SMS", btnCard: "Reba ikarita yose",
        cardTitle: "Ikarita y'Inkingo (PEV Burundi)",
        kidsTitle: "Abana Bandikishijwe",
        stDone: "✓ Rwatewe", stSoon: "⏳ Ruregereje", stLate: "⚠️ Rwararenze",
        daysTxt: (d) => (d === 0 ? "Ni uyu munsi!" : d > 0 ? "Hasigaye iminsi " + d : "Hashize iminsi " + Math.abs(d))
    },
    fr: {
        sub: "Vaccins à temps • Enfants en bonne santé",
        navHome: "Accueil", navCard: "Vaccins", navKids: "Enfants", navRev: "Avis",
        wTitle: "Bienvenue sur BahoVax",
        btnTop: "+ Enfant",
        hideTxt: "Masquer ▴", showTxt: "Lire ▾",
        wMsg: "Bienvenue sur la plateforme <strong>BahoVax</strong> ! Cher parent, pensez à faire vacciner vos enfants tôt afin qu'ils grandissent en bonne santé, car la santé de l'enfant est le pilier du développement du pays. Comme le recommandent les professionnels de la santé, un enfant vacciné à temps et qui complète ses vaccins jouit d'une bonne santé.",
        profTitle: "Profil de l'Enfant",
        dobLbl: "Date de naissance :", addrLbl: "Adresse :", phoneLbl: "Téléphone :",
        doneLbl: "Faits", soonLbl: "À venir", lateLbl: "En retard",
        remTitle: "Prochain Vaccin",
        allDone: "Tous les vaccins sont faits !",
        btnWa: "Rappel WhatsApp", btnSms: "Rappel SMS", btnCard: "Voir carnet complet",
        cardTitle: "Carnet Vaccinal (PEV Burundi)",
        kidsTitle: "Enfants Enregistrés",
        stDone: "✓ Fait", stSoon: "⏳ À venir", stLate: "⚠️ En retard",
        daysTxt: (d) => (d === 0 ? "Aujourd'hui !" : d > 0 ? "Dans " + d + " jours" : "Retard de " + Math.abs(d) + " j")
    },
    en: {
        sub: "Timely Vaccines • Healthy Children",
        navHome: "Home", navCard: "Vaccines", navKids: "Children", navRev: "Reviews",
        wTitle: "Welcome to BahoVax",
        btnTop: "+ Child",
        hideTxt: "Hide ▴", showTxt: "Read ▾",
        wMsg: "Welcome to the <strong>BahoVax</strong> platform! Dear parent, remember to vaccinate your children early so they grow up healthy, as a child's health is the cornerstone of national development. As advised by health authorities, a child vaccinated on time who completes all doses enjoys lifelong health.",
        profTitle: "Child Profile",
        dobLbl: "Date of Birth:", addrLbl: "Address:", phoneLbl: "Phone:",
        doneLbl: "Done", soonLbl: "Upcoming", lateLbl: "Overdue",
        remTitle: "Next Vaccine Reminder",
        allDone: "All vaccines completed!",
        btnWa: "WhatsApp Reminder", btnSms: "SMS Reminder", btnCard: "View Full Card",
        cardTitle: "Immunization Card (PEV Burundi)",
        kidsTitle: "Registered Children",
        stDone: "✓ Done", stSoon: "⏳ Upcoming", stLate: "⚠️ Overdue",
        daysTxt: (d) => (d === 0 ? "Due Today!" : d > 0 ? "In " + d + " days" : Math.abs(d) + " days overdue")
    }
};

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
    document.getElementById(viewId).classList.add("active");
}

function updateWelcomeState() {
    const t = TEXT[lang];
    const bodyEl = document.getElementById("welcome-body");
    const btnEl = document.getElementById("btn-toggle-welcome");
    bodyEl.classList.toggle("hidden", welcomeCollapsed);
    btnEl.textContent = welcomeCollapsed ? t.showTxt : t.hideTxt;
}

function renderAll() {
    const t = TEXT[lang];
    document.getElementById("top-sub").textContent = t.sub;
    document.getElementById("nav-home").textContent = t.navHome;
    document.getElementById("nav-card").textContent = t.navCard;
    document.getElementById("nav-children").textContent = t.navKids;
    document.getElementById("nav-review").textContent = t.navRev;
    document.getElementById("welcome-title").textContent = t.wTitle;
    document.getElementById("btn-open-modal").textContent = t.btnTop;
    document.getElementById("welcome-msg").innerHTML = t.wMsg;
    document.getElementById("profile-card-title").textContent = t.profTitle;
    document.getElementById("lbl-dob-show").textContent = t.dobLbl;
    document.getElementById("lbl-addr-show").textContent = t.addrLbl;
    document.getElementById("lbl-phone-show").textContent = t.phoneLbl;
    document.getElementById("lbl-done").textContent = t.doneLbl;
    document.getElementById("lbl-soon").textContent = t.soonLbl;
    document.getElementById("lbl-late").textContent = t.lateLbl;
    document.getElementById("rem-card-title").textContent = t.remTitle;
    document.getElementById("btn-wa").textContent = t.btnWa;
    document.getElementById("btn-sms").textContent = t.btnSms;
    document.getElementById("btn-go-card").textContent = t.btnCard;
    document.getElementById("card-title").textContent = t.cardTitle;
    document.getElementById("kids-title").textContent = t.kidsTitle;

    updateWelcomeState();
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

    const kid = kids.find((k) => k.id === activeId) || kids[0];
    if (!kid) return;

    const fullName = kid.nom + " " + kid.prenom;
    let doneCnt = 0;
    let soonCnt = 0;
    let lateCnt = 0;
    let nextItem = null;

    const timeline = document.getElementById("timeline-box");
    timeline.innerHTML = "";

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
        const row = document.createElement("div");
        row.className = "vax-row " + cls;
        const infoDiv = document.createElement("div");
        const ageDiv = document.createElement("div");
        ageDiv.className = "vax-age";
        ageDiv.textContent = item.age[lang];
        const nameDiv = document.createElement("div");
        nameDiv.className = "vax-name";
        nameDiv.textContent = item.vax;
        const dtDiv = document.createElement("div");
        dtDiv.className = "vax-dt";
        dtDiv.textContent = fmtDate(dt) + " • " + t.daysTxt(d);
        const descDiv = document.createElement("div");
        descDiv.className = "vax-txt";
        descDiv.textContent = item.desc[lang];
        infoDiv.appendChild(ageDiv);
        infoDiv.appendChild(nameDiv);
        infoDiv.appendChild(dtDiv);
        infoDiv.appendChild(descDiv);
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
    });
    const pct = Math.round((doneCnt / PEV_BURUNDI.length) * 100);
    document.getElementById("hero-pct").textContent = pct + "%";
    document.getElementById("hero-bar").style.width = pct + "%";
    document.getElementById("hero-name").textContent = fullName;
    document.getElementById("hero-dob").textContent = fmtDate(new Date(kid.dob + "T00:00:00"));
    document.getElementById("hero-addr").textContent = kid.address;
    document.getElementById("hero-phone").textContent = kid.phone;
    document.getElementById("card-child-name").textContent = fullName;
    document.getElementById("cnt-done").textContent = doneCnt;
    document.getElementById("cnt-soon").textContent = soonCnt;
    document.getElementById("cnt-late").textContent = lateCnt;
    if (nextItem) {
        document.getElementById("rem-title").textContent = nextItem.vax;
        document.getElementById("rem-date").textContent = fmtDate(nextItem.dt);
        document.getElementById("rem-countdown").textContent = t.daysTxt(nextItem.d);
        document.getElementById("rem-desc").textContent = nextItem.desc[lang];
    } else {
        document.getElementById("rem-title").textContent = t.allDone;
        document.getElementById("rem-date").textContent = "";
        document.getElementById("rem-countdown").textContent = "100%";
        document.getElementById("rem-desc").textContent = "";
    }
    const reminderMsg = nextItem
        ? "BahoVax Burundi: Muraho muvyeyi! Twibutse ko umwana " + fullName + " (" + kid.address + ") afite urukingo rwa " + nextItem.vax + " ku wa " + fmtDate(nextItem.dt) + ". Umwana acandagishijwe kare aragira ubuzima bwiza!"
        : "BahoVax Burundi: Muraho muvyeyi! Umwana " + fullName + " yarangije inkingo zose za PEV Burundi!";
    const cleanPhone = (kid.phone || "").replace(/[^0-9+]/g, "");
    const waNumber = cleanPhone.replace("+", "");
    document.getElementById("btn-wa").onclick = () => {
        const waUrl = waNumber
            ? "wa.me" + waNumber + "?text=" + encodeURIComponent(reminderMsg)
            : "wa.me" + encodeURIComponent(reminderMsg);
        window.open(waUrl, "_blank");
    };
    document.getElementById("btn-sms").onclick = () => {
        window.location.href = "sms:" + cleanPhone + "?body=" + encodeURIComponent(reminderMsg);
    };
    const kidsList = document.getElementById("kids-list");
    kidsList.innerHTML = "";
    kids.forEach((k) => {
        const kPct = Math.round((k.done.length / PEV_BURUNDI.length) * 100);
        const card = document.createElement("div");
        card.className = "kid-card" + (k.id === activeId ? " active" : "");
        const leftBox = document.createElement("div");
        const strongName = document.createElement("strong");
        strongName.textContent = k.nom + " " + k.prenom;
        const subDiv = document.createElement("div");
        subDiv.style.fontSize = "0.82rem";
        subDiv.style.color = "#1e293b";
        subDiv.textContent = fmtDate(new Date(k.dob + "T00:00:00")) + " • " + k.address;
        leftBox.appendChild(strongName);
        leftBox.appendChild(subDiv);
        const rightPct = document.createElement("strong");
        rightPct.style.color = "#003d33";
        rightPct.textContent = kPct + "%";
        card.appendChild(leftBox);
        card.appendChild(rightPct);
        card.onclick = () => {
            activeId = k.id;
            renderAll();
            switchView("view-home");
        };
        kidsList.appendChild(card);
    });
    document.getElementById("last-mod").textContent = "Last Modification: " + document.lastModified;
}
document.getElementById("btn-toggle-welcome").onclick = () => {
    welcomeCollapsed = !welcomeCollapsed;
    localStorage.setItem("bahovax_welcome_collapsed", String(welcomeCollapsed));
    updateWelcomeState();
};
document.querySelectorAll(".nav-link").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.view));
});
document.getElementById("btn-go-card").onclick = () => switchView("view-card");
document.getElementById("btn-open-modal").onclick = () => document.getElementById("modal-bg").classList.remove("hidden");
document.getElementById("btn-open-modal-2").onclick = () => document.getElementById("modal-bg").classList.remove("hidden");
document.getElementById("btn-close-modal").onclick = () => document.getElementById("modal-bg").classList.add("hidden");
document.getElementById("kid-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newKid = {
        id: Date.now().toString(),
        nom: document.getElementById("in-nom").value.trim(),
        prenom: document.getElementById("in-prenom").value.trim(),
        address: document.getElementById("in-address").value.trim(),
        dob: document.getElementById("in-dob").value,
        phone: document.getElementById("in-phone").value.trim(),
        done: []
    };
    kids.unshift(newKid);
    activeId = newKid.id;
    localStorage.setItem("bahovax_2026_kids", JSON.stringify(kids));
    e.target.reset();
    document.getElementById("modal-bg").classList.add("hidden");
    renderAll();
    switchView("view-home");
});
document.getElementById("btn-submit-review").onclick = () => {
    reviewCount++;
    localStorage.setItem("bahovax_reviews", String(reviewCount));
    document.getElementById("total-reviews-box").textContent = "Total Reviews Completed: " + reviewCount;
    document.getElementById("review-form-wrap").classList.add("hidden");
    document.getElementById("review-confirm-wrap").classList.remove("hidden");
};
document.getElementById("btn-another-review").onclick = () => {
    document.getElementById("rev-comment").value = "";
    document.getElementById("review-confirm-wrap").classList.add("hidden");
    document.getElementById("review-form-wrap").classList.remove("hidden");
};
document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => {
        lang = b.dataset.lang;
        renderAll();
    });
});
renderAll();