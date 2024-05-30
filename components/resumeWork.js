"use strict";

class Work extends HTMLElement {
	constructor() {
		super();

		// Create a shadow root
		const shadow = this.attachShadow({ mode: "open" });
		const wrapper = document.createElement("div");
		wrapper.setAttribute("class", "project__card");
		const style = document.createElement("style");
		style.textContent = `
			
        `;

		shadow.append(style, wrapper);
	}
}

// Define the new element
customElements.define("component-resume-entry", Work);
