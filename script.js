
let discoveryMenuFilename = "";
let visorScanFilename = "";
let planetPageFilename = "";
let moonPageFilename = "";
let systemPageFilename = "";
let mainImageFilename = "";
let civilizedOverride = "";
let hubTemplateOverride = "";
let currentVersion = "Voyagers";

// Expand this later:
const RESOURCE_TO_BIOME = {
    "Star Bulb": "Lush",
    "Frost Crystal": "Frozen",
    "Cactus Flesh": "Barren",
    "Fungal Mould": "Toxic",
    "Gamma Root": "Irradiated",
    "Solanium": "Scorched",
};

const regions = {
    Euclid: {
        "CF589C1E": "Sea of Xionahui",
        "CF588C1E": "Vosagi Spur",
        "CF588C1F": "Gwrigi",
        "CF589C1F": "Nilinun Band",
        "CF58AC1F": "Jortan Spur",
        "CF58AC1E": "Tujmareg",
        "CF58AC1D": "Loalsh Cloud",
        "CF589C1D": "Zeyaeva",
        "CF588C1D": "Mivabak Cluster",
        "D0589C1E": "Davikto Sector",
        "D0588C1E": "Awkest",
        "D0588C1F": "Funghu Terminus",
        "D0589C1F": "Qerooit Terminus",
        "D058AC1F": "Gollodu Adjunct",
        "D058AC1E": "Lukyria Terminus",
        "D058AC1D": "Rireith Conflux",
        "D0589C1D": "Biangen Conflux",
        "D0588C1D": "Avnise",
        "CE589C1E": "Oujeme Band",
        "CE588C1E": "Pewyan Adjunct",
        "CE588C1F": "Haspra",
        "CE589C1F": "Parkim",
        "CE58AC1F": "The Arm of Minones",
        "CE58AC1E": "Edvario Cloud",
        "CE58AC1D": "Oilz",
        "CE589C1D": "Raidelsba Boundary",
        "CE588C1D": "Mompop Cloud"
    },

    Calypso: {
        "F9556C30": "Uisaor Spur",
        "F9555C30": "The Arm of Kiffeyn",
        "F9555C31": "Ilongl Cloud",
        "F9556C31": "The Arm of Taticale",
        "F9557C31": "Egerap Anomaly",
        "F9557C30": "Wakestones Expanse",
        "F9557C2F": "Erhahn Fringe",
        "F9556C2F": "Imrikians Terminus",
        "F9555C2F": "Imedeili",
        "FA556C30": "Kovasu Adjunct",
        "F8556C30": "Lossians Boundary",
        "F9554C2F": "Quverci Terminus",
        "F9554C30": "Wouden Adjunct",
        "F9554C31": "Brambu Fringe",
        "F9554C32": "Etiusin Cloud",
        "F9555C32": "Birovect",
        "F9556C32": "Yewaliteng Band",
        "F9557C32": "Reigern",
        "F9558C32": "Ograne Mass",
        "F9558C31": "Sea of Osynet",
        "F9558C30": "Joletova Boundary",
        "F9558C2F": "Fearfs Cluster",
        "F9558C2E": "Savenush Instability",
        "F9557C2E": "Qubeld Mass",
        "F9556C2E": "Boquil Void",
        "F9555C2E": "Dappan Anomaly",
        "F9554C2E": "Kaperkel",
        "FA555C30": "Otusakam Spur",
        "FA555C31": "Yuskyala",
        "FA556C31": "Cahuij",
        "FA557C31": "Itsaka Expanse",
        "FA557C30": "Yehimbi",
        "FA557C2F": "Tesinio Expanse",
        "FA556C2F": "Sea of Ebbegg",
        "FA555C2F": "Trzesi Cluster",
        "F8555C30": "Egezesi",
        "F8555C31": "Haweiweu Terminus",
        "F8556C31": "Unbice Shallows",
        "F8557C31": "Ockani",
        "F8557C30": "Esburybur",
        "F8557C2F": "Ecimbar Quadrant",
        "F8556C2F": "Zexung Fringe",
        "F8555C2F": "Kivorsi Sector",
        "FB556C30": "Niumfo Fringe",
        "F7556C30": "Haliwar Band"
    },

    Eissentam: {
        "09556D30": "Arfsotru Boundary",
        "09555D30": "Sea of Nadsky",
        "09555D31": "Aakiang Quadrant",
        "09556D31": "Inleiad Nebula",
        "09557D31": "Xejtolew Adjunct",
        "09557D30": "Fujial Void",
        "09557D2F": "Lugalus Fringe",
        "09556D2F": "Aidjog",
        "09555D2F": "Irtlin Expanse",
        "0A556D30": "Kianso Terminus",
        "0A555D30": "Yithrun Expanse",
        "0A555D31": "Guyardm Band",
        "0A556D31": "Ruomiam Nebula",
        "0A557D31": "Kamyciro Boundary",
        "0A557D30": "Eiense",
        "0A557D2F": "Zoyinskyl Boundary",
        "0A556D2F": "Citlasta Cluster",
        "0A555D2F": "Uevion Band",
        "08556D30": "Aptete Instability",
        "08555D30": "Agputn Nebula",
        "08555D31": "Hullah",
        "08556D31": "Olatac Terminus",
        "08557D31": "Dejigaha",
        "08557D30": "Ulbany Cluster",
        "08557D2F": "Zodonib Void",
        "08556D2F": "The Arm of Esneyr",
        "08555D2F": "Ewkini Adjunct"
    }
};

async function loadFloraData() {
    const res = await fetch("./floraData.json");
    if (!res.ok) throw new Error("Failed to load floraData.json");
    return await res.json();
}

function populateSelect(selectEl, items, { blankLabel = "" } = {}) {
    if (!selectEl) return;

    const current = (selectEl.value || "").trim();

    selectEl.innerHTML = "";

    // Blank option
    const blank = document.createElement("option");
    blank.value = "";
    blank.textContent = blankLabel;
    selectEl.appendChild(blank);

    // Options
    (items || []).forEach((txt) => {
        const opt = document.createElement("option");
        opt.value = txt;
        opt.textContent = txt;
        selectEl.appendChild(opt);
    });

    // Restore previous value if still valid
    if (current) {
        const stillExists = [...selectEl.options].some(o => o.value === current);
        if (stillExists) selectEl.value = current;
    }
    }

    async function initFloraDropdowns() {
    let data;
    try {
        data = await loadFloraData();
    } catch (e) {
        console.warn(e);
        return;
    }

    populateSelect(document.getElementById("age_input"), data.ageData);
    populateSelect(document.getElementById("roots_input"), data.rootData);
    populateSelect(document.getElementById("nut_source_input"), data.nutSourceData);
    populateSelect(document.getElementById("notesInput"), data.floraNotesData);
    populateSelect(document.getElementById("element_primary_input"), data.floraResources);
    populateSelect(document.getElementById("element_secondary_input"), data.floraResources);
}

