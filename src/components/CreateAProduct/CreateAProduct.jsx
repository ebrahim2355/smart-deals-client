import React from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../hooks/useAuth';
// import useAxios from '../../hooks/useAxios';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const CreateAProduct = () => {
    const { user } = useAuth();
    // const axiosInstance = useAxios();
    const axiosSecure = useAxiosSecure();

    const handleCreateAProduct = (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const image = e.target.image.value;
        const price_min = e.target.price_min.value;
        const price_max = e.target.price_max.value;
        console.log(title, image, price_min, price_max);

        const newProduct = {
            title, image, price_min, price_max,
            email: user.email,
            seller_name: user.displayName
        };

        // axios.post("https://smart-deals-server-xi.vercel.app/products", newProduct)
        //     .then(data => {
        //         console.log(data.data);
        //         if (data.data.insertedId) {
        //             Swal.fire({
        //                 position: "top-end",
        //                 icon: "success",
        //                 title: "Your product has been Created.",
        //                 showConfirmButton: false,
        //                 timer: 1500
        //             });

        //             // newProduct.reset();
        //         }
        //     })


        // shortcut //////////////////
        axiosSecure.post("/products", newProduct)
            .then(data => {
                console.log(data.data);
                if (data.data.insertedId) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your product has been Created.",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }

    return (
        <div>
            <form onSubmit={handleCreateAProduct}>
                <fieldset className="fieldset">
                    {/* name field */}
                    <label className="label">Name</label>
                    <input type="text" name='title' className="input w-full" />
                    {/* email field */}
                    <label className="label">Image URL</label>
                    <input type="text" name='image' className="input w-full" />
                    {/* bid amount */}
                    <label className="label">Min Price</label>
                    <input type="number" name='price_min' className="input w-full" placeholder='Minimum Price' />
                    {/* bid amount */}
                    <label className="label">Max Price</label>
                    <input type="number" name='price_max' className="input w-full" placeholder='Maximum Price' />
                    <button className="btn btn-neutral mt-4">Add A Product</button>
                </fieldset>
            </form>
        </div>
    );
};

export default CreateAProduct;