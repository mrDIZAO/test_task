import {
	SimpleGrid,
	Card,
	CardBody,
	VStack,
	Text,
	Center,
	HStack,
} from '@chakra-ui/react';
import { SiMastercard, SiVisa, SiWebmoney } from 'react-icons/si';
import { SlPaypal } from 'react-icons/sl';
import { RiCellphoneLine } from 'react-icons/ri';
import { useState } from 'react';

export default function PaymentMethods() {
	const [selected, setSelected] = useState(1);

	const methods = [
		{
			name: 'Карта Visa / MasterCard',
			icon: <SiMastercard size={42} />,
			icon2: <SiVisa size={42} />,
		},
		{
			name: 'Приват24',
			icon: (
				<Text fontSize="2xl" fontWeight="bold" userSelect="none">
					Приват24
				</Text>
			),
		},
		{ name: 'Термінали України', icon: <RiCellphoneLine size={42} /> },
		{ name: 'WebMoney', icon: <SiWebmoney size={42} /> },
		{ name: 'PayPal', icon: <SlPaypal size={42} /> },
	];

	return (
		<SimpleGrid columns={{ base: 2, md: 3 }} spacing={4}>
			{methods.map((m, i) => {
				const isActive = selected === i;

				return (
					<Card
						key={i}
						cursor="pointer"
						onClick={() => setSelected(i)}
						border="1px solid"
						borderColor={isActive ? 'primary' : 'gray.200'}
						borderRadius="16px"
						bg={isActive ? 'primary' : 'lightBlue'}
						boxShadow={isActive ? 'lg' : 'none'}
						transition="0.2s"
						_hover={{
							boxShadow: 'md',
						}}
					>
						<CardBody>
							<VStack spacing={3} justify="center">
								<HStack>
									{m.icon && (
										<Center color="white">{m.icon}</Center>
									)}
									{m.icon2 && (
										<Center color="white">{m.icon2}</Center>
									)}
								</HStack>
								<Text
									fontWeight="400"
									color={isActive ? 'white' : '#f3f6fa'}
									fontSize="sm"
									textAlign="center"
								>
									{m.name}
								</Text>
							</VStack>
						</CardBody>
					</Card>
				);
			})}
		</SimpleGrid>
	);
}
