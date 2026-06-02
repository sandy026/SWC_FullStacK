const feed = document.querySelector("#feed");
const loader = document.querySelector("#loader");
const endMessage = document.querySelector("#endMessage");
const postCount = document.querySelector("#postCount");

const pageSize = 6;
const maxPosts = 36;
let currentPage = 0;
let isLoading = false;
let loadedPosts = 0;

function createPost(index) {
  const post = document.createElement("article");
  post.className = "post-card";

  post.innerHTML = `
    <div class="avatar">${index}</div>
    <div>
      <p class="post-meta">Feed update ${index} - just now</p>
      <h2>Recommended post ${index}</h2>
      <p>This card was generated dynamically as the scroll position moved near the bottom of the page.</p>
      <div class="post-actions" aria-label="Post topics">
        <span>Insights</span>
        <span>Product</span>
        <span>Network</span>
      </div>
    </div>
  `;

  return post;
}

function updateCount() {
  postCount.textContent = `${loadedPosts} posts loaded`;
}

function renderPosts(posts) {
  const fragment = document.createDocumentFragment();
  posts.forEach((postIndex) => fragment.appendChild(createPost(postIndex)));
  feed.appendChild(fragment);
  loadedPosts += posts.length;
  updateCount();
}

function fetchPosts() {
  if (isLoading || loadedPosts >= maxPosts) return;

  isLoading = true;
  loader.hidden = false;

  setTimeout(() => {
    const start = currentPage * pageSize + 1;
    const remaining = maxPosts - loadedPosts;
    const amount = Math.min(pageSize, remaining);
    const posts = Array.from({ length: amount }, (_, index) => start + index);

    renderPosts(posts);
    currentPage += 1;
    isLoading = false;
    loader.hidden = true;
    endMessage.hidden = loadedPosts < maxPosts;
  }, 800);
}

function handleScroll() {
  const distanceFromBottom = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;

  if (distanceFromBottom < 220) {
    fetchPosts();
  }
}

window.addEventListener("scroll", handleScroll);

fetchPosts();
