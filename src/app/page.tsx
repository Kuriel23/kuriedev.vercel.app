"use client";

import {
	Select,
	SelectItem,
	type Selection,
	Tab,
	Tabs,
} from "@nextui-org/react";
import Link from "next/link";
import {
	TbBrandBehance,
	TbBrandDiscordFilled,
	TbBrandGithub,
	TbBrandInstagram,
	TbBrandWhatsapp,
	TbBriefcase,
	TbDeviceLaptop,
	TbFile,
	TbTool,
	TbUser,
} from "react-icons/tb";
import ServiceCard from "./_components/ServiceCard";
import TechCard from "./_components/TechCard";
import SocialButton from "./_components/SocialButton";
import { useState } from "react";
import ProjectCard from "./_components/ProjectCard";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function Home() {
	const [value, setValue] = useState<Selection>(new Set(["Todos"]));

	const birthDate = new Date("2006-11-14");
	const today = new Date();
	const age = today.getFullYear() - birthDate.getFullYear();
	const isBirthdayPassed =
		today.getMonth() > birthDate.getMonth() ||
		(today.getMonth() === birthDate.getMonth() &&
			today.getDate() >= birthDate.getDate());

	const finalAge = isBirthdayPassed ? age : age - 1;

	const handleSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setValue(new Set([e.target.value]));
	};

	const socials = [
		{ url: "https://wa.me/+351936973242", Icon: TbBrandWhatsapp },
		{ url: "https://github.com/Kuriel23", Icon: TbBrandGithub },
		{ url: "https://www.instagram.com/kurieldev/", Icon: TbBrandInstagram },
		{ url: "https://www.behance.net/bruno_ramos", Icon: TbBrandBehance },
	];

	const techCardsData = [
		{ name: "HTML", imgURL: "https://cdn.cdnlogo.com/logos/h/84/html.svg" },
		{ name: "CSS", imgURL: "https://cdn.cdnlogo.com/logos/c/18/css.svg" },
		{
			name: "JavaScript",
			imgURL: "https://cdn.cdnlogo.com/logos/j/44/javascript.svg",
		},
		{
			name: "TypeScript",
			imgURL: "https://www.svgrepo.com/show/349540/typescript.svg",
		},
		{
			name: "NodeJS",
			imgURL: "https://www.svgrepo.com/show/354119/nodejs-icon.svg",
		},
		{
			name: "NextJS",
			imgURL: "https://www.svgrepo.com/show/378440/nextjs-fill.svg",
		},
		{
			name: "ReactJS",
			imgURL: "https://cdn.cdnlogo.com/logos/r/63/react.svg",
		},
		{
			name: "TailwindCSS",
			imgURL: "https://www.svgrepo.com/show/354431/tailwindcss-icon.svg",
		},
		{
			name: "Photoshop",
			imgURL: "https://cdn.cdnlogo.com/logos/p/64/photoshop-cc.svg",
		},
		{
			name: "Figma",
			imgURL: "https://www.svgrepo.com/show/448222/figma.svg",
		},
		{
			name: "GraphQL",
			imgURL: "https://www.svgrepo.com/show/353834/graphql.svg",
		},
		{
			name: "MongoDB",
			imgURL: "https://www.svgrepo.com/show/331488/mongodb.svg",
		},
		{
			name: "PostgreSQL",
			imgURL: "https://www.svgrepo.com/show/354200/postgresql.svg",
		},
		{
			name: "Prisma",
			imgURL: "https://www.svgrepo.com/show/354210/prisma.svg",
		},
		{
			name: "Redis",
			imgURL: "https://www.svgrepo.com/show/354272/redis.svg",
		},
		{
			name: "Docker",
			imgURL: "https://www.svgrepo.com/show/448221/docker.svg",
		},
	];

	const serviceCardsData = [
		{
			imgURL: "/services/Developing.svg",
			title: "Desenvolvimento",
			description:
				"Desenvolvo sites profissionais, blogs, portfólios, bots para a plataforma Discord, entre outros...",
		},
		{
			imgURL: "/services/Design.svg",
			title: "Design Gráfico",
			description:
				"Concretizo todo o tipo de material gráfico como logos, banners, e outras mídias digitais.",
		},
		{
			imgURL: "/services/SEO.svg",
			title: "SEO",
			description:
				"Faço os seus sites conseguirem ser encontrados nos grandes motores de pesquisa como Google e Bing.",
		},
		{
			imgURL: "/services/Maintenance.svg",
			title: "Manutenções",
			description:
				"Melhoro seu site com manutenções, otimizando velocidade, SEO, corrigindo erros e atualizando bibliotecas.",
		},
	];

	return (
		<main className="flex flex-col justify-center w-full px-3 lg:px-24 py-3">
			<Tabs
				aria-label="HeaderHome"
				color="danger"
				variant="underlined"
				className="w-full mx-auto"
				classNames={{
					cursor: "bg-principal",
					tabList: "mx-auto scroll-m-1 scrollbar-default scroll-smooth",
					tabContent: "group-data-[selected=true]:text-principal",
				}}
				size="lg"
			>
				<Tab
					key="aboutme"
					title={
						<div className="flex items-center space-x-2">
							<TbUser />
							<span>Sobre Mim</span>
						</div>
					}
				>
					<div className="flex flex-col justify-center items-center flex-grow h-full w-full px-3 lg:px-24 py-3">
						<Image
							alt="avatar"
							src="/avatar.png"
							width={192}
							height={192}
							className="w-32 lg:w-48 border-gray-800 border-5 -mb-16 rounded-full z-50"
						/>
						<div className="bg-gray-800 p-3 pb-10 rounded-xl max-w-2xl">
							<h1 className="text-3xl mb-4 mt-16 text-center font-bold">
								Olá, sou <strong className="text-principal">Bruno Ramos</strong>
								! 👋
							</h1>
							<h2 className="text-xl text-center mb-4">
								Tenho {finalAge} anos, sempre fui apaixonado por tecnologia e
								decidi aprender programação a partir de 2018. Desde então
								aprendi Python, Javascript e Typescript. Acredito que a
								tecnologia pode ajudar o mundo em diversos âmbitos.
							</h2>
							<h2 className="text-xl text-center">
								Como desenvolvedor full stack, bem como designer, ofereço
								serviços diversos. Se você deseja mais informações sobre
								qualquer um dos serviços que ofereço, podemos entrar em contato
								via Discord ou WhatsApp para discutir detalhes.
							</h2>
						</div>
						<div className="flex max-lg:flex-col justify-between mt-5 max-w-2xl w-full gap-3">
							<Link
								href="https://discord.com/users/354233941550694400"
								target="_blank"
								className="bg-gray-800 p-3 rounded-xl flex gap-2 justify-center items-center hover:bg-gray-700 w-full"
							>
								<TbBrandDiscordFilled size={"24"} />
								<p className="text-xl">kuriel.</p>
							</Link>
							<div className="w-full flex gap-3">
								{socials.map((card) => (
									<SocialButton
										key={card.url}
										url={card.url}
										Icon={card.Icon}
									/>
								))}
							</div>
							<Link
								href="https://drive.google.com/file/d/1Zlw999LreEb8ismHbDFqxcPcHLcWuSj_/view?usp=sharing"
								target="_blank"
								className="bg-principal p-3 rounded-xl flex gap-2 justify-center items-center hover:bg-red-600 w-full"
							>
								<TbFile size={"24"} />
								<p className="text-xl tracking-wide">Currículo</p>
							</Link>
						</div>
					</div>
				</Tab>
				<Tab
					key="projects"
					title={
						<div className="flex items-center space-x-2">
							<TbBriefcase />
							<span>Projetos</span>
						</div>
					}
				>
					<div className="flex flex-col gap-7 justify-center items-center w-full px-3 lg:px-24">
						<h1 className="text-principal text-3xl font-bold">Projetos</h1>
						<Select
							label="Filtrar projetos por:"
							variant="faded"
							placeholder="Selecione um filtro"
							selectedKeys={Array.from(value)}
							className="max-w-44"
							onChange={handleSelectionChange}
							radius="md"
							classNames={{
								label: "text-gray-300 group-data-[filled=true]:text-gray-300",
								trigger: "min-h-unit-16 bg-gray-800 border-gray-800",
								listboxWrapper: "max-h-[400px] bg-gray-800 border-gray-800",
								value: "text-white group-data-[has-value=true]:text-white",
								listbox: "rounded-xl",
							}}
							listboxProps={{
								itemClasses: {
									base: [
										"rounded-md",
										"text-gray-300",
										"transition-opacity",
										"data-[hover=true]:text-foreground",
										"data-[hover=true]:bg-gray-800",
										"ring-gray-800",
										"data-[selectable=true]:focus:bg-gray-900",
										"data-[selectable=true]:focus:text-gray-300",
										"data-[pressed=true]:opacity-70",
										"before:bg-gray-800",
									],
								},
							}}
							popoverProps={{
								classNames: {
									base: "before:bg-gray-800 rounded-xl",
									content: "p-0 bg-gray-800 rounded-xl",
								},
							}}
						>
							<SelectItem key="Todos" value="Todos">
								Todos
							</SelectItem>
							<SelectItem key="Bot" value="Bot">
								Bots
							</SelectItem>
							<SelectItem key="Website" value="Website">
								Websites
							</SelectItem>
						</Select>
						<div className="gap-3">
							{projects
								.filter((project) => {
									if (value === "all" || value.has("") || value.has("Todos"))
										return true;
									return value.has(project.type);
								})
								.sort((a, b) => a.title.localeCompare(b.title))
								.sort((a, b) => a.type.localeCompare(b.type) * -1)
								.sort((a, b) => Number(a.deprecated) - Number(b.deprecated))
								.map((project) => (
									<ProjectCard
										key={project.title}
										title={project.title}
										description={project.description}
										url={project.url}
										image={project.image}
										type={project.type}
										deprecated={project.deprecated}
										githubURL={project.githubURL}
										tags={project.tags}
									/>
								))}
						</div>
					</div>
				</Tab>
				<Tab
					key="tech"
					title={
						<div className="flex items-center space-x-2">
							<TbDeviceLaptop />
							<span>Tecnologias</span>
						</div>
					}
				>
					<div className="grid grid-cols-1 sm:grid-cols-4 gap-12 justify-center items-center w-full px-3 my-10 lg:px-24">
						{techCardsData.map((card) => (
							<TechCard key={card.name} name={card.name} imgURL={card.imgURL} />
						))}
					</div>
				</Tab>
				<Tab
					key="services"
					title={
						<div className="flex items-center space-x-2">
							<TbTool />
							<span>Serviços</span>
						</div>
					}
				>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-5 justify-center items-center w-full px-3 my-10">
						{serviceCardsData.map((card) => (
							<ServiceCard
								key={card.title}
								imgURL={card.imgURL}
								title={card.title}
								description={card.description}
							/>
						))}
					</div>
				</Tab>
			</Tabs>
		</main>
	);
}
