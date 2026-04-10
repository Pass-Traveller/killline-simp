const TITLE = "斩杀线舔狗版";
const TOTAL_WEEKS = 12;
const ACTIONS_PER_WEEK = 3;

const phases = [
  {
    id: "humiliation",
    name: "羞辱线",
    weeks: [1, 2, 3, 4],
    title: "操场羞辱期",
    note: "前四周最怕的不是穷，而是先被羞辱和执念拖垮。"
  },
  {
    id: "reversal",
    name: "反转线",
    weeks: [5, 6, 7, 8],
    title: "豪门反转期",
    note: "身份曝光后，资源、人脉和诱惑一起涌来。"
  },
  {
    id: "control",
    name: "掌控线",
    weeks: [9, 10, 11, 12],
    title: "掌控成长期",
    note: "最后四周决定胜负的，是你能不能真正把局面扛住。"
  }
];

const statsMeta = {
  dignity: {
    label: "体面",
    desc: "还能不能抬头面对别人",
    color: "gold",
    min: 12
  },
  drive: {
    label: "心气",
    desc: "被羞辱后继续往前冲的劲",
    color: "rose",
    min: 12
  },
  cash: {
    label: "筹码",
    desc: "能调动的现实资源",
    color: "blue",
    min: 10
  },
  control: {
    label: "掌控",
    desc: "处理局面与成长的能力",
    color: "green",
    min: 14
  },
  obsession: {
    label: "执念",
    desc: "是否还被柳如烟和过去牵着走",
    color: "pink",
    maxDanger: 86
  }
};

const story = {
  humiliation:
    "你还处在操场羞辱的余波里。周围的眼神、背后的议论、自己的不甘，全都还没散。",
  reversal:
    "身份反转后，原本看不起你的人开始靠近。你得在掌声、示好和诱惑里守住自己。",
  control:
    "你已经不只是那个被羞辱的学生。接下来要证明的，是你到底能不能掌控自己的人生。"
};

const weeklyEvents = {
  1: {
    title: "操场羞辱夜",
    text: "这场公开羞辱像一次当众处刑。今天之后，全校都知道了你的狼狈。",
    effects: { dignity: -8, drive: -10, obsession: 12 }
  },
  2: {
    title: "豪车进校",
    text: "林天成带着车队现身，所有人都看见了你的新身份，空气开始向你倾斜。",
    effects: { cash: 20, control: 4 }
  },
  4: {
    title: "全校变脸",
    text: "曾经看不起你的人开始变得热情。你第一次感受到身份重写关系的速度。",
    effects: { dignity: 6, obsession: -4 }
  },
  5: {
    title: "搬进豪宅",
    text: "司机、管家、黑卡和豪宅一起到位。资源不再是问题，但你也更容易被排场带偏。",
    effects: { cash: 14, drive: 4, control: -2 }
  },
  7: {
    title: "集团实习",
    text: "林天成把你直接送进集团实习。他给你钱，但不允许你只会享受。",
    effects: { control: 8, cash: -4 }
  },
  9: {
    title: "第一次独立项目",
    text: "别人终于不再只看你姓什么，而是看你能不能做成事。",
    effects: { control: 10, drive: 6 }
  },
  12: {
    title: "毕业告别",
    text: "毕业那天，柳如烟来找你。她问还能不能回到以前，但你的人生已经不在原来的轨道上。",
    effects: { obsession: -12, dignity: 8, control: 6 }
  }
};

const luckyEvents = [
  {
    title: "班主任松口",
    text: "班主任在关键时刻替你压住了一些风言风语，你短暂喘过一口气。",
    effects: { dignity: 6, drive: 4 }
  },
  {
    title: "父亲追加支持",
    text: "林天成看到了你的进步，默默给你补了一些更好用的资源。",
    effects: { cash: 8, control: 4 }
  },
  {
    title: "同学意外示好",
    text: "有人主动告诉了你一些有用消息，让你少走了一段弯路。",
    effects: { control: 5, obsession: -4 }
  },
  {
    title: "状态回暖",
    text: "你今天难得睡了个好觉，脑子和情绪都比之前清醒不少。",
    effects: { drive: 6, dignity: 3 }
  },
  {
    title: "贵人提醒",
    text: "关键时刻有人点醒了你，让你避免了一次很蠢的冲动。",
    effects: { control: 6, obsession: -6 }
  }
];

