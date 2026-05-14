const mainBtn = document.getElementById("mainCommentBtn");
const mainCommentBox = document.getElementById("mainCommentBox");

let visible = false;

mainBtn.addEventListener("click", () => {

  visible = !visible;

  if (visible) {

    mainCommentBox.classList.remove("hidden");

    mainBtn.innerText =
      "관점 교차 댓글 보기 ON";

  } else {

    mainCommentBox.classList.add("hidden");

    mainBtn.innerText =
      "관점 교차 댓글 보기 OFF";

  }

});


// 추천 영상 댓글 토글

function toggleComments(id) {

  const box = document.getElementById(id);

  box.classList.toggle("hidden");

}


// 구독 버튼 기능

const subscribeBtn =
  document.getElementById("subscribeBtn");

let subscribed = false;

subscribeBtn.addEventListener("click", () => {

  subscribed = !subscribed;

  if (subscribed) {

    subscribeBtn.innerText = "구독됨";

    subscribeBtn.style.background = "gray";
    subscribeBtn.style.color = "white";

  } else {

    subscribeBtn.innerText = "구독";

    subscribeBtn.style.background = "white";
    subscribeBtn.style.color = "black";

  }

});
