"use strict";

class Footer extends HTMLElement {
	constructor() {
		super();

		// Create a shadow root
		const shadow = this.attachShadow({ mode: "open" });

		// Create elements
		const footer = document.createElement("footer");
		footer.setAttribute("class", "footer");
		footer.setAttribute("id", "footer");

		const copyright = document.createElement("span");
		copyright.setAttribute("class", "footer__text");
		copyright.textContent = "©LRaney2024";

		const img = document.createElement("img");
		img.setAttribute("class", "footer__logo");
		img.setAttribute("src", this.getAttribute("data-image"));
		img.setAttribute("alt", "");

		const background = document.createElement("div");
		background.setAttribute("class", "footer__background");

		// Create a style element
		const style = document.createElement("style");
		style.textContent = `
			.footer {
                display: flex;
                align-items: center;
            }

            .footer__logo {
                height: var(--icon-size);
                padding: var(--space-sm) 0;
                margin-left: auto;
            }

            .footer__text {
                font-size: var(--font-size-small);
                font-weight: 300;
            }
        `;

		// Append elements
		footer.append(copyright, img);
		footer.appendChild(background);
		shadow.append(style, footer);
	}
}

// Define the new element
customElements.define("component-footer", Footer);
