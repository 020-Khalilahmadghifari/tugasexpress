import express from "express";
const app = express();

app.use(express.json());

let dataPeminjam = [
    { id: 1, nama: "suryo", buku: "b-indo", tanggal: "18 november 2025" },
    { id: 2, nama: "grick", buku: "b-inggris", tanggal: "18 november 2025" },
    { id: 3, nama:"gruck", buku:"b-jepang", tanggal: "18 november 2025"}
]
//get
app.get('/usersdata', (req, res) => {
    res.status(200).json({
        msg: "success",
        data: dataPeminjam

    })
});

//post
app.post("/users", (req, res) => {
    const { nama, buku } = req.body;
    const date = new Date().toLocaleString();
    const posting = {
        id: dataPeminjam.length + 1,
        nama: nama,
        buku: buku,
        tanggal: date
    };

    dataPeminjam.push(posting);
    res.status(200).json({ message: "success", posting });

    if (res.status !== 200) {
        res.json({ message: "invalid input" });
    }
});

// delete
app.delete("/usersdelete", (req, res) => {
    console.log(req.params);
    return res.json({
        message: "delete list"
    })
});

app.listen(5500, () => {
    console.log("server running on http://localhost:5500")
});

