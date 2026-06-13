const SUPABASE_CONFIG = {
  url: "",
  anonKey: "",
  table: "videos"
};

const categories = [
  {
    name: "Travel",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    description: "Cities, coastlines, roads, and quiet discoveries between destinations."
  },
  {
    name: "Drone",
    image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1200&q=80",
    description: "Aerial perspectives, landscapes, and the geometry of places from above."
  },
  {
    name: "Ski",
    image: "https://images.unsplash.com/photo-1551524164-687a55dd1126?auto=format&fit=crop&w=1200&q=80",
    description: "Snow, mountains, early lifts, and the rhythm of winter trips."
  },
  {
    name: "Family",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
    description: "Small celebrations, shared weekends, and moments that become memory."
  },
  {
    name: "Projects",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    description: "Creative experiments, technology, behind-the-scenes builds, and personal work."
  }
];

const seedVideos = [
  {
    id: "alpine-light",
    title: "Alpine Light",
    description: "A ski weekend stitched together from first lift to the final blue hour descent.",
    content: "The mountain always changes the pace of a trip. We arrived before sunrise, when the village was still quiet and the lifts had not started moving. The camera came out slowly, almost reluctantly, because the first memory was better felt than captured.\n\nBy midday the snow had softened just enough to carve through the wide runs above the valley. This film is less about speed and more about the atmosphere around it: gloves drying near coffee cups, cold air in the lungs, the long silence on the chairlift, and the way the light folds across the peaks before evening.",
    category: "Ski",
    date: "2026-02-18",
    thumbnail_url: "https://images.unsplash.com/photo-1551524164-687a55dd1126?auto=format&fit=crop&w=1200&q=80",
    video_url: "https://cdn.coverr.co/videos/coverr-snowy-mountain-6615/1080p.mp4",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "coastline-from-above",
    title: "Coastline From Above",
    description: "Drone footage tracing cliffs, water, and the soft edge where land gives way to sea.",
    content: "Flying over the coast is a lesson in restraint. From the ground, a place can feel busy and full of detail. From above, it becomes quieter: lines, movement, contrast, and scale.\n\nThis flight was planned around a narrow weather window. The wind eased for less than an hour, enough time to follow the shoreline and watch the light move across the water. The result is a calm aerial chapter about distance, texture, and the beauty of seeing familiar land from an unfamiliar angle.",
    category: "Drone",
    date: "2025-09-06",
    thumbnail_url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    video_url: "https://cdn.coverr.co/videos/coverr-aerial-view-of-the-ocean-5725/1080p.mp4",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "tokyo-between-trains",
    title: "Tokyo Between Trains",
    description: "A travel film about neon reflections, station sounds, and quiet streets after rain.",
    content: "The best parts of this trip happened between plans. A missed train became a slow walk through a neighborhood we would never have chosen from a map. Rain turned the city reflective, doubling every sign and traffic light in the pavement.\n\nI wanted the edit to hold onto that in-between feeling: quick movement through stations, then long pauses at crossings, ramen counters, and side streets. It is a travel memory built from fragments rather than landmarks.",
    category: "Travel",
    date: "2025-05-22",
    thumbnail_url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    video_url: "https://cdn.coverr.co/videos/coverr-tokyo-street-at-night-4379/1080p.mp4",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "summer-table",
    title: "Summer Table",
    description: "Family, late dinner light, garden sounds, and the kind of evening that asks for no plot.",
    content: "Not every video needs a destination. This one stays close to the table: hands passing plates, children moving in and out of frame, someone laughing just outside the microphone.\n\nI filmed it as a reminder that family events do not have to be staged to become cinematic. Sometimes the best archive is simply the texture of a room, the way people gather, and the ordinary details we usually forget first.",
    category: "Family",
    date: "2025-07-14",
    thumbnail_url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
    video_url: "https://cdn.coverr.co/videos/coverr-people-having-dinner-5612/1080p.mp4",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "desk-to-film",
    title: "Desk to Film",
    description: "A personal project log about editing workflow, gear choices, and building a repeatable archive.",
    content: "This project started with a simple frustration: too many files and not enough story. I wanted a better way to move from camera card to finished memory without losing the small notes that make a video personal.\n\nThe film follows a day of organizing footage, testing color, writing titles, and shaping a process that makes future projects easier. It is partly a technology note and partly a reminder that creative systems matter because they give the work somewhere to land.",
    category: "Projects",
    date: "2026-04-03",
    thumbnail_url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    video_url: "https://cdn.coverr.co/videos/coverr-editing-video-on-a-computer-5373/1080p.mp4",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "iceland-road-notes",
    title: "Iceland Road Notes",
    description: "A road film of black sand, low clouds, waterfalls, and long empty stretches.",
    content: "Iceland makes every drive feel like a location scout. The road moves through weather as much as landscape: rain for ten minutes, sun for five, then a wall of cloud over the next ridge.\n\nThis video keeps the pacing slow and observational. It is a collection of roadside stops, drone lifts, wet jackets, and the feeling of being small in a place that does not need to impress you because it already knows it can.",
    category: "Travel",
    date: "2024-10-11",
    thumbnail_url: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1200&q=80",
    video_url: "https://cdn.coverr.co/videos/coverr-icelandic-waterfall-4331/1080p.mp4",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1539066834-1cda5de653d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

const timeline = [
  ["2026", "Launched the Moments with Søren archive as a dedicated home for finished films and written reflections."],
  ["2025", "Expanded the journal with drone-focused travel chapters and more intentional family films."],
  ["2024", "Started shaping a repeatable workflow for camera footage, editing, publishing, and long-term preservation."],
  ["2023", "Began filming ski trips and weekend adventures with a stronger focus on atmosphere and story."],
  ["2022", "Moved from casual clips toward a more cinematic personal record of daily life and travel."]
];

const adminCredentials = {
  username: "hamderbestemmer",
  password: "hejmeddig"
};

let videos = [];
let activeCategory = "All";
let activeRoute = "home";

const app = document.querySelector("#app");
const loader = document.querySelector("#loader");
const siteHeader = document.querySelector("#siteHeader");
const navToggle = document.querySelector("#navToggle");
const siteNav = document.querySelector("#siteNav");
const storageKey = "moments-with-soren-videos";
const adminSessionKey = "moments-with-soren-admin";

const supabaseEnabled = Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey);

function isAdminAuthenticated() {
  return sessionStorage.getItem(adminSessionKey) === "true";
}

function setAdminAuthenticated(value) {
  if (value) sessionStorage.setItem(adminSessionKey, "true");
  else sessionStorage.removeItem(adminSessionKey);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(new Date(date));
}

function slugify(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function sortedVideos(list = videos, mode = "newest") {
  return [...list].sort((a, b) => {
    if (mode === "oldest") return new Date(a.date) - new Date(b.date);
    if (mode === "title") return a.title.localeCompare(b.title);
    return new Date(b.date) - new Date(a.date);
  });
}

async function supabaseRequest(path = "", options = {}) {
  const response = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {})
    }
  });
  if (!response.ok) throw new Error(await response.text());
  return response.status === 204 ? [] : response.json();
}

