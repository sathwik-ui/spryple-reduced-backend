// Screen guide: the model only picks a task id; the steps are written here from guide-data.json.
const cfg = require("./config");
const data = require("./guide-data.json"); // require() so pkg bundles it

const RANK = cfg.ROLE_RANK;
const tasks = data.tasks;
const taskById = (id) => tasks.find((t) => t.id === id);

// Labels for one menu version: 'reduced' overlays 'main'.
function menu(version = cfg.MENU_VERSION) {
  const m = data.menus[version] || data.menus.main;
  const base = m.extends ? data.menus[m.extends] : m;
  const screens = {};
  Object.keys(base.screens).forEach((id) => { screens[id] = { ...base.screens[id], ...((m.extends && m.screens[id]) || {}) }; });
  return { modules: base.modules, screens };
}

// Best entry for this role: the user's own level first, then the levels below (a manager is also an employee).
function entryFor(task, role) {
  for (let r = RANK[role] || 1; r >= 1; r--) {
    const name = Object.keys(RANK).find((k) => RANK[k] === r);
    if (task.roles[name]) return task.roles[name];
  }
  return null;
}

// Steps in plain text; names the user must click are wrapped in ** ** so a translation can be checked.
function render(taskId, role, version) {
  const task = taskById(taskId);
  if (!task) return null;
  const entry = entryFor(task, role);
  if (!entry) {
    const who = Object.keys(task.roles)[0];
    return { ok: false, text: `"${task.title}" is not available for your role. It is done by a ${who} user, so please ask your ${who === "Admin" ? "company admin or HR" : "manager or HR"}.` };
  }
  const { modules, screens } = menu(version);
  const s = screens[entry.screen];
  const steps = [`Click **${modules[s.module]}** in the left menu.`];
  if (s.menu) {
    steps.push(`Click **${s.menu}**.`, `In the title bar of the screen, use the drop-down to switch to **${s.name}**.`);
  } else {
    steps.push(`Click **${s.name}**.`);
  }
  entry.steps.forEach((x) => steps.push(x));
  const text = `${task.title}: open the ${s.name} screen.\n` + steps.map((x, i) => `${i + 1}. ${x}`).join("\n");
  return { ok: true, text, names: [...text.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]) };
}

// "id: title (aliases)" lines for the router prompt. Every task is listed so a wrong-role ask gets a clear answer.
const catalogue = () => tasks.map((t) => `${t.id}: ${t.title} (${t.aliases.slice(0, 4).join("; ")})`).join("\n");
const taskIds = () => tasks.map((t) => t.id);

module.exports = { render, catalogue, taskIds, taskById, menu, data };
