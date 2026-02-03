let databarang = [] //array global untuk menyimpan data barang 
document.getElementById("hasil").innerHTML = ""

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
  
  document.getElementById("Cetak").
  disabled = false
  
  document.getElementById("hasil").innerHTML = "data barang berhasil diinput. (jumlah barang:" + databarang.length + ")"
}

function Cetak() {
  let total = 0
  let output = ""
  for (let i = 0; i < databarang.length; i++) {
    let harga = databarang[i]
    total += harga
    output += "barang ke-" + (1 + i) + ":Rp" + rupiah(harga) + "<br>"
  }
  
  // HITUNG DISKON
  let diskon = 0
  if (total > 500000) {
    diskon = total * 0.2
  }
  
  let setelahDiskon = total - diskon
  
  // HITUNG PPN
  let ppn = setelahDiskon * 0.1
  
  // TOTAL BAYAR
  let totalBayar = setelahDiskon + ppn
  
  // OUTPUT RINGKASAN
  output += `
    <div class="ringkasan">
      Total belanja: Rp ${rupiah(total)}<br>
      Diskon: Rp ${rupiah(diskon)}<br>
      PPN 10%: Rp ${rupiah(ppn)}<br>
      Total bayar: Rp ${rupiah(totalBayar)}
    </div>
  `
  
  document.getElementById("hasil").innerHTML = output
}