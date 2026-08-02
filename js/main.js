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
    
    // Initialize 3D Graphics
    function init3DScene() {
        const canvas3d = document.getElementById('canvas-3d');
        if (!canvas3d) return;

        // Three.js Scene Setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8f9fa);
        
        const camera = new THREE.PerspectiveCamera(
            75,
            canvas3d.clientWidth / canvas3d.clientHeight,
            0.1,
            1000
        );
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(canvas3d.clientWidth, canvas3d.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        canvas3d.appendChild(renderer.domElement);

        // Create 3D Objects
        const geometries = [];
        const materials = [];
        const meshes = [];

        // Create multiple rotating cubes/shapes for visual effect
        const colors = [0x6244C5, 0xFFC448, 0x7C3AED, 0x06B6D4];
        
        for (let i = 0; i < 5; i++) {
            const geometry = new THREE.OctahedronGeometry(0.8, 2);
            const material = new THREE.MeshPhongMaterial({
                color: colors[i % colors.length],
                emissive: colors[i % colors.length],
                emissiveIntensity: 0.3,
                wireframe: Math.random() > 0.5
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.x = (Math.random() - 0.5) * 8;
            mesh.position.y = (Math.random() - 0.5) * 6;
            mesh.position.z = (Math.random() - 0.5) * 5;
            mesh.rotation.x = Math.random() * Math.PI;
            mesh.rotation.y = Math.random() * Math.PI;
            
            scene.add(mesh);
            meshes.push(mesh);
        }

        // Add Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0x6244C5, 1);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);

        const pointLight2 = new THREE.PointLight(0xFFC448, 0.5);
        pointLight2.position.set(-5, -5, 5);
        scene.add(pointLight2);

        // Animation Loop
        function animate() {
            requestAnimationFrame(animate);

            meshes.forEach((mesh, index) => {
                mesh.rotation.x += 0.003 + (index * 0.001);
                mesh.rotation.y += 0.005 - (index * 0.001);
                mesh.position.y += Math.sin(Date.now() * 0.0005 + index) * 0.001;
            });

            renderer.render(scene, camera);
        }
        animate();

        // Handle Window Resize
        window.addEventListener('resize', () => {
            const width = canvas3d.clientWidth;
            const height = canvas3d.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        });
    }

    // Initialize 3D scene on page load
    // legacy init3DScene disabled — using dedicated inline 3D background script that limits visuals to the home hero only
    // window.addEventListener('load', init3DScene);
    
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

    // Navbar visibility: show when scrolled past hero, hide when at top
    (function() {
        const $nav = $('.navbar');
        const heroEl = document.getElementById('home');
        function updateNavbar() {
            const scrollY = window.scrollY || window.pageYOffset;
            const heroHeight = heroEl ? heroEl.offsetHeight : 300;
            // Show navbar when user scrolls beyond the hero area; hide when at the top
            if (scrollY > Math.max(60, heroHeight - 80)) {
                $nav.addClass('show-on-scroll navbar-scrolled');
            } else {
                $nav.removeClass('show-on-scroll navbar-scrolled');
            }
        }
        // initial state
        updateNavbar();
        window.addEventListener('scroll', updateNavbar, {passive:true});
        window.addEventListener('resize', updateNavbar);
    })();

    // Smooth scrolling on the navbar links with GSAP
    $(".navbar-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            gsap.to(window, {
                duration: 1.5,
                scrollTo: {
                    y: $(this.hash),
                    offsetY: 90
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
            typeSpeed: 50,
            backSpeed: 20,
            startDelay: 3000, // show the initial static title for ~3s before typing begins
            backDelay: 3000, // keep each typed string visible for ~3s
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

    // Small responsive particle/dots behind profile image
    function initProfileParticles() {
        try {
            const container = document.getElementById('profile-canvas');
            if (!container) return;
            const heroImageContainer = container.parentElement;
            const profileImg = heroImageContainer ? heroImageContainer.querySelector('.profile-image') : null;
            if (!profileImg) return;

            // Clear any previous content
            container.innerHTML = '';

            const width = Math.max(120, container.clientWidth || profileImg.clientWidth || 200);
            const height = Math.max(120, container.clientHeight || profileImg.clientHeight || 200);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
            camera.position.z = 200;

            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setPixelRatio(window.devicePixelRatio || 1);
            renderer.setSize(width, height);
            renderer.domElement.style.position = 'absolute';
            renderer.domElement.style.top = '0';
            renderer.domElement.style.left = '0';
            renderer.domElement.style.width = '100%';
            renderer.domElement.style.height = '100%';
            renderer.domElement.style.pointerEvents = 'none';
            container.appendChild(renderer.domElement);

            // Create small particle field constrained to image area
            const particleCount = Math.min(120, Math.max(30, Math.floor((width * height) / 2000)));
            const geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            const sizes = new Float32Array(particleCount);

            const imgW = profileImg.clientWidth || width;
            const imgH = profileImg.clientHeight || height;

            for (let i = 0; i < particleCount; i++) {
                // random position within a softened ellipse matching image area
                const rx = (Math.random() - 0.5) * imgW * 0.9;
                const ry = (Math.random() - 0.5) * imgH * 0.9;
                positions[i * 3] = rx;
                positions[i * 3 + 1] = ry;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 60; // slight depth
                sizes[i] = 1 + Math.random() * 2.2;
            }
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

            const material = new THREE.PointsMaterial({ color: 0xffffff, size: Math.max(0.8, Math.min(3, width / 220)), opacity: 0.95, transparent: true });
            const points = new THREE.Points(geometry, material);
            scene.add(points);

            let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
            function onMove(e) {
                const rect = container.getBoundingClientRect();
                mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            }
            heroImageContainer.addEventListener('mousemove', onMove);
            heroImageContainer.addEventListener('touchmove', (e) => { if (e.touches && e.touches[0]) onMove(e.touches[0]); }, { passive: true });

            let animId, t = 0;
            function animate() {
                animId = requestAnimationFrame(animate);
                t += 0.02;
                targetX += (mouseX - targetX) * 0.08;
                targetY += (mouseY - targetY) * 0.08;

                camera.position.x = targetX * 30;
                camera.position.y = -targetY * 20;
                camera.lookAt(scene.position);

                points.rotation.y += 0.002 + targetX * 0.002;
                points.rotation.x = Math.sin(t) * 0.01 + targetY * 0.01;

                renderer.render(scene, camera);
            }
            animate();

            // responsive
            function onResize() {
                const w = container.clientWidth || profileImg.clientWidth || 200;
                const h = container.clientHeight || profileImg.clientHeight || 200;
                renderer.setSize(w, h);
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
            }
            window.addEventListener('resize', onResize);

            // Optional: pause rendering when container not visible in viewport
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!animId) animate();
                    } else {
                        if (animId) { cancelAnimationFrame(animId); animId = null; }
                    }
                });
            }, { threshold: 0.1 });
            observer.observe(container);

        } catch (e) {
            console.warn('Profile particles init failed:', e);
        }
    }

    // initialize the profile particles after DOM ready
    initProfileParticles();

})(jQuery);

