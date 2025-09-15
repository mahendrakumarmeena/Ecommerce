import React from 'react'
import { Github, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-slate-200 mt-[-20px]'>

        <div className='container max-auto p-4  text-center'>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <Link to="/" className="text-2xl font-bold">
                  aapni<span className="gradient-text">Shop</span>
                </Link>
                <p className="text-muted-foreground text-sm">
                  Your ultimate online shopping destination for the best products.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
                </div>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-4">Shop</p>
                <ul className="space-y-2">
                  <li><Link to="/products" className="text-muted-foreground hover:text-primary text-sm transition-colors">All Products</Link></li>
                  <li><Link to="/products?category=Electronics" className="text-muted-foreground hover:text-primary text-sm transition-colors">Electronics</Link></li>
                  <li><Link to="/products?category=Fashion" className="text-muted-foreground hover:text-primary text-sm transition-colors">Fashion</Link></li>
                  <li><Link to="/products?category=Home+Goods" className="text-muted-foreground hover:text-primary text-sm transition-colors">Home Goods</Link></li>
                </ul>
              </div>
              
              <div>
                <p className="font-semibold text-foreground mb-4">Company</p>
                <ul className="space-y-2">
                  <li><Link to="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">About Us</Link></li>
                  <li><Link to="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Careers</Link></li>
                  <li><Link to="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Press</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-4">Support</p>
                <ul className="space-y-2">
                  <li><Link to="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Contact Us</Link></li>
                  <li><Link to="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">FAQ</Link></li>
                  <li><Link to="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Shipping & Returns</Link></li>
                </ul>
              </div>
            </div>

            <div className="mt-2 pt-8 border-t">
              <p className="text-center text-sm text-muted-foreground">
                &copy; {currentYear} aapniShop. All rights reserved.
              </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