async function loadVideos() {
  if (supabaseEnabled) {
    try {
      videos = await supabaseRequest("?select=*&order=date.desc");
      return;
    } catch (error) {
      console.warn("Supabase unavailable, using local fallback.", error);
    }
  }
  const stored = localStorage.getItem(storageKey);
  videos = stored ? JSON.parse(stored) : seedVideos;
}

function persistLocalVideos() {
  localStorage.setItem(storageKey, JSON.stringify(videos));
}

function videoCard(video) {
  return `
    <a class="video-card reveal" href="#video/${video.id}" aria-label="Open ${escapeHtml(video.title)}">
      <img loading="lazy" src="${escapeHtml(video.thumbnail_url)}" alt="${escapeHtml(video.title)} thumbnail" />
      <div class="video-card-body">
        <div class="meta">
          <span>${formatDate(video.date)}</span>
          <span class="pill">${escapeHtml(video.category)}</span>
        </div>
        <h3>${escapeHtml(video.title)}</h3>
        <p>${escapeHtml(video.description)}</p>
      </div>
    </a>
  `;
}

function categoryCard(category) {
  const count = videos.filter((video) => video.category === category.name).length;
  return `
    <a class="category-card reveal" href="#videos?category=${encodeURIComponent(category.name)}">
      <img loading="lazy" src="${escapeHtml(category.image)}" alt="${escapeHtml(category.name)} category" />
      <div class="category-card-body">
        <div class="meta"><span class="pill">${count} ${count === 1 ? "video" : "videos"}</span></div>
        <h3>${escapeHtml(category.name)}</h3>
        <p>${escapeHtml(category.description)}</p>
      </div>
    </a>
  `;
}

