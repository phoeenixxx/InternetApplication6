USE shop_db;

DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(500),
    stock INT DEFAULT 10
);

INSERT INTO products (name, description, price, image, stock) VALUES 
('iPhone 15 Pro', 'Titanium design, A17 Pro chip.', 999.00, 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500', 50),
('MacBook Air M3', 'Strikingly thin and fast laptop.', 1099.00, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', 50),
('Sony WH-1000XM5', 'Industry leading noise canceling.', 348.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 50),
('iPad Pro M2', 'The ultimate iPad experience.', 799.00, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500', 50),
('Apple Watch Ultra 2', 'The most rugged and capable.', 799.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 50),
('Samsung S24 Ultra', 'Galaxy AI is here.', 1299.00, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500', 50),
('DJI Mini 4 Pro', 'Mini to the Max.', 759.00, 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500', 50),
('Logitech MX Master 3S', 'An iconic mouse remastered.', 99.00, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500', 50),
('ASUS ROG Swift 4K', '32-inch 4K UHD Monitor.', 899.00, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500', 50),
('Canon EOS R6', 'Born to create.', 2299.00, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500', 50),
('SteelSeries Arctis Nova', 'Almighty Audio.', 199.00, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500', 50);