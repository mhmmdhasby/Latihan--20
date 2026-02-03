let databarang = [] //array global untuk menyimpan data barang 
document.getElementById("hasil").innerHTML=""

// fungsi format rupiah 1.000.000
function rupiah(angka) {
  return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function process() {
  // INPUT JUMLAH BARANG
  databarang: [] //reset
  let jumlahBarang = Number(prompt("Masukkan jumlah barang"));
  
  
  
  
  // LOOP INPUT HARGA BARANG
  for (let i = 1; i <= jumlahBarang; i++) {
    let harga = Number(prompt("Masukkan harga barang ke-" + i));
    databarang.push(harga)
  }
  
  document.getElementById("cetak"),disabled=false
  
  document.getElementById("hasil").innerHTML = "data barang berhasil diinput. (jumlah barang:"+databarang. length+")"
}
function cetak() {
  // Tab to edit
}
