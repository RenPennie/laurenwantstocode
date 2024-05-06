// SET firstElement PADDING BASED ON HEADER HEIGHT
let element = document.getElementById("header");

let computedHeight = window.getComputedStyle(element).height;
console.log(computedHeight);
computedHeight = parseInt(computedHeight);
console.log(computedHeight);
document.getElementById("firstElement").style.paddingTop = computedHeight * 1.5 + "px";
