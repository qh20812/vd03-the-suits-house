import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, InputBase } from '@mui/material';
import { Search as SearchIcon, ShoppingCart as ShoppingCartIcon, AccountCircle as AccountCircleIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { products, news } from '../../data';
import Logo from '../Logo/Logo';
import './Header.css';

const Header = () => {
    const [activeButton, setActiveButton] = useState('home');
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleButtonClick = (button, path) => {
        setActiveButton(button);
        navigate(path);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleProductClick = (productId) => {
        navigate(`/products/${productId}`);
    };

    const handleArticleClick = (articleId) => {
        navigate(`/news/${articleId}`);
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const filteredNews = news.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return (
        <AppBar position="fixed" sx={{ backgroundColor: 'var(--color-neutral-white)', color: 'var(--color-text-primary)', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)' }}>
            <Toolbar className="header-toolbar">
                <Logo />
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    <Button
                        sx={{ color: activeButton === 'home' ? 'var(--color-primary-main)' : 'var(--color-text-secondary)' }}
                        onClick={() => handleButtonClick('home', '/')}
                    >
                        <b>TRANG CHỦ</b>
                    </Button>
                    <Button
                        sx={{
                            color: activeButton === 'products' ? 'var(--color-primary-main)' : 'var(--color-text-secondary)',
                            '&:hover': { color: 'var(--color-primary-light)' },
                        }}
                        onClick={() => handleButtonClick('products', '/products')}
                    >
                        <b>SẢN PHẨM</b>
                    </Button>
                    <Button
                        sx={{
                            color: activeButton === 'news' ? 'var(--color-primary-main)' : 'var(--color-text-secondary)',
                            '&:hover': { color: 'var(--color-primary-light)' },
                        }}
                        onClick={() => handleButtonClick('news', '/news')}
                    >
                        <b>TIN TỨC</b>
                    </Button>
                    <Button
                        sx={{ color: activeButton === 'policy' ? 'var(--color-primary-main)' : 'var(--color-text-secondary)' }}
                        onClick={() => handleButtonClick('policy', '/policy')}
                    >
                        <b>CHÍNH SÁCH</b>
                    </Button>
                </Typography>
                <div className="search">
                    <div className="search-icon">
                        <SearchIcon sx={{ color: 'var(--color-neutral-white)' }} />
                    </div>
                    <InputBase
                        placeholder="Tìm kiếm…"
                        inputProps={{ 'aria-label': 'search' }}
                        className="search-input"
                        sx={{ color: 'inherit' }}
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>
                <IconButton sx={{ color: 'DimGray' }} onClick={() => navigate('/account')}>
                    <AccountCircleIcon />
                </IconButton>
                <IconButton sx={{ color: 'DimGray' }} onClick={() => navigate('/cart')}>
                    <ShoppingCartIcon />
                </IconButton>
            </Toolbar>
 
            <div className="search-results">
                {searchTerm && (
                    <>
                        <div className="results-section">
                            <h3>Products</h3>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map(product => (
                                    <div key={product.id} onClick={() => handleProductClick(product.id)}>
                                        <div>{product.name}</div>
                                        {(product.image || product.imageUrl) && (
                                            <img src={product.image || product.imageUrl} alt={product.name} />
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div>No products found</div>
                            )}
                        </div>
                        <div className="results-section">
                            <h3>News</h3>
                            {filteredNews.length > 0 ? (
                                filteredNews.map(article => (
                                    <div key={article.id} onClick={() => handleArticleClick(article.id)}>
                                        <div>{article.title}</div>
                                        {(article.image || article.imageUrl) && (
                                            <img src={article.image || article.imageUrl} alt={article.title} />
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div>No news found</div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </AppBar>
    );
};

export default Header;