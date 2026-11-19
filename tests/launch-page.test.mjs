import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../src/pages/launch/index.tsx', import.meta.url), 'utf8');
const {outputText} = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.React,
    esModuleInterop: true,
  },
});

for (const search of ['', '?server=localhost%3A1234&database=Sales%20Model']) {
  test(`launches on the client and preserves query string ${JSON.stringify(search)}`, () => {
    const effects = [];
    const navigations = [];
    const exports = {};
    const context = {
      exports,
      require(name) {
        assert.equal(name, 'react');
        return {
          ...require('react'),
          useEffect(effect, dependencies) {
            assert.deepEqual(Array.from(dependencies), []);
            effects.push(effect);
          },
        };
      },
    };

    runInNewContext(outputText, context);
    exports.default();
    assert.equal(effects.length, 1);
    assert.deepEqual(navigations, []);

    context.window = {location: {search, assign: url => navigations.push(url)}};
    effects[0]();
    assert.deepEqual(navigations, [`daxstudio://${search}`, '/']);
  });
}
