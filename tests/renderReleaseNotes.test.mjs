import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const {default: renderReleaseNotes} = require('../src/utils/renderReleaseNotes.ts');

test('converts legacy issue tags, including the historical extra angle bracket', () => {
  const html = renderReleaseNotes('* Fix <Issue id="1159"/> loading\n* Fix <<Issue id="1152"/> typo');
  assert.match(html, /<li>Fix <a href="https:\/\/github.com\/daxstudio\/daxstudio\/issues\/1159">#1159<\/a> loading<\/li>/);
  assert.match(html, /<li>Fix <a href="https:\/\/github.com\/daxstudio\/daxstudio\/issues\/1152">#1152<\/a> typo<\/li>/);
  assert.doesNotMatch(html, /<Issue|&lt;/i);
});

test('renders literal tags as text rather than unclosed HTML elements', () => {
  const html = renderReleaseNotes('* Show <unknown> in the summary\n* Next item');
  assert.match(html, /Show &lt;unknown&gt; in the summary<\/li>/);
  assert.doesNotMatch(html, /<unknown>/);
});

test('links issue references without modifying existing links or code', () => {
  const html = renderReleaseNotes('Fix #12345. [Issue #42](https://example.com/#42) `#99`\n\n```\n#100\n```');
  assert.match(html, /href="https:\/\/github.com\/daxstudio\/daxstudio\/issues\/12345"/);
  assert.match(html, /<a href="https:\/\/example.com\/#42">Issue #42<\/a>/);
  assert.match(html, /<code>#99<\/code>/);
  assert.match(html, /<pre><code>#100\n<\/code><\/pre>/);
  assert.equal((html.match(/<a /g) || []).length, 2);
});

test('preserves Markdown formatting and handles empty release notes', () => {
  assert.match(renderReleaseNotes('* **Fixed** a bug'), /<li><strong>Fixed<\/strong> a bug<\/li>/);
  assert.equal(renderReleaseNotes(''), '');
});
