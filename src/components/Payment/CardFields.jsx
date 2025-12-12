import {
	Box,
	Grid,
	GridItem,
	Input,
	FormControl,
	FormLabel,
	FormErrorMessage,
	Text,
	HStack,
	VStack,
} from '@chakra-ui/react';
import { useState, useRef } from 'react';

export default function CardFields({ register, errors }) {
	const [cardNumber, setCardNumber] = useState(['', '', '', '']);
	const [exp, setExp] = useState('');
	const [cvc, setCvc] = useState('');
	const inputRefs = useRef([]);

	const format4 = (value) => value.replace(/\D/g, '').slice(0, 4);
	const formatExp = (v) => {
		const cleaned = v.replace(/\D/g, '').slice(0, 4);
		if (cleaned.length <= 2) return cleaned;
		return cleaned.slice(0, 2) + '/' + cleaned.slice(2);
	};
	const formatCvc = (v) => v.replace(/\D/g, '').slice(0, 3);

	return (
		<VStack
			bg="lightBlue"
			p={6}
			borderRadius="20px"
			w="100%"
			boxShadow="sm"
			maxW={{ base: '100%', md: '400px' }}
			gap={4}
		>
			<FormControl isInvalid={errors[`cardNumber`]}>
				<FormLabel fontSize="sm" color="white" m="0">
					Номер карти
				</FormLabel>
				<Grid
					templateColumns={{
						base: 'repeat(4, 1fr)',
						md: 'repeat(4, 1fr)',
					}}
					gap={3}
				>
					{Array.from({ length: 4 }).map((_, i) => (
						<GridItem key={i}>
							<Input
								value={cardNumber[i]}
								maxLength={4}
								ref={(el) => (inputRefs.current[i] = el)}
								onChange={(e) => {
									const val = format4(e.target.value);

									const updated = [...cardNumber];
									updated[i] = val;
									setCardNumber(updated);

									register('cardNumber', updated.join(''));

									if (val.length === 4 && i < 3) {
										inputRefs.current[i + 1].focus();
									}
								}}
								onKeyDown={(e) => {
									if (
										e.key === 'Backspace' &&
										cardNumber[i] === '' &&
										i > 0
									) {
										inputRefs.current[i - 1].focus();
									}
								}}
								borderRadius="6"
								textAlign="center"
								fontWeight="600"
								size="lg"
								p="0"
							/>
						</GridItem>
					))}
				</Grid>
			</FormControl>
			<HStack justify="space-between" w="100%">
				<VStack>
					<FormControl isInvalid={errors.expDate}>
						<FormLabel fontSize="sm" color="white" m="0">
							Термін дії
						</FormLabel>
						<Input
							value={exp}
							onChange={(e) => {
								const formatted = formatExp(e.target.value);
								setExp(formatted);
								register('expDate', formatted);
							}}
							borderRadius="6"
							textAlign="center"
							fontWeight="600"
							maxW="36"
							size="lg"
						/>

						<FormErrorMessage>
							{errors.expDate?.message}
						</FormErrorMessage>
					</FormControl>
				</VStack>

				<VStack>
					<FormControl isInvalid={errors.cvc}>
						<FormLabel fontSize="sm" color="white" m="0">
							CVC/CVV
						</FormLabel>

						<Input
							value={cvc}
							onChange={(e) => {
								const formatted = formatCvc(e.target.value);
								setCvc(formatted);
								register('cvc', formatted);
							}}
							borderRadius="6"
							textAlign="center"
							fontWeight="600"
							maxW="36"
							size="lg"
						/>

						<FormErrorMessage>
							{errors.cvc?.message}
						</FormErrorMessage>
					</FormControl>
				</VStack>
			</HStack>
		</VStack>
	);
}
