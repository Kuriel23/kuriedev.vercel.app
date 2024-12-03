import Image from "next/image";

interface ServiceCardProps {
	imgURL: string;
	title: string;
	description: string;
}

export default function ServiceCard({
	imgURL,
	title,
	description,
}: ServiceCardProps) {
	return (
		<div className="bg-gray-800 rounded-xl flex justify-between items-center h-full gap-3 p-3 xl:px-10 xl:gap-10 max-xl:flex-col">
			<Image
				alt={title}
				src={imgURL}
				width={192}
				height={192}
			/>
			<div className="flex flex-col xl:items-start w-full items-center">
				<h3 className="text-3xl text-principal text-center font-bold my-3">
					{title}
				</h3>
				<p className="text-white text-lg text-center xl:text-justify">
					{description}
				</p>
			</div>
		</div>
	);
}
