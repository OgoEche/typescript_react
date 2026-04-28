import React, { JSX, useRef}  from "react";

interface ShoppingListFormProps {
    onAddItem: (product: string, quantity: number) => void;
}


function ShoppingListForm({ onAddItem }: ShoppingListFormProps): JSX.Element {
    const inputRef = useRef<HTMLInputElement>(null);
    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Here you would typically handle form submission, e.g., by updating state or making an API call
        if (inputRef.current) {
            const product = inputRef.current.value;
            const quantity = parseInt(
                (inputRef.current.nextElementSibling as HTMLInputElement)?.value || "1", 10
            );
            onAddItem(product, quantity);
        }   
    };

    return (
        <div>
            <h2>Add Item</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Product Name" ref={inputRef} />
                <input type="number" placeholder="Quantity" />
                <button type="submit">Add to List</button>
            </form>
        </div>
    );
}

export default ShoppingListForm;