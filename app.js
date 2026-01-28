$(document).ready(function(){

   

    $(window).scroll(function(){

        if(this.scrollY > 200){
            $('.navbar').addClass("sticky");
            }else{
                $('.navbar').removeClass("sticky");
                }

          // Scrolling Button Btn
          if(this.scrollY >500){
            $('.scroll-up-btn').addClass("show");
            }else{
            $('.scroll-up-btn').removeClass("show");
            }   
    });

    var typed = new Typed(".typing-1",{
        strings: [
            // "YouTuber", "Developer", "Blogger",
            // "Designer", "Freelancer"
            "Developer", 
            "Designer", 
        ],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
    var typed = new Typed(".typing-2",{
        strings: [
            // "YouTuber", "Developer", "Blogger",
            // "Designer", "Freelancer"
            "Developer", 
            "Designer", 
        ],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    //slide-up script
    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop:0});
    });

    // owl carousel animation
    $('.carousel').owlCarousel({
        margin: 20,
        loop:true,
        navigation:true,
        autoplay: true,
        autoplayTimeOut: 1000,
        autoplayHoverPause: true,

        responsive: {
            0:{
                items:1,
                nav:false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });
 

});

const input = document.getElementById('color-picker');


const rootStyles = getComputedStyle(document.documentElement);
        
// Get the value of --primary-color
const primaryColor = rootStyles.getPropertyValue('--primary-color').trim();

input.value = primaryColor;


// Set the input's value to the primary color
document.getElementById('color-picker').value = primaryColor;
input.addEventListener('change', function(event) {
    const hexColor = event.target.value; // Get the hex color code
    document.documentElement.style.setProperty('--primary-color', hexColor);

    const themeColorMeta = document.getElementById('themeColorMeta');
    const newMeta = document.createElement('meta');
    newMeta.name = 'theme-color';
    newMeta.content = hexColor;
    newMeta.id = 'themeColorMeta'; // Ensure the ID remains for potential future updates

    // Remove the old meta tag
    themeColorMeta.parentNode.removeChild(themeColorMeta);

    // Append the new meta tag to the head
    document.head.appendChild(newMeta);
});

gsap.registerPlugin(ScrollTrigger)
gsap.from(".showcase-img img", { x: 700, opacity:0},"=0.3")
gsap.from(".hire-btn",{ scale: 2})
gsap.to(".hire-btn",{ scale: 1})


const timeline = gsap.timeline({
    defaults: { duration: 1},
    scrollTrigger: {
        trigger: ".about",
        start: "top 50%",
        end:"top 30%",
        scrub:true,
        
        // trigger:"restart reversed restart reversed "
    }})
// timeline.from(".about-img img", {scale: 0,opacity:0.5, rotate:'-90'})
//         .from(".download-csv",{ x: -500 })
//         .to(".download-csv",{ x: 0 })


      