function renderTemplate(id) {
  app.innerHTML = document.querySelector(`#${id}`).innerHTML;
  app.classList.remove("page-fade");
  requestAnimationFrame(() => app.classList.add("page-fade"));
}

function renderHome() {
  renderTemplate("homeTemplate");
  document.querySelector("[data-featured]").innerHTML = sortedVideos(videos.filter((video) => video.featured)).slice(0, 4).map(videoCard).join("");
  document.querySelector("[data-latest]").innerHTML = sortedVideos().slice(0, 3).map(videoCard).join("");
  document.querySelector("[data-categories]").innerHTML = categories.map(categoryCard).join("");
}

function renderVideos() {
  renderTemplate("videosTemplate");
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  activeCategory = params.get("category") || "All";
  const filterRow = document.querySelector("#filterRow");
  const searchInput = document.querySelector("#searchInput");
  const sortSelect = document.querySelector("#sortSelect");

  filterRow.innerHTML = ["All", ...categories.map((category) => category.name)]
    .map((category) => `<button class="filter-button ${category === activeCategory ? "is-active" : ""}" data-category="${category}">${category}</button>`)
    .join("");

  function updateGallery() {
    const query = searchInput.value.trim().toLowerCase();
    const sort = sortSelect.value;
    const filtered = sortedVideos(videos, sort).filter((video) => {
      const matchesCategory = activeCategory === "All" || video.category === activeCategory;
      const haystack = `${video.title} ${video.description} ${video.category} ${video.content}`.toLowerCase();
      return matchesCategory && haystack.includes(query);
    });
    document.querySelector("#galleryGrid").innerHTML = filtered.map(videoCard).join("");
    document.querySelector("#emptyState").hidden = filtered.length > 0;
    revealInView();
  }

  filterRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filterRow.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("is-active", item === button));
    updateGallery();
  });

  searchInput.addEventListener("input", updateGallery);
  sortSelect.addEventListener("change", updateGallery);
  updateGallery();
}

function getEmbeddableVideoUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = url.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      const shortsMatch = url.pathname.match(/^\/shorts\/([^/?]+)/);
      if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
      const embedMatch = url.pathname.match(/^\/embed\/([^/?]+)/);
      if (embedMatch) return `https://www.youtube.com/embed/${embedMatch[1]}`;
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part));
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch (error) {
    return null;
  }

  return null;
}