function handleMainImageUpload(fileInputEl) {
    // Run existing Main Image OCR logic
    processImage(6);

    // Run the glyph scanner using the SAME uploaded file
    if (window.glyph && typeof window.glyph.loadGlyphImage === "function") {
        window.glyph.loadGlyphImage(fileInputEl);
    } else {
        console.warn("Glyph tool not ready yet (window.glyph missing).");
    }
}

// Helper to safely get a value from an input/select
function val(id) {
    const el = document.getElementById(id);
    return el ? (el.value || "").trim() : "";
}

function indefiniteArticle(phrase) {
    const firstLetter = (phrase || "").trim().match(/[A-Za-z]/)?.[0]?.toLowerCase();
    if (!firstLetter) return "a"; // safe default
    return "aeiou".includes(firstLetter) ? "an" : "a";
}

function detectGalaxyFromText(raw) {
    const t = (raw || "").toLowerCase();
    if (t.includes("euclid")) return "Euclid";
    if (t.includes("calypso")) return "Calypso";
    if (t.includes("eissentam")) return "Eissentam";
    return "";
}

function hubTemplateForGalaxy(galaxy) {
    if (galaxy === "Euclid") return "{{GHub}}";
    if (galaxy === "Calypso") return "{{GHub Calypso}}";
    if (galaxy === "Eissentam") return "{{GHub Eissentam}}";
    return "";
}

function civilizedForGalaxy(galaxy) {
    if (galaxy === "Euclid") return "Galactic Hub Project";
    if (galaxy === "Calypso") return "Galactic Hub Calypso";
    if (galaxy === "Eissentam") return "Galactic Hub Eissentam";
    return "";
}

function syncGalaxyDerivedFields() {
    const galaxy = (document.getElementById("galaxy_input")?.value || "").trim();
    civilizedOverride = civilizedForGalaxy(galaxy);
    hubTemplateOverride = hubTemplateForGalaxy(galaxy);
}

function syncRegionFromPortalGlyphs() {
    const galaxyEl = document.getElementById("galaxy_input");
    const pgEl = document.getElementById("portalglyphs_input");
    const regionEl = document.getElementById("region_input");
    if (!galaxyEl || !pgEl || !regionEl) return;

    const galaxy = (galaxyEl.value || "").trim();
    const glyphs = (pgEl.value || "").trim().toUpperCase();

    // Must be 12 hex chars
    if (!galaxy || glyphs.length !== 12 || !/^[0-9A-F]{12}$/.test(glyphs)) {
        
        if (regionEl.dataset.auto === "1") {
        regionEl.value = "";
        delete regionEl.dataset.auto;
        }
        return;
    }

    // Region part is last 8 chars (after 1 + 3)
    const regionCode = glyphs.slice(4); // chars 4..11

    const regionName = regions?.[galaxy]?.[regionCode];
    if (!regionName) {
        
        if (regionEl.dataset.auto === "1") {
        regionEl.value = "";
        delete regionEl.dataset.auto;
        }
        return;
    }

    regionEl.value = regionName;
    regionEl.dataset.auto = "1";
}

function setExclusiveInputs(primaryId, secondaryId) {
    const a = document.getElementById(primaryId);
    const b = document.getElementById(secondaryId);
    if (!a || !b) return;

    function getPairCells(inputEl) {
        const dataCell = inputEl.closest(".tableCell.data");
        const labelCell = dataCell ? dataCell.previousElementSibling : null; // the .tableCell.text
        return { labelCell, dataCell };
    }

    const aCells = getPairCells(a);
    const bCells = getPairCells(b);

    function showPair(cells) {
        if (cells.labelCell) cells.labelCell.style.display = "";
        if (cells.dataCell) cells.dataCell.style.display = "";
    }

    function hidePair(cells) {
        if (cells.labelCell) cells.labelCell.style.display = "none";
        if (cells.dataCell) cells.dataCell.style.display = "none";
    }

    function sync() {
        const aVal = (a.value || "").trim();
        const bVal = (b.value || "").trim();

        if (aVal) {
        showPair(aCells);
        hidePair(bCells);
        } else if (bVal) {
        hidePair(aCells);
        showPair(bCells);
        } else {
        // both empty = show both
        showPair(aCells);
        showPair(bCells);
        }
    }

    // Keep in sync as user types / clears
    a.addEventListener("input", sync);
    b.addEventListener("input", sync);
    a.addEventListener("change", sync);
    b.addEventListener("change", sync);

    // Initial state (in case OCR or autofill pre-populated something)
    sync();
}

function setupDocSameAsDiscovererCheckbox() {
    const row = document.getElementById("docSameAsDiscovererRow");
    const cb = document.getElementById("docSameAsDiscovererChk");

    const discovererLink = document.getElementById("discovererLink_input");
    const discovererName = document.getElementById("discoverer_input");
    const documenterLink = document.getElementById("documenterLink_input");

    if (!row || !cb || !discovererLink || !discovererName || !documenterLink) return;

    function syncVisibility() {
        // Hide checkbox if user is using discoverer_input (plain text discoverer)
        const usingDiscovererName = (discovererName.value || "").trim().length > 0;

        row.style.display = usingDiscovererName ? "none" : "";

        // If it becomes hidden, also uncheck and re-enable manual edits
        if (usingDiscovererName && cb.checked) {
            cb.checked = false;
            documenterLink.disabled = false;
        }
    }

    function syncValueIfChecked() {
        if (!cb.checked) return;
            documenterLink.value = (discovererLink.value || "").trim();
            renderWiki();
    }

    // When checkbox toggles
    cb.addEventListener("change", () => {
        if (cb.checked) {
            documenterLink.value = (discovererLink.value || "").trim();
            documenterLink.disabled = true; // prevents mismatch while linked
        } else {
            documenterLink.disabled = false;
            documenterLink.value = "";
        }
        renderWiki();
    });

    // When discovererLink changes, auto-copy if checked
    discovererLink.addEventListener("input", syncValueIfChecked);
    discovererLink.addEventListener("change", syncValueIfChecked);

    // If discoverer name gets used/cleared, hide/unhide the checkbox row
    discovererName.addEventListener("input", () => {
        syncVisibility();
        renderWiki();
    });
    discovererName.addEventListener("change", () => {
        syncVisibility();
        renderWiki();
    });

    // Initial state
    syncVisibility();
}

