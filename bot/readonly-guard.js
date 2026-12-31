// For try-outs on a real (test) database: every statement must be a SELECT/SHOW/DESCRIBE or a read-only procedure call, or it is refused
// before it reaches the server.
const okSql = /^\s*(select|show|describe|desc|call\s+`?(get_|getemployee)[a-z_0-9]*`?)/i;
function install() {
  const Conn = require(require("path").join(require("path").dirname(require.resolve("mysql2")), "lib", "connection.js"));
  for (const m of ["query", "execute"]) {
    const orig = Conn.prototype[m];
    Conn.prototype[m] = function (sql, ...rest) {
      const text = typeof sql === "string" ? sql : sql && sql.sql;
      if (!okSql.test(String(text))) throw new Error("read-only guard: statement refused");
      return orig.call(this, sql, ...rest);
    };
  }
}
module.exports = { install, okSql };
