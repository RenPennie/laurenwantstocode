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

const currentPath = window.location.pathname.replace(/\/index\.html$/, "/");

document.querySelectorAll(".nav-grid-container").forEach((nav) => {
	const links = Array.from(nav.querySelectorAll("a"));
	const linkPath = (link) => new URL(link.href).pathname.replace(/\/index\.html$/, "/");
	const currentLink = links.find((link) => linkPath(link) === currentPath);
	const sectionLink = links.find((link) => {
		const section = linkPath(link).match(/^(.*\/)([^/]+)\.html$/);
		return section && currentPath.startsWith(`${section[1]}projects/${section[2]}/`);
	});

	links.forEach((link) => {
		link.parentElement.classList.toggle("active", link === (currentLink || sectionLink));
		if (link === currentLink) {
			link.setAttribute("aria-current", "page");
		} else {
			link.removeAttribute("aria-current");
		}
	});
});

let time = document.getElementById("datetime");
let options = {
	timeZone: "America/Chicago",
	hour: "2-digit",
	minute: "2-digit",
	hour12: true,
	timeZoneName: "short",
};

if (time) {
	function updateTime() {
		let now = new Date();
		time.textContent = now.toLocaleString("en-US", options);
	}

	updateTime();
	setInterval(updateTime, 1000);
}

// Insert date and time into HTML