function setupOriginalNameToggle() {
    const chk = document.getElementById("wasRenamed_chk");
    const row = document.getElementById("originalNameRow");
    const original = document.getElementById("originalName_input");
    const current = document.getElementById("name_input");
    const warn = document.getElementById("originalNameWarning");

    if (!chk || !row || !original || !current) return;

    function validate() {
        const cur = (current.value || "").trim();
        const orig = (original.value || "").trim();

        const isBad = cur && orig && (cur === orig); // exact match check

        if (warn) warn.style.display = isBad ? "block" : "none";
        original.style.borderColor = isBad ? "rgba(255, 100, 100, 0.8)" : "";

        return !isBad;
    }

    function syncVisibility() {
        if (chk.checked) {
        row.style.display = "";
        original.focus();
        } else {
        row.style.display = "none";
        original.value = "";
        if (warn) warn.style.display = "none";
        original.style.borderColor = "";
        }

        renderWiki();
    }

    chk.addEventListener("change", syncVisibility);

    // Re-validate as user types in either field
    original.addEventListener("input", () => { validate(); renderWiki(); });
    current.addEventListener("input", () => { validate(); renderWiki(); });

    // Initialize
    syncVisibility();
}

function togglePanel(panelId) {
    const panel = document.getElementById(panelId);
    if (!panel) return;
    panel.classList.toggle("collapsed");
}

function markPanelDone(panelId, msg = "✅ Completed") {
    const panel = document.getElementById(panelId);
    if (!panel) return;

    panel.classList.add("collapsed");
    panel.classList.add("is-complete");

    const status = panel.querySelector(".panelStatus");
    if (status) status.textContent = msg;
}

function buildFloraWikiText() {
    const biome = val("biome_input");
    const age = val("age_input");
    const roots = val("roots_input");
    const nutSource = val("nut_source_input");
    const notes = val("notesInput");
    const primary = val("element_primary_input");
    const secondary = val("element_secondary_input");

    const name = val("name_input") || "FloraName";
    const type = val("type_input");
    const polymorphic = val("polymorphic_input");
    const galaxy = val("galaxy_input");
    const region = val("region_input");
    const system = val("system_input");
    const planet = val("planet_input");
    // const moon = val("moon_input");
    const portalglyphs = val("portalglyphs_input");
    const coordinates = val("coordinates_input");
    const discoverer = val("discoverer_input");
    const discovererLink = val("discovererLink_input");
    const documenterLink = val("documenterLink_input");
    const feature = val("feature_input");

    const albumLine = galaxy ? `Featured in the [[Flora Album (${galaxy})]].` : "";

    // Moon logic
    const locationType = document.getElementById("planetOcrLocationType")?.value || "planet";
    const moon = (locationType === "moon") ? val("moon_input") : "";
    const moonGalleryLine =
    (locationType === "moon")
        ? `${moonPageFilename || "nmsMisc_NotAvailable.png"}|Moon Page\n`
        : "";

    // Resources line
    let resourcesLine = "This flora provides the resource [[ResourceName]] when harvested.";
    if (primary && secondary) {
        resourcesLine = `This flora provides the resources [[${primary}]] and [[${secondary}]] when harvested.`;
    } else if (primary) {
        resourcesLine = `This flora provides the resource [[${primary}]] when harvested.`;
    }

    // Summary line: use "a" or "an"
    const summaryDesc = type || "<short description>";
    const article = type ? indefiniteArticle(type) : "a/an";

    const hubLine =
        hubTemplateOverride ||
        "{{GHub/GHub Calypso/GHub Eissentam}} <!-- Choose one, delete the other two -->";
    
    const wasRenamed = document.getElementById("wasRenamed_chk")?.checked;
    const originalName = val("originalName_input").trim();
    const currentName = name.trim();

    let originalAliasLine = "";
    if (wasRenamed && originalName && originalName !== currentName) {
    originalAliasLine = `{{aliasc|text=Original|name=${originalName}}}\n`;
    }

    // Build the full page skeleton
    return `{{Version|${currentVersion}}}
${hubLine}
{{Flora infobox
| name = ${name}
| image = ${mainImageFilename || "nmsMisc_NotAvailable.png"}
| galaxy = ${galaxy}
| region = ${region}
| system = ${system}
| planet = ${planet}
| moon = ${moon}
| portalglyphs = ${portalglyphs}
| coordinates = ${coordinates}
| biome = ${biome}
| type = ${type}
| polymorphic = ${polymorphic}
| age = ${age}
| roots = ${roots}
| nut_source = ${nutSource}
| notes = ${notes}
| element_primary = ${primary}
| element_secondary = ${secondary}
| civilized = ${civilizedOverride}
| discovered = ${discoverer}
| discoveredlink = ${discovererLink}
| documentedlink = ${documenterLink}
| release = ${currentVersion}
| feature = ${feature}
}}
'''${name}''' is a species of flora.

==Summary==
'''${name}''' is a [[species]] of [[flora]]. It is ${article} ${summaryDesc}.

==Alias Names==
${originalAliasLine}{{aliasc|text=Current|name=${name}}}

==Location==
${moon
  ? `It can be found on the [[moon]] [[${moon}]] of the [[planet]] [[${planet}]] in the [[${system}]] [[star system]].`
  : `It can be found on the [[planet]] [[${planet}]] in the [[${system}]] [[star system]].`
}

{{CoordGlyphConvert|${portalglyphs || "XXXXXXXXXXXX"}}}

==Resources==
${resourcesLine}

==Additional Information==
${albumLine}

==Gallery==
<gallery>
${visorScanFilename || "nmsMisc_NotAvailable.png"}|Scanner view
${discoveryMenuFilename || "nmsMisc_NotAvailable.png"}|Discovery Menu
${moonGalleryLine}${planetPageFilename || "nmsMisc_NotAvailable.png"}|Planet Page
${systemPageFilename || "nmsMisc_NotAvailable.png"}|System Page
</gallery>`;
}

function renderWiki() {
    const out = document.getElementById("wikiOutput");
    if (!out) return;
    out.textContent = buildFloraWikiText();
}

