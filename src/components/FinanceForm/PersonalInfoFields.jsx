import {
	Box,
	SimpleGrid,
	FormLabel,
	Input,
	Text,
	HStack,
	Stack,
	Button,
} from '@chakra-ui/react';

export default function PersonalInfoFields({ register, errors }) {
	const fields = [
		{ name: 'firstName', label: 'Імʼя', column: 'left', span: 1 },
		{ name: 'lastName', label: 'Прізвище', column: 'left', span: 1 },

		{
			name: 'company',
			label: 'Назва компанії, організації',
			column: 'left',
			span: 2,
			button: '+ Логотип',
		},

		{ name: 'email', label: 'Email-адрес', column: 'left', span: 2 },
		{ name: 'phone', label: 'Номер телефону', column: 'left', span: 2 },

		{ name: 'country', label: 'Країна', column: 'right', span: 2 },

		{ name: 'city', label: 'Місто', column: 'right', span: 1 },
		{ name: 'state', label: 'Штат, район', column: 'right', span: 1 },

		{ name: 'address', label: 'Адреса', column: 'right', span: 2 },
		{ name: 'zip', label: 'Поштовий індекс', column: 'right', span: 2 },
	];

	const left = fields.filter((f) => f.column === 'left');
	const right = fields.filter((f) => f.column === 'right');

	const renderColumn = (items) => (
		<SimpleGrid columns={2} spacing={5}>
			{items.map((f) => (
				<Box key={f.name} gridColumn={`span ${f.span}`}>
					<FormLabel fontWeight="600">{f.label}</FormLabel>
					<Stack
						position="relative"
						direction={{ base: 'column', md: 'row' }}
						alignItems={{ base: 'flex-start', md: 'center' }}
					>
						<Input
							{...register(f.name)}
							size="lg"
							border="1px solid transparent"
							_focus={{
								borderColor: 'primaryDark',
								borderWidth: '1px',
								borderStyle: 'solid',
							}}
							_hover={{
								borderColor: 'primaryDark',
								borderWidth: '1px',
								borderStyle: 'solid',
							}}
						/>
						{f.button && (
							<Button
								right={{ base: '0', md: '-24' }}
								color="blue.400"
								cursor="pointer"
								position={{ base: 'relative', md: 'absolute' }}
								variant="link"
							>
								{f.button}
							</Button>
						)}
					</Stack>

					{errors[f.name] && (
						<Text color="red.400" fontSize="sm">
							{errors[f.name].message}
						</Text>
					)}
				</Box>
			))}
		</SimpleGrid>
	);

	return (
		<Stack
			direction={{ base: 'column', md: 'row' }}
			spacing={{ base: 5, md: 48 }}
			mb={10}
			w="full"
			justifyContent="space-around"
			color="fg"
		>
			{renderColumn(left)}
			{renderColumn(right)}
		</Stack>
	);
}
