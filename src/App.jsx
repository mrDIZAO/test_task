import { ChakraProvider, Box, Container } from '@chakra-ui/react';
import theme from './theme';
import FinanceForm from './components/FinanceForm/FinanceForm';
import './styles/fonts.css';

function App() {
	return (
		<ChakraProvider theme={theme}>
			<Box minH="100vh">
				<Container maxW="100%">
					<FinanceForm />
				</Container>
			</Box>
		</ChakraProvider>
	);
}

export default App;
