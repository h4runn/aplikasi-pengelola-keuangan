import { useState } from 'react'
import ExpenseList from './ExpenseList'

function App() {
  
  const [pengeluaran, setPengeluaran] = useState([
    { id: 1, nama: 'Beli kopi', harga: 25000},
    { id: 2, nama: 'Bensin', harga: 50000}
  ]);

  const [inputNama, setInputNama] = useState("");
  const [inputHarga, setInputHarga] = useState("");

  const totalHarga = pengeluaran.reduce((total, item) => total + item.harga, 0); // NEW

  const hapusData = (id) => {
    const sisaData = pengeluaran.filter(item => item.id !==id);
    setPengeluaran(sisaData);
  }

  const tambahData = (e) => {
    e.preventDefault();
    if (!inputNama || !inputHarga) return;

    const dataBaru = {
      id: Date.now(), // Membuat ID unik
      nama: inputNama,
      harga: parseInt(inputHarga)
    };

    setPengeluaran([...pengeluaran, dataBaru]); //nambah data baru ke array
    setInputNama(""); //reset input
    setInputHarga(""); //reset input
  };

 

  return (
    <div style={{maxWidth: "400px", margin: "50px auto", fontFamily: "sans-serif"}}>
      <h1>💸 Catat Duit</h1>

      <form onSubmit={tambahData} style={{ display: "flex", flexDirection: "column", gap: "10px"}}>
        <input 
        type='text'
        placeholder='Nama Pengeluaran...'
        value={inputNama}
        onChange={(e) => setInputNama(e.target.value)}
        style={{padding: "10px"}}/>

        <input
        type='number'
        placeholder='Harga (Rp)...'
        value={inputHarga}
        onChange={(e) => setInputHarga(e.target.value)}
        style={{padding: "10px"}}
        />

        <button type='submit' style={{
          padding: "10px",
          backgroundColor: (parseInt(inputHarga) < 500 || !inputNama) ? "#bdc3c7" : "#2ecc71", //NEW
          color: "white",
          border: "none",
          cursor: "pointer" 
        }}>Tambah Pengeluaran
        </button>
      </form>

      <ExpenseList daftar={pengeluaran} onHapus={hapusData}/> 

      <div style={{ marginTop: "20px", padding: "15px", backgroundColor:"#f9f9f9", textAlign: "right"}}>

        <strong style={{ color: totalHarga > 200000 ? "red" : "black"}}>Total: Rp {totalHarga.toLocaleString()}</strong>
      </div>
    </div>
  )
}

export default App
