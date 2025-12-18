let user = JSON.parse(localStorage.getItem("user"));

function login() {
    const email = document.getElementById("email").value;

    fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
    })
        .then(res => res.json())
        .then(data => {
            localStorage.setItem("user", JSON.stringify(data));
            alert("تم تسجيل الدخول");
        });
}

function loadPosts() {
    fetch("/posts")
        .then(res => res.json())
        .then(posts => {
            const div = document.getElementById("posts");
            div.innerHTML = "";

            posts.forEach(p => {
                div.innerHTML += `
          <div>
            <b>${p.email || "مجهول"}</b><br>
            ${p.content}<br>
            السعر: ${p.price}<br>
            النوع: ${p.type}
            <hr>
          </div>
        `;
            });
        });
}

function addPost() {
    if (!user) return alert("سجّل الدخول أولاً");

    const content = document.getElementById("content").value;
    const price = document.getElementById("price").value;
    const type = document.getElementById("type").value;

    fetch("/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            content,
            price,
            type,
            user_id: user.id
        })
    }).then(() => loadPosts());
}

loadPosts();