const actions = [
  {
    id: "hide",
    label: "躲开围观",
    category: "止损",
    icon: "🌧️",
    phases: ["humiliation"],
    desc: "先从人群和议论里撤退，别让伤口继续暴露。",
    effects: { dignity: 8, drive: 6, obsession: -3 }
  },
  {
    id: "study",
    label: "闷头学习",
    category: "成长",
    icon: "📘",
    phases: ["humiliation", "reversal", "control"],
    desc: "把情绪压进学习和商业常识里。",
    effects: { control: 7, drive: 4, obsession: -2 }
  },
  {
    id: "reply",
    label: "公开回击",
    category: "反击",
    icon: "🎤",
    phases: ["humiliation", "reversal"],
    desc: "用一段强硬回应把场子扳回来。",
    effects: { dignity: 10, drive: 5, obsession: 4 }
  },
  {
    id: "father",
    label: "和父亲谈话",
    category: "家族",
    icon: "🧑‍💼",
    phases: ["humiliation", "reversal", "control"],
    desc: "争取更多建议和资源。",
    effects: { control: 5, cash: 6, obsession: -2 }
  },
  {
    id: "gift",
    label: "接管资源",
    category: "筹码",
    icon: "💳",
    phases: ["humiliation", "reversal"],
    desc: "快速接手车、卡和人脉。",
    effects: { cash: 12, dignity: 5 }
  },
  {
    id: "ignore",
    label: "无视柳如烟",
    category: "边界",
    icon: "🚫",
    phases: ["reversal", "control"],
    desc: "不给旧关系任何试探的空间。",
    effects: { dignity: 8, obsession: -10, drive: 5 }
  },
  {
    id: "flex",
    label: "高调出场",
    category: "排场",
    icon: "🚘",
    phases: ["reversal"],
    desc: "豪车、司机和定制穿搭一次到位。",
    effects: { dignity: 6, cash: -8, control: -4 }
  },
  {
    id: "network",
    label: "经营人脉",
    category: "社交",
    icon: "🤝",
    phases: ["reversal", "control"],
    desc: "筛选靠近你的人，把可用关系沉淀下来。",
    effects: { control: 6, cash: 4 }
  },
  {
    id: "intern",
    label: "跟项目实习",
    category: "事业",
    icon: "📂",
    phases: ["reversal", "control"],
    desc: "进入项目现场，硬啃流程和管理。",
    effects: { control: 11, drive: 4, cash: -4 }
  },
  {
    id: "image",
    label: "修正形象",
    category: "舆论",
    icon: "📣",
    phases: ["reversal", "control"],
    desc: "把豪门反转话题导向更成熟的公众形象。",
    effects: { dignity: 6, control: 4, obsession: -4 }
  },
  {
    id: "revenge",
    label: "设计打脸",
    category: "报复",
    icon: "🔥",
    phases: ["reversal"],
    desc: "借身份和资源做一场漂亮回敬。",
    effects: { dignity: 8, obsession: 10, control: -4 }
  },
  {
    id: "repair",
    label: "独处复盘",
    category: "休整",
    icon: "🌿",
    phases: ["humiliation", "reversal", "control"],
    desc: "把噪音关掉，只处理自己的情绪和判断。",
    effects: { drive: 8, control: 5, obsession: -8 }
  },
  {
    id: "deal",
    label: "亲自谈判",
    category: "掌控",
    icon: "🧠",
    phases: ["control"],
    desc: "关键阶段自己上桌谈，把资源变成结果。",
    effects: { control: 14, cash: 4, drive: 4 }
  },
  {
    id: "team",
    label: "组建班底",
    category: "掌控",
    icon: "🏫",
    phases: ["control"],
    desc: "建立你自己的执行团队。",
    effects: { control: 10, cash: -6, dignity: 5 }
  },
  {
    id: "goodbye",
    label: "和过去告别",
    category: "终局",
    icon: "🎓",
    phases: ["control"],
    desc: "主动处理柳如烟与校园阴影。",
    effects: { dignity: 9, obsession: -16, drive: 5 }
  }
];

