//图片上下滚动
document.addEventListener('DOMContentLoaded', function() {
    const scrollingContainer = document.querySelector('.scrolling-image-container');
    const pauseBtn = document.getElementById('pauseBtn');
    const resumeBtn = document.getElementById('resumeBtn');
    const progressElement = document.querySelector('.scroll-progress');
    
    let isPaused = false;
    let animationDuration = 20;
    
    if (pauseBtn) {
        pauseBtn.addEventListener('click', function() {
            if (!isPaused) {
                scrollingContainer.classList.add('paused');
                isPaused = true;
                updateProgress("已暂停");
            }
        });
    }
    
    if (resumeBtn) {
        resumeBtn.addEventListener('click', function() {
            if (isPaused) {
                scrollingContainer.classList.remove('paused');
                isPaused = false;
                updateProgress("滚动中...");
            }
        });
    }
    
    document.addEventListener('keydown', function(e) {
        // 空格键控制暂停/继续
        if (e.code === 'Space') {
            e.preventDefault();
            
            if (isPaused) {
                scrollingContainer.classList.remove('paused');
                isPaused = false;
                updateProgress("滚动中...");
            } else {
                scrollingContainer.classList.add('paused');
                isPaused = true;
                updateProgress("已暂停");
            }
        }

        if (e.code === 'ArrowUp') {
            e.preventDefault();
            animationDuration = Math.max(5, animationDuration - 2);
            scrollingContainer.style.animationDuration = animationDuration + 's';
            updateProgress(`加速中 (${animationDuration}s)`);
        }
        
        if (e.code === 'ArrowDown') {
            e.preventDefault();
            animationDuration = Math.min(40, animationDuration + 2); 
            scrollingContainer.style.animationDuration = animationDuration + 's';
            updateProgress(`减速中 (${animationDuration}s)`);
        }
    });
});
// 角色介绍
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.op-btn');
    const characterCards = document.querySelectorAll('.character-detail-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
			
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            characterCards.forEach(card => {
                if (filterValue === 'all' || card.classList.contains(filterValue)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});
