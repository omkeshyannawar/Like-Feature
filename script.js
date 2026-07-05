const likeBox = document.querySelector(".like");
const likeCount = document.getElementById("like-count");
const heartIcon = document.getElementById("heart-icon");

let count = 0;
let isLiked = false;

likeBox.addEventListener("click", function () {
  if (isLiked === true) {
    count--;
    isLiked = false;
    likeCount.textContent = count;
    heartIcon.classList.remove("liked");
  } else {
    count++;
    isLiked = true;
    likeCount.textContent = count;
    heartIcon.classList.add("liked");
  }
});