function init() {
  return {
    started: false,
    week: 1,
    phase: "humiliation",
    actionsLeft: ACTIONS_PER_WEEK,
    finished: false,
    ending: "",
    endingDetail: "",
    selectedActionId: null,
    pendingActionId: null,
    weeklyActionLog: [],
    ui: {
      activeCategory: "全部"
    },
    log: [
      {
        week: 0,
        title: "开局",
        text: "十八岁生日那天，你在操场公开告白，换来的却是柳如烟和全校围观的羞辱。就在最狼狈的一刻，林天成带着豪车车队出现，当众承认你是林氏集团继承人。",
        tone: "system"
      }
    ],
    stats: {
      dignity: 48,
      drive: 48,
      cash: 22,
      control: 28,
      obsession: 58
    }
  };
}

let state = init();
const app = document.querySelector("#app");

const clamp = (v) => Math.max(0, Math.min(100, v));
const phaseByWeek = (week) => phases.find((p) => p.weeks.includes(week)) || phases[2];
const currentPhase = () => phaseByWeek(state.week);

function applyEffects(effects) {
  Object.entries(effects).forEach(([key, value]) => {
    if (state.stats[key] !== undefined) {
      state.stats[key] = clamp(state.stats[key] + value);
    }
  });
}

function addLog(title, text, tone = "normal") {
  state.log.unshift({ week: state.week, title, text, tone });
}

function availableActions() {
  return actions.filter((action) => action.phases.includes(state.phase));
}

function visibleActions() {
  const list = availableActions();
  return state.ui.activeCategory === "全部"
    ? list
    : list.filter((action) => action.category === state.ui.activeCategory);
}

function categories() {
  return ["全部", ...new Set(availableActions().map((action) => action.category))];
}

function pressureText() {
  return [
    `体面 < ${statsMeta.dignity.min}`,
    `心气 < ${statsMeta.drive.min}`,
    `筹码 < ${statsMeta.cash.min}`,
    `掌控 < ${statsMeta.control.min}`,
    `执念 > ${statsMeta.obsession.maxDanger}`
  ].join(" · ");
}

function effectPills(effects) {
  return Object.entries(effects)
    .map(
      ([key, value]) =>
        `<span class="effect-pill">${statsMeta[key].label} ${value >= 0 ? "+" : ""}${value}</span>`
    )
    .join("");
}

function maybeLuckyEvent() {
  if (Math.random() > 0.38) {
    return;
  }
  const event = luckyEvents[Math.floor(Math.random() * luckyEvents.length)];
  applyEffects(event.effects);
  addLog(event.title, event.text, "lucky");
}

function doAction(id) {
  state.pendingActionId = id;
  render();
}

function executeAction(id) {
  if (state.finished || state.actionsLeft <= 0) {
    return;
  }
  const action = availableActions().find((item) => item.id === id);
  if (!action) {
    return;
  }
  state.selectedActionId = id;
  state.pendingActionId = null;
  state.actionsLeft -= 1;
  state.weeklyActionLog.push(action.label);
  applyEffects(action.effects);
  addLog(action.label, action.desc, "action");
  render();
}

function closeActionModal() {
  state.pendingActionId = null;
  render();
}

function weeklyEvent() {
  const event = weeklyEvents[state.week];
  if (!event) {
    return;
  }
  applyEffects(event.effects);
  addLog(event.title, event.text, "event");
}

