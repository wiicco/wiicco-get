// Wiicco Transfer download + invite page. No cookies, no trackers, no third-party code.
// The invite code sits after "#": browsers never send that part to a server. It is read once, kept in memory
// and removed from the address bar.
(function () {
  "use strict";
  var C = window.WIICCO_GET || {};
  var code = (location.hash || "").replace(/^#/, "");
  if (code) { try { history.replaceState(null, "", location.pathname); } catch (e) {} }

  // what the invite says (display only: the app and the rack check everything again)
  var inv = null;
  if (/^[A-Za-z0-9_-]{40,4000}$/.test(code)) {
    try {
      var b = code.replace(/-/g, "+").replace(/_/g, "/"); while (b.length % 4) b += "=";
      var j = JSON.parse(atob(b));
      if (j && j.v === 1 && typeof j.c === "string" && /^[a-z][a-z0-9-]{1,30}$/.test(j.c) && j.t) inv = j;
    } catch (e) { inv = null; }
  }
  var ua = navigator.userAgent || "";
  var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;   // iPadOS shows a Mac user agent
  var dev = /iPhone|iPad|iPod/.test(ua) || touchMac ? "iphone" : /Android/.test(ua) ? "android"
          : /Macintosh|Mac OS X/.test(ua) ? "mac" : /Windows/.test(ua) ? "windows" : /Linux|X11/.test(ua) ? "linux" : "other";
  var forPhone = inv && !!inv.d;
  var joinLink = inv ? "wiicco-transfer://join/" + code : "";
  var names = { mac: "Mac", windows: "Windows", linux: "Linux", iphone: "iPhone" };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function btn(text, href, alt) {
    var a = el("a", "btn" + (alt ? " alt" : ""), text);
    if (href) a.href = href; else a.className += " off";
    if (href && /^https:/.test(href)) a.rel = "noopener noreferrer";
    return a;
  }
  function step(n, title, text, buttons) {
    var c = el("div", "card"), s = el("div", "step"), body = el("div");
    s.appendChild(el("div", "num", String(n)));
    body.appendChild(el("h2", "", title));
    if (text) body.appendChild(el("p", "", text));
    (buttons || []).forEach(function (x) { body.appendChild(x); });
    s.appendChild(body); c.appendChild(s); $("steps").appendChild(c);
  }
  function dl(which) { return C[which] ? (C.release || "") + C[which] : ""; }
  var ver = /^[0-9]+\.[0-9]+\.[0-9]+$/.test(C.version || "") ? C.version : "";
  var when = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(C.released || "") ? C.released : "";
  function verLine() {   // "Version 1.9.7 · released 18 Dec 2026 · checksums · all versions"
    var p = el("p", "small ver");
    if (!ver) { p.textContent = "Latest version"; return p; }
    var d = when ? new Date(when + "T12:00:00Z").toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
    p.appendChild(el("b", "", "Version " + ver));
    if (d) p.appendChild(document.createTextNode(" · released " + d));
    var sums = el("a", "", "checksums"); sums.href = (C.release || "") + "SHA256SUMS.txt"; sums.rel = "noopener noreferrer";
    p.appendChild(document.createTextNode(" · ")); p.appendChild(sums);
    if (C.releases) { var all = el("a", "", "all versions"); all.href = C.releases; all.rel = "noopener noreferrer";
      p.appendChild(document.createTextNode(" · ")); p.appendChild(all); }
    return p;
  }

  function show(target) {
    $("steps").innerHTML = "";
    if (target === "iphone") {
      step(1, "Install Wiicco Transfer",
        C.iphone ? "Tap below. Apple's TestFlight app opens first (free, from Apple); then tap Install."
                 : "The iPhone app link is not published yet. Wiicco will send it to you.",
        [btn("Get Wiicco Transfer for iPhone", C.iphone || "")]);
      if (inv && forPhone) {
        step(2, "Open your invite", "Wiicco Transfer opens and guides you: first the private network (NetBird, free), then it signs this iPhone in. Your invite works once.",
          [btn("Open my invite", joinLink)]);
        if (inv.nb) step(3, "If you are asked for NetBird", "Get it here, then come back to Wiicco Transfer. It shows the two things to paste.",
          [btn("NetBird in the App Store", C.netbirdIOS, true)]);
      }
    } else if (target === "mac" || target === "windows" || target === "linux") {
      var how = target === "mac" ? "Open the download, drag Wiicco Transfer to Applications, then open it once."
              : target === "windows" ? "Unzip it somewhere permanent (for example C:\\Wiicco Transfer) and double-click wiicco-transfer.exe once."
              : "Unpack it and run ./wiicco-transfer once.";
      step(1, "Install Wiicco Transfer " + (ver ? ver + " " : "") + "for " + names[target], how,
        [btn("Download for " + names[target] + (ver ? " · " + ver : ""), dl(target)), verLine()]);
      if (inv && !forPhone) {
        step(2, "Open your invite", "Wiicco Transfer makes this computer's own key (it never leaves the computer) and connects." +
          (inv.nb ? " Your invite also connects Wiicco's private network (NetBird): " + (target === "mac" ? "the app installs it for you and macOS asks for your password once." : target === "windows" ? "the app installs it for you and Windows asks for permission once." : target === "linux" ? "the app installs it for you and asks for your password once." : "install NetBird when asked.") : ""),
          [btn("Open my invite", joinLink)]);
      }
    } else {
      step(1, "Use an iPhone or a computer", "Wiicco Transfer runs on iPhone, Mac, Windows and Linux.", []);
    }
  }

  if (inv) {
    $("title").textContent = "You're invited to Wiicco Transfer";
    $("sub").textContent = "Two steps: install the app, then open your invite.";
    $("inviteText").textContent = "Account " + inv.c + " · invite for " + (forPhone ? "an iPhone" : "a computer") + (inv.nb ? " · includes the private network" : "");
    $("invite").hidden = false;
    var phoneHere = dev === "iphone";
    if (forPhone && !phoneHere) {
      $("wrongText").textContent = "This invite is for an iPhone. Send this same link to your iPhone (AirDrop or Messages) and open it there.";
      $("wrongDevice").hidden = false;
    } else if (!forPhone && (phoneHere || dev === "android")) {
      $("wrongText").textContent = "This invite is for a computer. Open this same link on your Mac or PC.";
      $("wrongDevice").hidden = false;
    }
  } else if (code) {
    $("wrongText").textContent = "This link is not a complete Wiicco invite. Copy the whole link from your message and open it again.";
    $("wrongDevice").hidden = false;
  }
  show(dev === "android" || dev === "other" ? (forPhone ? "iphone" : "mac") : dev);
  $("other").hidden = false;
  Array.prototype.forEach.call(document.querySelectorAll("[data-dl]"), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); show(a.getAttribute("data-dl")); });
  });
  if (C.help) $("help").textContent = C.help;
  if (ver) $("verFoot").textContent = "Wiicco Transfer " + ver + (when ? " (" + when + ")" : "") + ". The app shows its version in the Account page and in the DMG window title.";
})();
