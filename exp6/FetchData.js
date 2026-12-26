const button = document.getElementById("fetchBtn");
const status = document.getElementById("status");
const postsDiv = document.getElementById("posts");
 
button.addEventListener("click", loadPosts);
 
async function loadPosts() {
    status.textContent = "Loading data...";
    postsDiv.textContent = "";
 
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );
 
        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }
 
        const posts = await response.json();
        status.textContent = "Data fetched successfully!";
 
        posts.forEach(post => {
            const item = document.createElement("div");
            const heading = document.createElement("h3");
            const content = document.createElement("p");
 
            heading.textContent = post.title;
            content.textContent = post.body;
            item.appendChild(heading);
            item.appendChild(content);
            postsDiv.appendChild(item);
        });
    } catch (error) {
        status.textContent = "Unable to fetch data: " + error.message;
    }
}
