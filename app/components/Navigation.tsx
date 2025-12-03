import Link from 'next/link';
import React from 'react';

const Navigation = () => {
    return (
        <div className="flex items-center justify-center gap-4">
            <Link href="/">Home Page</Link>
            <Link href="/about">About Page</Link>
            <Link href="/contact">Contact Page</Link>
        </div>
    );
};

export default Navigation;
