document.getElementById('regForm').onsubmit = function(e) {
    let p1 = document.getElementById('pass1').value;
    let p2 = document.getElementById('pass2').value;
    if (p1 !== p2) {
        e.preventDefault(); // Chặn gửi form
        document.getElementById('msg').innerText = "Lỗi: Mật khẩu không trùng khớp!";
    } else {
        alert("Đăng ký thành công!");
    }
};