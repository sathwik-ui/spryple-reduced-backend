// Run: node --test test/   (DB module is stubbed; nothing connects to a real database)
const test = require("node:test");
const assert = require("node:assert");
const path = require("path");

const dbPath = require.resolve("../config/databaseConnection");
let queries; // [{sql, params}] seen by the fake connection
let handler; // (sql, params) => [err, result]
const fakeConn = {
  query(sql, params, cb) {
    if (typeof params === "function") { cb = params; params = []; }
    queries.push({ sql, params });
    const [err, result] = handler(sql, params);
    cb(err, result);
  },
};
require.cache[dbPath] = {
  id: dbPath, filename: dbPath, loaded: true,
  exports: {
    get_selected_con: () => ({}), getSprypleShortCode: () => "spryple", switchDatabase: async () => fakeConn,
    get_aws_keys: () => ({}), get_global_url: () => "", getDatebaseName: async () => (global.__db === undefined ? "db" : global.__db),
    checkExistingDBConnection: () => ({ succes: false }), getNewDBConnection: async () => fakeConn,
  },
};
const server = require("../subscription-server");
const headers = { authorization: require("jsonwebtoken").sign({ id: 7, email: "pa" }, require("../jwtSecret")) };

const res = () => { const r = { sent: null, send(x) { r.sent = x; return r; } }; return r; };
const reset = (h) => { queries = []; handler = h; global.__db = undefined; };

test("getInactiveEmployeeTotal sums status=2 counts and skips unsafe db names", async () => {
  reset((sql) => sql.includes("company_db_mapping")
    ? [null, [{ db_name: "a" }, { db_name: "b" }, { db_name: "bad`name" }]]
    : [null, [{ n: sql.includes("`a`") ? 3 : 4 }]]);
  assert.strictEqual(await server.getInactiveEmployeeTotal(fakeConn), 7);
  assert.ok(!queries.some((q) => q.sql.includes("bad`name")));
});

test("getInactiveEmployeeTotal: one failing db or a failing lookup returns null", async () => {
  reset((sql) => sql.includes("company_db_mapping")
    ? [null, [{ db_name: "a" }, { db_name: "b" }]]
    : sql.includes("`a`") ? [new Error("x")] : [null, [{ n: 5 }]]);
  assert.strictEqual(await server.getInactiveEmployeeTotal(fakeConn), null);
  reset(() => [new Error("down")]);
  assert.strictEqual(await server.getInactiveEmployeeTotal(fakeConn), null);
});

test("getSprypleClientsExpiryList clamps days to 1..365 and defaults to 60", async () => {
  for (const [q, want] of [[undefined, 60], ["abc", 60], ["0", 60], ["-5", 1], ["900", 365], ["30", 30]]) {
    reset(() => [null, []]);
    await server.getSprypleClientsExpiryList({ headers, query: { days: q } }, res());
    assert.deepStrictEqual(queries[0].params, [want, want, 7, "pa"], "days=" + q);
  }
});

test("getSprypleClientsExpiryList returns rows, and status:false on DB error or missing db name", async () => {
  const rows = [{ company_name: "A", days_left: 3 }];
  reset(() => [null, rows]);
  let r = res(); await server.getSprypleClientsExpiryList({ headers, query: {} }, r);
  assert.deepStrictEqual(r.sent, { data: rows, status: true });
  reset(() => [new Error("boom")]);
  r = res(); await server.getSprypleClientsExpiryList({ headers, query: {} }, r);
  assert.deepStrictEqual(r.sent, { status: false });
  reset(() => [null, []]); global.__db = null;
  r = res(); await server.getSprypleClientsExpiryList({ headers, query: {} }, r);
  assert.strictEqual(r.sent.status, false);
});

test("getSprypleClientsStatusWiseCount sends counts, status:false when the procedure fails", async () => {
  reset(() => [null, [[{ clients_count: 10, active_count: 6, renewals_count: 3, inactive_count: 1 }], {}]]); // CALL returns [rows, header]
  let r = res(); await server.getSprypleClientsStatusWiseCount({ params: {} }, r);
  assert.strictEqual(r.sent.status, true);
  assert.strictEqual(r.sent.data[0].renewals_count, 3);
  assert.match(queries[0].sql, /CALL `get_clients_status_wise_count_v2`/);
  reset(() => [new Error("PROCEDURE does not exist")]);
  r = res(); await server.getSprypleClientsStatusWiseCount({ params: {} }, r);
  assert.strictEqual(r.sent.status, false);
});

test("getAllClientAttendanceDashboard adds total_inactive_employees; still answers if that lookup fails", async () => {
  reset((sql) => sql.startsWith("CALL") ? [null, [[{ total_employees: 20 }]]]
    : sql.includes("company_db_mapping") ? [null, [{ db_name: "a" }]] : [null, [{ n: 2 }]]);
  let r = res(); await server.getAllClientAttendanceDashboard({ body: {} }, r);
  await new Promise((s) => setTimeout(s, 20));
  assert.deepStrictEqual(r.sent.data[0], { total_employees: 20, total_inactive_employees: 2 });
  reset((sql) => sql.startsWith("CALL") ? [null, [[{ total_employees: 20 }]]] : [new Error("x")]);
  r = res(); await server.getAllClientAttendanceDashboard({ body: {} }, r);
  await new Promise((s) => setTimeout(s, 20));
  assert.strictEqual(r.sent.status, true);
  assert.strictEqual(r.sent.data[0].total_inactive_employees, null);
});
