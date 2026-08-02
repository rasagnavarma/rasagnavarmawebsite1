(function ($) {
    "use strict";

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    // Spline 3D Graphics already loaded via iframe
    // Hide Spline branding and UI elements from all iframes
    function hideSplineBranding() {
        const iframeIds = ['#spline-iframe', '.spline-background iframe'];
        
        iframeIds.forEach(id => {
            const iframes = document.querySelectorAll(id);
            iframes.forEach(iframe => {
                try {
                    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                    if (iframeDoc) {
                        // Hide all elements with "spline", "branding", "logo", "watermark", "credit" in class or id
                        const elements = iframeDoc.querySelectorAll('[class*="spline"], [id*="spline"], [class*="branding"], [class*="logo"], [class*="watermark"], [class*="credit"], [class*="built"], [class*="by"]');
                        elements.forEach(el => {
                            el.style.display = 'none !important';
                            el.style.visibility = 'hidden !important';
                            el.style.opacity = '0 !important';
                        });
                        
                        // Hide any text containing "Built by" or "Spline"
                        const allElements = iframeDoc.querySelectorAll('*');
                        allElements.forEach(el => {
                            const text = el.textContent || '';
                            if (text.includes('Built by') || text.includes('Spline') || text.includes('built by')) {
                                el.style.display = 'none !important';
                                el.style.visibility = 'hidden !important';
                                el.style.opacity = '0 !important';
                                el.style.height = '0 !important';
                                el.style.width = '0 !important';
                            }
                        });
                        
                        // Hide all SVG and image elements that might be logos
                        const svgs = iframeDoc.querySelectorAll('svg, img, [role="img"]');
                        svgs.forEach(el => {
                            const alt = el.getAttribute('alt') || '';
                            const title = el.getAttribute('title') || '';
                            if (alt.includes('Spline') || alt.includes('logo') || title.includes('Spline') || title.includes('logo')) {
                                el.style.display = 'none !important';
                            }
                        });
                        
                        // Hide any button or link with "Built by"
                        const buttons = iframeDoc.querySelectorAll('button, a, [role="button"]');
                        buttons.forEach(el => {
                            if (el.textContent && el.textContent.includes('Built by')) {
                                el.style.display = 'none !important';
                                el.style.visibility = 'hidden !important';
                            }
                        });
                    }
                } catch (e) {
                    // Cross-origin iframe - cannot access directly
                }
            });
        });
    }
    
    // Run multiple times to ensure branding is hidden
    setTimeout(hideSplineBranding, 500);
    setTimeout(hideSplineBranding, 1500);
    setTimeout(hideSplineBranding, 3000);
    setTimeout(hideSplineBranding, 5000);
    setInterval(hideSplineBranding, 10000);
    
        
    // Initiate the wowjs
    new WOW().init();

    // Add GSAP Scroll Animations
    gsap.utils.toArray('section').forEach((section) => {
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top center',
                end: 'bottom center',
                onEnter: () => section.classList.add('visible'),
                onLeaveBack: () => section.classList.remove('visible'),
                markers: false
            }
        });
    });

    // Navbar on scrolling
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.navbar').fadeIn('slow').css('display', 'flex');
        } else {
            $('.navbar').fadeOut('slow').css('display', 'none');
        }
    });

    // Smooth scrolling on the navbar links with GSAP
    $(".navbar-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            gsap.to(window, {
                duration: 1.5,
                scrollTo: {
                    y: $(this.hash),
                    offsetY: 45
                },
                ease: "power3.inOut"
            });
            
            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }
        }
    });
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        gsap.to(window, {
            duration: 1.5,
            scrollTo: 0,
            ease: "power3.inOut"
        });
        return false;
    });
    

    // Typed Initiate
    if ($('.typed-text-output').length == 1) {
        var typed_strings = $('.typed-text').text();
        var typed = new Typed('.typed-text-output', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }


    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })
    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: true,
        loop: true,
    });

    // Add scroll-to plugin for GSAP
    gsap.registerPlugin(ScrollToPlugin);

    // Parallax Effect on Scroll
    gsap.utils.toArray('.wow').forEach((element) => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1,
                markers: false
            },
            y: -50,
            opacity: 1,
            duration: 1
        });
    });

    // Enhanced scroll-based animations for profile image
    gsap.to('.profile-image', {
        scrollTrigger: {
            trigger: '.profile-image',
            start: 'top center',
            end: 'center center',
            scrub: 1,
            markers: false
        },
        rotation: 5,
        scale: 1.05,
        duration: 1
    });

    // Scroll pop-out effect for hero title
    window.addEventListener('scroll', function() {
        const heroSection = document.querySelector('.hero-section');
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        
        if (heroSection && heroTitle && heroSubtitle) {
            const scrollY = window.scrollY;
            const heroHeight = heroSection.offsetHeight;
            const progress = Math.min(scrollY / (heroHeight * 0.5), 1);
            
            if (progress > 0.2) {
                const scale = 1 + (progress * 0.8);
                const translateY = -150 * progress;
                const opacity = Math.max(1 - (progress * 0.5), 0);
                
                heroTitle.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                heroTitle.style.opacity = opacity;
                
                heroSubtitle.style.transform = `scale(${1 + (progress * 0.5)}) translateY(${-120 * progress}px)`;
                heroSubtitle.style.opacity = Math.max(1 - (progress * 0.6), 0);
            }
        }
    });

    
})(jQuery);

