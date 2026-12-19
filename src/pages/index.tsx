'use client';

import Head from 'next/head';
import Script from 'next/script';
import type { ReactElement } from 'react';

import About from '@sections/about';
import Hero from '@sections/hero';
import Calendar from '@sections/calendar';
import GetInvolved from '@sections/get-involved';
import TestimonialSection from '@sections/testimonials';
import Merch from '@sections/merch';
import Sponsors from '@sections/sponsors';
import importDateFiles, { EventInfo, groupBySeason } from '@util/importDateFiles';
import RootLayout from '../layouts/RootLayout';

type WindowWithNetlifyIdentity = Window & { netlifyIdentity?: any };

function Home({ dates, year }: { dates: EventInfo[], year: number }) {
	if (typeof window !== 'undefined') {
		const { netlifyIdentity } = window as WindowWithNetlifyIdentity;
		// Redirect to admin page if user is logged in
		if (netlifyIdentity) {
			netlifyIdentity.on('init', (user: any) => {
				if (!user) {
					netlifyIdentity.on('login', () => {
						document.location.href = '/admin/';
					});
				}
			});
		}
	}
	const title = 'Porch Night | Richmond, VA';
	return (
		<>
			<Script src="https://identity.netlify.com/v1/netlify-identity-widget.js" />
			<Head>
				<title>{title}</title>
				<meta property="og:title" content={title}/>
				<meta name="twitter:title" content={title} />
				<meta name={title} content="Home page" />
			</Head>
			<main className="">
				<Hero />
				<Calendar dates={dates} year={year}/>
				<Sponsors />
				<About />
				<TestimonialSection />
				<GetInvolved />
				<Merch />
			</main>
		</>
	);
}

Home.getLayout = function getLayout(page: ReactElement) {
	return (
		<RootLayout>
			{page}
		</RootLayout>
	);
};

export default Home;

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
	// The newest year with any dates is the current season; older years live on /archive.
	const [current] = groupBySeason(await importDateFiles());
	return {
		props: {
			dates: current?.dates ?? [],
			year: current?.year ?? new Date().getFullYear(),
		},
	};
}
