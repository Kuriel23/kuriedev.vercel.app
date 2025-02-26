import Link from "next/link";
import { TbWorld } from "react-icons/tb";

export default function Header() {
	return (
		<nav className="bg-neutral-900 flex justify-between items-center w-full h-16 border-b-principal border-b-2 px-3 sm:px-10">
			<Link href={"/"} className="text-principal text-3xl flex sm:my-3">
				<p className="text-gray-400">{"<"}</p>
				KurielDev
				<p className="text-gray-400 ml-3">{"/>"}</p>
			</Link>
			<Link
				href={
					"https://kurieldev-vercel-app.translate.goog/?_x_tr_sl=pt&_x_tr_tl=en&_x_tr_hl=en&_x_tr_pto=wapp&_x_tr_hist=true"
				}
				title="Translate website"
				className="bg-gray-800 text-white text-center rounded-xl flex items-center justify-center p-1 w-10 h-10"
			>
				<TbWorld size={24} />
			</Link>
		</nav>
	);
}
