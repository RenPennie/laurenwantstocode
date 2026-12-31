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
                display: grid;
                grid-template-columns: 1fr 1fr;
                align-items: center;
            }

            .footer__logo {
                height: 18px;
                padding: 0.5em 0 0.5em 0;
                justify-self: end;
            }

            .footer__text {
                font-size: 0.8rem;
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
