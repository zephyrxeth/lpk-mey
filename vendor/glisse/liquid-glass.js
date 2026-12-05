/* liquid-glass engine — port of Glisse (github.com/0kzh/glisse, MIT) core:
   backdrop-filter displacement refraction via feDisplacementMap lens graph. Vanilla, no deps. */
(function () {
  var MAP = "data:image/png;base64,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";
  var els = document.querySelectorAll("[data-glass]");
  if (!els.length) return;
  if (CSS.supports("backdrop-filter", "url(#lg-test)")) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
    svg.style.position = "absolute";
    var defs = document.createElementNS(svgNS, "defs");
    els.forEach(function (el, i) {
      var id = "lg-" + i;
      var f = document.createElementNS(svgNS, "filter");
      f.setAttribute("id", id);
      f.setAttribute("x", "0"); f.setAttribute("y", "0");
      f.setAttribute("width", "100%"); f.setAttribute("height", "100%");
      f.setAttribute("color-interpolation-filters", "sRGB");
      var img = document.createElementNS(svgNS, "feImage");
      img.setAttribute("href", MAP);
      img.setAttribute("x", "0"); img.setAttribute("y", "0");
      img.setAttribute("width", "100%"); img.setAttribute("height", "100%");
      img.setAttribute("preserveAspectRatio", "none");
      img.setAttribute("result", "map");
      var disp = document.createElementNS(svgNS, "feDisplacementMap");
      disp.setAttribute("in", "SourceGraphic");
      disp.setAttribute("in2", "map");
      disp.setAttribute("scale", el.dataset.glassScale || "26");
      disp.setAttribute("xChannelSelector", "R");
      disp.setAttribute("yChannelSelector", "B");
      var blur = document.createElementNS(svgNS, "feGaussianBlur");
      blur.setAttribute("stdDeviation", el.dataset.glassBlur || "2.5");
      var sat = document.createElementNS(svgNS, "feColorMatrix");
      sat.setAttribute("type", "saturate");
      sat.setAttribute("values", el.dataset.glassSat || "1.7");
      f.append(img, disp, blur, sat);
      defs.append(f);
      el.style.backdropFilter = "url(#" + id + ")";
      el.style.webkitBackdropFilter = "none";
    });
    svg.append(defs);
    document.body.append(svg);
  }
})();
