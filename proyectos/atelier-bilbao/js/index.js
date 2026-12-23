 /* preload de la pagina */

$(window).on('load', inicializar);             

function inicializar(){                    

    $('.overlay').fadeOut(1000);

}

/* navegación móvil */

$('.mobile-toggle').click(function() {
    if ($('.main_header').hasClass('open-nav')) {
        $('.main_header').removeClass('open-nav');
    } else {
        $('.main_header').addClass('open-nav');
    }
});

$('.main_header li a').click(function() {
    if ($('.main_header').hasClass('open-nav')) {
        $('.navigation').removeClass('open-nav');
        $('.main_header').removeClass('open-nav');
    }
});

/* scroll secciones */

$('.desplazar').on('click', navegar);       

function navegar(){                                 

    var objetivo = $(this).data('seccion');

    var profundidad = $(objetivo).offset().top -85;

    $('html,body').animate({
        scrollTop: profundidad
    }, 800);

    $('.menu').removeClass('inactivo');
}

/* navegación activa en menú */

var sections = $('section'), nav = $('nav'), nav_height = nav.outerHeight();
 
$(window).on('scroll', function () {
  var cur_pos = $(this).scrollTop();
 
  sections.each(function() {
    var top = $(this).offset().top - nav_height,
        bottom = top + $(this).outerHeight();
 
    if (cur_pos >= top && cur_pos <= bottom) {
      nav.find('a').removeClass('active');
      sections.removeClass('active');
 
      $(this).addClass('active');
      nav.find('a[href="#'+$(this).attr('id')+'"]').addClass('active');
    }
  });
});

/* parallax */

let parallaxElements = document.querySelectorAll('.parallax'), speedVertical = 0, speedHorizontal = 0

document.addEventListener('scroll', apply2DEffects)

function apply2DEffects() {

    parallaxElements.forEach(function (element) {

        if (element.dataset.direction === 'vertical') {
            speedVertical = element.dataset.speed * element.getBoundingClientRect().top
        }
        else {
            speedVertical = 0
        }

        element.style.transform = `translate(${speedHorizontal}px, ${speedVertical}px)`

    })
}

