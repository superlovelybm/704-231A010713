document.getElementById('btn-calc').addEventListener('click', function() {
    // 1. Lấy giá trị từ các ô input
    const w = parseFloat(document.getElementById('weight').value);
    const h_cm = parseFloat(document.getElementById('height').value);
    const resultBox = document.getElementById('result-box');

    // 2. Kiểm tra nếu người dùng chưa nhập hoặc nhập sai
    if (isNaN(w) || isNaN(h_cm) || h_cm <= 0) {
        alert("Vui lòng nhập cân nặng và chiều cao hợp lệ!");
        return;
    }

    // 3. Tính toán (Đổi cm sang m: h_cm / 100)
    const h_m = h_cm / 100;
    const bmi = (w / (h_m * h_m)).toFixed(2);

    // 4. Phân loại kết quả
    let status = "";
    if (bmi < 18.5) {
        status = "Thiếu cân (Gầy)";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        status = "Bình thường (Ổn định)";
    } else if (bmi >= 25 && bmi < 29.9) {
        status = "Thừa cân (Tiền béo phì)";
    } else {
        status = "Béo phì (Cần giảm cân)";
    }

    // 5. Hiển thị ra màn hình
    document.getElementById('bmi-value').innerText = bmi;
    document.getElementById('bmi-status').innerText = status;
    resultBox.classList.remove('hidden'); // Hiện bảng kết quả
});