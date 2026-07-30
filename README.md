# WebOS
Ayush Raj Geddamuri's Personal Desktop Enviroment.
Built to be lightweight, customizable, and simple.

## Features

* **Window Management**: 
  * Draggable Windows
  * Window Overlay
  * Snooth Open/Close states
* **Notes App:**
  * Built-in notes editer with device local storage
  * Preserves notes across sessions
* **Spaceflight Simulator Integration:**
  * Accesses another one of my projects to simulate spaceflight
  * Constantly updates with the project updates as it syncs with github pages
* **Top Bar:**
  * Real-time system status
  * Window Display
  * Welcome Message Opening
* **Ambient Sounds Player Widget:**
  * Able to play 3 different audios
  * Can control how loud each audio is so u can mix to any degree

## Built With
* **HTML5:** Used for structuring the web content.
* **CSS3:** Used for styling the web content.
* **JavaScript:** Used for adding interactivity to the web content.
* **Google Fonts:** Used for custom fonts.
* **Python:** Used for the live server.

## Usage

### Online
To run my WebOS online, visit [[WebOS](https://).](https://ayushrg10.github.io/WebOS/).

### Locally
To run my WebOS locally, clone this repository into your computer.
First you have to install Python's RangeHTTPServer. Use 'pip install RangeHTTPServer'.
Then, use python's live server with the command `python3 -m RangeHTTPServer` in the repository directory.
Open `http://localhost:8000` in your browser to view the WebOS.

## Assets
* Index.html - Webpage Structure
* notes.png - Notes App Icon
* puertoRico.jpeg - Welcome Screen Selfie
* README.md - Project Documentation
* script.js - JavaScript code for the WebOS
* simIcon.png - Spaceflight Simulator Icon
* style.css - CSS code for the WebOS
* webOSBackground.png - WebOS Background Image

## AI Usage
AI was used for the following:
* Debugging - when I could not solve a problem myself by looking at the code and inspecting the browser console
* Checking the viability of a solution - originally tried to use apis for the audio but then realized I could add them into folder. Then I asked gemini if this was viable
* Learning - I wanted to implement my other project of spaceflight simulator, but did not want to move the code into the project folder. So I asked gemini if I could access the code from another website on this website
