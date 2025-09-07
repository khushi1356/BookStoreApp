import React from "react";

function Cards({ item }) {
  return (   
   <div className="p-2 sm:p-3  mt-6 sm:mt-8 md:mt-10  ">
  <div className="card bg-base-100 shadow-xl hover:scale-105 duration-200 rounded-2xl h-full ">
        <figure className="h-40 sm:h-48 md:h-56">
          <img
            src={item.image}
            alt={item.title}
            className="object-cover w-full h-full rounded-t-2xl"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-base sm:text-lg md:text-xl">
            {item.name}
            <div className="badge badge-secondary text-xs sm:text-sm">{item.category}</div>
          </h2>
          <p className="text-sm md:text-base">{item.title}</p>
          {item.description && (
            <p className="text-xs sm:text-sm md:text-base text-gray-600 line-clamp-3">
              {item.description}
            </p>
          )}
          <div className="card-actions justify-between items-center mt-2">
            <div className="badge badge-outline text-sm md:text-base">${item.price}</div>
            <div className="cursor-pointer px-3 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200 text-sm md:text-base">
              Buy Now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
