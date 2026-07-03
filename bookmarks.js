function addBookmark() {
    let url = document.getElementById("bookmarkInput").value.trim();
    if (!url) return;

    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    bookmarks.push(url);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    displayBookmarks();

    document.getElementById("bookmarkInput").value = "";
}

function displayBookmarks() {
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    let list = document.getElementById("bookmarkList");

    list.innerHTML = "";

    bookmarks.forEach((url, index) => {
        let li = document.createElement("li");
        li.innerHTML = `<a href="#" onclick="openBookmark('${url}')">${url}</a> 
            <button class="delete" onclick="deleteBookmark(${index})">❌</button>`;
        list.appendChild(li);
    });
}

function deleteBookmark(index) {
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    bookmarks.splice(index, 1);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    displayBookmarks();
}

function openBookmark(url) {
    window.location.href = url; 
}
function goBack() {
    window.location.href = "home.html";
}
document.addEventListener("DOMContentLoaded", function () {
    displayBookmarks();
});

function createLeaf() {
    const leaf = document.createElement("div");
    leaf.classList.add("leaf");
    leaf.style.left = Math.random() * 100 + "vw";
    leaf.style.animationDuration = Math.random() * 3 + 2 + "s";
    leaf.style.backgroundImage = "url('sakura.png')";
    document.body.appendChild(leaf);

    setTimeout(() => {
        leaf.remove();
    }, 5000);
}

setInterval(createLeaf, 500);