function inferBiomeFromResources(resourceList) {
    // resourceList is usually ["Star Bulb Copper Paraffinium Salt"] because we keep resources on one line
    const joined = resourceList.join(" ").toLowerCase();

    for (const [resourceName, biomeName] of Object.entries(RESOURCE_TO_BIOME)) {
        if (joined.includes(resourceName.toLowerCase())) {
            return biomeName;
        }
    }
    return "";
}

function addPlanetTextToForm() {
    const outputDiv = document.getElementById("output3");
    const raw = (outputDiv ? outputDiv.textContent : "").trim();
    if (!raw) {
        console.error("No OCR text found for Planet Page.");
        return;
    }

    // Expect output formatted like:
    // First line: Planet Name
    // Next lines: Resources
    const lines = raw.split("\n").map(s => s.trim()).filter(Boolean);
    const planetName = lines[0] || "";
    const resources = lines.slice(1);

    // Apply planet name
    const planetInput = document.getElementById("planet_input");
    if (planetInput && planetName) planetInput.value = planetName;

    // Decide whether we should infer biome
    const locationType = document.getElementById("planetOcrLocationType")?.value || "planet";

    if (locationType === "planet") {
        const biome = inferBiomeFromResources(resources);
        const biomeSelect = document.getElementById("biome_input");

    // Only auto-set if biome is known AND user hasn’t already picked one
    if (biomeSelect && biome && !biomeSelect.value) {
        biomeSelect.value = biome;
    }
    }

    const planetFile = document.getElementById("imageInput3")?.files?.[0];
    planetPageFilename = planetFile ? planetFile.name : "";


    renderWiki();
}

function addMoonTextToForm() {
    const outputDiv = document.getElementById("output5");
    const raw = (outputDiv ? outputDiv.textContent : "").trim();
    if (!raw) {
        console.error("No OCR text found for Moon Page.");
        return;
    }

    const lines = raw.split("\n").map(s => s.trim()).filter(Boolean);
    const moonName = lines[0] || "";
    const resources = lines.slice(1);

    const moonInput = document.getElementById("moon_input");
    if (moonInput && moonName) moonInput.value = moonName;

    const locationType = document.getElementById("planetOcrLocationType")?.value || "planet";
    if (locationType === "moon") {
        const biome = inferBiomeFromResources(resources);
        const biomeSelect = document.getElementById("biome_input");
        if (biomeSelect && biome && !biomeSelect.value) {
        biomeSelect.value = biome;
        }
    }

    const moonFile = document.getElementById("imageInput5")?.files?.[0];
    moonPageFilename = moonFile ? moonFile.name : "";

    renderWiki();
}

function addSystemTextToForm() {
    const outputDiv = document.getElementById("output4");
    const raw = (outputDiv ? outputDiv.textContent : "").trim();

    if (!raw) {
        console.error("No OCR text found for System Page.");
        return;
    }

    // Only keep the title portion (don’t show/keep “Discovered…”)
    let systemName = raw.split(/Discovered/i)[0].trim();

    // Allow brackets for HUB tags: [HUB17-DB]
    systemName = systemName.replace(/[^A-Za-z0-9 \[\].'-]/g, "");
    systemName = systemName.replace(/\s+/g, " ").trim();

    const systemInput = document.getElementById("system_input");
    if (systemInput && systemName) systemInput.value = systemName;

    // Capture filename for Gallery line
    const sysFile = document.getElementById("imageInput4")?.files?.[0];
    systemPageFilename = sysFile ? sysFile.name : "";

    renderWiki();
}

document.addEventListener("DOMContentLoaded", () => {
    // Render once on load
    renderWiki();

    // Re-render when inputs change
    const ids = [
        "biome_input",
        "age_input",
        "roots_input",
        "nut_source_input",
        "notesInput",
        "element_primary_input",
        "element_secondary_input",
        "name_input",
        "type_input",
        "polymorphic_input",
        "system_input",
        "planet_input",
        "moon_input",
        "portalglyphs_input",
        "coordinates_input",
        "discoverer_input",
        "discovererLink_input",
        "documenterLink_input",
        "feature_input",
    ];

    for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        el.addEventListener("change", renderWiki);
        el.addEventListener("input", renderWiki);
    }

    // Moon logic
    const locSel = document.getElementById("planetOcrLocationType");
    const moonPanel = document.getElementById("moonOcrPanel");

    function syncMoonPanel() {
    if (!moonPanel) return;
    const t = locSel?.value || "planet";
    moonPanel.style.display = (t === "moon") ? "block" : "none";
    renderWiki();
    }

    if (locSel) {
    locSel.addEventListener("change", syncMoonPanel);
    syncMoonPanel(); // set initial state
    }

    const galaxyInput = document.getElementById("galaxy_input");
    if (galaxyInput) {
        const sync = () => {
            syncGalaxyDerivedFields();
            syncRegionFromPortalGlyphs();
            renderWiki();
        };

        galaxyInput.addEventListener("change", sync); 
        galaxyInput.addEventListener("input", sync);
    }

    // Copy button
    const copyBtn = document.getElementById("copyWikiBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            const out = document.getElementById("wikiOutput");
            if (!out) return;
            try {
                await navigator.clipboard.writeText(out.textContent);
                copyBtn.textContent = "Copied!";
                setTimeout(() => (copyBtn.textContent = "Copy wiki text"), 900);
            } catch (e) {
                // Fallback
                out.focus();
                out.select();
                document.execCommand("copy");
            }
        });
    }

    // Help collapse OCR panels
    document.querySelectorAll(".verifyBtn").forEach(btn => {
    btn.addEventListener("click", () => {
        const panelId = btn.dataset.panel;
        if (!panelId) return;

        const panel = document.getElementById(panelId);
        const hasOutput = panel?.querySelector("pre, textarea, #output1, #output2, #output3, #output4, #output5, #output6")
        ?.textContent?.trim();

        if (!hasOutput) return;

        // Main image panel must pass region validation
        if (panelId === "ocrPanel6") {
        const ok = addMainImageTextToForm();   // returns true/false 
        if (ok) setTimeout(() => markPanelDone(panelId), 50);
        return;
        }

        // default behavior (other panels already succeeded if output exists)
        setTimeout(() => markPanelDone(panelId), 50);
    });
    });

    setExclusiveInputs("discovererLink_input", "discoverer_input");
    setupDocSameAsDiscovererCheckbox();
    setupOriginalNameToggle();
    initFloraDropdowns();
});

