import React from "react";

const Table = ({ data, setProduct }) => {

    function deleteId(id) {
        const updatedData = data.filter((item) => item.id !== id);
        setProduct(updatedData);
    }

    function sortAscending() {
        const sortedData = [...data].sort((a, b) => a.id - b.id);
        setProduct(sortedData);
    }

    function sortDescending() {
        const sortedData = [...data].sort((a, b) => b.id - a.id);
        setProduct(sortedData);
    }

    return (
        <div>
            <button onClick={sortAscending}>Ascending</button>
            <button onClick={sortDescending}>Descending</button>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Product Name</th>
                        <th>Product Image</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((ele) => (
                        <tr key={ele.id}>
                            <td>{ele.id}</td>
                            <td>{ele.title}</td>
                            <td>
                                <img src={ele.image} alt={ele.title} width="150" />
                            </td>
                            <td>
                                <button onClick={() => deleteId(ele.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;