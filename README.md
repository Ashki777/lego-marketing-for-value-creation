# LEGO  Web Project 

## Overview
This project is a multi‑page website created for a school assignment that focused on building a structured, functional, and visually consistent landing experience. The concept imagines a digital LEGO ecosystem where users can generate AI‑based LEGO sets, explore themed worlds, and manage their virtual creations.

The goal was to build a believable product website with multiple connected sections and technical features.

---

## What We Implemented

### 1. Multi‑Page Website Architecture
The project is organized into four fully designed HTML pages:
- **index.html** – Main landing page  
- **builder.html** – AI LEGO Builder interface  
- **shopping.html** – Cart and checkout preview  
- **multiverse.html** – World selection and user features  

All pages share:
- A consistent navigation bar  
- A unified footer  
- Shared design principles (colors, spacing, imagery)  
- Reusable CSS classes and layout structures  

---

### 2. Functional Navigation Bar
The navigation bar is implemented on every page with matching styling and links.  
Internal navigation was adjusted so pages correctly reference each other:

- **Home**, **Builder**, and **Shop** buttons redirect across pages  
- Anchors such as “How it works” from the homepage work correctly when accessed from other pages  
- The cart icon updates visually when a new AI set is added

---

### 3. Responsive Page Layouts (Flexbox)
All page sections use Flexbox for layout control.  
Examples include:
- “How It Works” step blocks  
- The four world cards in the Multiverse page  
- Digital locker card grid  
- Builder page two‑column layout  
- Footer link groups  
---

### 4. AI Builder Interface 
On **builder.html**, a functional interface is implemented: (note!: this page uses AI model that runs on gpus locally it will take some time after generation to download the AI 200-300MB it will download automaticlly after the user clicks on the chat genration after the inital download there is no need to download it again.)
- A text input field for describing the LEGO set  
- A “Generate my LEGO set” button  
- A section where the generated concept is displayed  
- A price estimation output  
- A simulated “Add to cart” button  

---

### 5. Shopping Page Logic
The shopping page simulates a checkout process:
- Displays cart status  
- Shows total price  
- Includes a prompt to return to the builder page  
- Includes a checkout button  


---

### 6. Multiverse World System
The **multiverse.html** page includes:
- A hero banner  
- Four unique world cards with titles, descriptions, and world‑specific images  
- “Enter World” buttons (front‑end only)  
- A full “Sync Your Creations” explanation section  
- A “Digital Locker” system with three categories  
- A user‑focused feature explanation (safety, IP rights, family play)  
- A closing CTA banner  

---


### 7. File Organization and Clean Code Structure
The codebase includes:
- A single **style.css** controlling all global and page‑specific styles  
- A **script.js** handling UI interactions (cart updates, builder logic)  
- A structured **assets/** folder containing images, AI visuals, and icons  

Each page is cleanly separated and commented to make it easy to expand or modify.

---

## Project Structure

```
project/
│
├── index.html
├── multiverse.html
├── builder.html
├── shopping.html
├── style.css
├── script.js
│
└── assets/
      (All images, backgrounds, icons, AI-generated artwork)
```

---

## Hosting and Deployment
The website is compatible with **GitHub Pages**:
- Files are static and require no backend  
- Page links are relative and work on GitHub hosting  
- The structure is optimized for simple deployment  
---

## Summary
This project demonstrates:
- Multi‑page website development  
- Functional page‑to‑page navigation  
- Consistent UI/UX design  
- Flexbox‑based responsive layout  
- Front‑end interaction logic  
- Integration of GPU‑based AI image generation  
- Clean code organization suitable for hosting  
---

## Author
Created by a student of Emlyon as part of a school assignment in Marekting for value creation.

