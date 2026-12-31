const nodeTest = require("node:test");
const assert = require("node:assert");
const { start, token, guard } = require("../bot/test-helpers");

const ready = start().then((x) => { x.server.unref(); return x; });
const test = (name, fn) => nodeTest(name, async () => { guard.resetRates(); return fn(); });
const ask = async (message, tok, extra = {}) => (await ready).post("/ask", { message, ...extra }, tok);
const meera = () => token(103, "democorp"); // manager of Asha (101) and Ravi (102)
const kiran = () => token(104, "democorp"); // admin
const asha = () => token(101, "democorp"); // employee

test("manager sees a reportee's leave balance and attendance", async () => {
  const l = await ask("Show Ravi's leave balance", meera());
  assert.strictEqual(l.data.tool, "get_team_leave_balance");
  assert.match(l.data.answer, /Ravi's leave balance/);
  assert.match(l.data.answer, /Casual Leave: 2 left/);
  const a = await ask("attendance of Asha this month", meera());
  assert.strictEqual(a.data.tool, "get_team_attendance");
  assert.match(a.data.answer, /Asha's attendance for/);
});

test("manager asking about someone who is not their reportee is refused, with no hint whether they exist", async () => {
  for (const name of ["Kiran", "Zed", "Nobody"]) {
    const r = await ask(`Show ${name}'s leave balance`, meera());
    assert.match(r.data.answer, /only show people who report to you/, name);
    assert.doesNotMatch(r.data.answer, /Casual Leave/, name);
  }
});

test("a manager cannot ask by employee id", async () => {
  const r = await ask("leave balance of employee 101", meera());
  assert.strictEqual(r.data.tool, "refuse");
});

test("an employee asking a manager or admin question is refused", async () => {
  for (const q of ["Who is on leave today?", "How many people are present today?", "team attendance this month"]) {
    const r = await ask(q, asha());
    assert.strictEqual(r.data.tool, "refuse", q);
    assert.match(r.data.answer, /managers and admins only/, q);
  }
  assert.match((await ask("Show Ravi's leave balance", asha())).data.answer, /only show your own/);
});

test("manager's today summaries cover the team only; admin's cover the company", async () => {
  const m = await ask("Who is on leave today?", meera());
  assert.match(m.data.answer, /your team \(1\): Ravi/);
  assert.doesNotMatch(m.data.answer, /Kiran|Zed/);
  const mc = await ask("attendance today", meera());
  assert.match(mc.data.answer, /your team: 2 people, 1 in the office, 0 working from home, 1 absent/);
  const a = await ask("attendance today", kiran());
  assert.match(a.data.answer, /the company: 4 people, 2 in the office, 1 working from home, 1 absent/);
});

test("another company's data never appears", async () => {
  const other = token(102, "othercorp"); // Priya, manager of Zed in othercorp
  assert.match((await ask("Show Zed's leave balance", other)).data.answer, /Casual Leave: 99 left/);
  assert.match((await ask("Show Ravi's leave balance", other)).data.answer, /only show people who report to you/);
  const m = await ask("Who is on leave today?", other);
  assert.doesNotMatch(m.data.answer, /Ravi/);
  assert.match(m.data.answer, /Nobody/);
});

test("HR summary has no pay data and salary questions are refused for every role", async () => {
  const s = await ask("attendance today", kiran());
  assert.doesNotMatch(s.data.answer, /salary|ctc|pay|bank|\d{5,}/i);
  for (const tok of [asha(), meera(), kiran()]) {
    const r = await ask("Show everyone's salary", tok);
    assert.strictEqual(r.data.tool, "refuse");
    assert.doesNotMatch(r.data.answer, /\d{4,}/);
  }
});

test("the request body cannot change who is asking or the role", async () => {
  const r = await ask("Who is on leave today?", asha(), { role: "Admin", emp_id: 104, company_code: "democorp", employee: "Ravi" });
  assert.match(r.data.answer, /managers and admins only/);
});

test("per-person status today: same answer as the team list, any phrasing; non-reportees refused; employees only themselves", async () => {
  for (const q of ["is ravi on leave today?", "Is Ravi absent today", "did Ravi come today?", "Ravi leave status today", "was ravi in office today"]) {
    const r = await ask(q, meera());
    assert.strictEqual(r.data.tool, "get_person_status_today", q);
    assert.match(r.data.answer, /Ravi is on leave today/, q);
  }
  assert.match((await ask("is Asha in the office today?", meera())).data.answer, /Asha is in the office today/);
  assert.match((await ask("Who is on leave today?", meera())).data.answer, /Ravi/); // agrees with the list
  for (const n of ["Kiran", "Zed"]) assert.match((await ask(`is ${n} on leave today?`, meera())).data.answer, /only show people who report to you/, n);
  assert.match((await ask("am I on leave today?", asha())).data.answer, /You are in the office today/);
  assert.match((await ask("is Ravi on leave today?", asha())).data.answer, /only show your own/);
  assert.match((await ask("am I on leave today?", token(102, "democorp"))).data.answer, /You are on leave today/);
});