function getFloraPageTitle() {
    const raw = (document.getElementById("name_input")?.value || "").trim();
    const title = raw || "FloraName";

    return encodeURIComponent(title.replace(/ /g, "_"));
}

function openCreatePage() {
    const raw = (document.getElementById("name_input")?.value || "").trim();

    // Treat blank as "no name yet"
    if (!raw) {
    alert("Enter the flora name first (Name field) before creating the page.");
    return;
    }

    const pageTitle = encodeURIComponent(raw.replace(/ /g, "_"));
    const url = `https://nmsgalactichub.miraheze.org/wiki/${pageTitle}?action=edit`;
    window.open(url, "_blank", "noopener,noreferrer");
}

function openUploadPictures() {
    const url = "https://nmsgalactichub.miraheze.org/wiki/Special:Upload?multiple=true";
    window.open(url, "_blank", "noopener,noreferrer");
}

function processImage(imageNumber) {
    const imageInput = document.getElementById(`imageInput${imageNumber}`);
    const outputDiv = document.getElementById(`output${imageNumber}`);
    const imagePreviewDiv = document.getElementById(`imagePreview${imageNumber}`);

    let loader;
    if (imageNumber === 1) loader = document.getElementById('loaderOne');
    else if (imageNumber === 2) loader = document.getElementById('loaderTwo');
    else if (imageNumber === 3) loader = document.getElementById('loaderThree');
    else if (imageNumber === 4) loader = document.getElementById('loaderFour');
    else if (imageNumber === 5) loader = document.getElementById('loaderFive');
    else if (imageNumber === 6) loader = document.getElementById("loaderSix");

    if (outputDiv) outputDiv.style.display = 'block';

    const file = imageInput?.files?.[0];
    if (!file) {
        console.error(`Please select an image for Image ${imageNumber}.`);
        return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
        const image = new Image();
        image.onload = function () {

            // Base canvas holds the full image
            const baseCanvas = document.createElement('canvas');
            const baseCtx = baseCanvas.getContext('2d');
            baseCanvas.width = image.width;
            baseCanvas.height = image.height;
            baseCtx.drawImage(image, 0, 0);

            if (loader) loader.style.display = 'block';

            // -----------------------------
            // IMAGE 3: Planet Page (two crops)
            // -----------------------------

            if (imageNumber === 3) {

                let nameStartX, nameStartY, nameEndX, nameEndY;
                let resStartX, resStartY, resEndX, resEndY;

                // Planet Name
                if (image.width === 3840 && image.height === 2160) {
                    nameStartX = 400;
                    nameStartY = 330;
                    nameEndX   = 1500;
                    nameEndY   = 600;  // value was changed from 560
                } else {
                    // Fallback if different resolution
                    nameStartX = Math.floor(image.width  * 0.1041667);
                    nameStartY = Math.floor(image.height * 0.1527778);
                    nameEndX   = Math.floor(image.width  * 0.3906250);
                    nameEndY   = Math.floor(image.height * 0.2777777);
                }

                // Planet Resources (to get biome)
                if (image.width === 3840 && image.height === 2160) {
                    resStartX = 1000;
                    resStartY = 530;
                    resEndX   = 1600;
                    resEndY   = 1350;
                } else {
                    // Fallback if different resolution
                    resStartX = Math.floor(image.width  * 0.25391);
                    resStartY = Math.floor(image.height * 0.19965);
                    resEndX   = Math.floor(image.width  * 0.47852);
                    resEndY   = Math.floor(image.height * 0.45139);
                }

                // --- NAME CROP CANVAS ---
                const nameCanvas = document.createElement('canvas');
                const nameCtx = nameCanvas.getContext('2d');
                nameCanvas.width = nameEndX - nameStartX;
                nameCanvas.height = nameEndY - nameStartY;

                const nameCrop = baseCtx.getImageData(
                    nameStartX, nameStartY,
                    nameEndX - nameStartX, nameEndY - nameStartY
                );
                nameCtx.putImageData(nameCrop, 0, 0);

                // grayscale name crop
                let imgData = nameCtx.getImageData(0, 0, nameCanvas.width, nameCanvas.height);
                let d = imgData.data;
                for (let i = 0; i < d.length; i += 4) {
                    const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
                    d[i] = avg; d[i + 1] = avg; d[i + 2] = avg;
                }
                nameCtx.putImageData(imgData, 0, 0);

                // --- RESOURCES CROP CANVAS ---
                const resCanvas = document.createElement('canvas');
                const resCtx = resCanvas.getContext('2d');
                resCanvas.width = resEndX - resStartX;
                resCanvas.height = resEndY - resStartY;

                const resCrop = baseCtx.getImageData(
                    resStartX, resStartY,
                    resEndX - resStartX, resEndY - resStartY
                );
                resCtx.putImageData(resCrop, 0, 0);

                // grayscale resources crop
                imgData = resCtx.getImageData(0, 0, resCanvas.width, resCanvas.height);
                d = imgData.data;
                for (let i = 0; i < d.length; i += 4) {
                    const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
                    d[i] = avg; d[i + 1] = avg; d[i + 2] = avg;
                }
                resCtx.putImageData(imgData, 0, 0);

                // Preview BOTH crops (stacked)
                if (imagePreviewDiv) {
                    imagePreviewDiv.innerHTML = '';

                    const previewName = new Image();
                    // previewName.style.maxWidth = '100%';
                    previewName.src = nameCanvas.toDataURL('image/jpeg');
                    imagePreviewDiv.appendChild(previewName);

                    const locationTypeForPlanetOcr =
                    document.getElementById("planetOcrLocationType")?.value || "planet";

                    if (locationTypeForPlanetOcr === "planet") {
                    const previewRes = new Image();
                    // previewRes.style.maxWidth = '100%';
                    previewRes.style.marginTop = '8px';
                    previewRes.src = resCanvas.toDataURL('image/jpeg');
                    imagePreviewDiv.appendChild(previewRes);
                    }
                }

                // OCR name first, then resources
                Tesseract.recognize(nameCanvas, 'eng', { logger: m => console.log(m) })
                    .then(({ data: { text: nameTextRaw } }) => {
                        const nameProcessed = nameTextRaw.replace(/\n/g, ' ');
                        const nameFiltered = nameProcessed.replace(/[^A-Za-z0-9,. -]/g, '');
                        const planetName = nameFiltered.split(/Discovered/i)[0].replace(/\s+/g, ' ').trim();

                        return Tesseract.recognize(resCanvas, 'eng', { logger: m => console.log(m) })
                            .then(({ data: { text: resTextRaw } }) => {
                                const resProcessed = resTextRaw.replace(/\n/g, ' ');
                                const resFiltered = resProcessed.replace(/[^A-Za-z0-9,. -]/g, '');
                                const resClean = resFiltered.replace(/\s+/g, ' ').trim();

                                // Remove leading "Resources" if OCR catches it
                                const resNoHeader = resClean.replace(/\bResources\b/i, '').trim();

                                // Only show resources we recognize (keys in RESOURCE_TO_BIOME)
                                const hay = resNoHeader.toLowerCase();

                                let mappedResources = Object.keys(RESOURCE_TO_BIOME)
                                .filter(key => hay.includes(key.toLowerCase()))
                                // prefer longer matches first (helps if adding similar names later)
                                .sort((a, b) => b.length - a.length);

                                // de-dupe (just in case)
                                mappedResources = [...new Set(mappedResources)];

                                // If flora is on a moon, we don't care about planet resources
                                const locationTypeForPlanetOcr =
                                document.getElementById("planetOcrLocationType")?.value || "planet";

                                if (locationTypeForPlanetOcr === "moon") {
                                mappedResources = [];
                                }

                                if (loader) loader.style.display = 'none';

                                // Output:
                                // line 1 = Planet Name
                                // line 2+ = ONLY mapped resources (so user doesn't feel they must edit garbage)
                                if (outputDiv) {
                                const lines = [planetName, ...mappedResources].filter(Boolean);
                                outputDiv.innerHTML = `<pre contenteditable="true">${lines.join("\n")}</pre>`;
                                }
                            });
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        if (loader) loader.style.display = 'none';
                        if (outputDiv) outputDiv.innerHTML = '<p>Error performing OCR. Please try again.</p>';
                    });

                return; // prevent falling into the single-crop logic below
            }

            // -----------------------------
            // IMAGE 5: Moon Page (two crops)
            // -----------------------------

            if (imageNumber === 5) {

                let nameStartX, nameStartY, nameEndX, nameEndY;
                let resStartX, resStartY, resEndX, resEndY;

                // Moon Name
                if (image.width === 3840 && image.height === 2160) {
                    nameStartX = 400;
                    nameStartY = 330;
                    nameEndX   = 1500;
                    nameEndY   = 600;
                } else {
                    // Fallback if different resolution
                    nameStartX = Math.floor(image.width  * 0.1041667);
                    nameStartY = Math.floor(image.height * 0.1527778);
                    nameEndX   = Math.floor(image.width  * 0.3906250);
                    nameEndY   = Math.floor(image.height * 0.2777777);
                }

                // Moon Resources (to get biome)
                if (image.width === 3840 && image.height === 2160) {
                    resStartX = 1000;
                    resStartY = 530;
                    resEndX   = 1600;
                    resEndY   = 1350;
                } else {
                    // Fallback if different resolution
                    resStartX = Math.floor(image.width  * 0.25391);
                    resStartY = Math.floor(image.height * 0.19965);
                    resEndX   = Math.floor(image.width  * 0.47852);
                    resEndY   = Math.floor(image.height * 0.45139);
                }

                // --- NAME CROP CANVAS ---
                const nameCanvas = document.createElement('canvas');
                const nameCtx = nameCanvas.getContext('2d');
                nameCanvas.width = nameEndX - nameStartX;
                nameCanvas.height = nameEndY - nameStartY;

                const nameCrop = baseCtx.getImageData(
                    nameStartX, nameStartY,
                    nameEndX - nameStartX, nameEndY - nameStartY
                );
                nameCtx.putImageData(nameCrop, 0, 0);

                // grayscale name crop
                let imgData = nameCtx.getImageData(0, 0, nameCanvas.width, nameCanvas.height);
                let d = imgData.data;
                for (let i = 0; i < d.length; i += 4) {
                    const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
                    d[i] = avg; d[i + 1] = avg; d[i + 2] = avg;
                }
                nameCtx.putImageData(imgData, 0, 0);

                // --- RESOURCES CROP CANVAS ---
                const resCanvas = document.createElement('canvas');
                const resCtx = resCanvas.getContext('2d');
                resCanvas.width = resEndX - resStartX;
                resCanvas.height = resEndY - resStartY;

                const resCrop = baseCtx.getImageData(
                    resStartX, resStartY,
                    resEndX - resStartX, resEndY - resStartY
                );
                resCtx.putImageData(resCrop, 0, 0);

                // grayscale resources crop
                imgData = resCtx.getImageData(0, 0, resCanvas.width, resCanvas.height);
                d = imgData.data;
                for (let i = 0; i < d.length; i += 4) {
                    const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
                    d[i] = avg; d[i + 1] = avg; d[i + 2] = avg;
                }
                resCtx.putImageData(imgData, 0, 0);

                // Preview BOTH crops (stacked)
                if (imagePreviewDiv) {
                    imagePreviewDiv.innerHTML = '';

                    const previewName = new Image();
                    // previewName.style.maxWidth = '100%';
                    previewName.src = nameCanvas.toDataURL('image/jpeg');
                    imagePreviewDiv.appendChild(previewName);

                    const previewRes = new Image();
                    // previewRes.style.maxWidth = '100%';
                    previewRes.style.marginTop = '8px';
                    previewRes.src = resCanvas.toDataURL('image/jpeg');
                    imagePreviewDiv.appendChild(previewRes);
                }

                // OCR name first, then resources
                Tesseract.recognize(nameCanvas, 'eng', { logger: m => console.log(m) })
                    .then(({ data: { text: nameTextRaw } }) => {
                        const nameProcessed = nameTextRaw.replace(/\n/g, ' ');
                        const nameFiltered = nameProcessed.replace(/[^A-Za-z0-9,. -]/g, '');
                        const moonName = nameFiltered.split(/Discovered/i)[0].replace(/\s+/g, ' ').trim();

                        return Tesseract.recognize(resCanvas, 'eng', { logger: m => console.log(m) })
                            .then(({ data: { text: resTextRaw } }) => {
                                const resProcessed = resTextRaw.replace(/\n/g, ' ');
                                const resFiltered = resProcessed.replace(/[^A-Za-z0-9,. -]/g, '');
                                const resClean = resFiltered.replace(/\s+/g, ' ').trim();

                                // Remove leading "Resources" if OCR catches it
                                const resNoHeader = resClean.replace(/\bResources\b/i, '').trim();

                                // Only show resources we recognize (keys in RESOURCE_TO_BIOME)
                                const hay = resNoHeader.toLowerCase();

                                let mappedResources = Object.keys(RESOURCE_TO_BIOME)
                                .filter(key => hay.includes(key.toLowerCase()))
                                // prefer longer matches first (helps if adding similar names later)
                                .sort((a, b) => b.length - a.length);

                                // de-dupe (just in case)
                                mappedResources = [...new Set(mappedResources)];

                                if (loader) loader.style.display = 'none';

                                // Output:
                                // line 1 = Moon Name
                                // line 2+ = ONLY mapped resources (so user doesn't feel they must edit garbage)
                                if (outputDiv) {
                                const lines = [moonName, ...mappedResources].filter(Boolean);
                                outputDiv.innerHTML = `<pre contenteditable="true">${lines.join("\n")}</pre>`;
                                }
                            });
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        if (loader) loader.style.display = 'none';
                        if (outputDiv) outputDiv.innerHTML = '<p>Error performing OCR. Please try again.</p>';
                    });

                return; // prevent falling into the single-crop logic below
            }

            // -----------------------------
            // IMAGE 1, 2, 4, 6: Original single-crop flow
            // -----------------------------
            let startX, startY, endX, endY;

            // -----------------------------
            // IMAGE 1: Discovery Menu
            // -----------------------------
            if (imageNumber === 1) {
                // Exact coords for 3840x2160
                if (image.width === 3840 && image.height === 2160) {
                    startX = 400;
                    startY = 330;
                    endX   = 1500;
                    endY   = 560;
                } else {
                    // Fallback: resolution-agnostic crop (good enough until you provide more exact coords)
                    startX = Math.floor(image.width  * 0.1041667);
                    startY = Math.floor(image.height * 0.1527778);
                    endX   = Math.floor(image.width  * 0.3906250);
                    endY   = Math.floor(image.height * 0.2592593);
                }
            }

            // ---------------------------------
            // IMAGE 2: Analysis Visor 
            // ---------------------------------
            else if (imageNumber === 2) {
                // Coordinates for Nintendo Switch 1 Screenshots
                if (image.width == 1280) {
                    startX = 240;
                    startY = 290;
                    endX = 400;
                    endY = 425;

                // Coordinates for 1920x1080 Screenshots
                } else if (image.width == 1920) {
                    startX = 300;
                    startY = 470;
                    endX = 500;
                    endY = 625;

                // Coordinates for 3840x2160 Screenshots
                } else if (image.width == 3840) {
                    startX = 600;
                    startY = 940;
                    endX = 1050;
                    endY = 1250;
                }
            }

            // ---------------------------------
            // IMAGE 4: System Page 
            // ---------------------------------
            
            else if (imageNumber === 4) {
                // System Page title area (system name + “Discovered …” line)
                if (image.width === 3840 && image.height === 2160) {
                    startX = 1450;
                    startY = 230;    //// value was changed
                    endX   = 3250;
                    endY   = 600;
                } else {
                    // Fallback = proportional to the 3840x2160 crop above
                    startX = Math.round(image.width  * 0.2734375);
                    startY = Math.round(image.height * 0.1064814);
                    endX   = Math.round(image.width  * 0.9520833);
                    endY   = Math.round(image.height * 0.2777777); 
                }
            }

            // ---------------------------------
            // IMAGE 6: Main Image 
            // ---------------------------------

            else if (imageNumber === 6) {
                // Bottom-left galaxy label area (use percent so it works at any resolution)
                startX = 0;
                startY = Math.floor(image.height * 0.86);
                endX   = Math.floor(image.width * 0.35);
                endY   = image.height;
            }

            if ([startX, startY, endX, endY].some(v => typeof v !== "number")) {
                console.error(`No crop coordinates set for imageNumber=${imageNumber} at width=${image.width}.`);
                if (loader) loader.style.display = 'none';
                if (outputDiv) outputDiv.innerHTML = '<p>No crop coords for this resolution.</p>';
                return;
            }

            // Crop into a new canvas (same as your original approach)
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = endX - startX;
            canvas.height = endY - startY;

            const croppedImage = baseCtx.getImageData(startX, startY, endX - startX, endY - startY);
            ctx.putImageData(croppedImage, 0, 0);

            // // Grayscale
            // const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            // const data = imageData.data;
            // for (let i = 0; i < data.length; i += 4) {
            //     const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
            //     data[i] = avg;
            //     data[i + 1] = avg;
            //     data[i + 2] = avg;
            // }
            // ctx.putImageData(imageData, 0, 0);

            // // Luminance grayscale (this one works the best)
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // Luminance grayscale (weighted)
            const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

            data[i] = lum;
            data[i + 1] = lum;
            data[i + 2] = lum;
            }
            ctx.putImageData(imageData, 0, 0);

            // // Grayscale with optional tuning
            // const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            // const data = imageData.data;

            // // Adjust these
            // const brightness = 10;   // 0–30
            // const contrast = 1.15;   // 1.0–1.3
            // const gamma = 1.05;      // 1.0–1.2

            // for (let i = 0; i < data.length; i += 4) {
            // const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;

            // // gamma
            // let v = 255 * Math.pow(avg / 255, 1 / gamma);

            // // contrast
            // v = (v - 128) * contrast + 128;

            // // brightness
            // v = v + brightness;

            // // clamp
            // v = Math.max(0, Math.min(255, v));

            // data[i] = v;
            // data[i + 1] = v;
            // data[i + 2] = v;
            // }
            // ctx.putImageData(imageData, 0, 0);


            // OCR
            Tesseract.recognize(canvas, 'eng', { logger: m => console.log(m) })
                .then(({ data: { text } }) => {
                    const processedText = text.replace(/\n/g, ' ');
                    const filteredText = processedText.replace(/[^A-Za-z0-9,. -]/g, '');

                    let displayText = filteredText;
                    
                    if (imageNumber === 1 || imageNumber === 4) {
                        // Don’t show “Discovered By…” for Flora DM or System Page
                        displayText = displayText.split(/Discovered/i)[0].trim();
                    }

                    if (imageNumber === 6) {
                        // Reduce output to only the galaxy keyword
                        const lettersOnly = processedText.replace(/[^A-Za-z ]/g, ' ');
                        displayText = detectGalaxyFromText(lettersOnly);
                    }

                    if (loader) loader.style.display = 'none';

                    if (outputDiv) {
                    if (imageNumber === 6) {
                        // output6 is a <select>, so set its selected value
                        outputDiv.value = displayText;     // "Euclid" / "Calypso" / "Eissentam" / ""
                    } else {
                        // other outputs are normal containers
                        outputDiv.innerHTML = `<pre contenteditable="true">${displayText}</pre>`;
                    }
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    if (loader) loader.style.display = 'none';
                    if (outputDiv) outputDiv.innerHTML = '<p>Error performing OCR. Please try again.</p>';
                });

            // Preview
            if (imagePreviewDiv) {
                imagePreviewDiv.innerHTML = '';
                const previewImg = new Image();
                previewImg.src = canvas.toDataURL('image/jpeg');
                imagePreviewDiv.appendChild(previewImg);
            }
        };

        image.src = event.target.result;
    };

    reader.readAsDataURL(file);
}

