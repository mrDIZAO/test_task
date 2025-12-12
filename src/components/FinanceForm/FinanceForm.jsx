import { useState } from 'react';
import { Box, Button, Text } from '@chakra-ui/react';
import PersonTypeSelector from './PersonTypeSelector';
import PersonalInfoFields from './PersonalInfoFields';
import HelpTypeTabs from '../HelpTypes/HelpTypeTabs';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import schema from '../../validation/schema';

export default function DonationForm() {
	const [personType, setPersonType] = useState(0);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({ resolver: yupResolver(schema) });

	const onSubmit = (data) => {
		console.log('SUBMIT DATA', data);
	};

	return (
		<Box p={{ base: 0, md: 8 }} mx="auto">
			<Text
				textAlign="center"
				fontSize={{ base: '4xl', md: '5xl' }}
				fontWeight="800"
				mb={6}
				color="primaryDark"
			>
				Заповніть форму
			</Text>

			<PersonTypeSelector
				personType={personType}
				setPersonType={setPersonType}
			/>

			<form onSubmit={handleSubmit(onSubmit)}>
				{personType === 0 ? (
					<PersonalInfoFields register={register} errors={errors} />
				) : (
					<Text textAlign="center" fontSize="2xl">
						Юр. особа
					</Text>
				)}
				<Text
					textAlign="center"
					fontSize={{ base: '4xl', md: '5xl' }}
					fontWeight="800"
					color="primaryDark"
				>
					Види допомоги
				</Text>
				<Text
					textAlign="center"
					fontSize="sm"
					fontWeight="300"
					mb={6}
					color="fg"
				>
					Ви можете змінити вид допомоги
				</Text>
				<HelpTypeTabs register={register} errors={errors} />

				<Box textAlign="center" mt={8} mb={{ base: 8, md: 0 }}>
					<Button
						bg="linear-gradient(90deg, #E83B52 0%, #6F55E0 100%)"
						color="white"
						fontWeight="700"
						fontSize="lg"
						px={24}
						py={6}
						borderRadius="10px"
						boxShadow="0 0 20px rgba(255, 90, 130, 0.75)"
						transition="0.2s"
						_hover={{
							boxShadow: '0 0 35px rgba(255, 90, 130, 0.55)',
							transform: 'translateY(-2px)',
						}}
						_active={{
							transform: 'scale(0.97)',
							boxShadow: '0 0 15px rgba(255, 90, 130, 0.35)',
						}}
						type="submit"
					>
						Допомогти
					</Button>
				</Box>
			</form>
		</Box>
	);
}