function weeklyPressure() {
  const penalty = { dignity: -3, drive: -2, cash: -2, obsession: 3 };
  if (state.phase === "reversal") {
    penalty.cash -= 2;
  }
  if (state.phase === "control") {
    penalty.cash -= 3;
    penalty.control = -3;
  }
  applyEffects(penalty);
  addLog("周结算", `第 ${state.week} 周结束，系统压力开始结算。`, "system");
}

function killReason() {
  const s = state.stats;
  if (s.dignity < statsMeta.dignity.min) {
    return ["社死斩杀", "体面跌穿斩杀线，你没能从那场操场羞辱里把自己拉出来。"];
  }
  if (s.drive < statsMeta.drive.min) {
    return ["心气斩杀", "心气跌穿斩杀线，你还没翻盘就先被疲惫和怀疑耗尽。"];
  }
  if (s.cash < statsMeta.cash.min) {
    return ["现实斩杀", "筹码跌穿斩杀线，你没有把资源转成可持续的局面。"];
  }
  if (s.control < statsMeta.control.min && state.week >= 7) {
    return ["成长断档斩杀", "掌控跌穿斩杀线，你看起来像继承人，但真正遇事时撑不住。"];
  }
  if (s.obsession > statsMeta.obsession.maxDanger) {
    return ["执念反噬斩杀", "执念超出斩杀线，你始终没从过去那场羞辱里真正走出来。"];
  }
  return null;
}

function winEnding() {
  const s = state.stats;
  if (s.control >= 82 && s.obsession <= 26) {
    return ["真结局：校园掌控者", "你没有停在爽文式反转，而是真的完成了成长。"];
  }
  if (s.cash >= 72 && s.control < 70) {
    return ["结局：高位风云人物", "你有了排场和话语权，但真正的掌控力还差一步。"];
  }
  if (s.obsession >= 45) {
    return ["结局：旧梦未散", "你活过了斩杀线，却没有彻底走出过去。"];
  }
  return ["结局：迟来的成年礼", "你真正学会了尊严、边界和成长。"];
}

function finish(title, text) {
  state.finished = true;
  state.ending = title;
  state.endingDetail = text;
  render();
}

function endWeek() {
  if (state.finished) {
    return;
  }
  weeklyEvent();
  maybeLuckyEvent();
  weeklyPressure();
  const dead = killReason();
  if (dead) {
    finish(dead[0], dead[1]);
    return;
  }
  if (state.week >= TOTAL_WEEKS) {
    const end = winEnding();
    finish(end[0], end[1]);
    return;
  }
  state.week += 1;
  state.phase = phaseByWeek(state.week).id;
  state.actionsLeft = ACTIONS_PER_WEEK;
  state.selectedActionId = null;
  state.weeklyActionLog = [];
  state.ui.activeCategory = "全部";
  const phase = currentPhase();
  addLog(`进入第 ${state.week} 周`, `${phase.title}开启。本周仍有 ${ACTIONS_PER_WEEK} 次行动机会。`, "system");
  render();
}

function restart() {
  state = init();
  render();
}

function startGame() {
  state.started = true;
  render();
}

function statCard(key, value) {
  const meta = statsMeta[key];
  const danger =
    meta.maxDanger !== undefined ? value >= meta.maxDanger : value <= meta.min + 8;
  const marker =
    meta.maxDanger !== undefined ? `危险线 > ${meta.maxDanger}` : `危险线 < ${meta.min}`;
  return `
    <div class="stat-card ${danger ? "danger" : ""}">
      <div class="stat-card-top">
        <div>
          <strong>${meta.label}</strong>
          <span>${meta.desc}</span>
        </div>
        <div class="stat-value">${value}</div>
      </div>
      <div class="stat-bar ${meta.color}">
        <span style="width:${value}%"></span>
      </div>
      <div class="stat-line">${marker}</div>
    </div>
  `;
}

