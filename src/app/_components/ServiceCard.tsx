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
		<div className="bg-gray-800 py-3 rounded-xl flex justify-between items-center h-full gap-5 xl:gap-10 max-xl:flex-col">
			<Image
				alt={title}
				src={imgURL}
				width={192}
				height={192}
				className="w-48 h-48 ml-10"
			/>
			<div className="flex flex-col xl:items-start w-full mx-10 items-center max-xl:px-3">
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
