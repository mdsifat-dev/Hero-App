import React from "react";
import ratingImg from "../assets/icon-ratings.png";
import downloadsImg from "../assets/icon-downloads.png";
const HomeAppCard = ({ homeData }) => {
  const {
    image,
    title,
    companyName,
    id,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  } = homeData;

  return (
    <div className="rounded-lg mx-4 ">
      <div className="card bg-base-100 p-5 shadow-sm hover:opacity-75">
        <figure>
          <img
            src={image}
            alt="images of website"
            className="w-[300px] h-[300px] rounded-lg object-contain cursor-pointer "
          />
        </figure>

        <div className="">
          <h2 className="card-title my-4 "> {title} </h2>
          <div className="flex justify-between items-center">
            <div className="flex items-center bg-[#eceff8] px-[10px] py-[6px] gap-2 rounded-3xl cursor-pointer">
              <span>
                <img src={downloadsImg} alt="" className="w-4" />
              </span>
              <p className="font-semibold text-[#0ea072] ">{downloads} </p>
            </div>
            <div className="flex items-center bg-[#f1eae3] px-[10px] py-[6px] gap-2 rounded-3xl cursor-pointer">
              <p className="font-semibold text-[#FF8811]"> {ratingAvg} </p>
              <span>
                <img src={ratingImg} alt="" className="w-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeAppCard;
