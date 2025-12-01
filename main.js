// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
    apiKey: "AIzaSyA2uMQ-SO6cfFcAmoKbaBNDh_N34TYU68o",
  authDomain: "insancemerlang-c6ff2.firebaseapp.com",
  projectId: "insancemerlang-c6ff2",
  storageBucket: "insancemerlang-c6ff2.firebasestorage.app",
  messagingSenderId: "996228614767",
  appId: "1:996228614767:web:715bac465789728e9b9b9a"
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const siswaCollection = collection(db, "siswa")

// fungsi untuk menampilkan daftar siswa
export async function tampilkanDaftarSiswa() {
  // ambil snapshot data dari koleksi siswa
  const snapshot = await getDocs(siswaCollection)
  
  // ambil elemen tabel data
  const tabel = document.getElementById("tabelData")
  
  // kosongkan isi tabel
  tabel.innerHTML =""
  
  // loop setiap dokumen dalam snapshot 
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id
    
    // buat elemen baris baru
    const baris = document.createElement("tr")
    
    // buat elemen kolom untuk NIS
    const kolomNo = document.createElement("td")
    kolomNIS.textContent = data.no
    
    // buat elemen kolom untuk nama
    const kolomNamaLengkap= document.createElement("td")
    kolomNamaLengkap.textContent = data.NamaLengkap
    
    //bual elemen kolom untuk kelas
    const kolomJenisKelamin= document.createElement("td")
    kolomJenisKelamin.textContent = data.JenisKelamin
    
    // buat elemen kolom untuk aksi
    const kolomTanggalLahir= document.createElement("td")
    kolomTanggalLahir. textContent = data.TanggalLahir
    
    const kolomAgama = document.createElement("td")
    kolomAgama.textContent = data.Agama
    
    const kolomNoTelpon = document.createElement("td")
    kolomNoTelpon.textContent = data.NoTelpon
    
    
    const kolomHobi = document.createElement("td")
    kolomHobi.textcontent = data.Hobi
    
    const kolomCitaCita = document.createElement("td")
    kolomCitaCita.textContent = data.CitaCita
    
    const kolomAlamat = document.createElement("td")
  kolomAlamat.textContent = data.Alamat
  
  
  const kolomAksi = document.createElement("td")
  kolomAksi.textContent = data.Aksi
  
  
  
  
    //buat tombol edit
    const tombolEdit = document.createElement("button")
    tombolEdit.textContent="edit"
    tombolEdit.href = "edit.html?id=" + id
    tombolEdit.className = "button edit"
    
    //buat tombol hapus
    const tombolHapus = document.createElement("button")
    tombolHapus.textContent = "Hapus"
    tombolHapus.className = "button delete" 
    tombolHapus.onclick = async () => {
      await hapusSiswa(id)
    }
    
    //tambahkan elemen ke dalam kolom Aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)
    
    //tambah kolom ke dalam baris
    baris.appendChild(kolomNIS)
    baris.appendChild(kolomNama)
    baris.appendChild(kolomKelas)
    baris.appendChild(kolomAksi)
    
    //tambahkan baris ke dalam tabel
    tabel.appendChild(baris)
  })
}

//fungsi untuk menambah data siswa
export async function tambahDataSiswa() {
  //ambil nilai dari form
  const no = document.getElementById('no').value
  const namalengkap = document.getElementById('namalengkap').value
  const jeniskelamin= document.getElementById('jeniskelamin').value
  const tanggallahir = document.getElementById('tanggallahir').value
  const agama = document.getElementById('agama').value
  const notelpon = document.getElementById('notelpon').value
  const hobi = document.getElementById('hobi').value
  const citacita = document.getElementById('citacita').value
  const alamat = document.getElementById('alamat'). value 
  
  
  
  //tambahkan data ke firestore
  await addDoc(siswaCollection, {
    no: no,
    namalengkap : namalengkap,
    jeniskelamin: jeniskelamin,
    tanggallahir: tanggallahir,
    agama: agama,
    notelpon: notelpon,
    hobi: hobi,
    citacita: citacita,
    alamat: alamat
    
  })
  
  //alihkan ke halaman daftar siswa
  window.location.href = 'daftar.html'
}

//fungsi untuk menghapus data siswa
export async function hapusSiswa(id){
  await deleteDoc(doc(db,"Biodata", id));
  await tampilkanBiodataSiswa()
}