// imges
const comicImges = [
  "/images/4koma001.jpg",
  "/images/4koma002.jpg",
  "/images/4koma003.jpg",
  "/images/4koma004.jpg",
  "/images/4koma005.jpg",
  "/images/4koma006.jpg",
  "/images/4koma007.jpg",
  "/images/4koma008.jpg",
  "/images/4koma009.jpg",
  "/images/4koma010.jpg",
  "/images/4koma011.jpg",
  "/images/4koma012.jpg",
];

const unreadComics = [...comicImges]; // 未読
let readCount = 0; // 読んだ数

// thml要素を取得する
const comicImg = document.getElementById("4koma");
const randomButton = document.getElementById("randomButton");
const count = document.getElementById("count");
const complete = document.getElementById("complete");

// 関数
function showRandomComic() {
  if (unreadComics.length > 0) {
    const randomIndex = Math.floor(Math.random() * unreadComics.length);
    comicImg.src = unreadComics[randomIndex];
    unreadComics.splice(randomIndex, 1);

    readCount++;
    count.textContent = `${readCount}/${comicImges.length}`;

    if (unreadComics.length === 0) {
      complete.style.visibility = "inherit";
    }
  } else {
    const randomIndex = Math.floor(Math.random() * comicImges.length);
    comicImg.src = comicImges[randomIndex];
  }
}

//　イベント
randomButton.addEventListener("click", showRandomComic);

// 初期化
showRandomComic();
