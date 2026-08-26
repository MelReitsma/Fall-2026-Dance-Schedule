/* ============================================================
   DANCE STUDIO CLASS SCHEDULE — Wix Custom Element
   Tag name to use in Wix:  dance-schedule
   ------------------------------------------------------------
   TO EDIT YOUR SCHEDULE: change the SCHEDULE data below.
   Nothing past the SCHEDULE section needs touching.
   Optional attributes on the element:
     accent="#B84A62"   — change the accent colour
     note="..."         — small note shown under the schedule
   ============================================================ */

const SCHEDULE = [
  {
    section: "Children & Youth",
    days: [
      {
        day: "Monday",
        classes: [
          { time: "03:30 PM – 04:15 PM", name: "Recreational Ballet Monday (Ages 5-7)", price: "$236.25" },
          { time: "04:15 PM – 05:00 PM", name: "Recreational Tap Monday (Ages 5-9)", price: "$236.25" },
          { time: "05:00 PM – 05:45 PM", name: "Recreational Ballet Monday (Ages 8-10)", price: "$236.25" },
          { time: "05:45 PM – 06:30 PM", name: "Recreational Tap Monday (Ages 9+)", price: "$236.25" },
          { time: "06:30 PM – 07:15 PM", name: "Recreational Ballet Monday (Ages 10+)", price: "$236.25" },
          { time: "07:15 PM – 08:00 PM", name: "Recreational Lyrical Monday (Ages 10+)", price: "$236.25" }
        ]
      },
      {
        day: "Tuesday",
        classes: [
          { time: "09:00 AM – 09:30 AM", name: "Preschool Ballet Tuesday (3-4 Years)", price: "$204.75" },
          { time: "09:30 AM – 10:30 AM", name: "Preschool Ballet & Tap Combo Tuesday (3-4 Years)", price: "$341.25" },
          { time: "10:30 AM – 11:00 AM", name: "Parent & Tot Performance Class Tuesday (3-4 Years)", price: "$120.75" }
        ]
      },
      {
        day: "Wednesday",
        classes: [
          { time: "03:15 PM – 04:00 PM", name: "Recreational Jazz Wednesday (Ages 5-9)", price: "$236.25" },
          { time: "04:00 PM – 04:45 PM", name: "Recreational Hip Hop Wednesday (Ages 5-9)", price: "$236.25" },
          { time: "04:45 PM – 05:30 PM", name: "Recreational Jazz Wednesday (Ages 9+)", price: "$236.25" },
          { time: "05:30 PM – 06:15 PM", name: "Recreational Hip Hop Wednesday (Ages 9+)", price: "$236.25" }
        ]
      },
      {
        day: "Thursday",
        classes: [
          { time: "09:00 AM – 09:30 AM", name: "Preschool Ballet Thursday (3-4 Years)", price: "$204.75" },
          { time: "09:30 AM – 10:30 AM", name: "Preschool Ballet & Tap Combo Thursday (3-4 Years)", price: "$341.25" },
          { time: "10:30 AM – 11:00 AM", name: "Parent & Tot NO-Performance Class Thursday (3-4 Years)", price: "$99.75" }
        ]
      },
      {
        day: "Saturday",
        classes: [
          { time: "09:00 AM – 09:30 AM", name: "Preschool Ballet Saturday (3-4 Years)", price: "$204.75" },
          { time: "09:30 AM – 10:30 AM", name: "Preschool Ballet & Tap Combo Saturday (3-4 Years)", price: "$341.25" },
          { time: "10:30 AM – 11:15 AM", name: "Recreational Ballet Saturday (Ages 5-7)", price: "$236.25" }
        ]
      }
    ]
  },
  {
    section: "Adult Classes",
    days: [
      {
        day: "Wednesday",
        classes: [
          { time: "07:30 PM – 08:30 PM", name: "Adult Hip Hop", price: "$241.50" }
        ]
      },
      {
        day: "Friday",
        classes: [
          { time: "06:00 PM – 07:00 PM", name: "Adult Beginner Tap", price: "$241.50" },
          { time: "07:00 PM – 08:00 PM", name: "Adult Inter/Advanced Tap", price: "$241.50" }
        ]
      },
      {
        day: "Sunday",
        classes: [
          { time: "11:00 AM – 12:15 PM", name: "Adult Ballet/Lyrical", price: "$241.50" }
        ]
      }
    ]
  }
];

/* ============================================================
   Component code — no need to edit below this line
   ============================================================ */

