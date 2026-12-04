/* ============================================
   BLOG JS - Lucas Frete
   Funcionalidades do blog e artigos
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- Reading progress bar for articles ---
  var progressBar = document.querySelector('.reading-progress');
  var articleContent = document.querySelector('.article__content');

  if (progressBar && articleContent) {
    window.addEventListener('scroll', function () {
      var articleTop = articleContent.offsetTop;
      var articleHeight = articleContent.offsetHeight;
      var scrollPosition = window.scrollY - articleTop + window.innerHeight / 2;
      var progress = Math.min(Math.max((scrollPosition / articleHeight) * 100, 0), 100);
      progressBar.style.width = progress + '%';
    }, { passive: true });
  }

  // --- Share buttons ---
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = this.getAttribute('data-share');
      var url = encodeURIComponent(window.location.href);
      var title = encodeURIComponent(document.title);
      var shareUrl = '';

      switch (type) {
        case 'whatsapp':
          shareUrl = 'https://wa.me/?text=' + title + '%20' + url;
          break;
        case 'facebook':
          shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
          break;
        case 'twitter':
          shareUrl = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title;
          break;
      }

      if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
      }
    });
  });

  // --- Estimated reading time ---
  var readingTimeEl = document.querySelector('.reading-time');
  if (readingTimeEl && articleContent) {
    var text = articleContent.textContent || articleContent.innerText;
    var wordCount = text.split(/\s+/).length;
    var minutes = Math.ceil(wordCount / 200);
    readingTimeEl.textContent = minutes + ' min de leitura';
  }
});
