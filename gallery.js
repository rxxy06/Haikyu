document.addEventListener('DOMContentLoaded', function() {
    const listItems = document.querySelectorAll('.list li');
    const totalItems = listItems.length;
    
    function initAccordion() {
        
        const hasActive = Array.from(listItems).some(li => li.classList.contains('active'));
        
        if (!hasActive && listItems.length > 0) {
            listItems[0].classList.add('active');
        }
    }
    
    function handleItemClick(e) {
        const clickedItem = e.currentTarget;
        
        if (clickedItem.classList.contains('active')) {
            return;
        }
        
        listItems.forEach(item => {
            item.classList.remove('active');
        });
        
        clickedItem.classList.add('active');
    }
    
    listItems.forEach(item => {
        item.addEventListener('click', handleItemClick);
        
        // 添加可访问性属性
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-expanded', item.classList.contains('active'));
    });
    
    // 初始化
    initAccordion();
});