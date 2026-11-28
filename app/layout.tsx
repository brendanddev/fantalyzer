import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
	title: "Fantalyzer",
	description: "Created by Brendan Dileo",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en">
			<body className="min-h-full flex flex-col">
				<NavBar />
				{children}
				<Footer />
				</body>
		</html>
	);
}
