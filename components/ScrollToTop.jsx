'use client';

import Link from 'next/link';
import React from 'react';
import { useState, useEffect } from 'react';

const ScrollToTop = () => {
  // Nilai Awal: false (artinya saat halaman pertama kali dibuka, tombol dalam keadaan tersembunyi).
  const [active, setActive] = useState(false);

  // useEffect(() => { ... }) Hook ini digunakan untuk menangani side effects, dalam hal ini adalah memantau pergerakan scroll pada jendela browser (window)
  useEffect(() => {
    const handleScroll = () => {
      // Jika pengguna sudah scroll ke bawah lebih dari 300 pixel, maka setActive(true) dijalankan (tombol muncul).
      if (window.scrollY > 300) {
        setActive(true);
        // Jika tidak, maka setActive(false) (tombol hilang
      } else {
        setActive(false);
      }
    };

    // window.addEventListener('scroll', handleScroll): Baris ini memerintahkan browser untuk "mendengarkan" setiap kali ada aktivitas scroll dan menjalankan fungsi handleScroll.
    window.addEventListener('scroll', handleScroll);
    // Ini sangat penting untuk performa. Saat komponen ini tidak lagi digunakan (unmount), baris ini akan menghapus "pendengar" scroll tersebut agar tidak terjadi kebocoran memori (memory leak).
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  });

  return (
    <>
      <Link
        href={'#beranda'}
        className={`fixed bottom-10 right-10 bg-slate-800 text-white w-12 h-12 rounded-full text-center hover:bg-slate-700
      cursor-pointer transition-all ${active ? 'opacity-100' : 'opacity-0'}`}
      >
        <i className="ri-arrow-up-line ri-2x"></i>
      </Link>
    </>
  );
};

export default ScrollToTop;
