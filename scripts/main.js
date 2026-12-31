// SET firstElement PADDING BASED ON HEADER HEIGHT
// let element = document.getElementById("footer");
// let contentEl = document.getElementById("content");
// let computedHeight1 = window.getComputedStyle(element).height;
// let computedHeight2 = window.getComputedStyle(contentEl).height;
// console.log(computedHeight1);
// console.log(computedHeight2);
// computedHeight1 = parseInt(computedHeight1);
// computedHeight2 = parseInt(computedHeight2);
// console.log(computedHeight1);
// console.log(computedHeight2);
// document.getElementById("content").style.height = computedHeight1 - computedHeight2 + "px";

let time = document.getElementById("datetime");
let options = { timeZone: "America/Chicago", timeStyle: "short" };

if (time) {
	setInterval(() => {
		let now = new Date();
		time.textContent = now.toLocaleString("en-us", options);
	}, 1000);
}

// Insert date and time into HTML
