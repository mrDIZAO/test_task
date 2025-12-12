import {
	Tabs,
	TabList,
	TabPanels,
	Tab,
	TabPanel,
	VStack,
	HStack,
	Center,
	Text,
	useBreakpointValue,
	Stack,
} from '@chakra-ui/react';
import { useState } from 'react';
import PaymentMethods from '../Payment/PaymentMethods';
import CardFields from '../Payment/CardFields';
import { FaRegHandPaper, FaWallet, FaRegHeart } from 'react-icons/fa';
import { GiClothes } from 'react-icons/gi';

export default function HelpTypeTabs({ register, errors }) {
	const [tab, setTab] = useState(1);
	const isMobile = useBreakpointValue({
		base: true,
		xl: false,
	});
	const helpTypes = [
		{
			name: 'Зробити',
			icon: FaRegHandPaper,
		},
		{
			name: 'Фінансова допомога',
			icon: FaWallet,
		},
		{
			name: 'Матеріальна допомога',
			icon: GiClothes,
		},
		{
			name: 'Волонтерство',
			icon: FaRegHeart,
		},
	];

	return (
		<Tabs
			index={tab}
			onChange={setTab}
			variant="soft-rounded"
			colorScheme="primary"
			mb={8}
		>
			<TabList
				flexWrap="wrap"
				gap={2}
				justifyContent="space-around"
				mb={8}
			>
				{helpTypes.map((type, index) => (
					<Tab
						justifyContent={{ base: 'flex-start', md: 'center' }}
						key={index}
						as={HStack}
						w="100%"
						maxW="300px"
						cursor="pointer"
						transition="all 0.2s ease"
						_focus={{ boxShadow: 'none' }}
						_focusVisible={{ boxShadow: 'none' }}
						_selected={{ bg: 'transparent', color: 'white' }}
						_hover={{
							'& > div': {
								borderColor: 'primary',
								transform: 'translateY(-3px)',
							},
							'& p': {
								color: 'primaryDark',
							},
							'& svg': {
								color: 'primaryDark',
							},
						}}
					>
						<Center
							bg={tab === index ? 'primary' : 'transparent'}
							p={5}
							border="2px solid"
							borderColor={tab === index ? 'primary' : 'gray.300'}
							borderRadius="10"
							color={tab === index ? 'white' : 'lightBlue'}
							transition="all 0.25s ease"
							_after={
								tab === index &&
								!isMobile && {
									mt: '134px',
									content: '""',
									position: 'absolute',
									borderBottom: '1px solid',
									width: '0px',
									height: '0px',
									borderColor: 'light',
									borderLeft: '20px solid transparent',
									borderRight: '20px solid transparent',
									borderBottom: '34px solid',
								}
							}
							_before={
								tab === index &&
								!isMobile && {
									zIndex: 5,
									content: '""',
									mt: '140px',
									position: 'absolute',
									borderBottom: '1px solid',
									width: '0px',
									height: '0px',
									borderLeft: '20px solid transparent',
									borderRight: '20px solid transparent',
									borderBottom: '34px solid white',
								}
							}
						>
							{type.icon({ size: 42 })}
						</Center>
						<Text
							color={tab === index ? 'primaryDark' : 'lightBlue'}
							fontWeight="800"
							transition="all 0.2s ease"
						>
							{type.name}
						</Text>
					</Tab>
				))}
			</TabList>

			<TabPanels border="2px solid" borderColor="light" borderRadius="20">
				<TabPanel>Інші види допомоги.</TabPanel>

				<TabPanel>
					<Stack
						justifyContent="space-between"
						alignItems="start"
						direction={{ base: 'column', md: 'row' }}
					>
						<VStack alignItems="start">
							<Text color="fg">Спосіб оплати</Text>
							<PaymentMethods />
						</VStack>
						<VStack alignItems="start">
							<Text color="fg">Введіть наступні дані</Text>
							<CardFields register={register} errors={errors} />
						</VStack>
					</Stack>
				</TabPanel>

				<TabPanel>Матеріальна допомога — опишіть дані.</TabPanel>
				<TabPanel>Волонтерство — Вкажіть вашу спеціалізацію.</TabPanel>
			</TabPanels>
		</Tabs>
	);
}
