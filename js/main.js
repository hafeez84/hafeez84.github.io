;(function () {

	'use strict';



	var isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
			BlackBerry: function() {
			return navigator.userAgent.match(/BlackBerry/i);
		},
			iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
			Opera: function() {
			return navigator.userAgent.match(/Opera Mini/i);
		},
			Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
			any: function() {
			return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	};

	var getHeight = function() {
		var extraHeight = 0;

		if ( isMobile.any() ) extraHeight = 50;

		setTimeout(function(){
			$('#fh5co-main').stop().animate({
				'height': $('.fh5co-tab-content.active').height() + extraHeight
			});
		}, 200);
	};

//	var pieChart = function() {
//		$('.chart').easyPieChart({
//			scaleColor: false,
//			lineWidth: 10,
//			lineCap: 'butt',
//			barColor: '#17e7a4',
//			trackColor:	"#000000",
//			size: 160,
//			animate: 1000
//		});
//	};

	var tabContainer = function() {
		getHeight();
		$(window).resize(function(){
			getHeight();
		})
	};

	// Switching tabs doesn't load a page, so report it to GoatCounter as an event
	var countTab = function(li) {
		if (window.goatcounter && window.goatcounter.count) {
			window.goatcounter.count({ path: 'tab-' + $(li).find('.menu-text').text().toLowerCase(), event: true });
		}
	};

	var tabClickTrigger = function() {
		$('.fh5co-tab-menu a').on('click', function(event) {
			event.preventDefault();
			var $this = $(this),
				data = $this.data('tab'),
				pie = $this.data('pie');

			// add/remove active class
			$('.fh5co-tab-menu li').removeClass('active');
			$this.closest('li').addClass('active');
			countTab($this.closest('li'));

			$('.fh5co-tab-content.active').addClass('animated fadeOutDown');

			setTimeout(function(){
				$('.fh5co-tab-content.active').removeClass('active animated fadeOutDown fadeInUp');
				$('.fh5co-tab-content[data-content="'+data+'"]').addClass('animated fadeInUp active');
				getHeight();
			}, 500);

//			if ( pie === 'yes' ) {
//				setTimeout(function(){
//					pieChart();
//				}, 800);
//			}

		})
	};

    var touchStartCoords =  {'x':-1, 'y':-1}, // X and Y coordinates on mousedown or touchstart events.
    touchEndCoords = {'x':-1, 'y':-1},// X and Y coordinates on mouseup or touchend events.
    direction = 'undefined',// Swipe direction
    minDistanceXAxis = 100,// Min distance on mousemove or touchmove on the X axis
    maxDistanceYAxis = 100,// Max distance on mousemove or touchmove on the Y axis
    maxAllowedTime = 1000,// Max allowed time between swipeStart and swipeEnd
    startTime = 0,// Time on swipeStart
    elapsedTime = 0,// Elapsed time between swipeStart and swipeEnd
    targetElement = document.getElementById('el');// Element to delegate

    function swipeStart(e) {
      e = e ? e : window.event;
      e = ('changedTouches' in e)?e.changedTouches[0] : e;
      touchStartCoords = {'x':e.pageX, 'y':e.pageY};
      startTime = new Date().getTime();
    }

    function swipeMove(e){
      e = e ? e : window.event;
    }

    function swipeEnd(e) {
      e = e ? e : window.event;
      e = ('changedTouches' in e)?e.changedTouches[0] : e;
      touchEndCoords = {'x':e.pageX - touchStartCoords.x, 'y':e.pageY - touchStartCoords.y};
      elapsedTime = new Date().getTime() - startTime;
      if (elapsedTime <= maxAllowedTime){
        if (Math.abs(touchEndCoords.x) >= minDistanceXAxis && Math.abs(touchEndCoords.y) <= maxDistanceYAxis){
          direction = (touchEndCoords.x < 0)? 'left' : 'right';


            var el, eid;
            for(var i = 1; i != 6; i++){
                el = document.getElementById(i.toString());
                if( el != null){
                    if(el.classList.contains("active")){
                        eid=i;
                        break;
                    }
                }
            }
            var liel, liid;
            for(var i = 6; i != 11; i++){
                liel = document.getElementById(i.toString());
                if(liel != null){
                    if(liel.classList.contains("active")){
                        liid=i;
                        break;
                    }
                }

            }
          switch(direction){
            case 'left':
                  liel.classList.remove("active");
                  if(liid == 10){
                      liid = 5;
                  }
                  document.getElementById((liid+1).toString()).classList.add("active");
                  countTab(document.getElementById((liid+1).toString()));
                  
                  setTimeout(function(){
                      $('.fh5co-tab-content.active').addClass('animated fadeOutDown');
                      el.classList.remove("active", 'animated', 'fadeOutDown', 'fadeInUp');
                      if(eid == 5){
                          eid = 0;
                      }
                      document.getElementById((eid + 1).toString()).classList.add("active", 'fadeInUp', 'animated');
                      getHeight();
                  },500);
                  
                break;
            case 'right':
                  liel.classList.remove("active");
                  if(liid == 6){
                      liid = 10;
                  }else{
                      liid--;
                  }
                  
                  document.getElementById(liid.toString()).classList.add("active");
                  countTab(document.getElementById(liid.toString()));
                  setTimeout(function(){
                      $('.fh5co-tab-content.active').addClass('animated fadeOutDown');
                      el.classList.remove("active", 'animated', 'fadeOutDown', 'fadeInUp');
                      if(eid == 1){
                          eid = 5;
                      }else{
                        eid--;
                      }
                      document.getElementById((eid).toString()).classList.add("active", 'fadeInUp', 'animated');
                      getHeight();
                  }, 500);

                  
                  
                break;
          }
        }
      }
    }

    function addMultipleListeners(el, s, fn) {
      var evts = s.split(' ');
      for (var i=0, iLen=evts.length; i<iLen; i++) {
        el.addEventListener(evts[i], fn, false);
      }
    }

	// Document on load.
	$(function(){
		tabContainer();
		tabClickTrigger();
		// "View resume" button on the profile opens the matching tab
		$('.fh5co-cta a[data-tab]').on('click', function(event) {
			event.preventDefault();
			$('.fh5co-tab-menu a[data-tab="' + $(this).data('tab') + '"]').click();
		});
		// Touch only: with mouse events, selecting text by dragging switched tabs.
		addMultipleListeners(targetElement, 'touchstart', swipeStart);
    addMultipleListeners(targetElement, 'touchmove', swipeMove);
    addMultipleListeners(targetElement, 'touchend', swipeEnd);

	});
}());
