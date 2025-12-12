import { Tabs, TabList, Tab } from '@chakra-ui/react';

export default function PersonTypeSelector({ personType, setPersonType }) {
	const tabs = ['Фіз. особа', 'Юр. особа'];

	return (
		<Tabs
			index={personType}
			variant="soft-rounded"
			onChange={setPersonType}
			mb={8}
		>
			<TabList
				direction="row"
				justify="center"
				spacing={6}
				border="3px solid"
				borderRadius={5}
				w="fit-content"
				mx="auto"
				color="primaryDark"
			>
				{tabs.map((tab) => (
					<Tab
						key={tab}
						value={tab}
						borderRadius={0}
						transition="all 0.25s ease"
						_selected={{
							bg: 'primaryDark',
							color: 'white',
							transition: 'all 0.25s ease',
						}}
						_focus={{ boxShadow: 'none' }}
						_focusVisible={{ boxShadow: 'none' }}
					>
						{tab}
					</Tab>
				))}
			</TabList>
		</Tabs>
	);
}
