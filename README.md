# Car Trouble? A Baddie's Guide to Car Troubles 💅🚗
 
**A dashboard light came on. Is it serious, babe?**
Car Trouble explains car warning lights and check-engine codes in plain, friendly language, starting with the one thing a stressed driver needs to know: *do I pull over now, or can it wait?*
 
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/17475896-893c-4307-89e6-b3864f4dbe06" />

 
## What it does
 
| Feature | How it works |
| --- | --- |
| **Warning light guide** | 15 common warning lights, each with an urgency level, what it means and what to do |
| **Urgency first** | 🔴 *Stop safely now* or 🟠 *Get it checked soon*, before any details |
| **Check-engine codes** | Type a code like `P0300` and get its meaning and next steps (33 common codes) |
| **Safety built in** | Red lights always show *"If you feel unsafe, pull over and call for roadside help"* |
| **Works on any screen** | Phone, tablet or laptop |
 
## How it's built
 
```
Browser (HTML/CSS/JS)  ──asks──►  Nim web server  ──reads──►  lights.json, codes.txt
                       ◄─JSON───
```
 
- **`server.nim`**: a web server written in Nim with `std/asynchttpserver`. It serves the page, sends the light data, and looks up check-engine codes.
- **`public/`**: the front end: `index.html`, `style.css`, `app.js` and images.
- **`lights.json`**: the warning lights (id, name, urgency, meaning, what to do, tip).
- **`codes.txt`**: check-engine codes, one per line: `code|meaning|urgency|whatToDo`.
 
### API
 
| Request | Response |
| --- | --- |
| `GET /api/lights` | all warning lights as JSON |
| `GET /api/code?c=P0300` | `{"found": true, "code", "meaning", "urgency", "whatToDo"}`, or `{"found": false, "message"}` |
| `GET /` and other paths | files from `public/` |
 
## Run it
 
Requirements: [Nim 2.2+](https://nim-lang.org)
 
```bash
nim c -r server.nim
```
 
Then open **http://localhost:8080**. Stop the server with **Ctrl+C**.
 
The server only accepts connections from your own computer (`127.0.0.1`).
 
### Folder layout
 
```
carTrouble/
├── server.nim
├── lights.json
├── codes.txt
└── public/
    ├── index.html
    ├── style.css
    ├── app.js
    └── assets/
        ├── background.jpg
        ├── home.png.
        └── icons/
```
 
## Safety note
 
This is general guidance, not a mechanic. Warning lights and codes can work differently in different cars, so check your car's manual. Check-engine codes apply to cars, SUVs and vans with OBD-II (1996 onwards in the US), not heavy trucks or buses. If you ever feel unsafe, pull over and call for roadside help.
 
## What's next
 
- [ ] **Photo + AI:** snap your dashboard and have the lights identified
- [ ] **Read codes straight from the car** with an OBD-II adapter
- [ ] **Feel checks:** symptoms with no warning light, like a slipping clutch or grinding brakes
- [ ] **Receipts:** save a history of lights to show your mechanic
- [ ] **Deploy it** so it works from anywhere
 
## Credits
 
- Fonts: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) from Google Fonts
- Dashboard warning icons from [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache-2.0), recoloured and exported with help from Claude by Anthropic.
- Background photo: https://i.pinimg.com/1200x/20/c8/f8/20c8f871d8065f90886e84503cc142c7.jpg

 
## How it was made
 
I designed the app (the concept, voice, UX and visual design), wrote the first data model, and wrote the Nim server myself. I used Claude (AI) for the front end (HTML, CSS and JavaScript), for safety-checking the warning-light content, and for the list of check-engine codes, all of which I reviewed and tested.
 
## About
 
Built by **Holiness Kerandi**, Computer Science and Engineering, Bucknell University.
 