function videoEmbed(video) {
  const url = video.video_url;
  const embedUrl = getEmbeddableVideoUrl(url);
  if (embedUrl) {
    return `<iframe src="${escapeHtml(embedUrl)}" title="${escapeHtml(video.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  }
  return `<video controls preload="metadata" poster="${escapeHtml(video.thumbnail_url)}"><source src="${escapeHtml(url)}" type="video/mp4" /></video>`;
}

function renderDetail(id) {
  const video = videos.find((item) => item.id === id) || videos[0];
  renderTemplate("detailTemplate");
  const related = sortedVideos(videos.filter((item) => item.category === video.category && item.id !== video.id)).slice(0, 3);
  document.querySelector("#detailPage").innerHTML = `
    <div class="detail-shell reveal">
      <div class="video-player">${videoEmbed(video)}</div>
      <div class="detail-header">
        <div>
          <p class="eyebrow">${escapeHtml(video.category)}</p>
          <h1>${escapeHtml(video.title)}</h1>
        </div>
        <div class="meta">
          <span>${formatDate(video.date)}</span>
          ${video.featured ? '<span class="pill">Featured</span>' : ""}
        </div>
      </div>
      <article class="article">
        ${escapeHtml(video.content).split("\n").filter(Boolean).map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </article>
      ${Array.isArray(video.gallery) && video.gallery.length ? `<div class="photo-strip">${video.gallery.map((image) => `<img loading="lazy" src="${escapeHtml(image)}" alt="${escapeHtml(video.title)} still" />`).join("")}</div>` : ""}
      ${related.length ? `
        <section>
          <div class="section-heading">
            <p class="eyebrow">Related Videos</p>
            <h2>More from ${escapeHtml(video.category)}</h2>
          </div>
          <div class="video-grid">${related.map(videoCard).join("")}</div>
        </section>
      ` : ""}
    </div>
  `;
  updateMeta(`${video.title} | Moments with Søren`, video.description, video.thumbnail_url);
}

function renderCategories() {
  renderTemplate("categoriesTemplate");
  document.querySelector("[data-categories]").innerHTML = categories.map(categoryCard).join("");
}

function renderAbout() {
  renderTemplate("aboutTemplate");
  document.querySelector("#timeline").innerHTML = timeline.map(([year, text]) => `
    <div class="timeline-item reveal">
      <time>${year}</time>
      <h3>${escapeHtml(text.split(".")[0])}</h3>
      <p>${escapeHtml(text)}</p>
    </div>
  `).join("");
}

function renderAdminLogin() {
  renderTemplate("adminLoginTemplate");
  const form = document.querySelector("#adminLoginForm");
  const error = document.querySelector("#loginError");
  const username = document.querySelector("#adminUsername");
  const password = document.querySelector("#adminPassword");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const hasAccess = username.value.trim() === adminCredentials.username && password.value === adminCredentials.password;
    if (!hasAccess) {
      error.hidden = false;
      password.value = "";
      password.focus();
      return;
    }
    setAdminAuthenticated(true);
    renderAdmin();
    updateNavigation();
    revealInView();
  });

  username.focus();
}

function renderAdmin() {
  renderTemplate("adminTemplate");
  const form = document.querySelector("#videoForm");
  const categorySelect = document.querySelector("#category");
  categorySelect.innerHTML = categories.map((category) => `<option>${category.name}</option>`).join("");
  document.querySelector("#adminStatus").textContent = supabaseEnabled
    ? "Connected to Supabase REST API. Admin changes will be saved to the videos table."
    : "Using local browser storage until Supabase is configured.";

  function refreshAdminList() {
    document.querySelector("#adminVideos").innerHTML = sortedVideos().map((video) => `
      <div class="admin-video-row">
        <img loading="lazy" src="${escapeHtml(video.thumbnail_url)}" alt="" />
        <div>
          <strong>${escapeHtml(video.title)}</strong>
          <p>${formatDate(video.date)} · ${escapeHtml(video.category)}${video.featured ? " · Featured" : ""}</p>
        </div>
        <div class="row-actions">
          <button class="icon-button" data-edit="${video.id}" title="Edit">Edit</button>
          <button class="icon-button" data-delete="${video.id}" title="Delete">Del</button>
        </div>
      </div>
    `).join("");
  }

  function clearForm() {
    form.reset();
    document.querySelector("#videoId").value = "";
    document.querySelector("#date").valueAsDate = new Date();
  }

  async function saveVideo(video) {
    if (supabaseEnabled) {
      if (video.id && videos.some((item) => item.id === video.id)) {
        await supabaseRequest(`?id=eq.${encodeURIComponent(video.id)}`, { method: "PATCH", body: JSON.stringify(video) });
      } else {
        await supabaseRequest("", { method: "POST", body: JSON.stringify(video) });
      }
      await loadVideos();
    } else {
      const index = videos.findIndex((item) => item.id === video.id);
      if (index >= 0) videos[index] = video;
      else videos.unshift(video);
      persistLocalVideos();
    }
  }

  async function deleteVideo(id) {
    if (supabaseEnabled) {
      await supabaseRequest(`?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadVideos();
    } else {
      videos = videos.filter((video) => video.id !== id);
      persistLocalVideos();
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = document.querySelector("#title").value.trim();
    const existingId = document.querySelector("#videoId").value;
    const video = {
      id: existingId || slugify(title),
      title,
      description: document.querySelector("#description").value.trim(),
      content: document.querySelector("#content").value.trim(),
      date: document.querySelector("#date").value,
      category: document.querySelector("#category").value,
      thumbnail_url: document.querySelector("#thumbnail_url").value.trim(),
      video_url: document.querySelector("#video_url").value.trim(),
      featured: document.querySelector("#featured").checked
    };
    await saveVideo(video);
    clearForm();
    refreshAdminList();
  });

  document.querySelector("#adminVideos").addEventListener("click", async (event) => {
    const editId = event.target.dataset.edit;
    const deleteId = event.target.dataset.delete;
    if (editId) {
      const video = videos.find((item) => item.id === editId);
      Object.entries(video).forEach(([key, value]) => {
        const field = document.querySelector(`#${key}`);
        if (!field) return;
        if (field.type === "checkbox") field.checked = Boolean(value);
        else field.value = value;
      });
      document.querySelector("#videoId").value = video.id;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (deleteId && confirm("Delete this video?")) {
      await deleteVideo(deleteId);
      refreshAdminList();
    }
  });

  document.querySelector("#resetForm").addEventListener("click", clearForm);
  document.querySelector("#adminLogout").addEventListener("click", () => {
    setAdminAuthenticated(false);
    renderAdminLogin();
    revealInView();
  });
  clearForm();
  refreshAdminList();
}

function updateMeta(title, description, image) {
  document.title = title;
  setMeta("description", description);
  setMeta("og:title", title, true);
  setMeta("og:description", description, true);
  if (image) setMeta("og:image", image, true);
}

function setMeta(name, content, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(property ? "property" : "name", name);
    document.head.append(tag);
  }
  tag.setAttribute("content", content);
}

