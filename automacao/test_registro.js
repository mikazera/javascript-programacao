const assert = require("assert");
const { resumoProgresso } = require("./registro");
assert.deepStrictEqual(resumoProgresso([{ feito: true }, { feito: false }]),
  { total: 2, feitos: 1, percentual: 50 });
assert.deepStrictEqual(resumoProgresso([]), { total: 0, feitos: 0, percentual: 0 });
console.log("test_registro OK");
