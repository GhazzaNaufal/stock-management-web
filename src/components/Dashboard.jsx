import React, { useState, useEffect } from 'react';
import { Home, Package, BarChart3, User, Plus, Trash2, Search, LogOut } from 'lucide-react';
import './Dashboard.css';
import AddProductModal from './newProducts';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [activeNav, setActiveNav] = useState('home');
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  
  // State untuk fitur pencarian
  const [searchTerm, setSearchTerm] = useState('');

  // --- 1. AMBIL DATA DARI DATABASE (READ) ---
  const fetchProducts = () => {
    fetch('http://localhost/api-stock/get_products.php')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
      })
      .catch(error => console.error('Gagal mengambil data:', error));
  };

  useEffect(() => {
    fetchProducts(); // Panggil saat halaman pertama kali dibuka
  }, []);

  // --- LOGIKA HITUNG STATISTIK ---
  const totalProducts = products.length;
  // Pastikan konversi ke integer agar aman
  const outOfStock = products.filter(p => parseInt(p.stock) === 0).length;
  const lowStock = products.filter(p => parseInt(p.stock) > 0 && parseInt(p.stock) <= 5).length;
  const inStock = products.filter(p => parseInt(p.stock) > 5).length;

  // --- 2. HAPUS DATA DARI DATABASE (DELETE) ---
  // Fungsi ini sudah diperbaiki agar Hapus Permanen via PHP
  const handleDeleteProduct = async (productId) => {
    // Konfirmasi dulu agar tidak terhapus tidak sengaja
    if (window.confirm("Apakah Anda yakin ingin menghapus produk ini selamanya?")) {
      
      try {
        // Panggil API delete_product.php
        const response = await fetch('http://localhost/api-stock/delete_product.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id: productId }), // Kirim ID produk yang mau dihapus
        });

        const result = await response.json();

        if (result.status === 'success') {
          // Jika database sukses hapus, baru kita hapus di layar (Frontend)
          setProducts(products.filter(p => p.id !== productId));
          alert("Produk berhasil dihapus!");
        } else {
          alert("Gagal menghapus: " + result.message);
        }

      } catch (error) {
        console.error('Error deleting:', error);
        alert("Terjadi kesalahan koneksi ke server.");
      }
    }
  };

  const handleLogout = () => {
    console.log('Logout Click');
    localStorage.clear();
    window.location.href = '/';
  };

  const handleOpenAddProduct = () => {
    setShowAddProductModal(true);
  };

  // --- 3. TAMBAH DATA KE DATABASE (CREATE) ---
  const handleAddNewProduct = async (newProductData, imageFile) => {
    
    // Siapkan bungkusan data (FormData) untuk kirim text + file
    const formData = new FormData();
    formData.append('name', newProductData.name);
    formData.append('category', newProductData.category);
    formData.append('stock', newProductData.stock);
    formData.append('price', newProductData.price);
    formData.append('description', newProductData.description);
    
    // Jika ada gambar, masukkan ke bungkusan
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      // Kirim ke PHP add_product.php
      const response = await fetch('http://localhost/api-stock/add_product.php', {
        method: 'POST',
        body: formData
      });
      
      const result = await response.json();

      if (result.status === 'success') {
        alert('Berhasil: ' + result.message);
        
        // Refresh data produk agar yang baru muncul
        fetchProducts(); 
        
        // Tutup modal
        setShowAddProductModal(false);
      } else {
        alert('Gagal: ' + result.message);
      }

    } catch (error) {
      console.error('Error uploading:', error);
      alert('Terjadi kesalahan koneksi ke Server.');
    }
  };

  // --- LOGIKA FILTER PENCARIAN ---
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">
              <Package className="icon" />
            </div>
            <span className="logo-text">Name Market</span>
          </div>
        </div>

        <div className="user-profile">
          <div className="profile-content">
            <div className="avatar"></div>
            <div className="user-info">
              <div className="user-name">Admin</div>
              <div className="user-role">Pemilik Gudang</div>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn-action">Export Stock</button>
          <button className="btn-action">Import Stock</button>
          <button className="btn-action btn-primary" onClick={handleOpenAddProduct}>
            Add New Product
          </button>
          <button className="btn-action btn-logout" onClick={handleLogout}>
            <LogOut className="icon-sm" style={{marginRight: '6px'}} />
            Logout
          </button>
        </div>

        <div className="bottom-nav">
          <button 
            className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}
            onClick={() => setActiveNav('home')}
          >
            <Home className="nav-icon" />
            <span className="nav-label">Home</span>
          </button>
          <button 
            className={`nav-item ${activeNav === 'stock' ? 'active' : ''}`}
            onClick={() => setActiveNav('stock')}
          >
            <Package className="nav-icon" />
            <span className="nav-label">Stock</span>
          </button>
          <button 
            className={`nav-item ${activeNav === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveNav('analytics')}
          >
            <BarChart3 className="nav-icon" />
            <span className="nav-label">Analytics</span>
          </button>
          <button 
            className={`nav-item ${activeNav === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveNav('profile')}
          >
            <User className="nav-icon" />
            <span className="nav-label">Profile</span>
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="content-header">
          <h1 className="page-title">Stock Management</h1>
        </div>

        <div className="search-section">
          <h2 className="section-title">Search Products</h2>
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search by products name..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overview-section">
          <div className="overview-card">
            <h3 className="card-title">Stock Overview</h3>
            <p className="card-subtitle">Current Stock Status</p>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-label">Total Products</div>
                <div className="stat-value">{totalProducts}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Out of Stock</div>
                <div className="stat-value">{outOfStock}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Low Stock</div>
                <div className="stat-value">{lowStock}</div>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <h3 className="card-title">Current Stock Overview</h3>
            <p className="card-subtitle">Latest insights into stock levels</p>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-label">Total Products</div>
                <div className="stat-value">{totalProducts}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Products Low in St.</div>
                <div className="stat-value">{lowStock}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">In Stock</div>
                <div className="stat-value">{inStock}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="products-section">
          <h2 className="section-title">Available Products</h2>
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-category">Category: {product.category}</div>
                <div className="product-image">
                  <img src={product.image_url} alt={product.name} />
                </div>
                <div className="product-info">
                  <h4 className="product-name">{product.name}</h4>
                  <p className="product-price">${product.price}</p>
                  <p className={`product-stock ${parseInt(product.stock) === 0 ? 'out-of-stock' : parseInt(product.stock) <= 5 ? 'low-stock' : ''}`}>
                    In Stock: {product.stock}
                  </p>
                </div>
                <div className="product-actions">
                  <button 
                    className="btn-icon"
                    // Saat tombol + ditekan, mungkin mau dibuat fungsi edit (nanti)
                    onClick={() => console.log("Edit product", product.id)}
                  >
                    <Plus className="icon-sm" />
                  </button>
                  <button 
                    className="btn-icon btn-danger"
                    // Tombol Hapus memanggil fungsi handleDeleteProduct yang baru
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    <Trash2 className="icon-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AddProductModal
        isOpen={showAddProductModal}
        onClose={() => setShowAddProductModal(false)}
        onAddProduct={handleAddNewProduct}
      />
    </div>
  );
}