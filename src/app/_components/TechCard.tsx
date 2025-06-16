import Image from "next/image";

interface TechCardProps {
	imgURL: string;
	name: string;
}

export default function TechCard({ imgURL, name }: TechCardProps) {
	return (
		<div className="bg-gray-800 p-3 rounded-xl flex flex-col justify-end items-center h-full">
			<Image
				alt={name}
				src={imgURL}
				width={128}
				height={128}
				className="w-32 h-32 mx-auto"
			/>
			<h3 className="text-3xl text-principal text-center font-bold my-3">
				{name}
			</h3>
		</div>
	);
}
