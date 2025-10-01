'use client';
import React from 'react'
import { useEffect } from 'react';

export default function page() {
    useEffect (() => {
        window.alert('windows alert');
    }, []);

    console.log ('ini produk')
  return (  
    <div>
      <h1>INI ALBUM</h1>
      <img src="/Asset/tumblr.png" alt="tumblrpink" />
    </div>
  );
}
