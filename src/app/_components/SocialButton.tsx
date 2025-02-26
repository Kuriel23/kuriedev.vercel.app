import Link from "next/link";
import type { IconType } from "react-icons";

interface SocialButtonProps {
	url: string;
	Icon: IconType;
	title: string;
}

export default function SocialButton({ url, Icon, title }: SocialButtonProps) {
	return (
		<Link
			href={url}
			target="_blank"
			className="bg-gray-800 p-3 rounded-xl flex gap-2 justify-center items-center hover:bg-gray-700 w-full"
			title={title}
			rel="noopener"
		>
			<Icon size={"24"} />
		</Link>
	);
}
