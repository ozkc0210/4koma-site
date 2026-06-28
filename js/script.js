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

// thml要素を取得する
const comicImg = document.getElementById("4koma");
const randomButton = document.getElementById("randomButton");

// 関数
function showRandomComic() {
  const randomIndex = Math.floor(Math.random() * comicImges.length);
  comicImg.src = comicImges[randomIndex];
}

//　イベント
randomButton.addEventListener("click", showRandomComic);

// 初期化
showRandomComic();