function renderWelcome() {
  return `
    <section class="welcome-shell panel">
      <div class="welcome-badge">校园风 · 生存互动</div>
      <h1>${TITLE}</h1>
      <p>
        你将从操场公开告白被羞辱的那一晚开始，在豪门认亲、身份反转与情绪拉扯中挣扎求生。
        管理体面、心气、筹码、成长与执念，活过属于你的斩杀线。
      </p>
      <div class="welcome-points">
        <div class="welcome-point">12 周回合推进</div>
        <div class="welcome-point">每周 3 次行动</div>
        <div class="welcome-point">随机幸运事件减压</div>
      </div>
      <button class="bar-button primary welcome-start" data-action="start">开始游戏</button>
    </section>
  `;
}

function renderHeader() {
  const phase = currentPhase();
  return `
    <section class="header-shell panel">
      <div class="header-main">
        <div>
          <div class="brand-tag">校园生存互动游戏</div>
          <h1>${TITLE}</h1>
          <p>${story[state.phase]}</p>
        </div>
        <div class="header-side">
          <div class="week-badge">第 ${state.week} / ${TOTAL_WEEKS} 周</div>
          <div class="phase-badge">${phase.name}</div>
        </div>
      </div>
    </section>
  `;
}

function renderSidebar() {
  const s = state.stats;
  const phase = currentPhase();
  return `
    <aside class="left-column panel">
      <div class="profile-card">
        <div class="avatar-badge">LM</div>
        <div class="profile-copy">
          <strong>林默</strong>
          <span>${phase.title}</span>
        </div>
      </div>

      <div class="panel-title">核心资源</div>
      <div class="resource-card">
        <div class="resource-label">筹码余额</div>
        <div class="resource-value">${s.cash}</div>
        <div class="resource-sub">你目前能动用的现实资源与话语权</div>
      </div>

      <div class="panel-title">状态属性</div>
      <div class="stat-list">
        ${Object.entries(s)
          .map(([key, value]) => statCard(key, value))
          .join("")}
      </div>

      <div class="panel-title">本局压力线</div>
      <div class="pressure-note">${pressureText()}</div>
    </aside>
  `;
}

