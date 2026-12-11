import React from 'react'

const Card = ({ children }) => {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition duration-300 hover:shadow-lg">
            {children}  
        </div>
    )
}

export default Card
