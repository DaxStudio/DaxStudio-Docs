import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {
  faArrowUpRightFromSquare,
  faCalendarDays,
  faDownload,
  faFloppyDisk,
} from '@fortawesome/free-solid-svg-icons';

for (const [icon, dimension] of [
  [faDownload, '20px'],
  [faFloppyDisk, '16'],
  [faCalendarDays, '16'],
  [faArrowUpRightFromSquare, '12'],
]) {
  test(`renders ${icon.iconName} with the existing dimensions and SVG path`, () => {
    const html = renderToStaticMarkup(
      React.createElement(FontAwesomeIcon, {icon, width: dimension, height: dimension}),
    );
    assert.ok(html.startsWith('<svg '));
    assert.ok(html.includes(`data-icon="${icon.iconName}"`));
    assert.ok(html.includes(`width="${dimension}"`));
    assert.ok(html.includes(`height="${dimension}"`));
    assert.ok(html.includes(`d="${icon.icon[4]}"`));
  });
}
