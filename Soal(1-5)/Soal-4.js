/**
 * 
 * Pada kasus kali ini lengkapi lah code dibawah untuk membentuk 
 * sistem penambahan barang dan pengurangan stock
 * 
 */
 

var stock = 10;


function addNewStock(jumlah) {
    stock += jumlah;
}


function transaction(jumlah) {
  if (stock >= jumlah) {
    stock -= jumlah;
  } else {
    console.log("Stok tidak cukup untuk transaksi");
  }
}

addNewStock(5);      
transaction(3);      
transaction(20); 
/**
 * 
 * Jangan ubah kode di bawah ini
 * 
 */

console.log(`Stock sekarang adalah : ${stock}`);


/**
 * 
 * !!!NOTE!!! 
 * 1. Pastikan terminal berada di directori/folder yang sesuai
 * 2. Jalankan node {nama file}.js
 * 
 */