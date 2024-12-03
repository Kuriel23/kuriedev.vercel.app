"use client";

import Link from "next/link";

export default function Footer() {
	return (
		<footer className="bg-neutral-900 flex justify-between items-center w-full h-16 border-t-principal border-t-2 px-10 text-lg mt-auto">
			<Link
				href={"/"}
				className="w-full text-gray-400 text-md max-sm:text-xl flex gap-1"
			>
				{`©️ ${new Date().getFullYear()}`}
				<span className="text-principal">KurielDev</span>
			</Link>
			<a
				target="_blank"
				rel="noreferrer"
				href="https://www.zaask.pt/user/kuriel"
			>
				<img
					src="https://www.zaask.pt/widget?user=905574&widget=pro-findme"
					alt=""
				/>
			</a>
		</footer>
	);
}
