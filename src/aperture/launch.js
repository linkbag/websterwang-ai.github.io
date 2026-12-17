"use strict";
const byId = id => document.getElementById(id);
const labels = Array.from(document.querySelectorAll("[data-zh]"), element => [element, element.textContent]);
let chinese = navigator.language.startsWith("zh") || document.referrer.startsWith(location.origin + "/zh/");
function translate() {
  document.documentElement.lang = chinese ? "zh-Hans" : "en";
  for (const [element, english] of labels) element.textContent = chinese ? element.dataset.zh : english;
  byId("lang").lang = chinese ? "en" : "zh-Hans";
  byId("lang").textContent = chinese ? "English" : "中文";
  byId("back").href = (chinese ? "/zh" : "") + "/projects/aperture/";
}
byId("lang").onclick = () => { chinese = !chinese; translate(); };
translate();
const address = byId("address");
const remember = byId("remember");
const key = "aperture.workbench.origin";
function validated(value) {
  const host = /^https:\/\/([a-z0-9][a-z0-9-]{0,62}\.[a-z0-9][a-z0-9-]{0,62}\.ts\.net)\/?$/i.exec(value.trim());
  return host ? "https://" + host[1].toLowerCase() + "/" : "";
}
try {
  address.value = validated(localStorage.getItem(key) || "");
  remember.checked = !!address.value;
} catch {}
remember.onchange = () => {
  if (!remember.checked) { try { localStorage.removeItem(key); } catch {} }
};
address.oninput = () => { byId("error").hidden = true; address.removeAttribute("aria-invalid"); };
byId("open").onsubmit = event => {
  event.preventDefault();
  const url = validated(address.value);
  if (!url) {
    byId("error").hidden = false;
    address.setAttribute("aria-invalid", "true");
    address.focus();
    return;
  }
  try {
    if (remember.checked) localStorage.setItem(key, url);
    else localStorage.removeItem(key);
  } catch {}
  location.assign(url);
};
