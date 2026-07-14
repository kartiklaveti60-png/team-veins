// ==========================================================================
// INITIAL DATABASE SETUP & LOCAL STORAGE SYNC
// ==========================================================================

const DEFAULT_PROJECTS = [
    {
        id: "proj-1",
        title: "Restaurant Website",
        status: "completed",
        category: "Restaurant",
        tech: "React, Node.js",
        description: "Designed and developed a modern responsive website with online menu, gallery, and contact features.",
        progress: 100,
        date: "Completed in 2026",
        revenue: 15000,
        expenses: 3000
    },
    {
        id: "proj-2",
        title: "Restaurant Website 2",
        status: "completed",
        category: "Restaurant",
        tech: "React, Node.js",
        description: "High-performance restaurant web portal optimized for search rankings and speedy menus.",
        progress: 100,
        date: "Completed in 2026",
        revenue: 18000,
        expenses: 4000
    },
    {
        id: "proj-3",
        title: "Restaurant Website 3",
        status: "completed",
        category: "Restaurant",
        tech: "React, Node.js",
        description: "A clean landing page layout for a local gourmet bakery, optimized for visual appeal.",
        progress: 100,
        date: "Completed in 2026",
        revenue: 12000,
        expenses: 2000
    },
    {
        id: "proj-4",
        title: "Restaurant Management System",
        status: "ongoing",
        category: "Restaurant",
        tech: "React, Node.js",
        description: "A comprehensive POS management workflow tool, with inventory controls and active tracking.",
        progress: 75,
        date: "Expected August 2026",
        revenue: 45000,
        expenses: 15000
    },
    {
        id: "proj-5",
        title: "AI Powered Restaurant Ordering System",
        status: "future",
        category: "AI/Automation",
        tech: "Python, React",
        description: "Intelligent ordering system with automated recommendations and scheduling agents.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    },
    {
        id: "proj-6",
        title: "Hotel Booking Platform",
        status: "future",
        category: "Booking",
        tech: "React, Node.js",
        description: "A complete room scheduling portal with automated emails and payment processors.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    },
    {
        id: "proj-7",
        title: "E-Commerce Platform",
        status: "future",
        category: "E-Commerce",
        tech: "React, Node.js",
        description: "Multi-vendor digital storefront featuring fast product listing grids and checkout flows.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    },
    {
        id: "proj-8",
        title: "SaaS Dashboard",
        status: "future",
        category: "SaaS",
        tech: "React, TailwindCSS",
        description: "Advanced visual metrics control board featuring real-time data log widgets.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    },
    {
        id: "proj-9",
        title: "School Management System",
        status: "future",
        category: "Education",
        tech: "HTML, CSS, JS",
        description: "Student data ledger with automated grade calculators and profile boards.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    },
    {
        id: "proj-10",
        title: "Hospital Management System",
        status: "future",
        category: "Healthcare",
        tech: "React, Node.js",
        description: "Encrypted patient registry with schedule planner calendars for medical practitioners.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    },
    {
        id: "proj-11",
        title: "AI Chatbot Platform",
        status: "future",
        category: "AI/Automation",
        tech: "Node.js, OpenAI",
        description: "Embeddable customer assistance widget backed by customized vector-knowledge bases.",
        progress: 0,
        date: "Upcoming Project",
        revenue: 0,
        expenses: 0
    }
];

let projects = [];

// Initialize database from localStorage or default dataset
function initDatabase() {
    const localData = localStorage.getItem("team_veins_projects");
    if (localData) {
        try {
            projects = JSON.parse(localData);
        } catch (e) {
            console.error("Error reading localStorage, reverting to defaults", e);
            projects = [...DEFAULT_PROJECTS];
            saveDatabase();
        }
    } else {
        projects = [...DEFAULT_PROJECTS];
        saveDatabase();
    }
}

function saveDatabase() {
    localStorage.setItem("team_veins_projects", JSON.stringify(projects));
}

// ==========================================================================
// PUBLIC PORTAL CONTROLLERS & RENDERING
// ==========================================================================

function getStatusIcon(status) {
    switch (status) {
        case "completed": return "check-circle";
        case "ongoing": return "refresh-cw";
        case "future": return "arrow-right-circle";
        default: return "folder";
    }
}

function renderPublicProjects(filter = "all") {
    const gridContainer = document.getElementById("public-projects-grid");
    if (!gridContainer) return;

    gridContainer.innerHTML = "";

    const filtered = projects.filter(p => {
        if (filter === "all") return true;
        return p.status === filter;
    });

    if (filtered.length === 0) {
        gridContainer.innerHTML = `
            <div class="glass-card" style="grid-column: 1/-1; padding: 3rem; text-align: center;">
                <p style="color: var(--text-secondary);">No projects logged in this category.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement("div");
        card.className = "project-card glass-card animate-scale-up";
        card.setAttribute("data-status", p.status);

        const statusText = p.status.charAt(0).toUpperCase() + p.status.slice(1);
        const techList = p.tech ? p.tech.split(",").map(t => t.trim()) : [];
        const techBadges = techList.map(t => `<span class="tech-tag">${t}</span>`).join("");

        const statusClass = p.status;
        const statusSymbol = p.status === "completed" ? "✅" : p.status === "ongoing" ? "🔄" : "🌟";

        card.innerHTML = `
            <div class="project-card-banner">
                <span class="project-category-badge">${p.category}</span>
                <i data-lucide="${getStatusIcon(p.status)}" class="project-icon-large"></i>
            </div>
            <div class="project-card-body">
                <div class="project-status-wrapper">
                    <span class="status-dot ${statusClass}"></span>
                    <span>${statusSymbol} ${statusText}</span>
                </div>
                <h3>${p.title}</h3>
                <div class="project-tech-tags">
                    ${techBadges}
                </div>
                <p class="project-desc">${p.description}</p>
                <div class="project-progress-container">
                    <div class="progress-header">
                        <span>Progress</span>
                        <span>${p.progress}%</span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${p.progress}%"></div>
                    </div>
                    ${p.date ? `<div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.6rem;"><i data-lucide="calendar" style="width:12px;height:12px;vertical-align:middle;margin-right:4px;"></i> ${p.date}</div>` : ""}
                </div>
            </div>
        `;
        gridContainer.appendChild(card);
    });

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// ==========================================================================
// SCROLL-TRIGGERED PERFORMANCE COUNTERS
// ==========================================================================

function animateStatsCounters() {
    const stats = document.querySelectorAll(".stat-number");
    const observerOptions = {
        root: null,
        threshold: 0.2
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute("data-target"), 10);
                const suffix = target.getAttribute("data-suffix") || "";
                let startVal = 0;
                const duration = 1500; // 1.5s
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Ease out quadratic
                    const easeVal = progress * (2 - progress);
                    const currentVal = Math.floor(easeVal * endVal);

                    target.textContent = currentVal + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.textContent = endVal + suffix;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(target); // Only animate once
            }
        });
    }, observerOptions);

    stats.forEach(stat => statsObserver.observe(stat));
}

// ==========================================================================
// LOCK SCREEN COMMAND CENTER LOGIN (veins2026)
// ==========================================================================

const CORRECT_PIN = "veins2026";
let enteredPin = "";

function setupLockScreen() {
    const lockScreen = document.getElementById("lock-screen");
    const lockTrigger = document.getElementById("owner-portal-trigger");
    const lockClose = document.getElementById("lock-close");
    const pinInput = document.getElementById("pin-input");
    const keypadButtons = document.querySelectorAll(".pin-keypad .key-btn:not(.action-key)");
    const keyClear = document.getElementById("key-clear");
    const lockForm = document.getElementById("lock-form");
    const toggleKeyboard = document.getElementById("toggle-keyboard-input");
    const keyboardWrapper = document.getElementById("keyboard-wrapper");
    const keypadWrapper = document.querySelector(".pin-keypad");

    // Open lock screen
    lockTrigger.addEventListener("click", () => {
        lockScreen.classList.add("active");
        enteredPin = "";
        pinInput.value = "";
        keyboardWrapper.classList.add("hidden");
        keypadWrapper.classList.remove("hidden");
        document.getElementById("keyboard-pin").value = "";
    });

    // Close lock screen
    lockClose.addEventListener("click", () => {
        lockScreen.classList.remove("active");
    });

    // Keyboard mode toggle
    toggleKeyboard.addEventListener("click", (e) => {
        e.preventDefault();
        if (keyboardWrapper.classList.contains("hidden")) {
            keyboardWrapper.classList.remove("hidden");
            keypadWrapper.classList.add("hidden");
            document.getElementById("keyboard-pin").focus();
        } else {
            keyboardWrapper.classList.add("hidden");
            keypadWrapper.classList.remove("hidden");
        }
    });

    // Handle keypad numeric buttons
    keypadButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            if (enteredPin.length < 12) {
                enteredPin += btn.getAttribute("data-val");
                pinInput.value = "•".repeat(enteredPin.length);
            }
        });
    });

    // Clear keypad
    keyClear.addEventListener("click", () => {
        enteredPin = "";
        pinInput.value = "";
    });

    // Submit passcode
    lockForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let attempt = "";
        if (!keyboardWrapper.classList.contains("hidden")) {
            attempt = document.getElementById("keyboard-pin").value;
        } else {
            attempt = enteredPin;
        }

        if (attempt === CORRECT_PIN) {
            // Unlock
            lockScreen.classList.remove("active");
            switchToDashboard();
        } else {
            // Fail: Shake effect
            const card = document.querySelector(".lock-card");
            card.classList.add("shake");

            // Highlight display in red temporarily
            pinInput.style.borderColor = "var(--danger)";
            document.getElementById("keyboard-pin").style.borderColor = "var(--danger)";

            setTimeout(() => {
                card.classList.remove("shake");
                pinInput.style.borderColor = "var(--glass-border)";
                document.getElementById("keyboard-pin").style.borderColor = "var(--glass-border)";
                enteredPin = "";
                pinInput.value = "";
                document.getElementById("keyboard-pin").value = "";
            }, 600);
        }
    });
}

function switchToDashboard() {
    document.getElementById("public-portal").classList.add("hidden");
    document.querySelector(".site-header").classList.add("hidden");
    document.querySelector(".site-footer").classList.add("hidden");
    document.getElementById("owner-dashboard").classList.remove("hidden");

    // Refresh stats & render dashboard components
    renderDashboardOverview();
    renderDashboardProjectsTable();
}

function exitDashboard() {
    document.getElementById("owner-dashboard").classList.add("hidden");
    document.getElementById("public-portal").classList.remove("hidden");
    document.querySelector(".site-header").classList.remove("hidden");
    document.querySelector(".site-footer").classList.remove("hidden");

    // Sync back public projects display
    renderPublicProjects();
}

// ==========================================================================
// OWNER COMMAND CENTER (DASHBOARD) LOGIC
// ==========================================================================

function setupDashboardNav() {
    const tabs = document.querySelectorAll(".side-nav-btn[data-tab]");
    const panels = document.querySelectorAll(".dashboard-tab-panel");
    const dashboardTitle = document.getElementById("dashboard-title");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const selected = tab.getAttribute("data-tab");

            panels.forEach(panel => {
                if (panel.id === `tab-${selected}`) {
                    panel.classList.remove("hidden");
                } else {
                    panel.classList.add("hidden");
                }
            });

            // Set Title Header
            if (selected === "overview") {
                dashboardTitle.textContent = "Financials & Overview";
            } else if (selected === "projects-manager") {
                dashboardTitle.textContent = "Project Database Manager";
            }
        });
    });

    document.getElementById("exit-dashboard").addEventListener("click", exitDashboard);
}

// Populate stats & finances
function renderDashboardOverview() {
    let totalRevenue = 0;
    let totalExpenses = 0;
    let completedCount = 0;
    let ongoingCount = 0;
    let futureCount = 0;

    projects.forEach(p => {
        totalRevenue += Number(p.revenue) || 0;
        totalExpenses += Number(p.expenses) || 0;

        if (p.status === "completed") completedCount++;
        else if (p.status === "ongoing") ongoingCount++;
        else if (p.status === "future") futureCount++;
    });

    const netProfit = totalRevenue - totalExpenses;

    // Margin calculation
    let profitMargin = 0;
    if (totalRevenue > 0) {
        profitMargin = (netProfit / totalRevenue) * 100;
    }

    // Format Currency
    const formatCurrency = (val) => {
        return "₹" + val.toLocaleString("en-IN");
    };

    document.getElementById("stat-total-revenue").textContent = formatCurrency(totalRevenue);
    document.getElementById("stat-total-expenses").textContent = formatCurrency(totalExpenses);
    document.getElementById("stat-net-profit").textContent = formatCurrency(netProfit);
    document.getElementById("stat-roi").textContent = profitMargin.toFixed(1) + "%";

    // Set Profit Footer color
    const profitFooter = document.getElementById("stat-profit-status");
    if (netProfit >= 0) {
        profitFooter.className = "fin-footer text-success";
        profitFooter.innerHTML = `<i data-lucide="shield"></i> Healthy Agency Profit`;
    } else {
        profitFooter.className = "fin-footer text-danger";
        profitFooter.innerHTML = `<i data-lucide="alert-triangle"></i> Net Deficit Status`;
    }

    // Breakdown count updates
    document.getElementById("count-completed").textContent = completedCount;
    document.getElementById("count-ongoing").textContent = ongoingCount;
    document.getElementById("count-future").textContent = futureCount;
    document.getElementById("count-total").textContent = projects.length;
    document.getElementById("upcoming-count").textContent = (ongoingCount + futureCount) + " Backlog Items";

    // Render Dynamic SVG Financial Chart
    renderSvgTrendChart();

    // Render Mini list of upcoming backlog
    renderUpcomingBacklogList();

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Render dynamic custom SVG Line Chart (Revenue & Expenses trend)
function renderSvgTrendChart() {
    const container = document.getElementById("svg-chart-container");
    if (!container) return;

    // Filter projects that have transaction logs or are completed/ongoing
    const chartProjects = projects.filter(p => p.revenue > 0 || p.expenses > 0);

    if (chartProjects.length < 2) {
        container.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:0.95rem;">
                <i data-lucide="bar-chart-2" style="margin-right:8px;"></i> Log at least 2 projects with financial records to visualize growth graphs.
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    const width = container.clientWidth || 800;
    const height = 280;
    const paddingLeft = 60;
    const paddingRight = 30;
    const paddingTop = 40;
    const paddingBottom = 40;

    // Find Max values for scale
    let maxVal = 10000;
    chartProjects.forEach(p => {
        maxVal = Math.max(maxVal, p.revenue, p.expenses);
    });
    // Add 10% buffer
    maxVal = Math.ceil(maxVal * 1.1 / 5000) * 5000;

    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    // Map data points
    const pointsCount = chartProjects.length;
    const revPoints = [];
    const expPoints = [];

    chartProjects.forEach((p, idx) => {
        const x = paddingLeft + (idx / (pointsCount - 1)) * chartWidth;
        const yRev = paddingTop + chartHeight - (p.revenue / maxVal) * chartHeight;
        const yExp = paddingTop + chartHeight - (p.expenses / maxVal) * chartHeight;
        revPoints.push({ x, y: yRev, title: p.title, val: p.revenue });
        expPoints.push({ x, y: yExp, title: p.title, val: p.expenses });
    });

    // Build SVG Elements
    let svgContent = `<svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad-revenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="grad-expenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent-secondary)" stop-opacity="0.2"/>
                <stop offset="100%" stop-color="var(--accent-secondary)" stop-opacity="0"/>
            </linearGradient>
        </defs>
    `;

    // 1. Gridlines & Y-Axis Labels
    const gridLines = 5;
    for (let i = 0; i <= gridLines; i++) {
        const y = paddingTop + (i / gridLines) * chartHeight;
        const labelVal = maxVal - (i / gridLines) * maxVal;
        const formattedLabel = labelVal >= 1000 ? `₹${(labelVal / 1000).toFixed(0)}k` : `₹${labelVal}`;

        svgContent += `
            <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="var(--glass-border)" stroke-width="1" stroke-dasharray="4"/>
            <text x="${paddingLeft - 10}" y="${y + 4}" fill="var(--text-muted)" font-size="10" text-anchor="end" font-family="sans-serif">${formattedLabel}</text>
        `;
    }

    // 2. Build paths for Area & Lines
    let revPathD = `M ${revPoints[0].x} ${paddingTop + chartHeight} `;
    let expPathD = `M ${expPoints[0].x} ${paddingTop + chartHeight} `;

    let revLineD = `M ${revPoints[0].x} ${revPoints[0].y} `;
    let expLineD = `M ${expPoints[0].x} ${expPoints[0].y} `;

    for (let i = 0; i < pointsCount; i++) {
        revPathD += `L ${revPoints[i].x} ${revPoints[i].y} `;
        expPathD += `L ${expPoints[i].x} ${expPoints[i].y} `;

        if (i > 0) {
            revLineD += `L ${revPoints[i].x} ${revPoints[i].y} `;
            expLineD += `L ${expPoints[i].x} ${expPoints[i].y} `;
        }
    }

    revPathD += `L ${revPoints[pointsCount - 1].x} ${paddingTop + chartHeight} Z`;
    expPathD += `L ${expPoints[pointsCount - 1].x} ${paddingTop + chartHeight} Z`;

    svgContent += `
        <!-- Filled Areas -->
        <path d="${revPathD}" fill="url(#grad-revenue)" />
        <path d="${expPathD}" fill="url(#grad-expenses)" />
        
        <!-- Lines -->
        <path d="${revLineD}" fill="none" stroke="var(--accent-primary)" stroke-width="3" stroke-linecap="round" />
        <path d="${expLineD}" fill="none" stroke="var(--accent-secondary)" stroke-width="2.5" stroke-linecap="round" />
    `;

    // 3. Render Data Circles (points) & Tooltips overlay triggers
    revPoints.forEach((p, idx) => {
        svgContent += `
            <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--bg-primary)" stroke="var(--accent-primary)" stroke-width="2" class="chart-dot" data-desc="${p.title}: Earned ₹${p.val.toLocaleString()}"/>
        `;
    });

    expPoints.forEach((p, idx) => {
        svgContent += `
            <circle cx="${p.x}" cy="${p.y}" r="4" fill="var(--bg-primary)" stroke="var(--accent-secondary)" stroke-width="2" class="chart-dot" data-desc="${p.title}: Used ₹${p.val.toLocaleString()}"/>
        `;
    });

    // 4. X-Axis Labels (project titles)
    chartProjects.forEach((p, idx) => {
        const x = paddingLeft + (idx / (pointsCount - 1)) * chartWidth;
        const truncatedTitle = p.title.length > 12 ? p.title.substring(0, 10) + ".." : p.title;
        svgContent += `
            <text x="${x}" y="${height - 15}" fill="var(--text-secondary)" font-size="10" text-anchor="middle" font-family="sans-serif">${truncatedTitle}</text>
        `;
    });

    svgContent += `</svg>`;
    container.innerHTML = svgContent;

    // Attach simple tooltip behavior on hover
    const dots = container.querySelectorAll(".chart-dot");
    dots.forEach(dot => {
        dot.addEventListener("mouseenter", (e) => {
            dot.setAttribute("r", "7");
            // Simple dynamic HTML overlay tooltip if desired, otherwise standard browser title is fine
            dot.style.cursor = "pointer";
            const tooltipText = dot.getAttribute("data-desc");

            // Create temporary floating card
            const tooltip = document.createElement("div");
            tooltip.id = "chart-tooltip";
            tooltip.style.position = "absolute";
            tooltip.style.background = "var(--bg-tertiary)";
            tooltip.style.border = "1px solid var(--accent-primary)";
            tooltip.style.padding = "0.5rem 0.8rem";
            tooltip.style.borderRadius = "6px";
            tooltip.style.fontSize = "0.75rem";
            tooltip.style.pointerEvents = "none";
            tooltip.style.zIndex = "1000";
            tooltip.style.boxShadow = "0 4px 10px rgba(0,0,0,0.5)";
            tooltip.textContent = tooltipText;

            container.appendChild(tooltip);

            const rect = dot.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();

            tooltip.style.left = (rect.left - containerRect.left - tooltip.clientWidth / 2 + 5) + "px";
            tooltip.style.top = (rect.top - containerRect.top - tooltip.clientHeight - 12) + "px";
        });

        dot.addEventListener("mouseleave", () => {
            dot.setAttribute("r", dot.getAttribute("stroke") === "var(--accent-primary)" ? "5" : "4");
            const tooltip = document.getElementById("chart-tooltip");
            if (tooltip) tooltip.remove();
        });
    });
}

// Render ongoing and future backlogs list
function renderUpcomingBacklogList() {
    const listContainer = document.getElementById("dashboard-upcoming-list");
    if (!listContainer) return;

    listContainer.innerHTML = "";

    const upcoming = projects.filter(p => p.status === "ongoing" || p.status === "future");

    if (upcoming.length === 0) {
        listContainer.innerHTML = `
            <div style="color:var(--text-muted); text-align:center; padding: 2rem;">No upcoming projects in pipeline.</div>
        `;
        return;
    }

    upcoming.forEach(p => {
        const item = document.createElement("div");
        item.className = "upcoming-item";

        const statusText = p.status.charAt(0).toUpperCase() + p.status.slice(1);
        const statusColor = p.status === "ongoing" ? "text-warning" : "text-cyan";

        item.innerHTML = `
            <div class="upcoming-item-info">
                <h4>${p.title}</h4>
                <span class="${statusColor}">${statusText} • ${p.category}</span>
            </div>
            <div class="upcoming-item-progress">
                <strong>${p.progress}%</strong>
                <span>${p.date || "Expected completion pending"}</span>
            </div>
        `;
        listContainer.appendChild(item);
    });
}

// Render Database Table (Tab 2)
function renderDashboardProjectsTable() {
    const tbody = document.getElementById("projects-table-body");
    if (!tbody) return;

    tbody.innerHTML = "";

    projects.forEach(p => {
        const tr = document.createElement("tr");
        const statusColor = p.status === "completed" ? "text-success" : p.status === "ongoing" ? "text-warning" : "text-cyan";

        tr.innerHTML = `
            <td><span class="table-proj-title">${p.title}</span></td>
            <td>${p.category}</td>
            <td><span class="${statusColor}" style="text-transform: capitalize; font-weight: 600;">${p.status}</span></td>
            <td>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                    <span>${p.progress}%</span>
                    <div class="progress-bar-bg" style="width: 60px; height: 4px;">
                        <div class="progress-bar-fill" style="width: ${p.progress}%; background: var(--accent-primary);"></div>
                    </div>
                </div>
            </td>
            <td style="font-weight: 600;">₹${p.revenue.toLocaleString()}</td>
            <td style="font-weight: 600;">₹${p.expenses.toLocaleString()}</td>
            <td>
                <div class="table-actions">
                    <button class="btn-icon btn-edit-proj" data-id="${p.id}" title="Edit Project">
                        <i data-lucide="edit-3" style="width:14px;height:14px;"></i>
                    </button>
                    <button class="btn-icon btn-delete-proj" data-id="${p.id}" title="Delete Project">
                        <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Attach event listeners for row actions
    tbody.querySelectorAll(".btn-edit-proj").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            openProjectModal(id);
        });
    });

    tbody.querySelectorAll(".btn-delete-proj").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            deleteProject(id);
        });
    });
}

