import {
	Flex, Heading, Image, Tab, TabList, TabPanel, TabPanels, Tabs,
} from '@chakra-ui/react';

import { EventInfo } from '@util/importDateFiles';
import FoodVendors from './FoodVendors';
import PorchInfo from './PorchInfo';

const dateOptions: Intl.DateTimeFormatOptions = {
	weekday: 'long',
	year: 'numeric',
	month: 'long',
	day: 'numeric',
	timeZone: 'UTC',
};

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-US', dateOptions);

function MonthTabs({ dates, archived = false }: { dates: EventInfo[], archived?: boolean }) {
	const info = dates.sort((a, b) => new Date(a.date).valueOf() - new Date(b.date).valueOf());

	// Open the next upcoming event; once a season is over, open its first month in the
	// archive and its last month on the homepage.
	const nextIndex = info.findIndex(({ date }) => {
		const endOfDate = new Date(date);
		endOfDate.setHours(23, 59, 59, 999);
		return endOfDate.valueOf() > Date.now();
	});
	const fallbackIndex = archived ? 0 : Math.max(info.length - 1, 0);
	const defaultIndex = nextIndex === -1 ? fallbackIndex : nextIndex;
	return (
		<Tabs mt={8} display="flex" flexDirection="column" defaultIndex={defaultIndex}>
			<TabList flexDirection={{ base: 'row' }} border="none" flexWrap="wrap" justifyContent="space-evenly">
				{info.map(({ date, month }) => (
					<Tab key={date}>
						<Heading variant="secondary" color="inherit">
							{month}
						</Heading>
					</Tab>
				))}
			</TabList>

			<TabPanels>
				{info.map(({
					date, image, alt, porches, food_vendors,
				}) => (
					<TabPanel key={date} px={{ base: 0, md: 4 }}>
						<Heading
							variant="secondary"
							my={8}
							textAlign="center"
							borderRadius={12}
							backgroundColor={archived ? 'neutral.300' : 'brand.blue'}
							py={8}
						>
							{formatDate(date)}
						</Heading>
						<Flex w="full" flexDir={{ base: 'column', md: 'row' }} alignItems="center">
							<PorchInfo porchInfo={porches} />
							<Flex w="full" flexDir="column" alignItems="center" pt={{ base: 8, md: 0 }} pl={{ base: 0, md: 8 }}>
								<Heading variant={'secondary'} textAlign="center">
									Map
								</Heading>
								<Image
									w="full"
									src={image || '/images/uploads/coming-soon.png'}
									alt={alt || 'Map Coming Soon'}
									my="auto"
									p={1}
								/>
							</Flex>
						</Flex>
						<FoodVendors vendors={food_vendors} />
					</TabPanel>
				))}
			</TabPanels>
		</Tabs>
	);
}

export default MonthTabs;
