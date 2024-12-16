// 게시글을 저장할 로컬 변수
let posts = [];

// 게시글을 보여주는 함수
function displayPosts() {
    const postsContainer = document.getElementById('posts');
    postsContainer.innerHTML = ''; // 이전에 보여준 게시글을 클리어
    posts.forEach((post) => {
        const postElement = document.createElement('div');
        postElement.classList.add('post');
        postElement.innerHTML = `
            <h3 id="title-${post.id}">${post.title}</h3>
            <p id="body-${post.id}">${post.body}</p>
            <button onclick="deletePost(${post.id})">Delete</button>
            <button onclick="startEditPost(${post.id})">Edit</button>
        `;
        postsContainer.appendChild(postElement);
    });
}

// JSONPlaceholder API에서 게시글 가져오기
function fetchPosts() {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response) => response.json())
        .then((data) => {
            posts = data.slice(0, 10); // 처음 10개의 게시글만 가져오기
            displayPosts();
        })
        .catch((error) => console.error('Error fetching posts:', error));
}

// 게시글 삭제 함수
function deletePost(id) {
    posts = posts.filter((post) => post.id !== id);
    // 매개변수로 전달받은 id와 같지 않은 게시글만 배열에 남김.
    console.log(posts);

    displayPosts();
}

// 게시글 수정을 시작하는 함수
function startEditPost(id) {
    const post = posts.find((post) => post.id === id);
    if (!post) return;

    const titleElement = document.getElementById(`title-${id}`);
    const bodyElement = document.getElementById(`body-${id}`);

    titleElement.innerHTML = `<input type="text" id="edit-title-${id}" value="${post.title}">`;
    bodyElement.innerHTML = `<textarea id="edit-body-${id}">${post.body}</textarea>`;

    const editButton = document.querySelector(
        `button[onclick="startEditPost(${id})"]`
    );
    editButton.textContent = 'Save';
    editButton.setAttribute('onclick', `saveEditPost(${id})`);
}

// 수정한 게시글을 저장하는 함수
function saveEditPost(id) {
    const editedTitle = document.getElementById(`edit-title-${id}`).value;
    const editedBody = document.getElementById(`edit-body-${id}`).value;

    const postIndex = posts.findIndex((post) => post.id === id);
    if (postIndex > -1) {
        posts[postIndex].title = editedTitle;
        posts[postIndex].body = editedBody;
        displayPosts();
    }

    console.log(posts);
}

// "Load Posts" 버튼에 이벤트 리스너 추가
document.getElementById('fetchPosts').addEventListener('click', fetchPosts);