// ==========================================================================
// CRUD PROJECT MANAGER MODAL & ACTIONS
// ==========================================================================

function setupProjectModal() {
    const modal = document.getElementById("project-modal");
    const openBtn = document.getElementById("add-project-btn");
    const shortcutBtn = document.getElementById("add-project-shortcut");
    const closeBtn = document.getElementById("modal-close-btn");
    const cancelBtn = document.getElementById("form-cancel-btn");
    const form = document.getElementById("project-form");

    function openForNew() {
        document.getElementById("modal-title").textContent = "Add New Project";
        document.getElementById("form-project-id").value = "";
        form.reset();

        // Auto progress fill helpers
        document.getElementById("form-status").addEventListener("change", (e) => {
            const status = e.target.value;
            const progressInput = document.getElementById("form-progress");
            if (status === "completed") {
                progressInput.value = 100;
            } else if (status === "future") {
                progressInput.value = 0;
            }
        });

        modal.classList.add("active");
    }

    if (openBtn) openBtn.addEventListener("click", openForNew);
    if (shortcutBtn) shortcutBtn.addEventListener("click", openForNew);

    const closeModal = () => modal.classList.remove("active");

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

    // Save Form
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const id = document.getElementById("form-project-id").value;
        const title = document.getElementById("form-title").value.trim();
        const category = document.getElementById("form-category").value.trim();
        const status = document.getElementById("form-status").value;
        const progress = parseInt(document.getElementById("form-progress").value, 10);
        const date = document.getElementById("form-date").value.trim();
        const tech = document.getElementById("form-tech").value.trim();
        const revenue = Number(document.getElementById("form-revenue").value) || 0;
        const expenses = Number(document.getElementById("form-expenses").value) || 0;
        const description = document.getElementById("form-description").value.trim();

        if (id) {
            // Edit mode
            const index = projects.findIndex(p => p.id === id);
            if (index !== -1) {
                projects[index] = {
                    id, title, category, status, progress, date, tech, revenue, expenses, description
                };
            }
        } else {
            // Create mode
            const newId = "proj-" + Date.now();
            projects.push({
                id: newId, title, category, status, progress, date, tech, revenue, expenses, description
            });
        }

        saveDatabase();
        closeModal();

        // Refresh views
        renderDashboardOverview();
        renderDashboardProjectsTable();
    });
}

