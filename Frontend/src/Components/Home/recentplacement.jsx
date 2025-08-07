"use client";
import { useEffect, useRef, useState } from "react";

const placements = [
	{
		name: "Rohan Pawar",
		role: "Full Stack Developer",
		image: "/W1.png",
	},
	{
		name: "Charu Rane",
		role: "Web Developer",
		image: "/images/vedant.jpg",
	},
	{
		name: "Siddhi Utekar",
		role: "Software Engineer",
		image: "/sid.png",
	},
	{
		name: "Rutik Kadam",
		role: "Web Developer",
		image: "/images/ankita.jpg",
	},
	{
		name: "Ritika Manjeraker",
		role: "Data Analyst",
		image: "/images/mahanand.jpg",
	},
    {
		name: "Shubham Thakare",
		role: "Data Analyst",
		image: "/images/mahanand.jpg",
	},
	 {
		name: "Isha Bhoite",
		role: "Mand developer",
		image: "/images/mahanand.jpg",
	},
];

export default function RecentPlacements() {
	const [scrollX, setScrollX] = useState(0);
	const scrollRef = useRef(null);
	const [contentWidth, setContentWidth] = useState(0);

	useEffect(() => {
		// Set the width of the scrolling content
		if (scrollRef.current) {
			setContentWidth(scrollRef.current.scrollWidth / 2);
		}
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			setScrollX((prev) => {
				// Reset scroll when the first set has fully scrolled out
				if (contentWidth && prev >= contentWidth) {
					return 0;
				}
				return prev + 1; // Slower scroll
			});
		}, 20);

		return () => clearInterval(interval);
	}, [contentWidth]);

	return (
		<div className="bg-gradient-to-br from-black to-white- text-white py-4 overflow-hidden mt-1">
			<div className="max-w-7xl mx-auto flex items-center space-x-4 text-white px-4">
				<div className="flex-shrink-0 flex flex-col items-center text-center mr-6">
					<div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs shadow-md">
						HIRED
					</div>
					<p className="text-sm mt-2 font-semibold">
						RECENT
						<br />
						PLACEMENTS
					</p>
				</div>
				<div className="relative w-full overflow-hidden">
					<div
						ref={scrollRef}
						className="flex space-x-10"
						style={{
							transform: `translateX(-${scrollX}px)`,
							transition: "transform 0.02s linear",
							width: "max-content",
						}}
					>
						{/* Duplicate the placements for seamless loop */}
						{[...placements, ...placements].map((item, index) => (
							<div
								key={index}
								className="flex items-center space-x-4 border-r border-white pr-6"
							>
								<img
									src={item.image}
									alt={item.name}
									className="w-16 h-16 rounded-full border-2 border-white object-cover" // Increased size
								/>
								<div>
									<p className="font-semibold text-lg">{item.name}</p> {/* Increased font size */}
									<p className="text-base text-gray-200">{item.role}</p> {/* Increased font size */}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
