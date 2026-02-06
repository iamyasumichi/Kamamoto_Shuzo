document.addEventListener("DOMContentLoaded", function () {
   const backToTopButton = document.getElementById("backToTop");

   // スクロール時にボタンの表示/非表示を切り替える
   window.addEventListener("scroll", function () {
      // ページトップから100px以上スクロールしたらボタンを表示
      if (window.scrollY > 100) {
         backToTopButton.classList.remove("hidden");
      } else {
         backToTopButton.classList.add("hidden");
      }
   });

   // ボタンをクリックしたとき、ページトップへスムーススクロールする
   backToTopButton.addEventListener("click", function (e) {
      e.preventDefault(); // href="#"による即時移動をキャンセル
      window.scrollTo({
         top: 0,
         behavior: "smooth", // ★滑らかにスクロールする設定
      });
   });
});
