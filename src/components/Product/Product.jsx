import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { _id, title, price_min, price_max, image } = product;

    return (
        <div className="p-4 bg-base-100 shadow-sm space-y-4 rounded-2xl">

            <img className="w-full h-56 object-cover rounded-xl"
                src={image}
                alt="Shoes"
            />

            <div className="space-y-2">
                <h2 className="card-title">{title}</h2>
                <p>Price: ${price_min} - ${price_max}</p>
                <div className="card-actions">
                    <Link to={`/productDetails/${_id}`} className="btn btn-primary w-full">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Product;