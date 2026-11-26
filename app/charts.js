/* DataNusa charts — small hand-rolled SVG charts, no library.
   Every chart is a function that returns an SVG string; app.js drops it
   into the page. Numbers are formatted the Indonesian way (comma decimals). */
'use strict';

var CHART_COLORS = ['#0c3b47', '#11606e', '#e8a317', '#2e7d4f', '#b3372f', '#7ba7ad'];

function fmtNum(n, decimals) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals || 0, maximumFractionDigits: decimals || 0 });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Line chart with labelled axes, gridlines and a dot on every point. */
function lineChart(labels, values, opts) {
  opts = opts || {};
  var w = 640, h = 300, padL = 52, padR = 14, padT = 16, padB = 34;
  var min = Math.min.apply(null, values.concat(opts.min !== undefined ? [opts.min] : []));
  var max = Math.max.apply(null, values.concat(opts.max !== undefined ? [opts.max] : []));
  if (min === max) { min -= 1; max += 1; }
  var span = max - min;
  min -= span * 0.08; max += span * 0.08;
  var iw = w - padL - padR, ih = h - padT - padB;
  function x(i) { return padL + (values.length === 1 ? iw / 2 : (i / (values.length - 1)) * iw); }
  function y(v) { return padT + ih - ((v - min) / (max - min)) * ih; }
  var s = '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.title || 'Grafik garis') + '">';
  var ticks = 4, t;
  for (t = 0; t <= ticks; t++) {
    var tv = min + ((max - min) * t) / ticks, ty = y(tv);
    s += '<line x1="' + padL + '" y1="' + ty.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + ty.toFixed(1) + '" stroke="#e6eae4" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (ty + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#41565c">' + esc(fmtNum(tv, opts.decimals || 0)) + '</text>';
  }
  var pts = values.map(function (v, i) { return x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ');
  s += '<polyline points="' + pts + '" fill="none" stroke="' + (opts.color || '#11606e') + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  values.forEach(function (v, i) {
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="4" fill="' + (opts.color || '#11606e') + '"><title>' + esc(labels[i]) + ': ' + esc(fmtNum(v, opts.decimals || 0)) + (opts.unit ? ' ' + esc(opts.unit) : '') + '</title></circle>';
    if (opts.showValues) {
      s += '<text x="' + x(i).toFixed(1) + '" y="' + (y(v) - 9).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#17252a">' + esc(fmtNum(v, opts.decimals || 0)) + '</text>';
    }
  });
  labels.forEach(function (lb, i) {
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="#41565c">' + esc(lb) + '</text>';
  });
  return s + '</svg>';
}

/* Vertical bar chart. items: [{label, value, color?}] */
function barChart(items, opts) {
  opts = opts || {};
  var w = 640, h = 320, padL = 52, padR = 14, padT = 16, padB = 40;
  var max = Math.max.apply(null, items.map(function (d) { return d.value; }));
  max = max <= 0 ? 1 : max * 1.1;
  var iw = w - padL - padR, ih = h - padT - padB;
  var slot = iw / items.length, bw = Math.min(56, slot * 0.62);
  var s = '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.title || 'Grafik batang') + '">';
  var ticks = 4, t;
  for (t = 0; t <= ticks; t++) {
    var tv = (max * t) / ticks, ty = padT + ih - (tv / max) * ih;
    s += '<line x1="' + padL + '" y1="' + ty.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + ty.toFixed(1) + '" stroke="#e6eae4" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (ty + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#41565c">' + esc(fmtNum(tv, opts.decimals || 0)) + '</text>';
  }
  items.forEach(function (d, i) {
    var bh = (d.value / max) * ih, bx = padL + slot * i + (slot - bw) / 2, by = padT + ih - bh;
    var color = d.color || CHART_COLORS[i % CHART_COLORS.length];
    s += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + color + '"><title>' + esc(d.label) + ': ' + esc(fmtNum(d.value, opts.decimals || 0)) + (opts.unit ? ' ' + esc(opts.unit) : '') + '</title></rect>';
    s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#17252a">' + esc(fmtNum(d.value, opts.decimals || 0)) + '</text>';
    s += '<text x="' + (padL + slot * i + slot / 2).toFixed(1) + '" y="' + (h - 22) + '" text-anchor="middle" font-size="11" fill="#41565c">' + esc(d.label) + '</text>';
    if (d.sub) {
      s += '<text x="' + (padL + slot * i + slot / 2).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="10" fill="#7a8d90">' + esc(d.sub) + '</text>';
    }
  });
  return s + '</svg>';
}

/* Grouped bars: two series side by side (used for exports vs imports). */
function groupedBarChart(labels, seriesA, seriesB, opts) {
  opts = opts || {};
  var w = 640, h = 320, padL = 52, padR = 14, padT = 16, padB = 34;
  var max = Math.max.apply(null, seriesA.concat(seriesB)) * 1.1;
  var iw = w - padL - padR, ih = h - padT - padB;
  var slot = iw / labels.length, bw = Math.min(26, slot * 0.3);
  var s = '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.title || 'Grafik batang berkelompok') + '">';
  var ticks = 4, t;
  for (t = 0; t <= ticks; t++) {
    var tv = (max * t) / ticks, ty = padT + ih - (tv / max) * ih;
    s += '<line x1="' + padL + '" y1="' + ty.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + ty.toFixed(1) + '" stroke="#e6eae4" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (ty + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#41565c">' + esc(fmtNum(tv, 0)) + '</text>';
  }
  labels.forEach(function (lb, i) {
    var cx = padL + slot * i + slot / 2;
    [['A', seriesA[i], opts.colorA || '#0c3b47'], ['B', seriesB[i], opts.colorB || '#e8a317']].forEach(function (pair, k) {
      var v = pair[1], bh = (v / max) * ih;
      var bx = cx + (k === 0 ? -bw - 2 : 2);
      s += '<rect x="' + bx.toFixed(1) + '" y="' + (padT + ih - bh).toFixed(1) + '" width="' + bw + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + pair[2] + '"><title>' + esc(lb) + ' — ' + esc(k === 0 ? opts.labelA : opts.labelB) + ': ' + esc(fmtNum(v, 0)) + '</title></rect>';
    });
    s += '<text x="' + cx.toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="#41565c">' + esc(lb) + '</text>';
  });
  return s + '</svg>';
}

/* Donut chart with a centre label. items: [{label, value, color}] */
function donutChart(items, opts) {
  opts = opts || {};
  var size = 260, cx = size / 2, cy = size / 2, r = 88, thick = 34;
  var total = items.reduce(function (a, d) { return a + d.value; }, 0);
  var s = '<svg class="chart" viewBox="0 0 ' + size + ' ' + size + '" style="max-width:280px;margin:0 auto" role="img" aria-label="' + esc(opts.title || 'Grafik donat') + '">';
  var acc = 0;
  items.forEach(function (d) {
    var frac = d.value / total;
    var a0 = acc * Math.PI * 2 - Math.PI / 2, a1 = (acc + frac) * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    var large = frac > 0.5 ? 1 : 0;
    var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    s += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke="' + (d.color || '#11606e') + '" stroke-width="' + thick + '"><title>' + esc(d.label) + ': ' + esc(fmtNum(d.value, 1)) + '%</title></path>';
  });
  s += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#0c3b47">' + esc(opts.center || '') + '</text>';
  s += '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="12" fill="#41565c">' + esc(opts.centerSub || '') + '</text>';
  return s + '</svg>';
}

/* Horizontal share bars (used for sector shares). */
function shareBars(items, unit) {
  var max = Math.max.apply(null, items.map(function (d) { return d.value; }));
  return items.map(function (d) {
    var pct = (d.value / max) * 100;
    return '<div class="bar-row"><span>' + esc(d.label) + '</span>' +
      '<span class="bar-track"><span class="bar-fill" style="display:block;width:' + pct.toFixed(1) + '%;background:' + (d.color || '#11606e') + '"></span></span>' +
      '<span class="v">' + esc(fmtNum(d.value, 1)) + (unit ? ' ' + esc(unit) : '') + '</span></div>';
  }).join('');
}
