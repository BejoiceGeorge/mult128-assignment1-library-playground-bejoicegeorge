/* SECTION 1 – IMAGE MOVEMENT */
let x = 0;
let y = 0;

function updateImage() {
  $('#move-image').css('transform', `translate(${x}px, ${y}px)`);
}

$('#up').click(() => { y -= 20; updateImage(); });
$('#down').click(() => { y += 20; updateImage(); });
$('#left').click(() => { x -= 20; updateImage(); });
$('#right').click(() => { x += 20; updateImage(); });
$('#reset').click(() => { x = 0; y = 0; updateImage(); });

/* SECTION 2 – TRIVIA */
$('.answer').click(function () {
  if ($(this).data('correct')) {
    $('#result').text('Correct! Saskatoon is the biggest city in Saskatchewan.')
               .css('color', 'green');
  } else {
    $('#result').text('Try again!')
               .css('color', 'red');
  }
});

/* SECTION 3 – SCROLL ANIMATION (FIXED & RELIABLE) */
let animated = false;

function scrollAnimation() {
  if (animated) return;

  const sectionTop = $('#scroll-section').offset().top;
  const windowBottom = $(window).scrollTop() + $(window).height();

  if (windowBottom > sectionTop + 100) {
    $('#scroll-image')
      .css('opacity', '1')
      .addClass('animate__animated animate__slideInLeft');

    animated = true;
  }
}

$(window).on('scroll', scrollAnimation);
scrollAnimation(); // runs on page load too

/* SECTION 4 – STORY */
$('#downtown').click(() => {
  $('#story').text('You head downtown and enjoy the city lights and busy streets.');
});

$('#park').click(() => {
  $('#story').text('You relax in the park, enjoying fresh air and quiet surroundings.');
});

$('#home').click(() => {
  $('#story').text('You decide to go home and rest after a long day.');
});