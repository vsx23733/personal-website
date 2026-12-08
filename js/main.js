/* ============================================================
   Karl - site personnel · interactions
   Thème · menu mobile · année · révélation au scroll ·
   lien de nav actif · formulaire de contact
   ============================================================ */
(function(){
  "use strict";
  var root = document.documentElement;

  /* ---- Thème : préférence stockée, sinon système ---- */
  try{
    var saved = localStorage.getItem("theme");
    if(saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  }catch(e){}
  var toggle = document.getElementById("themeToggle");
  if(toggle){
    toggle.addEventListener("click", function(){
      var isDark = root.getAttribute("data-theme") === "dark"
        || (!root.hasAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
      var next = isDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try{ localStorage.setItem("theme", next); }catch(e){}
    });
  }

  /* ---- Menu mobile ---- */
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if(menuBtn && navLinks){
    menuBtn.addEventListener("click", function(){
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", function(e){
      if(e.target.tagName === "A"){ navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false"); }
    });
  }

  /* ---- Année dans le footer ---- */
  var y = document.getElementById("year");
  if(y) y.textContent = new Date().getFullYear();

  /* ---- Révélation au scroll ---- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if("IntersectionObserver" in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, {rootMargin:"0px 0px -8% 0px", threshold:0.06});
    revealEls.forEach(function(el){ io.observe(el); });
  }else{
    revealEls.forEach(function(el){ el.classList.add("is-in"); });
  }

  /* ---- Formulaire (dégradé si Formspree non configuré) ---- */
  var form = document.getElementById("contactForm");
  var msg = document.getElementById("formMsg");
  if(form){
    form.addEventListener("submit", function(e){
      if(form.action.indexOf("VOTRE_ID") !== -1){
        e.preventDefault();
        if(msg) msg.textContent = "Formulaire de démonstration — configurez Formspree pour recevoir les messages.";
        return;
      }
      e.preventDefault();
      var data = new FormData(form);
      if(msg) msg.textContent = "Envoi…";
      fetch(form.action, {method:"POST", body:data, headers:{Accept:"application/json"}})
        .then(function(r){
          if(r.ok){ form.reset(); if(msg) msg.textContent = "Merci ! Votre message a bien été envoyé."; }
          else{ if(msg) msg.textContent = "Une erreur est survenue. Réessayez ou écrivez-moi directement par email."; }
        })
        .catch(function(){ if(msg) msg.textContent = "Une erreur est survenue. Réessayez ou écrivez-moi directement par email."; });
    });
  }
})();
