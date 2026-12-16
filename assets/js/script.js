// START FUNCAO RESIZE
function escalaProporcao(largura, altura) {
    var larguraScreen = $(window).width();
    var alturaScreen = $(window).height();
    var proporcaoAltura = (alturaScreen * 100) / altura;
    var proporcaoLargura = (larguraScreen * 100) / largura;
    var proporcao, larguraAltura, larguraAlturaAuto;

    if (proporcaoAltura < proporcaoLargura) {
        larguraAltura = "height";
        larguraAlturaAuto = "width";
        proporcao = proporcaoAltura / 100;
    } else {
        larguraAltura = "width";
        larguraAlturaAuto = "height";
        proporcao = proporcaoLargura / 100;
    }

    return [proporcao, larguraAltura, larguraAlturaAuto];

}

function resizeBodyConteudo() {

    var proporcao1920 = escalaProporcao(1920, 1080)[0];

    $(".wrapper").css({
        "transform": "scale(" + proporcao1920 + ")",
        "transform-origin": "center center"
    });

    if (Number($(window).width()) >= 1920) {
        if ($(window).width() > $(window).height()) {
            $(".centralizar-obj").css({
                "width": ($(window).width() * (16 / 9)),
                "height": "auto",
                "padding-top": "56.25%"
            })
        }
    }
    var proporcao900;

    if ($(window).width() < 992) {
        proporcao900 = escalaProporcao(900, 576)[0];
    } else {
        proporcao900 = 1;
    }
}

$(document).ready(function () {
    resizeBodyConteudo();
    $(window).resize(function () {
        resizeBodyConteudo();
    })
});
// END FUNCAO RESIZE

window.onload = () => {
    Pace.on('done', function () {
        setTimeout(() => {
            $('.loader').fadeOut();
            setTimeout(() => {
                $('.wrapper').fadeIn();
            }, 750);
        }, 750);
    });
}
const audioErro = new Audio('assets/audio/erro.mp3');
const audioAcerto = new Audio('assets/audio/correct.mp3');
audioAcerto.volume = 0.5;
$('.tela:not(.tela-inicial)').hide();
$('.tela-jogo .btn-next').hide();
$('.drag-button:not(.active)').hide();

$('.tela-jogo .btn-next').click(function () {
    $('.tela-jogo').fadeOut();
        setTimeout(() => {
            $('.tela-final').fadeIn();
        }, 750);
})

$('.tela-inicial button').click(function () {
    $(this).parents('.tela').fadeOut();
    setTimeout(() => {
        $(this).parents('.tela').next('.tela').fadeIn();
    }, 750);
});
$('.tela-jogo .modal button').click(function () {
    $('.backdrop').fadeOut();
});
$('.btn-ajuda').click(function () {
    $('.backdrop').fadeIn();
});
$('.tela-final button').click(function () {
    // reiniciar dragula
});

// dragula setup
let containers = [
    document.querySelector('.opcoes-container'),
    document.querySelector('#slot-1'),
    document.querySelector('#slot-2'),
    document.querySelector('#slot-3'),
    document.querySelector('#slot-4'),
    document.querySelector('#slot-5'),
    document.querySelector('#slot-6'),
    document.querySelector('#slot-7'),
    document.querySelector('#slot-8'),
    document.querySelector('#slot-9'),
    document.querySelector('#slot-10'),
    document.querySelector('#slot-11'),
    document.querySelector('#slot-12'),
    document.querySelector('#slot-13'),
    document.querySelector('#slot-14')
]

dragula({
    containers: containers,
    revertOnSpill: true,
    direction: 'vertical',
    accepts: function (el, target, source, sibling) {
        return el.dataset.target == target.id;
    }
}).on('drag', function (el, source) {
    // On mobile this prevents the default page scrolling while dragging an item.
    scrollable = false;
}).on("drop", function (target) {
    scrollable = true;
    target.classList.add('correto');
    target.classList.remove('active');
    if ($('.opcoes-container').children().length == 0) {
        $('.tela-jogo .btn-next').fadeIn();
    } else {
        const nextBtn = document.querySelector('.opcoes-container .drag-button:not(.active)');
        $(nextBtn).fadeIn();
        $(nextBtn).addClass('active');
    }
    audioAcerto.load(); //load the new source
    audioAcerto.play(); //play

}).on("cancel", function () {
    scrollable = true;
    audioErro.load(); //load the new source
    audioErro.play(); //play
});