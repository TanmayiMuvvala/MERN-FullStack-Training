export default function OrderCard({ data, onDelete, onEdit }) {
    return (
        <div className="flex justify-between items-center px-4 py-4 bg-white border rounded mb-2">
            <div>
                <div className="font-semibold">{data.user.name}</div>
                {data.products.map((product) => (
                    <div key={product._id}>
                        <div className="text-sm">Product:{product.product.product_name}</div>
                        <div className="text-sm">Quantity:{product.quantity}</div>
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                <button
                    className="border px-4 py-2 hover:bg-gray-100"
                    onClick={() => onEdit(data._id)}
                >
                    Edit
                </button>

                <button
                    className="border px-4 py-2 hover:bg-gray-100"
                    onClick={() => onDelete(data._id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}