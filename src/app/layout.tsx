import type { Metadata, Viewport } from "next";
import { Kulim_Park } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const kulimPark = Kulim_Park({
	weight: ["200", "400", "700"],
	subsets: ["latin"],
});

export const viewport: Viewport = {
	themeColor: "#EA1A1B",
};

export const metadata: Metadata = {
	title: "Portfólio | Kuriel - Full-Stack Dev",
	description:
		"Especializado em desenvolvimento de websites, APIs, aplicações, oferecendo serviços completos. Também especializado em Design Gráfico.",
	authors: [{ name: "KurielDev" }],
	keywords: ["kurieldev", "programação", "design", "portfólio", "fullstack"],
	openGraph: {
		images: ["/avatar.png"],
		type: "website",
		locale: "pt_BR",
		siteName: "KurielDev",
	},
	twitter: {
		title: "KurielDev",
		card: "summary",
		images: "/avatar.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt" className="bg-[#100f14]">
			<body className={kulimPark.className}>
				<Header />
				{children}
				<Footer />
			</body>
			<link
				href="https://fonts.cdnfonts.com/css/leelawadee"
				rel="stylesheet"
				precedence="default"
			/>
		</html>
	);
}