function addDmTextToForm() {
    const outputDiv = document.getElementById("output1");
    const raw = (outputDiv ? outputDiv.textContent : "").trim();

    if (!raw) {
    console.error("No OCR text found for Discovery Menu.");
    return;
    }

    // Extract name from DM OCR:
    // DM output often looks like: "Z. Restpapium Discovered today by ApexFatality93"
    let name = raw.split(/Discovered/i)[0].trim();

    // Clean up: keep letters/numbers/space/dot/dash/apostrophe
    name = name.replace(/[^A-Za-z0-9 .'-]/g, "");
    name = name.replace(/\s+/g, " ").trim();

    // Fill the Name input
    const nameInput = document.getElementById("name_input");
    if (nameInput && name) {
    nameInput.value = name;
    }

    // Capture filename for Gallery line
    const dmFile = document.getElementById("imageInput1")?.files?.[0];
    discoveryMenuFilename = dmFile ? dmFile.name : "";

    // Re-render wiki output
    renderWiki();
}

function addMainImageTextToForm() {

    const outputDiv = document.getElementById("output6");
    const raw = (outputDiv ? outputDiv.value : "").trim();
    const galaxy = raw.split("\n")[0].trim();

    // Read the glyph address that was already populated by the glyph reader code
    const pgEl = document.getElementById("portalglyphs_input");
    const glyphs = (pgEl?.value || "").trim().toUpperCase();

    // Validate glyph format first
    if (!glyphs || glyphs.length !== 12 || !/^[0-9A-F]{12}$/.test(glyphs)) {
        alert("Portal glyph address is missing or invalid. Please scan/verify the glyphs first, then click Apply again.");
        return false;
    }

    // Validate the region lookup exists for this galaxy + regionCode
    const regionCode = glyphs.slice(4); // last 8 chars
    const regionName = regions?.[galaxy]?.[regionCode];

    if (!regionName) {
        alert(
        `Unknown region for this address.\n\n` +
        `Galaxy: ${galaxy || "(missing)"}\n` +
        `Region code: ${regionCode}\n\n` +
        `Double-check the glyphs (one wrong hex character will break it), or add this region to the regions const.`
        );
        return false;
    }

    // (Passed validation) - now we can safely apply values to the form

    // filename for infobox
    const file = document.getElementById("imageInput6")?.files?.[0];
    mainImageFilename = file ? file.name : "";

    // set galaxy input
    const galaxyInput = document.getElementById("galaxy_input");
    if (galaxyInput && galaxy) galaxyInput.value = galaxy;

    // derive civilized + hub from galaxy input
    syncGalaxyDerivedFields();

    // this will now successfully populate region_input (and it will match regionName)
    syncRegionFromPortalGlyphs();

    renderWiki();

    return true
}

function addOcrTextToForm() {

    // Get text from OCR output
    const outputDiv = document.getElementById(`output2`);
    const output = outputDiv.textContent;

    fetch('floraData.json')
        .then(response => response.json())
        .then(floraDatalists => {

            const valuesFoundInOutput = [];
            const phrases = Object.values(floraDatalists).flat();

            for (let i = 0; i < output.length; i++) {
                for (let j = i + 1; j <= output.length; j++) {
                    const substring = output.substring(i, j);
                    if (phrases.includes(substring)) {
                        valuesFoundInOutput.push(substring);
                    }
                }
            }

            var age = 'no age';
            var notes = 'no notes';
            var nutSource = 'no nutSource';
            var roots = 'no roots';
            var primaryResource = 'no primaryResource';
            var secondaryResource = 'no secondaryResource';
            var isTwoResources = false;

            for (i in valuesFoundInOutput) {

                if (valuesFoundInOutput.length > 2){
                    // AGE  
                    if (floraDatalists['ageData'].includes(valuesFoundInOutput[i])) {
                        var age = valuesFoundInOutput[i];
                    }
                    // NOTES
                    else if (floraDatalists['floraNotesData'].includes(valuesFoundInOutput[i])) {
                        var notes = valuesFoundInOutput[i];
                    }
                    // NUT SOURCE
                    else if (floraDatalists['nutSourceData'].includes(valuesFoundInOutput[i])) {
                        var nutSource = valuesFoundInOutput[i];
                    }
                    // ROOTS
                    else if (floraDatalists['rootData'].includes(valuesFoundInOutput[i])) {
                        var roots = valuesFoundInOutput[i];
                    }
                    // PRIMARY RESOURCE AND SECONDARY RESOURCE
                    else if (floraDatalists['floraResources'].includes(valuesFoundInOutput[i])) {
                        if (isTwoResources == false) {
                            var primaryResource = valuesFoundInOutput[i];
                            var isTwoResources = true;
                        }
                        else if (isTwoResources == true) {
                            var secondaryResource = valuesFoundInOutput[i];
                        }
                    }
                }
            }

            if (age != 'no age') {
                document.getElementById('age_input').value = age;
            }
            if (nutSource != 'no nutSource') {
                document.getElementById('nut_source_input').value = nutSource;
            }
            if (roots != 'no roots') {
                document.getElementById('roots_input').value = roots;
            }
            if (notes != 'no notes') {
                document.getElementById('notesInput').value = notes;
            }
            if (primaryResource != 'no primaryResource') {
                document.getElementById('element_primary_input').value = primaryResource;
            }
            if (secondaryResource != 'no secondaryResource') {
                document.getElementById('element_secondary_input').value = secondaryResource;
            }

            // Capture filename for Gallery line
            const visorFile = document.getElementById("imageInput2")?.files?.[0];
            visorScanFilename = visorFile ? visorFile.name : "";

            // Update wiki output after OCR fills the form
            renderWiki();
        })
        .catch(error => {
            console.error('Error fetching data:', error);
        });
}
