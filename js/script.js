// Web Lab Assignment 1 - jQuery + JavaScript
$(document).ready(function () {
  var page = window.location.pathname.split('/').pop() || 'index.html';
  $('nav a').each(function () {
    if ($(this).attr('href') === page) $(this).addClass('active');
  });
  $('.card').hide().fadeIn(600);
});
