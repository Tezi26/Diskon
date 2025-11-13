import React from 'react'
import "./anjay.css"
export default function page() {
  return (
    <div className='latar'>
        <div className='aturjo'> 
        <div className='card'>
            <h1 className='judul'> Aplikasi Perhitungan diskon</h1>
             <input type='username'
            placeholder='Masukan Nama barang'
             className='Tempat'/>
             <br />
             <input type='username'
            placeholder='Masukan Kategori barang'
             className='Tempat'/>
             <br />
             <input type='username'
            placeholder='Masukan harga barang'
             className='Tempat'/>
             <br />
             <input type='username'
            placeholder='Masukan diskon barang'
             className='Tempat'/>
             <br />
             <div className='bottom'> <h1 className='tombol'> Hitung </h1></div>
             <div className='bottong'> <h1 className='tombol'> Bersih </h1></div>
             </div>

        </div>

    </div>
  )
}
