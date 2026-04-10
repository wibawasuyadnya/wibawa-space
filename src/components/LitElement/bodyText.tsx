import { LitElement, html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

class BodyText extends LitElement {
  static properties = {
    text: { type: String },
    className: { type: String },
  };

  text: string;
  className: string;

  constructor() {
    super();
    this.text = '';
    this.className = '';
  }

  render() {
    const classes: Record<string, boolean> = {
      'lit-paragraph': true,
      [this.className]: !!this.className,
    };

    return html`
      <p class=${classMap(classes)}>
        ${this.text}
      </p>
    `;
  }
}

customElements.define('body-text', BodyText);
