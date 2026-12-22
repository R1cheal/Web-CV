//Making a constant for close functions so that opening a bubble in any group closes other bubbles across the page since bubbles in a different group weren't opening if a bubble in another group was already open
const closers = [];
function closeAllBubbles() {
  closers.forEach(close => close());
}

//Selecting all skill-badges groups from the HTML so that each box is self-contained
document.querySelectorAll(".skill-badges").forEach(group => { 
    //assigning constants from elements inside each group
    const bubble = group.querySelector(".skill-bubble");
    const moreBadges = group.querySelector(".more");
    if (!bubble) return; //group without bubble has nothing to show so skip it

    const badges = group.querySelectorAll(".badge");
    const extras=group.querySelectorAll(".badge.extra");
    let expanded=false; //check to see if the extra badges are showing
    let current=null; //badge with an open bubble

    //defining a function to close the bubble
    function closeBubble() {
        bubble.hidden=true;
        if (current) current.classList.remove("active");
        current=null;
    }
    closers.push(closeBubble);

    //defining a function to show or hide the extra badges
    function update(){
        extras.forEach(b=>(b.hidden=!expanded));
        moreBadges.textContent=expanded?"Show less":"+"+ extras.length + " more";
    }

    //adding event listeners to allow the badges to repond to clicks (https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
    badges.forEach(badge=>{badge.addEventListener("click", ()=>{
        const wasOpen=current===badge;
        closeAllBubbles(); //closes bubbles regardless of which group they are in
        if (wasOpen) return; //clicking again on a badge will close the bubble
        current=badge;
        badge.classList.add("active");
        bubble.textContent=badge.dataset.skill; //reading the skill name from data-skill as shown in https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
        bubble.hidden=false; //making it not hidden 
        bubble.style.left=(badge.offsetLeft+badge.offsetWidth/2)+"px";
        bubble.style.top=badge.offsetTop+"px"; //CSS will use this to position the bubbles over the badges
    });
});

//making the show more show less button (https://dev.to/justalever/how-to-code-a-show-more--show-less-toggle-with-javascript-3c7m)
if (extras.length===0){
    if (moreBadges) moreBadges.remove(); //removing the "show more" in case there's no extra buttons
    } else if (moreBadges){
        moreBadges.addEventListener("click",()=>{
            closeAllBubbles(); //close open bubbles
            expanded=!expanded; //toggle between expanded and "show more"
            update();
        });
        update(); //reset to initial state
    }
});

//closing bubbles when clicking outside of the group 
document.addEventListener("click",e=>{
    if (!group.contains(e.target))closeAllBubbles();
});
//closing the bubbles using esc key for only keyboard users (https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeBubble();
  });

//to get the peek spacing of the caption in the beyond section
document.querySelectorAll(".pin-holder .caption").forEach(caption => {
  const h = caption.querySelector("h4");
  const style = getComputedStyle(caption);
  const peek = h.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.marginBottom);
  caption.style.setProperty("--peek", peek + "px");
});

//opening and closing the form
function openForm() {
  document.getElementById("contactForm").style.display = "block";
}
function closeForm() {
  document.getElementById("contactForm").style.display = "none";
}

//if someone prefers dark mode, the toggle checks and hence dark mode is applied
const toggle = document.getElementById("mode-toggle");
toggle.checked = window.matchMedia("(prefers-color-scheme: dark)").matches;
