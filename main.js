document.addEventListener('DOMContentLoaded', function() {
	const fanClubForm = document.getElementById('fan-club-form');
	if (fanClubForm) {
		fanClubForm.addEventListener('submit', function(e) {
			e.preventDefault();

			const name = document.getElementById('name').value;
			const email = document.getElementById('email').value;
			const favoriteCharacter = document.getElementById('favorite-character').value;
			const favoriteTeam = document.getElementById('favorite-team').value;

			if (!name || !email) {
				alert('请填写姓名和邮箱！');
				return;
			}
			// 创建成功消息
			const successMessage = document.createElement('div');
			successMessage.className = 'success-message';
			successMessage.innerHTML = `
                <h4>注册成功！</h4>
                <p>感谢 ${name} 加入排球少年粉丝俱乐部！</p>
                <p>我们已向 ${email} 发送确认邮件。</p>
                ${favoriteCharacter ? `<p>你的本命角色：${document.getElementById('favorite-character').options[document.getElementById('favorite-character').selectedIndex].text}</p>` : ''}
                ${favoriteTeam ? `<p>支持的队伍：${document.getElementById('favorite-team').options[document.getElementById('favorite-team').selectedIndex].text}</p>` : ''}
                <p>请查看您的邮箱确认订阅，开始享受会员福利！</p>
            `;

			fanClubForm.parentNode.insertBefore(successMessage, fanClubForm.nextSibling);

			fanClubForm.reset();

			setTimeout(() => {
				successMessage.remove();
			}, 10000);
		});
	}
	// 角色卡片轮流入场动画
	const characterCards = document.querySelectorAll('.character-card');
	characterCards.forEach((card, index) => {
		card.style.opacity = '0';
		card.style.transform = 'translateY(30px)';

		setTimeout(() => {
			card.style.transition =
				`opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
			card.style.opacity = '1';
			card.style.transform = 'translateY(0)';
		}, 500);
	});
	// 最新资讯动画
	const newsCards = document.querySelectorAll('.news-card');
	newsCards.forEach((card, index) => {
		card.style.opacity = '0';
		card.style.transform = 'translateY(30px)';

		setTimeout(() => {
			card.style.transition =
				`opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
			card.style.opacity = '1';
			card.style.transform = 'translateY(0)';
		}, 800);
	});

	function adjustPathsForPages() {
	
		const currentPath = window.location.pathname;
		const isInPagesFolder = currentPath.includes('/pages/') || currentPath.includes('\\pages\\');
	
		if (!isInPagesFolder) return;
	
	}

	adjustPathsForPages();
});

var slider = document.getElementById('slider');
var slides = slider.querySelector('.slides');
var prev = slider.querySelector('.prev');
var next = slider.querySelector('.next');
var pagination = slider.querySelector('.pagination');
var bullets = pagination.querySelectorAll('span');
var currentSlideElement = document.getElementById('current-slide');
var totalSlidesElement = document.getElementById('total-slides');
var index = 0;
var timer = null;

if (totalSlidesElement) {
	totalSlidesElement.textContent = bullets.length;
}

function slideTo(idx) {
	if (idx < 0) {
		idx = bullets.length - 1;
	} else if (idx >= bullets.length) {
		idx = 0;
	}

	var sliderWidth = slider.offsetWidth;
	slides.style.left = -idx * sliderWidth + 'px';

	bullets[index].classList.remove('active');
	bullets[idx].classList.add('active');

	if (currentSlideElement) {
		currentSlideElement.textContent = idx + 1;
	}

	index = idx;
}

function autoSlide() {
	timer = setInterval(function() {
		slideTo(index + 1);
	}, 2500);
}
autoSlide();
// 鼠标悬停暂停轮播
slider.addEventListener('mouseover', function() {
	clearInterval(timer);
});

slider.addEventListener('mouseout', function() {
	autoSlide();
});

prev.addEventListener('click', function() {
	slideTo(index - 1);
});

next.addEventListener('click', function() {
	slideTo(index + 1);
});
// 小圆点切换图片
for (var i = 0; i < bullets.length; i++) {
	bullets[i].addEventListener('click', function() {
		var idx = Array.prototype.indexOf.call(bullets, this);
		slideTo(idx);
	});
}

// 窗口大小改变时重新计算位置
window.addEventListener('resize', function() {
	var sliderWidth = slider.offsetWidth;
	slides.style.left = -index * sliderWidth + 'px';
});

// 漫画剧情分集轮播图
document.addEventListener('DOMContentLoaded', function() {
    const comicSliders = document.querySelectorAll('.comic-slider');
    
    comicSliders.forEach((slider, sliderIndex) => {
        const slides = slider.querySelector('.slides');
        const images = slides.querySelectorAll('img');
        const prevBtn = slider.querySelector('.prev');
        const nextBtn = slider.querySelector('.next');
        const pagination = slider.querySelectorAll('.pagination span');
        
        let currentSlide = 0;
        const totalSlides = images.length;

        slides.style.left = '0%';
        
        function updatePagination() {
            pagination.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        function goToSlide(index) {
            currentSlide = index;
            slides.style.left = `-${currentSlide * 100}%`;
            updatePagination();
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            goToSlide(currentSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        pagination.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
            });
        });
        
        let slideInterval = setInterval(nextSlide, 4000);
        
        // 鼠标悬停时暂停自动轮播
        slider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        slider.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 4000);
        });
    });
});