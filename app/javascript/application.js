// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
//= require jquery3
//= require popper
//= require bootstrap-sprockets

//= require ekko-lightbox.min

$(document).on('click', '[data-toggle="lightbox"]', function(event) {
  event.preventDefault();
  $(this).ekkoLightbox({
    alwaysShowClose: true,
    leftArrow: '<span class="glyphicon glyphicon-chevron-left"></span>',
    rightArrow: '<span class="glyphicon glyphicon-chevron-right"></span>'
  });
});
