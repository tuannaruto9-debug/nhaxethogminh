// ===== Biến chính =====
const sucChua = 6;
const baiXe = Array(sucChua).fill(null);

const tong = document.getElementById('tong-suc-chua');
const trong = document.getElementById('cho-trong');
const daDo = document.getElementById('xe-da-do');
const soDo = document.getElementById('so-do');
const nhapThe = document.getElementById('nhap-the');
const nhapBienSo = document.getElementById('nhap-bien-so');
const nutVao = document.getElementById('nut-xe-vao');
const nutRa = document.getElementById('nut-xe-ra');
const hopThongBao = document.getElementById('hop-thong-bao');

// ===== Hiển thị thông báo =====
function hienThongBao(noiDung, thanhCong = true) {
    hopThongBao.style.display = 'block';
    hopThongBao.innerHTML = noiDung;
    hopThongBao.className = 'hop-thong-bao ' + (thanhCong ? 'thanh-cong' : 'loi');
    setTimeout(() => hopThongBao.style.display = 'none', 4000);
}

// ===== Lấy giờ hiện tại (HH:MM:SS) =====
function layGioHienTai() {
    const tg = new Date();
    return tg.toLocaleTimeString('vi-VN', { hour12: false });
}

// ===== Cập nhật giao diện =====
function capNhat() {
    const soXe = baiXe.filter(x => x !== null).length;
    tong.textContent = sucChua;
    daDo.textContent = soXe;
    trong.textContent = sucChua - soXe;

    soDo.innerHTML = '';
    baiXe.forEach((xe, i) => {
        const o = document.createElement('div');
        o.className = 'o-do';
        o.dataset.viTri = i;

        const so = document.createElement('span');
        so.className = 'so-o';
        so.textContent = `P${i + 1}`;
        o.appendChild(so);

        if (xe) {
            o.classList.add('co-xe');
            const hinh = document.createElement('img');
            hinh.src = 'https://picsum.photos/seed/car' + (i + 1) + '/120/70';
            hinh.className = 'hinh-xe';
            o.appendChild(hinh);

            const bien = document.createElement('span');
            bien.className = 'bien-so';
            bien.textContent = xe.bien;
            o.appendChild(bien);

            const the = document.createElement('span');
            the.className = 'ma-the';
            the.textContent = xe.the;
            o.appendChild(the);

            const gio = document.createElement('span');
            gio.className = 'gio-vao';
            gio.textContent = "Giờ vào: " + xe.gioVao;
            o.appendChild(gio);
        } else {
            o.textContent += 'Trống';
        }
        soDo.appendChild(o);
    });
}

// ===== Cho xe vào =====
function xeVao(viTri = -1) {
    const bien = nhapBienSo.value.trim().toUpperCase();
    const the = nhapThe.value.trim().toUpperCase();
    if (!bien || !the) return hienThongBao('Vui lòng nhập đủ biển số và mã thẻ!', false);

    if (baiXe.some(x => x && (x.bien === bien || x.the === the)))
        return hienThongBao('Xe hoặc thẻ này đã tồn tại trong bãi!', false);

    if (viTri === -1) viTri = baiXe.findIndex(x => x === null);
    if (viTri === -1) return hienThongBao('Bãi xe đã đầy!', false);

    const gioHienTai = layGioHienTai();
    baiXe[viTri] = { bien, the, vao: Date.now(), gioVao: gioHienTai };
    hienThongBao(`Xe ${bien} (thẻ ${the}) đã đỗ tại ô P${viTri + 1}.<br>Giờ vào: ${gioHienTai}`, true);
    nhapBienSo.value = ''; nhapThe.value = '';
    capNhat();
}

// ===== Cho xe ra =====
function xeRa() {
    const duLieu = nhapBienSo.value.trim().toUpperCase() || nhapThe.value.trim().toUpperCase();
    if (!duLieu) return hienThongBao('Vui lòng nhập biển số hoặc mã thẻ!', false);

    const viTri = baiXe.findIndex(x => x && (x.bien === duLieu || x.the === duLieu));
    if (viTri === -1) return hienThongBao('Không tìm thấy xe này trong bãi!', false);

    const xe = baiXe[viTri];
    const gioRa = layGioHienTai();
    const thoiGianGui = ((Date.now() - xe.vao) / (1000 * 60)).toFixed(1); // phút
    const tien = Math.ceil(thoiGianGui / 60) * 10000; // mỗi giờ 10k
    baiXe[viTri] = null;

    hienThongBao(`Xe ${xe.bien} đã ra khỏi ô P${viTri + 1}.<br>Giờ vào: ${xe.gioVao} - Giờ ra: ${gioRa}<br>Thời gian: ${thoiGianGui} phút<br>Phí: ${tien.toLocaleString()}đ`, true);
    nhapBienSo.value = ''; nhapThe.value = '';
    capNhat();
}

// ===== Sự kiện =====
nutVao.onclick = () => xeVao();
nutRa.onclick = () => xeRa();
soDo.onclick = e => {
    const o = e.target.closest('.o-do');
    if (!o) return;
    const i = o.dataset.viTri;
    const xe = baiXe[i];
    if (xe) {
        nhapBienSo.value = xe.bien;
        nhapThe.value = xe.the;
        hienThongBao(`Đã chọn xe ${xe.bien} (thẻ ${xe.the}).`, true);
    } else {
        xeVao(i);
    }
};

// ===== Khởi tạo =====
capNhat();
