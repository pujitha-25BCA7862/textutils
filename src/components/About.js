import React, { useState } from "react";

export default function About(props) {
  return (
    <div className="container" style={props.textColor}>
      <h2 className="my-3">About Us</h2>
      <div className="accordion" id="accordionExample" style={props.textColor}>
        <div className="accordion-item" style={props.textColor}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
              style={props.textColor}
            >
              <strong>About TextUtils</strong>
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
            style={props.textColor}
          >
            <div className="accordion-body" style={props.textColor}>
              <strong>TextUtils</strong> is a simple and efficient text utility application built using <strong>React.js</strong>. It helps users perform various text operations such as converting text to uppercase or lowercase, removing extra spaces, copying text to the clipboard, and analyzing text statistics like word count, character count, and estimated reading time. The application is designed to make text editing faster and more convenient.
            </div>
          </div>
        </div>
        <div className="accordion-item" style={props.textColor}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
              style={props.textColor}
            >
              <strong>Features</strong>
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
            style={props.textColor}
          >
            <div className="accordion-body" style={props.textColor}>
              TextUtils provides several useful features to improve your productivity:
              <ul>
                <li>
                  Convert text to <strong>UPPERCASE</strong> and <strong>lowercase</strong>
                </li>
                <li>
                  Remove unnecessary extra spaces
                </li>
                <li>
                  Copy text with a single click
                </li>
                <li>
                  Count words and characters
                </li>
                <li>
                  Estimate reading time
                </li>
                <li>
                  Preview text before copying
                </li>
                <li>
                  Light and Dark mode support for a better user experience
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="accordion-item" style={props.textColor}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
              style={props.textColor}
            >
              <strong>Why Choose TextUtils?</strong>
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
            style={props.textColor}
          >
            <div className="accordion-body" style={props.textColor}>
              TextUtils is lightweight, fast, and easy to use. It works directly in your browser without requiring any installation. Built with React, it provides a smooth and responsive interface while helping users edit and analyze text efficiently. Whether you're a student, writer, or developer, TextUtils saves time by simplifying everyday text formatting tasks.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
