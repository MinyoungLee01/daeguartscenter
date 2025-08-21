$(function () {
    let preScroll = 0;
    let footerOT = $('footer').offset().top
    let windowHeight = $(window).height()
    $(window).resize(function () {
        footerOT = $('.footer').offset().top
        windowHeight = $(window).height()
    })
    let fadePoint = footerOT - windowHeight
    $(window).scroll(() => {
        if ($(window).scrollTop() >= 1) {
            $('header').addClass('shadow')
        } else {
            $('header').removeClass('shadow')
        }
        let currentScroll = $(this).scrollTop();
        if (currentScroll > preScroll) {
            $('header').addClass('up');
            preScroll = currentScroll;
        } else {
            $('header').removeClass('up');
            preScroll = currentScroll;
        }
        if ($(window).scrollTop() >= 500 && $(window).scrollTop() <= fadePoint) {
            $('.gotop').fadeIn()
        } else (
            $('.gotop').fadeOut()
        )
        // if ($(window).scrollTop() >= fadePoint) {
        //     $('.gotop').stop.fadeOut()
        // }
    })
    $('header nav').mouseenter(() => {
        $('header').addClass('down')
    }).mouseleave(() => {
        $('header').removeClass('down')
    })
    $('header .dark-btn').click(() => {
        $('header .dark-btn').toggleClass('on')
        $('*').toggleClass('darkmode')
    })

    $('main .grid .board1 h1').click(function () {
        if (!$(this).hasClass('on')) {
            $('main .grid .board1 h1').removeClass('on');
            $(this).addClass('on');
            $('main .grid .board1 ul ul').fadeOut();
            $(this).siblings().fadeIn()
        }
    })
    $('main .grid .board2 h1').click(function () {
        if (!$(this).hasClass('on')) {
            $('main .grid .board2 h1').removeClass('on');
            $(this).addClass('on');
            $('main .grid .board2 ul ul').fadeOut();
            $(this).siblings().fadeIn()
        }
    })
    $('.gotop').click(function () {
        $('html, body').stop().animate({
            scrollTop: 0
        })
    })
    $('footer .right nav > ul > li > span').click(() => {
        $('footer .right nav > ul > li > ul').slideToggle()
        $('footer .right nav>ul>li span i').toggleClass('down')
    })
    $('footer .right nav > ul > li > ul > li').click(function () {
        $(this).find('ul').slideToggle()
    })
    $('footer .right nav > ul > li > ul > li').trigger("click")
    $('footer .right nav > ul > li > span').trigger("click")
})


var swiper = new Swiper(".homeSwiper", {
    spaceBetween: 0,
    centeredSlides: true,
    loop: true,
    speed: 1500,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
});

var swiper = new Swiper(".homeSwiper2", {
    spaceBetween: 0,
    centeredSlides: true,
    loop: true,
    speed: 1500,
    autoplay: {
        delay: 12000,
        disableOnInteraction: false,
    },
});

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3.5,
    spaceBetween: 75,
    speed: 1500,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});