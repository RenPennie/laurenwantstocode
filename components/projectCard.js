"use strict";

class Project extends HTMLElement {
	constructor() {
		super();

		// Create a shadow root
		const shadow = this.attachShadow({ mode: "open" });

		// Create elements
		const wrapper = document.createElement("div");
		wrapper.setAttribute("class", "project__card");

		const link = document.createElement("a");
		link.setAttribute("href", this.getAttribute("data-href"));

		const imageWrapper = document.createElement("div");
		imageWrapper.setAttribute("class", "project__card-image-wrapper");

		const img = document.createElement("img");
		img.setAttribute("class", "project__card-image");
		img.setAttribute("src", this.getAttribute("data-image"));
		img.setAttribute("alt", this.getAttribute("data-alt"));

		const title = document.createElement("h2");
		title.textContent = this.getAttribute("data-title");

		const description = document.createElement("p");
		description.textContent = this.getAttribute("data-description");

		// Create a style element
		const style = document.createElement("style");
		style.textContent = `
			.project__card {
				transition: transform 0.2s;
			}

			.project__card:hover {
				transform: scale(1.02);
				img {
				outline: 1px solid currentColor;
				}
			}

			.project__card-image-wrapper {
				min-width: 0;
			}
			
			a {
				color: inherit;
				text-decoration: none;
				display: flex;
				align-items: center;
				width: fit-content;
				max-width: 100%;
			}

			img {
				max-width: 100%;
				height: auto;
			}

			a:hover {
				text-decoration: underline;
			}

			h2{
				font-size: var(--font-size-card-title);
				margin: 0;
				padding: 0;
			}

			p {
				margin-block: var(--space-xs);
				padding: 0;
				font-size: var(--font-size-body);
			}
        `;

		// Append elements
		imageWrapper.append(img, title, description);
		link.appendChild(imageWrapper);
		wrapper.appendChild(link);
		shadow.append(style, wrapper);
	}
}

// Define the new element
customElements.define("component-card", Project);
