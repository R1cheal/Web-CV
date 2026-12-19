document.querySelectorAll(".skill-badges").forEach(group => {
  const bubble = group.querySelector(".skill-bubble");
  if (!bubble) return; 
  const badges = group.querySelectorAll(".badge");
  const extras = group.querySelectorAll(".badge.extra");
  const moreBadges = group.querySelector(".more");
  let expanded = false;
  let current = null;

  function closeBubble() {
    bubble.hidden = true;
    if (current) current.classList.remove("active");
    current = null;
  }

  badges.forEach(badge => {
    badge.addEventListener("click", () => {
      if (current === badge) { closeBubble(); return; }
      if (current) current.classList.remove("active");
      current = badge;
      badge.classList.add("active");
      bubble.textContent = badge.dataset.skill;
      bubble.hidden = false;
      bubble.style.left = (badge.offsetLeft + badge.offsetWidth / 2) + "px";
      bubble.style.top = badge.offsetTop + "px";
    });
  });

  function update() {
    extras.forEach(b => (b.hidden = !expanded));
    moreBadges.textContent = expanded ? "Show less" : "+" + extras.length + " more";
  }

  if (moreBadges) {
    moreBadges.addEventListener('click', () => {
      closeBubble();
      expanded = !expanded;
      update();
    });
  }


  moreBadges.addEventListener("click", () => {
    closeBubble();
    expanded = !expanded;
    update();
  });

  document.addEventListener("click", e => {
    if (!group.contains(e.target)) closeBubble();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeBubble();
  });

  if (extras.length === 0) 
    {if (moreBadges)
        moreBadges.remove();
    }else { update(); }
});

document.querySelectorAll(".pin-holder .caption").forEach(caption => {
  const h = caption.querySelector("h4");
  const style = getComputedStyle(caption);
  const peek = h.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  caption.style.setProperty("--peek", peek + "px");
});

function openForm() {
  document.getElementById("contactForm").style.display = "block";
}

function closeForm() {
  document.getElementById("contactForm").style.display = "none";
}
