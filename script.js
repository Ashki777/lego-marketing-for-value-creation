
// ============================
// DIGITAL WORLD BACKGROUND SLIDER
// ============================
const slides = document.querySelectorAll(".digital-bg");
let currentSlide = 0;

function rotateDigitalBg() {
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === currentSlide);
  });
  currentSlide = (currentSlide + 1) % slides.length;
}

if (slides.length) {
  rotateDigitalBg();
  setInterval(rotateDigitalBg, 5000);
}

// ============================
// REAL AI INTEGRATION (WebLLM + Phi-3 Mini)
// Loads on first click only (Option 2)
// ============================

let legoEngine = null;
let modelLoading = false;
let latestSetName = null;

async function loadLegoEngine(statusEl) {
  if (legoEngine) return legoEngine;
  if (modelLoading) return null;
  modelLoading = true;

  if (statusEl) {
    statusEl.innerHTML = "Loading AI model for the first time...<br>This can take 5–15 seconds.";
  }

  try {
    const webllm = await import("https://esm.run/@mlc-ai/web-llm");
    const { CreateMLCEngine } = webllm;

    const engineConfig = {
      initProgressCallback: (p) => {
        try {
          if (!statusEl) return;
          const pct = p && typeof p.progress === "number"
            ? Math.round(p.progress * 100)
            : null;
          if (pct !== null) {
            statusEl.innerHTML = "Loading AI model... " + pct + "%";
          } else if (p && p.text) {
            statusEl.innerHTML = "Loading AI model... " + p.text;
          }
        } catch (err) {
          console.warn("Progress callback error", err);
        }
      }
    };

    const selectedModel = "Phi-3-mini-4k-instruct-q4f32_1-MLC";
    legoEngine = await CreateMLCEngine(selectedModel, engineConfig);

    if (statusEl) {
      statusEl.innerHTML = "AI model loaded. Describe your LEGO idea and click again!";
    }
    return legoEngine;
  } catch (err) {
    console.error("Error loading WebLLM:", err);
    if (statusEl) {
      statusEl.innerHTML = "Error loading AI model. Please check your browser (WebGPU required).";
    }
    modelLoading = false;
    return null;
  }
}

// Build the prompt for the LEGO breakdown
function buildLegoMessages(userIdea) {
  const idea = (userIdea || "").trim() || "A creative LEGO world for kids to explore.";
  const systemPrompt = `
You are an AI LEGO set designer.
Given a short idea, you MUST answer in this exact structured format:

Name: (1 short creative LEGO set name)
Theme: (short theme like Space, Ninja, Fantasy Forest, Cyberpunk City, etc.)
Pieces: (~number of LEGO bricks, for example: ~320)
Minifigures: (character names included if more than one character was described)
Difficulty: (Easy, Medium, or Challenging)

Keep it fun and family-friendly.
Use line breaks between each section.
Do NOT add extra sections.
Do NOT write a story. No narrative paragraphs, only concise product-style info.
`.trim();

  return [
    { role: "system", content: systemPrompt },
    { role: "user", content: "Idea: " + idea }
  ];
}

// Extract a set name from the AI response, if possible
function extractSetNameFrom(text) {
  if (!text) return null;
  const m = text.match(/Name:\s*(.+)/i);
  if (m && m[1]) {
    return m[1].trim();
  }
  // fallback: first line
  const firstLine = text.split("\n")[0].trim();
  return firstLine || null;
}

// ============================
// Hook up Generate button
// ============================
const ideaInput = document.getElementById("idea");
const outputEl = document.querySelector(".chat-output-text");
const priceSpan = document.getElementById("price-value");
const generateBtn = document.querySelector(".chat-button");

