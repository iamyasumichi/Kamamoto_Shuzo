document.addEventListener("DOMContentLoaded", function () {
   // .father クラスの要素を監視対象とする
   const elements = document.querySelectorAll(".father,.son");

   const observer = new IntersectionObserver(
      (entries) => {
         entries.forEach((entry) => {
            // 要素がビューポート（画面）に入ったら
            if (entry.isIntersecting) {
               entry.target.classList.add("is-active");
               // 一度実行したら監視を終了する
               observer.unobserve(entry.target);
            }
         });
      },
      {
         // 画面のどこまで要素が見えたらトリガーするか
         threshold: 0.1,
      }
   );

   // すべての対象要素を監視する
   elements.forEach((element) => {
      observer.observe(element);
   });
});
