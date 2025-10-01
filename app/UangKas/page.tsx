import Link from 'next/link'
import React from 'react';

const Niu = () => {
    return(
        <>
        <nav className='bg-pink-200'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className='flex items-center justify-between h-16'>
                    <div className='flex items-center '>
                        <div className='flex-shrink-0'>
                            <a href='/' className='text-white'>
                            Logo
                            </a>
                        </div>
                    </div>
<div className='hidden md:block'>  
    <div className='ml-4 flex items-center'></div>
</div>
                </div>
            </div> 
            <div className="logo">
                <h1>Ninja List</h1>
            </div>
            <div className='gap-4 p-4'>
            </div>
            <Link href="/Home">Home</Link>
                        <Link href="/about">About</Link>
                                    <Link href="/ninjas">Ninja Listing</Link>
        </nav>
        </>
    );
}

export default Niu; 