if (generateBtn && outputEl && priceSpan) {
  generateBtn.addEventListener("click", async () => {
    const userIdea = ideaInput ? ideaInput.value : "";

    // First time: load engine
    if (!legoEngine) {
      const engine = await loadLegoEngine(outputEl);
      if (!engine) {
        return;
      }
      // Small pause so user sees "loaded" message
      await new Promise(r => setTimeout(r, 400));
    }

    if (outputEl) {
      outputEl.innerHTML = "AI is thinking about your LEGO set idea...";
    }

    try {
      const messages = buildLegoMessages(userIdea);
      const reply = await legoEngine.chat.completions.create({
        messages,
        temperature: 0.9,
      });

      const content = reply.choices?.[0]?.message?.content || "Sorry, I could not generate a set this time.";
      if (outputEl) {
        outputEl.innerHTML = content.replace(/\n/g, "<br>");
      }

      latestSetName = extractSetNameFrom(content) || "Custom LEGO Set";

      // Random price between 20 and 100 EUR
      const price = (Math.random() * 80 + 20).toFixed(2);
      priceSpan.textContent = "€" + price;

    } catch (err) {
      console.error("Error during AI generate:", err);
      if (outputEl) {
        outputEl.innerHTML = "There was an error while generating the LEGO set. Please try again.";
      }
    }
  });
}

// ============================
// Confetti + Add to Cart
// ============================
function confettiBurst(x, y) {
  for (let i = 0; i < 22; i++) {
    const d = document.createElement("div");
    d.style.position = "fixed";
    d.style.left = x + "px";
    d.style.top = y + "px";
    d.style.width = "8px";
    d.style.height = "8px";
    d.style.background = "hsl(" + (Math.random() * 360) + "deg 90% 60%)";
    d.style.opacity = "1";
    d.style.pointerEvents = "none";
    d.style.transform = "translate(-50%, -50%)";
    d.style.borderRadius = "2px";
    document.body.appendChild(d);
    const dx = (Math.random() - 0.5) * 220;
    const dy = (Math.random() - 0.5) * 220;
    d.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        { transform: "translate(" + dx + "px," + dy + "px)", opacity: 0 }
      ],
      { duration: 900 }
    );
    setTimeout(() => d.remove(), 900);
  }
}

function updateCartCount(){
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const el = document.getElementById("cart-count");
  if (!el) return;
  const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  el.textContent = totalQty;
}
updateCartCount();

const addToCartBtn = document.getElementById("addToCart");
if (addToCartBtn) {
  addToCartBtn.addEventListener("click", (e) => {
    confettiBurst(e.clientX, e.clientY);

    const descriptionEl = document.getElementById("aiResult");
    const priceEl = document.getElementById("price-value");

    const description = descriptionEl ? descriptionEl.innerText : "";
    const rawPrice = priceEl ? priceEl.innerText : "";
    const cleanPrice = parseFloat(rawPrice.replace(/[^0-9.]/g, "")) || 0;

    // Block adding if nothing meaningful is generated yet
    if (!description.trim() || !cleanPrice) {
      showBlockedPopup();
      return;
    }

    // --- CLEAN TITLE EXTRACTION ---
    let titleRaw = description.trim();
    let title = titleRaw.split(/\s+/).slice(0, 3).join(" ");
    // Remove "Name:" only if followed by a word
    if (/^Name:\s+\S/.test(title)) {
      title = title.replace(/^Name:\s+/i, "");
    }

    if (!title) {
      if (typeof latestSetName !== "undefined" && latestSetName) {
        title = latestSetName;
      } else {
        title = "Custom LEGO Set";
      }
    }

    const item = {
      id: Date.now(),
      title,
      description,
      price: cleanPrice,
      quantity: 1,
      image: null
    };

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    // Clear UI and show success popup
    document.getElementById('aiResult').innerText = '';
    document.getElementById('idea').value = '';
    showAddedPopup();
  });
}

// ============================
// Fade in on scroll
// ============================
const fades = document.querySelectorAll('.fade-in');
function fadeInCheck(){
  fades.forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight - 40){
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', fadeInCheck);
window.addEventListener('load', fadeInCheck);


function showAddedPopup(){
  let pop=document.createElement("div");
  pop.style.position="fixed";
  pop.style.top="20px";
  pop.style.right="20px";
  pop.style.background="#ffd500";
  pop.style.padding="15px 20px";
  pop.style.borderRadius="10px";
  pop.style.fontWeight="bold";
  pop.style.boxShadow="0 0 10px rgba(0,0,0,0.2)";
  pop.innerText="Added to cart!";
  document.body.appendChild(pop);
  setTimeout(()=>pop.remove(),1500);
}
