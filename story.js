document.addEventListener('DOMContentLoaded', function() {
    const thumbnailItems = document.querySelectorAll('.side-left');
    const plotDetails = document.querySelectorAll('.plot-detail');
    
    function switchPlot(index) {
        console.log(`切换到索引: ${index}`);
        
        thumbnailItems.forEach(item => {
            item.classList.remove('active');
        });
        thumbnailItems[index].classList.add('active');
        
        plotDetails.forEach(detail => {
            detail.classList.remove('active');
            detail.style.display = 'none';
        });
        
        if (plotDetails[index]) {
            plotDetails[index].style.display = 'block';
            setTimeout(() => {
                plotDetails[index].classList.add('active');
            }, 10);
        }
    }
    
    thumbnailItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.style.userSelect = 'none';
        
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const index = parseInt(this.getAttribute('data-index'));
            console.log(`点击了索引: ${index}`);
            
            switchPlot(index);
        });
    });
});