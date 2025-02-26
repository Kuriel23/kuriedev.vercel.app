import Image from "next/image";
import Link from "next/link";
import { TbBrandGithubFilled, TbExternalLink } from "react-icons/tb";

interface ProjectCardProps {
	title: string;
	description: string;
	url: string | undefined;
	image: string;
	type: string;
	deprecated: boolean;
	githubURL: string | undefined;
	tags: string[];
}
export default function ProjectCard({
	title,
	description,
	url,
	image,
	type,
	deprecated,
	githubURL,
	tags,
}: ProjectCardProps) {
	return (
		<div className="bg-gray-800 w-full rounded-xl flex justify-between items-center h-full mb-5 p-3 xl:gap-10 max-xl:flex-col">
			<picture className="rounded-lg overflow-hidden block shadow-xl">
				<Image
					src={image}
					alt={title}
					width={1280}
					height={0}
					className="w-full xl:w-96 transition-transform transform hover:scale-110 ease-in duration-150"
				/>
			</picture>
			<div className="flex flex-col w-full">
				<div className="flex max-xl:flex-col gap-3 items-center justify-start">
					<h2 className="text-principal max-xl:text-center text-2xl font-bold">
						{title}
					</h2>
					<div className="flex gap-3 items-center max-xl:mb-3">
						<p
							className={`px-2 rounded-md ${type === "Bot" ? "text-blue-600 bg-blue-600/20" : "text-green-400 bg-green-400/20"}`}
						>
							{type}
						</p>
						{deprecated === true ? (
							<p className="text-principal bg-rose-950 rounded-md px-2">
								Fechado
							</p>
						) : (
							<></>
						)}
						{url !== undefined ? (
							<Link href={url} target="_blank">
								<TbExternalLink size={"24"} className="text-gray-400" />
							</Link>
						) : (
							<></>
						)}
						{githubURL !== undefined ? (
							<Link href={githubURL} target="_blank">
								<TbBrandGithubFilled size={"24"} className="text-gray-400" />
							</Link>
						) : (
							<></>
						)}
					</div>
				</div>
				<p className="text-gray-400 max-xl:text-center">{description}</p>
				<div className="flex flex-wrap gap-1 mt-2 w-full max-xl:justify-center">
					{tags.map((_tech) => (
						<p
							key={_tech}
							className="px-2 py-1 text-sm rounded-md text-gray-400 bg-gray-600/20 capitalize"
						>
							{_tech}
						</p>
					))}
				</div>
			</div>
		</div>
	);
}
