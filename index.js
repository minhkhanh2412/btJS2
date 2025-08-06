let tinhTienDien= ()=>{
    let hoTen=document.getElementById('hoTen').value;
    let soDien= document.getElementById('soDien').value*1;

    let tongTienDien = 0;
    


    if(soDien<=50){
        tongTienDien=soDien*500;

    }else if (soDien>50 && soDien<=100){
        tongTienDien=50*500 + (soDien-50)*650;
    }else if(soDien>100 && soDien<=200){
        tongTienDien=50*500+ 50*650+(soDien-100)*850;
    }else if(soDien>200 && soDien<=350){
        tongTienDien=50*500+ 50*650+100*850+(soDien-200)*1100;
    }else{
        tongTienDien=50*500+ 50*650+100*850+200*1100+(soDien-350)*1300;
    }

    document.getElementById('ketQua').innerHTML=`Họ tên : ${hoTen} , Tiền điện : ${tongTienDien.toLocaleString()} VND`;

}


// -----------------------------------------------------------------------
let tinhThue= ()=>{
    let hoTen=document.getElementById('hoTen2').value;
    let tongThuNhap= document.getElementById('tongThuNhap').value*1;
    let soNguoiPhuThuoc= document.getElementById('soNguoiPhuThuoc').value*1;

    let thuNhapChiuThue = 0;
    let tinhThue=0;
    thuNhapChiuThue= tongThuNhap - 4000000 - soNguoiPhuThuoc * 1600000;

    if(thuNhapChiuThue<30000000){
        alert("bạn không cần nộp thuế");
    }
    else if(thuNhapChiuThue<=60000000){
        tinhThue=thuNhapChiuThue*0.05;
    }
    else if(thuNhapChiuThue<120000000){
        tinhThue=thuNhapChiuThue*0.1;
    }
    else if(thuNhapChiuThue<=210000000){
        tinhThue=thuNhapChiuThue*0.15;
    }
    else if(thuNhapChiuThue<=384000000){
        tinhThue=thuNhapChiuThue*0.2;
    }
    else if(thuNhapChiuThue<=624000000){
        tinhThue=thuNhapChiuThue*0.25;
    }
    else if(thuNhapChiuThue<=960000000){
        tinhThue=thuNhapChiuThue*0.3;
    }
    else {
        tinhThue=thuNhapChiuThue*0.35;
    }

    document.getElementById('ketQua2').innerHTML=`Họ tên : ${hoTen} , Tiền thuế phải đóng : ${tinhThue.toLocaleString()} VND`;



}

// -----------------------------------------------------------------------

let tinhDiem = ()=>{
    let diemChuan = document.getElementById('diemChuan').value*1;
    let e = document.getElementById("khuVuc");
    let diemKhuVuc=e.options[e.selectedIndex].value;
    let a = document.getElementById("doiTuong");
    let diemDoiTuong=a.options[a.selectedIndex].value;

    let diemMon1=document.getElementById('mon1').value*1;
    let diemMon2=document.getElementById('mon2').value*1;
    let diemMon3=document.getElementById('mon3').value*1;
    let tongDiem =0;
    let diemUuTien=0;

    if(diemKhuVuc=='A'){
        diemKhuVuc=2*1;
    }else if(diemKhuVuc=='B'){
        diemKhuVuc=1*1;
    }else if(diemKhuVuc=='C'){
        diemKhuVuc= 0.5*1;
    }else{
        diemKhuVuc=0*1;
    } 
    
    if(diemDoiTuong=='1'){
        diemDoiTuong=2.5*1;
    }else if(diemDoiTuong=='2'){
        diemDoiTuong=1.5*1;
    }else if(diemDoiTuong=='3'){
        diemDoiTuong= 1*1;
    }else{
        diemDoiTuong=0*1;
    } 

    diemUuTien=diemKhuVuc+diemDoiTuong;

    tongDiem=diemUuTien+diemMon1+diemMon2+diemMon3;

    if ((diemMon1==0) || (diemMon2==0) || (diemMon3==0)){
        document.getElementById('ketQua3').innerHTML=`bạn đã rớt!! vì có 1 trong 3 điểm =0`;

    }else if (tongDiem >=diemChuan){
        document.getElementById('ketQua3').innerHTML=`bạn đã đậu!! số điểm = ${tongDiem}`;

    }else {
        document.getElementById('ketQua3').innerHTML=`bạn đã rớt!! số điểm = ${tongDiem}`;

    }
      
}
// -------------------------------------------------------------------------

 function xuLyOnChange() {
      const loaiKhachHang = document.getElementById("loaiKhachHang").value;
      const soKetNoiContainer = document.getElementById("soKetNoiContainer");

      if (loaiKhachHang === "doanhNghiep") {
        soKetNoiContainer.style.display = "block";
      } else {
        soKetNoiContainer.style.display = "none";
      }
    }

    let tinhTienCap =()=>{ 
        let loaiKhachHang = document.getElementById('loaiKhachHang').value;
        let soKetNoi= document.getElementById('soKetNoi').value*1;
        let maKhach=document.getElementById('maKhach').value;
        let soKenh=document.getElementById('soKenh').value*1;
        let tongTien = 0;


        if (loaiKhachHang=='doanhNghiep'){
            if (soKetNoi<=10){
                tongTien=15+75+(50*soKenh);

            }else{
                tongTien=15 + 75 + ((soKetNoi - 10) *5) + (50 *soKenh);
            }
        }else if(loaiKhachHang=='nhaDan'){
            tongTien=4.5 + 20.5 + (7.5 *soKenh)
        }else{
            alert('vui lòng chọn loại khách hàng');
        }

        document.getElementById('ketQua4').innerHTML=`Mã khách hàng: ${maKhach}; Tiền cáp: ${tongTien} $`;


    }