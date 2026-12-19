import {
	Box, Flex, Heading, Tab, TabList, TabPanel, TabPanels, Tabs,
} from '@chakra-ui/react';
import type { Season } from '@util/importDateFiles';
import MonthTabs from '@sections/calendar/components/MonthTabs';

function Archive({ seasons }: { seasons: Season[] }) {
	return (
		<Box backgroundColor='neutral.200' py={16} flexGrow={1}>
			<Flex px={{ base: 4, md: 8 }} justifyContent='center'>
				<Box w='full' maxW='container.xl'>
					<Heading size='3xl' textAlign='center'>
						Past Seasons
					</Heading>
					<Tabs mt={8} variant='solid-rounded' colorScheme='green' align='center' isLazy>
						<TabList flexWrap='wrap'>
							{seasons.map(({ year }) => (
								<Tab key={year}>
									<Heading variant='secondary' color='inherit'>
										{year}
									</Heading>
								</Tab>
							))}
						</TabList>
						<TabPanels textAlign='left'>
							{seasons.map(({ year, dates }) => (
								<TabPanel key={year} px={0}>
									<MonthTabs dates={dates} archived />
								</TabPanel>
							))}
						</TabPanels>
					</Tabs>
				</Box>
			</Flex>
		</Box>
	);
}

export default Archive;
