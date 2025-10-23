import React, { useState } from 'react';

const CoffeeShopScreen = () => {
  const [activeCategory, setActiveCategory] = useState('Cappuccino');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Cappuccino', 'Macchiato', 'Latte', 'Espresso'];
  
  const coffeeItems = {
    Cappuccino: [
      { id: 1, name: 'Classic Cappuccino', price: 4.50, rating: 4.7, image: '/1.png', description: 'Rich espresso with steamed milk' },
      { id: 2, name: 'Vanilla Cappuccino', price: 5.00, rating: 4.5, image: '/2.png', description: 'Sweet vanilla flavor blend' },
      { id: 3, name: 'Caramel Cappuccino', price: 5.50, rating: 4.8, image: '/3.png', description: 'Smooth caramel delight' },
      { id: 4, name: 'Mocha Cappuccino', price: 5.50, rating: 4.6, image: '/4.png', description: 'Chocolate infused coffee' },
      { id: 5, name: 'Hazelnut Cappuccino', price: 5.25, rating: 4.7, image: '/5.png', description: 'Nutty and aromatic' },
      { id: 6, name: 'Cinnamon Cappuccino', price: 5.00, rating: 4.5, image: '/6.png', description: 'Warm spiced coffee' },
      { id: 7, name: 'White Cappuccino', price: 4.75, rating: 4.6, image: '/7.png', description: 'Creamy white blend' },
      { id: 8, name: 'Dark Cappuccino', price: 4.50, rating: 4.8, image: '/8.png', description: 'Bold and intense' },
      { id: 9, name: 'Honey Cappuccino', price: 5.25, rating: 4.7, image: '/9.png', description: 'Natural sweetness' },
      { id: 10, name: 'Mint Cappuccino', price: 5.00, rating: 4.5, image: '/10.png', description: 'Refreshing mint twist' },
    ],
    Macchiato: [
      { id: 11, name: 'Americano', price: 3.50, rating: 4.7, image: '/11.png', description: 'Bold and smooth' },
      { id: 12, name: 'Latte', price: 4.50, rating: 4.5, image: '/12.png', description: 'Creamy milk coffee' },
      { id: 13, name: 'Flat White', price: 4.75, rating: 4.8, image: '/13.png', description: 'Velvety microfoam' },
      { id: 14, name: 'Espresso', price: 3.00, rating: 4.6, image: '/14.png', description: 'Pure coffee shot' },
      { id: 15, name: 'Mocha', price: 5.00, rating: 4.7, image: '/15.png', description: 'Chocolate coffee blend' },
      { id: 16, name: 'Affogato', price: 5.50, rating: 4.9, image: '/16.png', description: 'Espresso with ice cream' },
      { id: 17, name: 'Caramel Macchiato', price: 5.25, rating: 4.8, image: '/17.png', description: 'Sweet caramel layers' },
      { id: 18, name: 'Vanilla Macchiato', price: 5.00, rating: 4.6, image: '/18.png', description: 'Vanilla perfection' },
      { id: 19, name: 'Hazelnut Macchiato', price: 5.25, rating: 4.7, image: '/19.png', description: 'Nutty delight' },
      { id: 20, name: 'Coconut Macchiato', price: 5.50, rating: 4.8, image: '/20.png', description: 'Tropical twist' },
    ],
    Latte: [
      { id: 21, name: 'Classic Latte', price: 4.50, rating: 4.6, image: '/1.png', description: 'Smooth and milky' },
      { id: 22, name: 'Vanilla Latte', price: 5.00, rating: 4.7, image: '/2.png', description: 'Sweet vanilla notes' },
      { id: 23, name: 'Caramel Latte', price: 5.25, rating: 4.8, image: '/3.png', description: 'Buttery caramel taste' },
      { id: 24, name: 'Matcha Latte', price: 5.50, rating: 4.5, image: '/4.png', description: 'Green tea fusion' },
      { id: 25, name: 'Chai Latte', price: 4.75, rating: 4.7, image: '/5.png', description: 'Spiced tea blend' },
      { id: 26, name: 'Mocha Latte', price: 5.25, rating: 4.8, image: '/6.png', description: 'Chocolate richness' },
    ],
    Espresso: [
      { id: 27, name: 'Single Espresso', price: 2.50, rating: 4.7, image: '/7.png', description: 'Single shot perfection' },
      { id: 28, name: 'Double Espresso', price: 3.50, rating: 4.8, image: '/8.png', description: 'Double the intensity' },
      { id: 29, name: 'Lungo', price: 3.25, rating: 4.6, image: '/9.png', description: 'Extended espresso' },
      { id: 30, name: 'Ristretto', price: 3.00, rating: 4.9, image: '/10.png', description: 'Concentrated flavor' },
      { id: 31, name: 'Cortado', price: 3.75, rating: 4.7, image: '/11.png', description: 'Espresso with milk' },
      { id: 32, name: 'Macchiato Shot', price: 3.25, rating: 4.6, image: '/12.png', description: 'Marked espresso' },
    ],
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const addToCart = (item) => {
    setCart(prev => [...prev, item]);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f3f4f6',
      paddingBottom: '100px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    header: {
      background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #ea580c 100%)',
      borderBottomLeftRadius: '32px',
      borderBottomRightRadius: '32px',
      padding: '24px 24px 32px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      position: 'relative',
      overflow: 'hidden',
    },
    headerPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.1,
      backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
      backgroundSize: '20px 20px',
    },
    headerTop: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '24px',
      position: 'relative',
      zIndex: 1,
    },
    iconButton: {
      background: 'rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      padding: '10px',
      borderRadius: '12px',
      transition: 'all 0.3s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    coffeeIconContainer: {
      backgroundColor: 'rgba(255, 255, 255, 0.25)',
      backdropFilter: 'blur(20px)',
      borderRadius: '50%',
      padding: '16px',
      fontSize: '36px',
      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
      border: '2px solid rgba(255, 255, 255, 0.3)',
    },
    cartBadge: {
      position: 'absolute',
      top: '-5px',
      right: '-5px',
      backgroundColor: '#dc2626',
      color: 'white',
      borderRadius: '50%',
      width: '20px',
      height: '20px',
      fontSize: '11px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid white',
    },
    welcomeSection: {
      position: 'relative',
      zIndex: 1,
      marginBottom: '20px',
    },
    welcomeText: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '14px',
      marginBottom: '4px',
    },
    userName: {
      color: 'white',
      fontSize: '28px',
      fontWeight: 'bold',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '16px',
      position: 'relative',
      zIndex: 1,
    },
    categoriesContainer: {
      display: 'flex',
      gap: '12px',
      overflowX: 'auto',
      position: 'relative',
      zIndex: 1,
      paddingBottom: '4px',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
    },
    categoryButton: {
      padding: '10px 24px',
      borderRadius: '20px',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s',
      whiteSpace: 'nowrap',
      fontSize: '14px',
    },
    categoryActive: {
      backgroundColor: 'white',
      color: '#f97316',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      transform: 'translateY(-2px)',
    },
    categoryInactive: {
      backgroundColor: 'rgba(180, 83, 9, 0.9)',
      color: 'white',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
    },
    searchBar: {
      margin: '20px 16px',
      position: 'relative',
    },
    searchInput: {
      width: '100%',
      padding: '14px 16px 14px 48px',
      borderRadius: '16px',
      border: 'none',
      backgroundColor: 'white',
      fontSize: '15px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
      outline: 'none',
      boxSizing: 'border-box',
    },
    searchIcon: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
    },
    grid: {
      padding: '0 16px 16px',
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
    },
    card: {
      background: 'linear-gradient(135deg, #b45309 0%, #92400e 100%)',
      borderRadius: '20px',
      padding: '12px',
      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
      transition: 'all 0.3s',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
    },
    favoriteButton: {
      position: 'absolute',
      top: '8px',
      right: '8px',
      background: 'rgba(255, 255, 255, 0.9)',
      border: 'none',
      borderRadius: '50%',
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 2,
      transition: 'all 0.3s',
      fontSize: '16px',
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      marginBottom: '8px',
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      padding: '4px 8px',
      borderRadius: '8px',
      width: 'fit-content',
    },
    ratingText: {
      color: 'white',
      fontSize: '13px',
      fontWeight: '600',
    },
    imageContainer: {
      backgroundColor: 'rgba(146, 64, 14, 0.5)',
      borderRadius: '16px',
      height: '120px',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
    },
    coffeeImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    coffeeName: {
      color: 'white',
      fontWeight: '700',
      marginBottom: '4px',
      fontSize: '15px',
      lineHeight: '1.3',
    },
    coffeeDescription: {
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: '11px',
      marginBottom: '12px',
      lineHeight: '1.4',
    },
    priceContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 'auto',
    },
    price: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: '18px',
    },
    addButton: {
      backgroundColor: '#f97316',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      padding: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      boxShadow: '0 4px 8px rgba(249, 115, 22, 0.3)',
    },
    bottomNav: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'white',
      borderTop: '1px solid #e5e7eb',
      padding: '12px 24px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.1)',
      borderTopLeftRadius: '24px',
      borderTopRightRadius: '24px',
    },
    navButton: {
      background: 'none',
      border: 'none',
      color: '#9ca3af',
      cursor: 'pointer',
      padding: '8px',
      transition: 'all 0.3s',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
    },
    navButtonActive: {
      backgroundColor: '#fef3c7',
      color: '#f97316',
      padding: '12px 20px',
      borderRadius: '16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      border: 'none',
      cursor: 'pointer',
      gap: '4px',
      boxShadow: '0 4px 8px rgba(249, 115, 22, 0.2)',
    },
    navLabel: {
      fontSize: '11px',
      fontWeight: '600',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerPattern}></div>
        <div style={styles.headerTop}>
          <button style={styles.iconButton}>
            <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div style={styles.coffeeIconContainer}>☕</div>
          <button style={{...styles.iconButton, position: 'relative'}}>
            <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cart.length > 0 && <div style={styles.cartBadge}>{cart.length}</div>}
          </button>
        </div>

        <div style={styles.welcomeSection}>
          <div style={styles.welcomeText}>Good Morning ☀️</div>
          <div style={styles.userName}>Coffee Lover</div>
        </div>

        <h2 style={styles.title}>Categories</h2>

        <div style={styles.categoriesContainer}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                ...styles.categoryButton,
                ...(activeCategory === category ? styles.categoryActive : styles.categoryInactive),
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div style={styles.searchBar}>
        <svg style={{...styles.searchIcon, width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          type="text" 
          placeholder="Search your favorite coffee..." 
          style={styles.searchInput}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: '#e5e7eb',
              border: 'none',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#6b7280',
              fontSize: '18px',
              fontWeight: 'bold',
            }}
          >
            ×
          </button>
        )}
      </div>

      {/* Coffee Grid */}
      <div style={styles.grid}>
        {(() => {
          // Get all items from all categories if searching, otherwise just current category
          const itemsToDisplay = searchQuery 
            ? Object.values(coffeeItems).flat()
            : coffeeItems[activeCategory];
          
          // Filter based on search query
          const filteredItems = itemsToDisplay.filter(item => 
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
          );

          // Show empty state if no results
          if (filteredItems.length === 0) {
            return (
              <div style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '40px 20px',
                color: '#9ca3af',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                  No coffee found
                </div>
                <div style={{ fontSize: '14px' }}>
                  Try searching for something else
                </div>
              </div>
            );
          }

          // Display filtered items
          return filteredItems.map((item) => (
          <div 
            key={item.id} 
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
            }}
          >
            <button 
              style={styles.favoriteButton}
              onClick={() => toggleFavorite(item.id)}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              {favorites.includes(item.id) ? '❤️' : '🤍'}
            </button>

            <div style={styles.rating}>
              <span style={{ fontSize: '14px' }}>⭐</span>
              <span style={styles.ratingText}>{item.rating}</span>
            </div>

            <div style={styles.imageContainer}>
              {item.image.endsWith('.png') ? (
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={styles.coffeeImage}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const parent = e.target.parentElement;
                    const emoji = document.createElement('span');
                    emoji.textContent = '☕';
                    emoji.style.fontSize = '48px';
                    parent.appendChild(emoji);
                  }}
                />
              ) : (
                <span style={{ fontSize: '48px' }}>☕</span>
              )}
            </div>

            <h3 style={styles.coffeeName}>{item.name}</h3>
            <p style={styles.coffeeDescription}>{item.description}</p>

            <div style={styles.priceContainer}>
              <span style={styles.price}>$ {item.price.toFixed(2)}</span>
              <button 
                style={styles.addButton}
                onClick={() => addToCart(item)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#ea580c';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f97316';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        ));
        })()}
      </div>

      {/* Bottom Navigation */}
      <div style={styles.bottomNav}>
        <button style={styles.navButtonActive}>
          <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span style={styles.navLabel}>Home</span>
        </button>
        <button style={styles.navButton}>
          <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span style={styles.navLabel}>Favorites</span>
        </button>
        <button style={styles.navButton}>
          <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span style={styles.navLabel}>Orders</span>
        </button>
        <button style={styles.navButton}>
          <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span style={styles.navLabel}>Profile</span>
        </button>
      </div>
    </div>
  );
};

export default CoffeeShopScreen;