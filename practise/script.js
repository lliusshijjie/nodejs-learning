// 点击高亮功能
document.addEventListener('DOMContentLoaded', function () {
    const table = document.getElementById('dataTable');
    const cells = table.querySelectorAll('td');

    cells.forEach(cell => {
        cell.addEventListener('click', function () {
            // 移除其他单元格的高亮
            cells.forEach(c => c.classList.remove('clicked'));

            // 为当前点击的单元格添加高亮
            this.classList.add('clicked');

            // 添加点击动画效果
            this.style.animation = 'none';
            this.offsetHeight; // 触发重排
            this.style.animation = 'pulse 0.3s ease-in-out';
        });
    });
});
