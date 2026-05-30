function ExpenseList({ daftar, onHapus }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Riwayat Pengeluaran</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {daftar.map((item) => (
          <li
            key={item.id}
            style={{
              borderBottom: "1px solid #ccc",
              padding: "10px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{item.nama}</span>
            <span style={{ fontWeight: "bold", color: "#e74c3c" }}>
              Rp {item.harga.toLocaleString()}
            </span>

            {/* NEW */}
            <button
              onClick={() => onHapus(item.id)}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Hapus
            </button>  
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
