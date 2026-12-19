import Head from 'next/head';
import Archive from '@sections/archive';
import importDateFiles, { groupBySeason, Season } from '@util/importDateFiles';

function ArchivePage({ seasons }: { seasons: Season[] }) {
	return (
		<>
			<Head>
				<title>Archive | Porch Night</title>
				<meta property="og:title" content="Archive | Porch Night"/>
				<meta name="twitter:title" content="Archive | Porch Night" />
			</Head>
			<Archive seasons={seasons}/>
		</>
	);
}

export default ArchivePage;

export async function getStaticProps() {
	// Everything except the newest season, which is on the homepage.
	const seasons = groupBySeason(await importDateFiles()).slice(1);
	return {
		props: {
			seasons,
		},
	};
}
