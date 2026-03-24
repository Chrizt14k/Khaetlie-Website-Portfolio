//hide the loader overlay once the page is done loading
window.addEventListener('load', function(){
    var loaderOverlay = document.getElementById('loader-overlay');

setTimeout(function() {
    loaderOverlay.style.display = 'none';
}, 1000); 
});

//intersection observer for the #para2 animation
function handleIntersection(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            var para2 = document.getElementById('para2');
            var newDom = '';
            var animationDelay = 3;

        //using the spans, separawte the text in #para2
            for (let i = 0; i < para2.innerText.length; i++) {
                newDom += '<span class="char">' + (para2.innerText[i] == ' ' ? '&nbsp;' : para2.innerText[i]) + '</span>';
            }

            para2.innerHTML = newDom;
            var length = para2.children.length;

            for (let i = 0; i < length; i++) {
                para2.children[i].style['animation-delay'] = animationDelay * i + 'ms';
            }
            observer.disconnect();
        }
    });
}

//#para2 intersection observer
var observer = new IntersectionObserver(handleIntersection, { threshold: 0.5 });

var target = document.getElementById('para2');
observer.observe(target);

//DOMContentLoaded event listener
document.addEventListener("DOMContentLoaded", function() {
        function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn .5s ease-in-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }

    var observer = new IntersectionObserver(handleIntersection, { threshold: 0.5 });

    document.querySelectorAll('.hr3').forEach(element => {
        observer.observe(element);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.build, .idk, .twine, .rgb');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                //the animate triggers the animations
                entry.target.classList.add('animate');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 
    });

    elements.forEach(element => {
        observer.observe(element);
    });
});
