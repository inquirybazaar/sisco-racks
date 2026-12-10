import React from "react";

const MinimumOrderMarquee = () => {
    const items = Array(8).fill("Minimum Order: 15 Units");

    return (
        <div className="w-full overflow-hidden bg-[#0A2457] py-3 my-4">
            <div className="flex w-max animate-marquee">
                {[...items, ...items].map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-8 px-6"
                    >
                        <span className="whitespace-nowrap text-[18px] font-semibold text-white md:text-base ">
                            {item}
                        </span>

                        <span className="text-[#F26A12]">✦</span>
                    </div>
                ))}
            </div>

            <style jsx>{`
                .animate-marquee {
                    animation: marquee 25s linear infinite;
                }

                .animate-marquee:hover {
                    animation-play-state: paused;
                }

                @keyframes marquee {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }
            `}</style>
        </div>
    );
};

export default MinimumOrderMarquee;
