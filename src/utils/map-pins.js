// map-pins.js
//
// Map pin artwork shared by the COE map (centers-coe.js) and the all-centers
// map (centers-all.js). The shapes come from the legend icons on the site, so
// the markers, the list-card icons and the legend all match.
//
// Each pin has a darker outline from the same brand color ramp. The outline is
// what gives the pin at least 3:1 contrast against the map (WCAG 1.4.11);
// the bright fill colors alone are too light against land and water.
// Measured on this map's style (Dec 2026): land #f5f3f3, water #90daee.
// green-960 and light-blue-960 clear 5:1 on both; the 940 shades fell just
// under 3:1 on water.
//
// Colors are the Webflow variables listed next to each value. They are
// written as hex here because SVG presentation attributes can't read CSS
// variables.

var PIN_STYLES = {
  COE: {
    fill: '#bbcb32', // --secondary--green-900
    outline: '#4b5114', // --secondary--green-960
    glyph: 'star',
    size: 48, // COE pins are drawn 1.5x the others so they stand out
  },
  NCI: {
    fill: '#835a91', // --secondary--purple-900
    outline: '#694874', // --secondary--purple-920
    glyph: 'dot',
    size: 34,
  },
  COC: {
    fill: '#7ad1e5', // --primary--light-blue-900
    outline: '#31545c', // --primary--light-blue-960
    glyph: 'dot',
    size: 34,
  },
}

// Pin outlines (tip at the bottom). The star pin is the legend's COE shape;
// the round pin is the legend's NCI / CoC shape.
var STAR_PIN_PATH =
  'M7.20759 5.97555C11.8939 1.28947 19.492 1.28933 24.1783 5.97555C28.8644 10.6618 28.8643 18.2599 24.1783 22.9463L15.6929 31.4316L7.20759 22.9463C2.5213 18.2599 2.5213 10.6618 7.20759 5.97555Z'
var ROUND_PIN_PATH =
  'M24.4853 23.1533L16 31.6385L7.51472 23.1533C2.82843 18.4669 2.82843 10.869 7.51472 6.18269C12.201 1.4964 19.7989 1.4964 24.4853 6.18269C29.1716 10.869 29.1716 18.4669 24.4853 23.1533Z'
var STAR_GLYPH_PATH =
  'M13.9918 12.1611L9.23103 12.7002L12.7515 15.8125L11.817 20.3076L16.0006 18.0683L20.1842 20.3076L19.2496 15.8125L22.7691 12.7002L18.0084 12.1611L16.0006 7.99899L13.9918 12.1611Z'

// The viewBox is padded for the outline and cropped just below the pin tip,
// so the bottom of the image sits on the map coordinate.
var VIEW_BOX = '-3 -3 38 36.8'
var VIEW_BOX_RATIO = 36.8 / 38

function getPinStyle(category) {
  return PIN_STYLES[category] || PIN_STYLES.COE
}

/**
 * Returns the SVG markup for a pin. category is 'COE', 'NCI' or 'COC'.
 */
export function getPinSvg(category) {
  var style = getPinStyle(category)
  var shape = style.glyph === 'star' ? STAR_PIN_PATH : ROUND_PIN_PATH
  var width = style.size
  var height = Math.round(style.size * VIEW_BOX_RATIO * 10) / 10

  var glyph =
    style.glyph === 'star'
      ? '<path d="' + STAR_GLYPH_PATH + '" fill="#ffffff"/>'
      : '<circle cx="16" cy="14.67" r="3.6" fill="#ffffff"/>'

  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width +
    '" height="' +
    height +
    '" viewBox="' +
    VIEW_BOX +
    '" aria-hidden="true" focusable="false">' +
    // 1. Dark outline, drawn first so only its outer half shows
    '<path d="' +
    shape +
    '" fill="none" stroke="' +
    style.outline +
    '" stroke-width="4.2" stroke-linejoin="round"/>' +
    // 2. Bright fill with a thin white edge inside the dark outline
    '<path d="' +
    shape +
    '" fill="' +
    style.fill +
    '" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>' +
    // 3. White star or dot
    glyph +
    '</svg>'
  )
}

/**
 * Returns a DOM element to use as an AdvancedMarkerElement's content.
 */
export function createPinElement(category) {
  var wrapper = document.createElement('div')
  wrapper.innerHTML = getPinSvg(category)
  wrapper.style.lineHeight = '0'
  wrapper.style.cursor = 'pointer'
  return wrapper
}

/**
 * Returns a data URL of the pin, for <img> tags such as the list-card icons.
 */
export function getPinImageUrl(category) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(getPinSvg(category))
}