function updateNavigation() {
  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href").replace("#", "") === activeRoute);
  });
  siteNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function revealInView() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function generateSitemap() {
  const base = `${location.origin}${location.pathname}`;
  const urls = ["#home", "#videos", "#categories", "#about", ...videos.map((video) => `#video/${video.id}`)]
    .map((path) => `  <url><loc>${base}${path}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
  const blob = new Blob([xml], { type: "application/xml" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "sitemap.xml";
  link.click();
  URL.revokeObjectURL(link.href);
}

function route() {
  const hash = location.hash.replace("#", "") || "home";
  const [path] = hash.split("?");
  const [routeName, id] = path.split("/");
  activeRoute = routeName;
  updateMeta(
    "Moments with Søren | Cinematic Personal Video Journal",
    "Documenting life through video. Travel, drone footage, ski trips, family moments, and personal adventures.",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
  );

  if (routeName === "videos") renderVideos();
  else if (routeName === "video") renderDetail(id);
  else if (routeName === "categories") renderCategories();
  else if (routeName === "about") renderAbout();
  else if (routeName === "admin") {
    if (isAdminAuthenticated()) renderAdmin();
    else renderAdminLogin();
  }
  else renderHome();

  updateNavigation();
  revealInView();
  app.focus({ preventScroll: true });
  if (!location.hash.includes("featured")) window.scrollTo({ top: 0, behavior: "auto" });
}

window.addEventListener("hashchange", route);
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

document.querySelector("#sitemapLink").addEventListener("click", (event) => {
  event.preventDefault();
  generateSitemap();
});

async function init() {
  await loadVideos();
  route();
  setTimeout(() => loader.classList.add("is-hidden"), 450);
}

init();
