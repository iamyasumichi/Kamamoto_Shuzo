document.addEventListener("DOMContentLoaded", function () {
   const openingScreen = document.getElementById("opening");

   // 1. ページ読み込み完了後、数秒待つ（例: 2秒）
   const delayTime = 2000; // 2000ミリ秒 = 2秒

   // 2. 指定時間後にフェードアウトを開始
   setTimeout(function () {
      // CSSのフェードアウトクラスを追加
      openingScreen.classList.add("fade-out");
   }, delayTime);

   // 3. (オプション) アニメーション終了後、完全に要素をDOMから削除または非表示に
   const animationDuration = 1500; // CSSのtransition時間と同じ（1.5秒）
   setTimeout(function () {
      // 完全にDOMから削除する場合
      // openingScreen.remove();
      // または display: none; で隠す場合
      // openingScreen.style.display = 'none';
      // 今回はCSSの visibility: hidden; で十分なので、特に何もしなくてもOK
   }, delayTime + animationDuration);
});
