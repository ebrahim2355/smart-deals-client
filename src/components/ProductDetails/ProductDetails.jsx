import React, { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';
import axios from 'axios';

const ProductDetails = () => {

    const { _id: productId } = useLoaderData();
    const [bids, setBids] = useState([]);
    const bidModalRef = useRef(null);
    const { user } = use(AuthContext);

    // console.log(user);

    const handleBidModalOpen = () => {
        bidModalRef.current.showModal();
    }

    const handleBidSubmit = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(productId, name, email, bid);
        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            buyer_image: user?.photoURL,
            bid_price: bid,
            status: "pending"
        }

        fetch("https://smart-deals-server-xi.vercel.app/bids", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    bidModalRef.current.close();

                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your bid has been placed.",
                        showConfirmButton: false,
                        timer: 1500
                    });

                    // add the new bid to the state
                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid];
                    newBids.sort((a, b) => b.bid_price - a.bid_price);
                    setBids(newBids);
                }
            })
    }

    useEffect(() => {
        axios.get(`https://smart-deals-server-xi.vercel.app/products/bids/${productId}`, {
            headers : {
                authorization: `Bearer ${user.accessToken}`
            }
        })
        .then(data => {
            console.log("after axios get", data)
            setBids(data.data)
        })
    }, [productId, user])

    // useEffect(() => {
    //     fetch(`https://smart-deals-server-xi.vercel.app/products/bids/${productId}`, {
    //         headers: {
    //             authorization: `Bearer ${user.accessToken}`
    //         }
    //     })
    //         .then(res => res.json())
    //         .then(data => {
    //             console.log("bids for this product", data);
    //             setBids(data);
    //         })
    // }, [productId, user])

    return (
        <div>
            <div>
                <div>

                </div>
                <div>
                    <button onClick={handleBidModalOpen} className='btn btn-primary'>I want to buy this product</button>

                    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Give the best offer!</h3>
                            <p className="py-4">Offer something seller cannot resist</p>
                            <form onSubmit={handleBidSubmit}>
                                <fieldset className="fieldset">
                                    {/* name field */}
                                    <label className="label">Name</label>
                                    <input type="text" name='name' className="input w-full" readOnly defaultValue={user?.displayName} />
                                    {/* email field */}
                                    <label className="label">Email</label>
                                    <input type="email" name='email' className="input w-full" readOnly defaultValue={user?.email} />
                                    {/* bid amount */}
                                    <label className="label">Bid</label>
                                    <input type="number" name='bid' className="input w-full" placeholder='Your Bid' />
                                    <button className="btn btn-neutral mt-4">Place Your Bid</button>
                                </fieldset>
                            </form>
                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Cancel</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>
            <div>
                <h3 className='text-3xl'>Bids for this Product: <span className='text-primary'>{bids.length}</span></h3>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>
                                    SL No.
                                </th>
                                <th>Buyer Name</th>
                                <th>Buyer Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                bids.map((bid, index) =>
                            <tr key={index}>
                                        <th>
                                            {index + 1}
                                        </th>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img
                                                            src={bid.buyer_image}
                                                            alt="Avatar Tailwind CSS Component" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{bid.buyer_name}</div>
                                                    <div className="text-sm opacity-50">United States</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            {bid.buyer_email}
                                        </td>
                                        <td>{bid.bid_price}</td>
                                        <th>
                                            <button className="btn btn-ghost btn-xs">details</button>
                                        </th>
                                    </tr>
                                )
                            }
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;