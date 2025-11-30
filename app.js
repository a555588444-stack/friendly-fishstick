const API_BASE = "https://4m2-api.deno.dev";
let currentUser = localStorage.getItem("4m2_user") || null;
let posts = [];

// تحميل المنشورات
async function loadPosts() {
  try {
    const res = await fetch(`${API_BASE}/posts`);
    posts = await res.json();
    renderPosts();
    updateStats();
  } catch (e) {
    console.error("خطأ في تحميل المنشورات");
  }
}

// عرض المنشورات
function renderPosts() {
  const postsContainer = document.getElementById("postsContainer");
  const videosContainer = document.getElementById("videosContainer");
  postsContainer.innerHTML = "";
  videosContainer.innerHTML = "";

  posts.forEach(post => {
    const card = createPostCard(post);
    if (post.type === "video") {
      videosContainer.appendChild(card);
    } else {
      postsContainer.appendChild(card);
    }
  });
}

function createPostCard(post) {
  const card = document.createElement("div");
  card.className = "post-card";
  card.innerHTML = `
    <div class="post-header">
      <div class="user-info">
        <div class="avatar">${post.user[0]}</div>
        <div>
          <h4>${post.user}</h4>
          <span>${new Date(post.date).toLocaleString('ar-EG')}</span>
        </div>
      </div>
    </div>
    ${post.type === 'video' 
      ? `<video src="${post.url}" controls class="post-media"></video>`
      : `<img src="${post.url}" class="post-media" alt="${post.title}">`
    }
    <div class="post-content">
      <h3>${post.title}</h3>
      ${post.desc ? `<p>${post.desc}</p>` : ''}
      <div class="post-actions">
        <button onclick="addComment('${post.id}', this)">تعليق</button>
      </div>
    </div>
  `;
  return card;
}

// باقي الكود الطويل جدًا...