function openProjectModal(id) {
    const modal = document.getElementById("project-modal");
    const form = document.getElementById("project-form");

    const p = projects.find(proj => proj.id === id);
    if (!p) return;

    document.getElementById("modal-title").textContent = "Edit Project: " + p.title;
    document.getElementById("form-project-id").value = p.id;
    document.getElementById("form-title").value = p.title;
    document.getElementById("form-category").value = p.category;
    document.getElementById("form-status").value = p.status;
    document.getElementById("form-progress").value = p.progress;
    document.getElementById("form-date").value = p.date || "";
    document.getElementById("form-tech").value = p.tech || "";
    document.getElementById("form-revenue").value = p.revenue;
    document.getElementById("form-expenses").value = p.expenses;
    document.getElementById("form-description").value = p.description;

    modal.classList.add("active");
}

function deleteProject(id) {
    const p = projects.find(proj => proj.id === id);
    if (!p) return;

    if (confirm(`Are you sure you want to delete "${p.title}"?`)) {
        projects = projects.filter(proj => proj.id !== id);
        saveDatabase();
        renderDashboardOverview();
        renderDashboardProjectsTable();
    }
}

// ==========================================================================
// OTHER INTERACTIVE FLOWS (Submissions, Mobile Menu, Sticky Header)
// ==========================================================================

