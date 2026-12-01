/* AI 시빅해킹 캠프 — 슬라이드 뷰어 (MIT License)
 *
 * 키
 *   → · Space · PageDown · Enter   다음
 *   ← · PageUp · Backspace         이전
 *   Home / End                     처음 / 끝
 *   N                              발표자 노트 보기/숨기기
 *   P                              발표자 창 열기 (노트·타이머, 두 창이 함께 넘어감)
 *   F                              전체 화면
 *
 * 주소 끝의 #3 은 3번째 슬라이드예요. 인쇄(Ctrl/Cmd+P)하면 모든 슬라이드가 한 장씩 나와요.
 */
(function () {
  'use strict';

  var W = 1920, H = 1080;
  var params = new URLSearchParams(location.search);
  var presenter = params.has('presenter');
  var deck = document.getElementById('deck');
  var slides = Array.prototype.slice.call(deck.querySelectorAll(':scope > section'));
  var notesBox = document.getElementById('notes');
  var counter = document.getElementById('counter');
  var timerBox = document.getElementById('timer');
  var current = 0;
  var peer = null;          // 짝이 되는 창 (발표자 창 ↔ 발표 화면)
  var startedAt = null;

  if (presenter) document.body.classList.add('presenter');
  if (presenter && window.opener) peer = window.opener;

  function noteText(i) {
    var aside = slides[i] && slides[i].querySelector('aside');
    return aside ? aside.textContent.trim() : '';
  }

  function fit() {
    var box = document.getElementById('stage-box');
    var bw = box.clientWidth, bh = box.clientHeight;
    var s = Math.min(bw / W, bh / H);
    deck.style.transform = 'translate(' + ((bw - W * s) / 2) + 'px,' + ((bh - H * s) / 2) + 'px) scale(' + s + ')';
  }

  function go(i, fromPeer) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    counter.textContent = (current + 1) + ' / ' + slides.length;
    notesBox.textContent = noteText(current) || '(이 슬라이드에는 노트가 없어요)';
    if (location.hash !== '#' + (current + 1)) history.replaceState(null, '', '#' + (current + 1));
    if (!fromPeer && peer && !peer.closed) peer.postMessage({ deck: 'camp', goto: current }, '*');
  }

  function fromHash() {
    var n = parseInt(location.hash.slice(1), 10);
    return isNaN(n) ? 0 : n - 1;
  }

  function openPresenter() {
    var url = location.href.split('#')[0].split('?')[0] + '?presenter#' + (current + 1);
    peer = window.open(url, 'camp-presenter', 'width=1280,height=800');
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
  }

  function tick() {
    if (!timerBox) return;
    if (startedAt === null) startedAt = Date.now();
    var sec = Math.floor((Date.now() - startedAt) / 1000);
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    timerBox.textContent = h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') { go(current + 1); e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { go(current - 1); e.preventDefault(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'n' || k === 'N') document.body.classList.toggle('show-notes');
    else if (k === 'p' || k === 'P') { if (!presenter) openPresenter(); }
    else if (k === 'f' || k === 'F') toggleFullscreen();
    else if (k === 't' || k === 'T') { startedAt = Date.now(); tick(); }
  });

  document.getElementById('btn-prev').addEventListener('click', function () { go(current - 1); });
  document.getElementById('btn-next').addEventListener('click', function () { go(current + 1); });

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.deck !== 'camp' || typeof d.goto !== 'number') return;
    if (!peer && e.source) peer = e.source;
    go(d.goto, true);
  });

  window.addEventListener('hashchange', function () { go(fromHash()); });
  window.addEventListener('resize', fit);

  slides.forEach(function (s, i) { if (!s.id) s.id = 's' + (i + 1); });
  current = Math.max(0, Math.min(slides.length - 1, fromHash()));
  slides[current].classList.add('active');
  go(current, true);
  fit();
  if (presenter) { tick(); setInterval(tick, 1000); }
})();
