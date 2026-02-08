function openTab(evt, tabName) {
    var i, tabcontent, tablinks;

    // 1. Lấy tất cả các phần tử có class="tab-content" và ẩn chúng đi
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove("default");
    }

    // 2. Lấy tất cả các nút có class="tab-btn" và xóa class "active"
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // 3. Hiện Tab hiện tại và thêm class "active" vào nút vừa nhấn
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}