(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* SmoothScroll */
	const lenis = new Lenis({ autoRaf: true, wheelMultiplier: 1.5, touchMultiplier: 1.5 });
	if (typeof ScrollTrigger !== 'undefined') {
		lenis.on('scroll', ScrollTrigger.update);
	}

	/* Preloader Effect */
	$window.on('load', function(){
		$(".preloader").fadeOut(600);
		if (typeof ScrollTrigger !== 'undefined') {
			ScrollTrigger.refresh();
		}
	});

	/* Header scroll backdrop state */
	function syncHeaderScrollState() {
		var scrolled = $window.scrollTop() > 36;
		$("header.main-header .header-sticky").toggleClass("trends-header-scrolled", scrolled);
	}
	syncHeaderScrollState();
	$window.on("scroll", syncHeaderScrollState);

	/* Glassy Collapsible Side Navigation Drawer */
	(function initSideDrawer() {
		var $trigger = $('#trendsMenuTrigger');
		var $drawer = $('#trendsSideDrawer');
		var $backdrop = $('#trendsDrawerBackdrop');
		var $closeBtn = $('#trendsDrawerClose');
		if (!$trigger.length || !$drawer.length) return;

		function setDrawerState(open) {
			$drawer.toggleClass('is-open', open).attr('aria-hidden', open ? 'false' : 'true');
			$backdrop.toggleClass('is-open', open);
			$trigger.attr('aria-expanded', open ? 'true' : 'false');
			$body.toggleClass('trends-drawer-open', open);
			if (open) {
				lenis.stop();
			} else {
				lenis.start();
			}
		}

		$trigger.on('click', function () {
			setDrawerState(!$drawer.hasClass('is-open'));
		});
		$closeBtn.on('click', function () {
			setDrawerState(false);
		});
		$backdrop.on('click', function () {
			setDrawerState(false);
		});
		$(document).on('keydown', function (e) {
			if (e.key === 'Escape' && $drawer.hasClass('is-open')) {
				setDrawerState(false);
			}
		});

		/* Collapsible Services Accordion inside Glassy Drawer */
		$('#trendsServicesCollapseBtn').on('click', function () {
			var $btn = $(this);
			var $panel = $('#trendsServicesSublist');
			var expanded = $panel.toggleClass('is-expanded').hasClass('is-expanded');
			$btn.attr('aria-expanded', expanded ? 'true' : 'false').text(expanded ? '−' : '+');
		});

		$drawer.find('a').on('click', function () {
			setDrawerState(false);
		});
	})();

	if($("a[href='#top']").length){
		$(document).on("click", "a[href='#top']", function() {
			$("html, body").animate({ scrollTop: 0 }, "slow");
			return false;
		});
	}

	/* Hero Image Slider JS */
	const hero_image_slider = new Swiper('.hero-image-slider .swiper', {
		effect: 'fade',
		slidesPerView : 1,
		speed: 1000,
		spaceBetween: 0,
		loop: true,
		autoplay: {
			delay: 4000,
		}
	});
	
	/* Testimonial Slider JS */
	if ($('.testimonial-slider').length) {
		const testimonials_slider = new Swiper('.testimonial-slider .swiper', {
			slidesPerView : 1,
			speed: 1500,
			spaceBetween: 20,
			loop: true,
			autoplay: {
				delay: 3000,
			},
			breakpoints: {
				768:{
					slidesPerView: 1,
				},
				1280:{
					slidesPerView: 2,
				}
			}
		});
	}

	/* Skill Bars */
	$('.skillbar').waypoint(function () {
		$(this.element).find('.count-bar').animate({
			width: $(this.element).data('percent')
		}, 1500);
		this.destroy();
	}, {
		offset: '70%'
	});

	$('.skillbar-vertical').waypoint(function () {
		$(this.element).find('.count-bar-vertical').animate({
			height: $(this.element).data('percent')
		}, 2000);
		this.destroy();
	}, {
		offset: '70%'
	});

	/* Youtube Background Video JS */
	if ($('#youtubevideo').length) {
		var myPlayer = $("#youtubevideo").YTPlayer();
	}

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation */
	if ($('.reveal').length) {
        gsap.registerPlugin(ScrollTrigger);
        let revealContainers = document.querySelectorAll(".reveal");
        revealContainers.forEach((container) => {
            let image = container.querySelector("img");
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, {
                autoAlpha: 1
            });
            tl.from(container, 1, {
                xPercent: -100,
                ease: Power2.out
            });
            tl.from(image, 1, {
                xPercent: 100,
                scale: 1,
                delay: -1,
                ease: Power2.out
            });
        });
    }


	/* Text Effect Animation */
	function initHeadingAnimation() {
		
		if($('.text-effect').length) {
			var textheading = $(".text-effect");

			if(textheading.length === 0) return; gsap.registerPlugin(SplitText); textheading.each(function(index, el) {
				
				el.split = new SplitText(el, { 
					type: "lines,words,chars",
					linesClass: "split-line"
				});
				
				if( $(el).hasClass('text-effect') ){
					gsap.set(el.split.chars, {
						opacity: .3,
						x: "-7",
					});
				}
				el.anim = gsap.to(el.split.chars, {
					scrollTrigger: {
						trigger: el,
						start: "top 92%",
						end: "top 60%",
						markers: false,
						scrub: 1,
					},

					x: "0",
					y: "0",
					opacity: 1,
					duration: .7,
					stagger: 0.2,
				});
				
			});
		}
		
		if ($('.text-anime-style-1').length) {
			let staggerAmount 	= 0.05,
				translateXValue = 0,
				delayValue 		= 0.5,
			   animatedTextElements = document.querySelectorAll('.text-anime-style-1');
			
			animatedTextElements.forEach((element) => {
				let animationSplitText = new SplitText(element, { type: "chars, words" });
					gsap.from(animationSplitText.words, {
					duration: 1,
					delay: delayValue,
					x: 20,
					autoAlpha: 0,
					stagger: staggerAmount,
					scrollTrigger: { trigger: element, start: "top 85%" },
					});
			});		
		}
		
		if ($('.text-anime-style-2').length) {				
			let	 staggerAmount 		= 0.03,
				 translateXValue	= 20,
				 delayValue 		= 0.1,
				 easeType 			= "power2.out",
				 animatedTextElements = document.querySelectorAll('.text-anime-style-2');
			
			animatedTextElements.forEach((element) => {
				let animationSplitText = new SplitText(element, { type: "chars, words" });
					gsap.from(animationSplitText.chars, {
						duration: 1,
						delay: delayValue,
						x: translateXValue,
						autoAlpha: 0,
						stagger: staggerAmount,
						ease: easeType,
						scrollTrigger: { trigger: element, start: "top 85%"},
					});
			});		
		}
		
		if ($('.text-anime-style-3').length) {		
			let	animatedTextElements = document.querySelectorAll('.text-anime-style-3');
			
			 animatedTextElements.forEach((element) => {
				//Reset if needed
				if (element.animation) {
					element.animation.progress(1).kill();
					element.split.revert();
				}

				element.split = new SplitText(element, {
					type: "lines,words,chars",
					linesClass: "split-line",
				});
				gsap.set(element, { perspective: 400 });

				gsap.set(element.split.chars, {
					opacity: 0,
					x: "50",
				});

				element.animation = gsap.to(element.split.chars, {
					scrollTrigger: { trigger: element,	start: "top 90%" },
					x: "0",
					y: "0",
					rotateX: "0",
					opacity: 1,
					duration: 1,
					ease: Back.easeOut,
					stagger: 0.02,
				});
			});		
		}
	}
	
	if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            initHeadingAnimation();
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    } else {
        window.addEventListener("load", function () {
            initHeadingAnimation();
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    }

	
	/* Parallaxie js */
	var $parallaxie = $('.parallaxie');
	if($parallaxie.length && ($window.width() > 1024))
	{
		if ($window.width() > 768) {
			$parallaxie.parallaxie({
				speed: 0.55,
				offset: 0,
			});
		}
	}

	/* Zoom Gallery screenshot */
	$('.gallery-items').magnificPopup({
		delegate: 'a',
		type: 'image',
		closeOnContentClick: false,
		closeBtnInside: false,
		mainClass: 'mfp-with-zoom',
		image: {
			verticalFit: true,
		},
		gallery: {
			enabled: true
		},
		zoom: {
			enabled: true,
			duration: 300, // don't foget to change the duration also in CSS
			opener: function(element) {
			  return element.find('img');
			}
		}
	});

	/* Contact form validation */
	var $contactform = $("#contactForm");
	$contactform.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			submitForm();
		}
	});

	function submitForm(){
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: "form-process.php",
			data: $contactform.serialize(),
			success : function(text){
				if (text === "success"){
					formSuccess();
				} else {
					submitMSG(false,text);
				}
			}
		});
	}

	function formSuccess(){
		$contactform[0].reset();
		submitMSG(true, "Message Sent Successfully!")
	}

	function submitMSG(valid, msg){
		if(valid){
			var msgClasses = "h5 text-success";
		} else {
			var msgClasses = "h5 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Contact form validation end */

	/* Animated Wow Js */	
	new WOW().init();

	/* Popup Video */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}

	/* Scroll-Animated Full-Screen Services Showcase (Scroll Down & Scroll Up One-by-One) */
	(function initServicesShowcase() {
		var showcase = document.querySelector('.trends-services-showcase');
		var stage = document.querySelector('.trends-services-stage');
		if (!showcase || !stage || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

		gsap.registerPlugin(ScrollTrigger);

		var slides = gsap.utils.toArray('.trends-service-slide', stage);
		if (slides.length < 2) return;

		var railThumb = stage.querySelector('.trends-rail-thumb');
		var railTrack = stage.querySelector('.trends-rail-track');
		var counterEl = stage.querySelector('.trends-rail-counter');
		var prevBtn = stage.querySelector('.trends-rail-btn[data-dir="prev"]');
		var nextBtn = stage.querySelector('.trends-rail-btn[data-dir="next"]');
		var currentIndex = 0;

		function pad2(n) {
			return n < 10 ? '0' + n : String(n);
		}

		function updateRail(progress) {
			var clamped = Math.max(0, Math.min(1, progress));
			var idx = Math.round(clamped * (slides.length - 1));
			currentIndex = idx;

			if (railTrack && railThumb) {
				var trackH = railTrack.clientHeight || 150;
				var thumbH = Math.max(22, Math.round(trackH / slides.length));
				railThumb.style.height = thumbH + 'px';
				railThumb.style.transform = 'translateY(' + (clamped * (trackH - thumbH)) + 'px)';
			}
			if (counterEl) {
				counterEl.textContent = pad2(idx + 1) + ' / ' + pad2(slides.length);
			}
			if (prevBtn) prevBtn.disabled = idx <= 0;
			if (nextBtn) nextBtn.disabled = idx >= slides.length - 1;
		}

		// Initial slide setup
		slides.forEach(function (slide, idx) {
			var bg = slide.querySelector('.trends-service-bg');
			var textEls = slide.querySelectorAll('.trends-service-eyebrow, .trends-service-title, .trends-service-desc, .trends-service-cta');
			gsap.set(slide, { zIndex: idx + 1 });

			if (idx === 0) {
				gsap.set(slide, { yPercent: 0, autoAlpha: 1 });
				if (bg) gsap.set(bg, { scale: 1, yPercent: 0 });
				gsap.set(textEls, { y: 0, autoAlpha: 1 });
			} else {
				gsap.set(slide, { yPercent: 100, autoAlpha: 1 });
				if (bg) gsap.set(bg, { scale: 1.09, yPercent: 0 });
				gsap.set(textEls, { y: 32, autoAlpha: 0 });
			}
		});

		updateRail(0);

		var tl = gsap.timeline({
			scrollTrigger: {
				trigger: showcase,
				start: 'top top',
				end: function () {
					return '+=' + ((slides.length - 1) * Math.round(window.innerHeight * 0.92));
				},
				pin: stage,
				scrub: 0.7,
				anticipatePin: 1,
				invalidateOnRefresh: true,
				snap: {
					snapTo: 1 / (slides.length - 1),
					duration: { min: 0.25, max: 0.55 },
					delay: 0.06,
					ease: 'power2.inOut'
				},
				onUpdate: function (self) {
					updateRail(self.progress);
				}
			}
		});

		for (var i = 0; i < slides.length - 1; i++) {
			var currSlide = slides[i];
			var nextSlide = slides[i + 1];
			var currBg = currSlide.querySelector('.trends-service-bg');
			var nextBg = nextSlide.querySelector('.trends-service-bg');
			var currText = currSlide.querySelectorAll('.trends-service-eyebrow, .trends-service-title, .trends-service-desc, .trends-service-cta');
			var nextText = nextSlide.querySelectorAll('.trends-service-eyebrow, .trends-service-title, .trends-service-desc, .trends-service-cta');
			var stepLabel = 'slide-' + (i + 1);

			tl.addLabel(stepLabel)
				.to(currText, { y: -26, autoAlpha: 0, stagger: 0.04, duration: 0.45, ease: 'power2.in' }, stepLabel)
				.to(currSlide, { yPercent: -18, duration: 1, ease: 'power2.inOut' }, stepLabel)
				.to(currBg, { scale: 1.06, duration: 1, ease: 'power2.inOut' }, stepLabel)
				.fromTo(nextSlide, { yPercent: 100 }, { yPercent: 0, duration: 1, ease: 'power2.inOut' }, stepLabel)
				.fromTo(nextBg, { scale: 1.09 }, { scale: 1, duration: 1.05, ease: 'power2.out' }, stepLabel)
				.fromTo(nextText, { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.55, ease: 'power3.out' }, stepLabel + '+=0.42');
		}

		function scrollToSlide(targetIdx) {
			var st = tl.scrollTrigger;
			if (!st) return;
			var clampedIdx = Math.max(0, Math.min(slides.length - 1, targetIdx));
			var targetProgress = clampedIdx / (slides.length - 1);
			var targetY = st.start + targetProgress * (st.end - st.start);
			lenis.scrollTo(targetY, { duration: 0.9 });
		}

		if (prevBtn) {
			prevBtn.addEventListener('click', function () {
				scrollToSlide(currentIndex - 1);
			});
		}
		if (nextBtn) {
			nextBtn.addEventListener('click', function () {
				scrollToSlide(currentIndex + 1);
			});
		}

		ScrollTrigger.refresh();
	})();
	
})(jQuery);