function setupHeaderScroll() {
    const header = document.querySelector(".site-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

function setupMobileMenu() {
    const toggle = document.querySelector(".mobile-nav-toggle");
    const nav = document.querySelector(".main-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");

            // Toggle icon menu / x
            const isOpened = nav.classList.contains("active");
            toggle.innerHTML = isOpened ? `<i data-lucide="x"></i>` : `<i data-lucide="menu"></i>`;
            if (window.lucide) window.lucide.createIcons();
        });

        // Close when link is clicked
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                toggle.innerHTML = `<i data-lucide="menu"></i>`;
                if (window.lucide) window.lucide.createIcons();
            });
        });
    }
}

function setupProjectFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");
            renderPublicProjects(filter);
        });
    });
}

function setupContactForm() {
    const form = document.getElementById("public-contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("contact-name").value;
        const email = document.getElementById("contact-email").value;
        const category = document.getElementById("contact-subject").value;
        const message = document.getElementById("contact-message").value;

        // Render sleek notification toast
        const toast = document.createElement("div");
        toast.style.position = "fixed";
        toast.style.bottom = "2rem";
        toast.style.right = "2rem";
        toast.style.background = "var(--glass-bg)";
        toast.style.border = "1px solid var(--success)";
        toast.style.borderRadius = "12px";
        toast.style.padding = "1rem 2rem";
        toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5), 0 0 15px rgba(16, 185, 129, 0.2)";
        toast.style.zIndex = "3000";
        toast.style.backdropFilter = "blur(16px)";
        toast.style.transform = "translateY(20px)";
        toast.style.opacity = "0";
        toast.style.transition = "all 0.3s ease";

        toast.innerHTML = `
            <div style="display:flex;align-items:center;gap:0.75rem;">
                <i data-lucide="check-circle" style="color:var(--success)"></i>
                <div>
                    <strong style="display:block;font-size:0.9rem;">Thank you, ${name}!</strong>
                    <span style="font-size:0.8rem;color:var(--text-secondary)">Message regarding ${category} website sent.</span>
                </div>
            </div>
        `;

        document.body.appendChild(toast);
        if (window.lucide) window.lucide.createIcons();

        // Animate toast show
        setTimeout(() => {
            toast.style.transform = "translateY(0)";
            toast.style.opacity = "1";
        }, 50);

        // Reset form
        form.reset();

        // Remove toast
        setTimeout(() => {
            toast.style.transform = "translateY(20px)";
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    });
}

// ==========================================================================
// WINDOW ONLOAD INITIALIZATION
// ==========================================================================

window.addEventListener("DOMContentLoaded", () => {
    initDatabase();

    // Initial renders
    renderPublicProjects("all");
    animateStatsCounters();

    // Interactions setup
    setupHeaderScroll();
    setupMobileMenu();
    setupLockScreen();
    setupDashboardNav();
    setupProjectFilters();
    setupProjectModal();
    setupContactForm();

    // Responsive SVG chart re-rendering on window resize
    window.addEventListener("resize", () => {
        if (!document.getElementById("owner-dashboard").classList.contains("hidden")) {
            renderSvgTrendChart();
        }
    });

    // Initialize Lucide CDN Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
