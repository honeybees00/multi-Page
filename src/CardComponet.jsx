import React from "react";
export const CardComponent =({title,description,price})=>{
    return(
        <>
        <div class="card m-3 bg-dark text-light">
            <div class="card-body">
                <h5 class="card-title">{title}
                    <p class="card-text">{descption}</p>
                    <p class="card-text">{price}</p>

                </h5>
            </div>
        </div>
        </>
    )
}