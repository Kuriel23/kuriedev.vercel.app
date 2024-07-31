import Link from "next/link";
import { TbWorld } from "react-icons/tb";

export default function Header() {
	return (
		<nav className="bg-neutral-900 flex flex-col sm:flex-row justify-center sm:justify-between items-center w-full sm:h-16 border-b-principal border-b-2 px-10 text-lg">
			<Link
				href={"/"}
				className="text-principal w-full text-3xl flex max-sm:my-3 max-sm:justify-center"
			>
				<p className="text-gray-400">{"<"}</p>
				KurielDev
				<p className="text-gray-400 ml-3">{"/>"}</p>
			</Link>
			<div className="text-white flex justify-center items-center sm:justify-end w-full gap-3 sm:gap-10 font-semibold max-sm:mb-3 max-sm:text-center">
				<Link
					href={
						"https://kurieldev-vercel-app.translate.goog/?_x_tr_sl=pt&_x_tr_tl=en&_x_tr_hl=en&_x_tr_pto=wapp&_x_tr_hist=true"
					}
					className="bg-gray-800 rounded-xl flex items-center justify-center p-1 w-10 h-10"
				>
					<TbWorld size={24} />
				</Link>
			</div>
		</nav>
	);
}