(function () {
  if (customElements.get("dance-schedule")) return;

  // Load the display font once at document level (shadow DOM can't host @font-face)
  const FONT_ID = "dance-schedule-font";
  if (!document.getElementById(FONT_ID)) {
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Marcellus&display=swap";
    document.head.appendChild(link);
  }

  const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const DAY_SHORT = { Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu", Friday: "Fri", Saturday: "Sat", Sunday: "Sun" };

  class DanceSchedule extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._filter = "All";
    }

    connectedCallback() {
      this.render();
    }

    daysInUse() {
      const set = new Set();
      SCHEDULE.forEach(s => s.days.forEach(d => set.add(d.day)));
      return DAY_ORDER.filter(d => set.has(d));
    }

    render() {
      const accent = this.getAttribute("accent") || "#B84A62";
      const note = this.getAttribute("note") || "";
      const days = this.daysInUse();
      const filter = this._filter;

      const tabs = ["All", ...days].map(d => `
        <button class="tab${filter === d ? " active" : ""}" data-day="${d}"
          aria-pressed="${filter === d}">${d === "All" ? "All days" : DAY_SHORT[d]}</button>
      `).join("");

      const sections = SCHEDULE.map(sec => {
        const visibleDays = sec.days.filter(d => filter === "All" || d.day === filter);
        if (!visibleDays.length) return "";
        const dayBlocks = visibleDays.map(d => `
          <div class="day">
            <h3 class="day-name">${d.day}</h3>
            <ul class="rows">
              ${d.classes.map(c => `
                <li class="row">
                  <span class="time">${c.time}</span>
                  <span class="name">${c.name}</span>
                  <span class="price">${c.price}</span>
                </li>`).join("")}
            </ul>
          </div>
        `).join("");
        return `
          <section class="group">
            <h2 class="group-title">${sec.section}</h2>
            ${dayBlocks}
          </section>`;
      }).join("");

      this.shadowRoot.innerHTML = `
        <style>
          :host {
            --accent: ${accent};
            --ink: #2A2233;
            --muted: #7A7285;
            --line: #E9E2E6;
            --soft: color-mix(in srgb, var(--accent) 8%, white);
            display: block;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: var(--ink);
            line-height: 1.45;
          }
          * { box-sizing: border-box; }
          .tabs {
            display: flex; flex-wrap: wrap; gap: 8px;
            margin: 0 0 22px;
          }
          .tab {
            font: inherit; font-size: 13px; letter-spacing: 0.04em;
            padding: 7px 14px; border-radius: 999px;
            border: 1px solid var(--line); background: #fff; color: var(--muted);
            cursor: pointer; transition: background .15s ease, color .15s ease, border-color .15s ease;
          }
          .tab:hover { border-color: var(--accent); color: var(--accent); }
          .tab.active { background: var(--accent); border-color: var(--accent); color: #fff; }
          .tab:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

          .group { margin: 0 0 34px; }
          .group:last-of-type { margin-bottom: 8px; }
          .group-title {
            font-family: "Marcellus", Georgia, serif;
            font-weight: 400; font-size: 24px; letter-spacing: 0.02em;
            margin: 0 0 14px; color: var(--ink);
          }
          .day { 
            border-left: 2px solid color-mix(in srgb, var(--accent) 45%, white);
            padding-left: 18px; margin: 0 0 20px;
          }
          .day-name {
            font-family: "Marcellus", Georgia, serif;
            font-weight: 400; font-size: 15px;
            text-transform: uppercase; letter-spacing: 0.14em;
            color: var(--accent); margin: 0 0 8px;
          }
          .rows { list-style: none; margin: 0; padding: 0; }
          .row {
            display: grid;
            grid-template-columns: 158px 1fr auto;
            gap: 6px 16px; align-items: baseline;
            padding: 9px 10px 9px 0; position: relative;
            border-bottom: 1px solid var(--line);
          }
          .row:last-child { border-bottom: none; }
          .row::before {
            content: ""; position: absolute; left: -23px; top: 50%;
            width: 8px; height: 8px; border-radius: 50%;
            transform: translateY(-50%);
            background: var(--accent);
          }
          .time {
            font-variant-numeric: tabular-nums;
            font-size: 13px; color: var(--muted); white-space: nowrap;
          }
          .name { font-size: 15px; }
          .price { font-size: 14px; font-weight: 600; white-space: nowrap; }

          .note {
            font-size: 12.5px; color: var(--muted);
            border-top: 1px solid var(--line);
            padding-top: 12px; margin-top: 6px;
          }

          @media (max-width: 560px) {
            .row { grid-template-columns: 1fr auto; }
            .time { grid-column: 1 / -1; }
            .group-title { font-size: 21px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .tab { transition: none; }
          }
        </style>
        <div class="tabs" role="group" aria-label="Filter schedule by day">${tabs}</div>
        ${sections}
        ${note ? `<p class="note">${note}</p>` : ""}
      `;

      this.shadowRoot.querySelectorAll(".tab").forEach(btn => {
        btn.addEventListener("click", () => {
          this._filter = btn.dataset.day;
          this.render();
        });
      });
    }
  }

  customElements.define("dance-schedule", DanceSchedule);
})();
