import React, { useState, useMemo } from 'react';

const UseMemoPrac = () => {
    const [priceLimit, setPriceLimit] = useState(0);

    const products = [
        { name: 'Product A', price: 30 },
        { name: 'Product B', price: 50 },
        { name: 'Product C', price: 70 },
    ];

    const filteredProducts = useMemo(() => {
        return products.filter((product) => product.price <= priceLimit);
    }, [priceLimit]);

    return (
        <div>
            <h2>Product Filter</h2>
            <input
                type="text"
                value={priceLimit}
                onChange={(e) => setPriceLimit(Number(e.target.value))}
                placeholder="Enter price limit"
            />
            <ul>
                {filteredProducts.map((product, index) => (
                    <li key={index}>
                        {product.name} - ${product.price}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UseMemoPrac;