function renderTabs() {
  return `
    <div class="category-tabs">
      ${categories()
        .map(
          (category) => `
            <button
              class="category-tab ${state.ui.activeCategory === category ? "active" : ""}"
              data-action="set-category"
              data-category="${category}"
            >
              ${category}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function renderActionModal() {
  if (!state.pendingActionId) {
    return "";
  }

  const action = availableActions().find((item) => item.id === state.pendingActionId);
  if (!action) {
    return "";
  }

  return `
    <div class="modal-mask" data-action="close-modal">
      <div class="action-modal panel" data-stop-click="true">
        <div class="action-modal-head">
          <div class="modal-icon">${action.icon}</div>
          <div>
            <div class="modal-kicker">${action.category}</div>
            <h3>${action.label}</h3>
          </div>
        </div>
        <div class="modal-block">
          <p>${action.desc}</p>
        </div>
        <div class="modal-block quote-block">
          “确认执行这项行动吗？”
        </div>
        <div class="modal-block">
          <div class="modal-subtitle">本次变化</div>
          <div class="effect-row">${effectPills(action.effects)}</div>
        </div>
        <div class="modal-actions">
          <button class="bar-button ghost" data-action="cancel-action">取消</button>
          <button class="bar-button primary" data-action="confirm-action" data-id="${action.id}">执行</button>
        </div>
      </div>
    </div>
  `;
}

function renderCenter() {
  const phase = currentPhase();
  const list = visibleActions();
  return `
    <section class="center-column panel">
      <div class="stage-card">
        <div class="stage-card-top">
          <div>
            <div class="stage-kicker">${phase.name}</div>
            <h2>${phase.title}</h2>
          </div>
          <div class="action-budget">本周剩余行动 ${state.actionsLeft} / ${ACTIONS_PER_WEEK}</div>
        </div>
        <p>${phase.note}</p>
        <div class="week-note">
          ${
            state.weeklyActionLog.length
              ? `本周已执行：${state.weeklyActionLog.join("、")}`
              : "你还没有执行任何行动，先选一张行动卡开始本周。"
          }
        </div>
      </div>

      ${renderTabs()}

      <div class="action-card-grid">
        ${list
          .map(
            (action) => `
              <button
                class="game-action-card ${state.selectedActionId === action.id ? "selected" : ""}"
                data-action="do"
                data-id="${action.id}"
                ${state.actionsLeft <= 0 ? "disabled" : ""}
              >
                <div class="game-action-top">
                  <span class="game-action-icon">${action.icon}</span>
                  <span class="game-action-category">${action.category}</span>
                </div>
                <h3>${action.label}</h3>
                <p>${action.desc}</p>
                <div class="effect-row">${effectPills(action.effects)}</div>
              </button>
            `
          )
          .join("")}
      </div>

      <div class="bottom-action-bar">
        <button class="bar-button" data-action="restart">重开人生</button>
        <button class="bar-button ghost" data-action="start-over">回到欢迎页</button>
        <button class="bar-button primary" data-action="end-week">
          ${state.actionsLeft > 0 ? "结束本周" : "进入周结算"}
        </button>
      </div>
    </section>
  `;
}

function renderLog() {
  return `
    <aside class="right-column panel">
      <div class="log-panel-title">生存日志</div>
      <div class="log-scroll">
        ${state.log
          .slice(0, 14)
          .map(
            (item) => `
              <article class="campus-log ${item.tone}">
                <div class="campus-log-head">
                  <strong>${item.title}</strong>
                  <span>${item.week === 0 ? "序章" : `第 ${item.week} 周`}</span>
                </div>
                <p>${item.text}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </aside>
  `;
}

function renderEnding() {
  return `
    <section class="center-column panel ending-shell">
      <div class="ending-badge">${state.ending}</div>
      <h2>本局结束</h2>
      <p class="ending-copy">${state.endingDetail}</p>
      <div class="ending-stat-grid">
        ${Object.entries(state.stats)
          .map(
            ([key, value]) => `
              <div class="ending-stat-card">
                <strong>${statsMeta[key].label}</strong>
                <span>${value}</span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="bottom-action-bar">
        <button class="bar-button primary" data-action="restart">重新开局</button>
        <button class="bar-button ghost" data-action="start-over">回到欢迎页</button>
      </div>
    </section>
  `;
}

function renderGame() {
  return `
    <div class="campus-shell">
      ${renderHeader()}
      <div class="workspace-grid">
        ${renderSidebar()}
        ${state.finished ? renderEnding() : renderCenter()}
        ${renderLog()}
      </div>
      ${renderActionModal()}
    </div>
  `;
}

function render() {
  app.innerHTML = state.started ? renderGame() : renderWelcome();
  bind();
}

function bind() {
  app.querySelectorAll("[data-action='do']").forEach((button) => {
    button.addEventListener("click", () => doAction(button.dataset.id));
  });

  app.querySelectorAll("[data-action='end-week']").forEach((button) => {
    button.addEventListener("click", endWeek);
  });

  app.querySelectorAll("[data-action='restart']").forEach((button) => {
    button.addEventListener("click", restart);
  });

  app.querySelectorAll("[data-action='start']").forEach((button) => {
    button.addEventListener("click", startGame);
  });

  app.querySelectorAll("[data-action='start-over']").forEach((button) => {
    button.addEventListener("click", () => {
      state = init();
      render();
    });
  });

  app.querySelectorAll("[data-action='set-category']").forEach((button) => {
    button.addEventListener("click", () => {
      state.ui.activeCategory = button.dataset.category;
      render();
    });
  });

  app.querySelectorAll("[data-action='cancel-action']").forEach((button) => {
    button.addEventListener("click", closeActionModal);
  });

  app.querySelectorAll("[data-action='confirm-action']").forEach((button) => {
    button.addEventListener("click", () => executeAction(button.dataset.id));
  });

  app.querySelectorAll("[data-action='close-modal']").forEach((button) => {
    button.addEventListener("click", (event) => {
      if (event.target === button) {
        closeActionModal();
      }
    });
  });
}

render();
